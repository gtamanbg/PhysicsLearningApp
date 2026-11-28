import { emptyData, type AppData } from '../progress/types';
import { mergeData, validateData } from './validate';

/**
 * Persistence with two clearly distinguished backends:
 *
 *  1. Browser storage (localStorage) — always used as a local cache. Data lives
 *     only in this browser on this device.
 *  2. Account storage — the claude.ai Artifact `db` capability, used only when
 *     the app runs as a published claude.ai Artifact and the viewer is signed
 *     in. Data is written under `data/users/<viewer-id>/…`, a subtree the
 *     platform keeps private to that signed-in person (not readable even by
 *     the artifact owner on someone else's behalf). Cross-device use is a
 *     property of that store but has NOT been tested by this project.
 *
 * Writes are debounced and serialised (one write at a time per document, only
 * when its content changed), as the platform requires.
 */

export type StorageMode = 'starting' | 'memory' | 'local' | 'account' | 'account-error';

export interface StorageStatus {
  mode: StorageMode;
  detail: string;
  lastSavedLocal?: string;
  lastSavedAccount?: string;
}

const LOCAL_KEY = 'pla.data.v1';
const BACKUP_PREFIX = 'pla.backup.';
const CHUNK = 400;
const ACCOUNT_DETAIL = 'Saved to your claude.ai account (a private per-person store for this artifact) and cached in this browser.';

// ---------------------------------------------------------------- local

function localGet(key: string): string | null {
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function localSet(key: string, v: string): boolean {
  try { window.localStorage.setItem(key, v); return true; } catch { return false; }
}
function localRemove(key: string) {
  try { window.localStorage.removeItem(key); } catch { /* ignore */ }
}

export function localAvailable(): boolean {
  try {
    const k = '__pla_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch { return false; }
}

/** Keep up to 3 automatic backups before destructive operations. */
export function backupLocal(data: AppData, reason: string): string {
  const key = `${BACKUP_PREFIX}${Date.now()}`;
  localSet(key, JSON.stringify({ reason, data }));
  try {
    const keys = Object.keys(window.localStorage).filter((k) => k.startsWith(BACKUP_PREFIX)).sort();
    while (keys.length > 3) localRemove(keys.shift()!);
  } catch { /* ignore */ }
  return key;
}

export function listBackups(): { key: string; ts: string; reason: string }[] {
  try {
    return Object.keys(window.localStorage).filter((k) => k.startsWith(BACKUP_PREFIX)).sort().reverse().map((k) => {
      const raw = JSON.parse(window.localStorage.getItem(k) ?? '{}');
      return { key: k, ts: new Date(Number(k.slice(BACKUP_PREFIX.length))).toISOString(), reason: String(raw.reason ?? '') };
    });
  } catch { return []; }
}

export function readBackup(key: string): AppData | null {
  const raw = localGet(key);
  if (!raw) return null;
  try {
    const v = validateData(JSON.parse(raw).data);
    return v.ok ? v.data : null;
  } catch { return null; }
}

// ---------------------------------------------------------------- account (claude.ai db)

/* Minimal structural types for the parts of the platform API we call. */
interface DocSnap { exists: boolean; data(): Record<string, unknown> | undefined }
interface DocRef { get(): Promise<DocSnap>; set(d: Record<string, unknown>): Promise<void> }
interface DbApi { doc(path: string): DocRef }
interface UserApi { id(): Promise<string | null> }
interface ClaudeApi { use(name: string): Promise<unknown> }

function withTimeout<T>(p: Promise<T>, ms: number, what: string): Promise<T> {
  return new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error(`${what} timed out`)), ms);
    p.then((v) => { clearTimeout(t); res(v); }, (e) => { clearTimeout(t); rej(e); });
  });
}

class AccountStore {
  private lastWritten = new Map<string, string>();
  private queue: Promise<void> = Promise.resolve();
  constructor(private db: DbApi, private uid: string) {}

  private path(name: string) { return `data/users/${this.uid}/${name}`; }

  async load(): Promise<AppData | null> {
    const st = await withTimeout(this.db.doc(this.path('state')).get(), 10_000, 'Reading account data');
    if (!st.exists) return null;
    const state = st.data() as Record<string, unknown>;
    const chunks = Number(state.attemptChunks ?? 0);
    const attempts: unknown[] = [];
    for (let i = 0; i < chunks; i++) {
      const c = await withTimeout(this.db.doc(this.path(`attempts-${String(i).padStart(4, '0')}`)).get(), 10_000, 'Reading attempts');
      if (c.exists) attempts.push(...(((c.data() ?? {}).attempts as unknown[]) ?? []));
    }
    const notesSnap = await withTimeout(this.db.doc(this.path('notes')).get(), 10_000, 'Reading notes');
    const notes = notesSnap.exists ? (notesSnap.data() ?? {}).notes : {};
    const { attemptChunks: _c, ...rest } = state;
    void _c;
    const v = validateData({ ...rest, attempts, notes });
    if (!v.ok) throw new Error(`Account data failed validation: ${v.errors.join(' ')}`);
    // remember what is stored so unchanged docs are not rewritten
    return v.data;
  }

  save(data: AppData): Promise<void> {
    const { attempts, notes, ...rest } = data;
    const docs: [string, Record<string, unknown>][] = [];
    const nChunks = Math.max(1, Math.ceil(attempts.length / CHUNK));
    for (let i = 0; i < nChunks; i++) docs.push([`attempts-${String(i).padStart(4, '0')}`, { attempts: attempts.slice(i * CHUNK, (i + 1) * CHUNK) }]);
    docs.push(['notes', { notes }]);
    docs.push(['state', { ...rest, attemptChunks: nChunks }]); // state last: it points at the chunks
    this.queue = this.queue.then(async () => {
      for (const [name, body] of docs) {
        const json = JSON.stringify(body);
        if (this.lastWritten.get(name) === json) continue;
        await this.db.doc(this.path(name)).set(body);
        this.lastWritten.set(name, json);
      }
    });
    return this.queue;
  }
}

// ---------------------------------------------------------------- manager

type Listener = () => void;

export class Persistence {
  data: AppData = emptyData();
  status: StorageStatus = { mode: 'starting', detail: 'Loading…' };
  private listeners = new Set<Listener>();
  private account: AccountStore | null = null;
  private accountTimer: ReturnType<typeof setTimeout> | null = null;
  private hasLocal = false;

  subscribe(l: Listener) { this.listeners.add(l); return () => this.listeners.delete(l); }
  private emit() { for (const l of this.listeners) l(); }

  /** Synchronous local load so the first frame already shows saved progress. */
  loadLocal() {
    this.hasLocal = localAvailable();
    const raw = this.hasLocal ? localGet(LOCAL_KEY) : null;
    if (raw) {
      try {
        const v = validateData(JSON.parse(raw));
        if (v.ok) this.data = v.data;
        else {
          backupLocal(JSON.parse(raw), 'unreadable local data set aside');
        }
      } catch { /* keep empty */ }
    }
    this.status = this.hasLocal
      ? { mode: 'local', detail: 'Saved in this browser only (localStorage). Use Export to keep a copy.' }
      : { mode: 'memory', detail: 'Browser storage is unavailable here (private window or blocked site data). Progress lasts only until this tab closes — export it to keep it.' };
  }

  /** Try to connect to the claude.ai per-user account store. */
  async connectAccount() {
    const claude = (globalThis as unknown as { claude?: ClaudeApi }).claude;
    if (!claude || typeof claude.use !== 'function') { this.emit(); return; }
    try {
      const [db, user] = await Promise.all([claude.use('db') as Promise<DbApi | null>, claude.use('user') as Promise<UserApi | null>]);
      if (!db || !user) { this.emit(); return; }
      const uid = await user.id();
      if (!uid) { this.emit(); return; }
      const store = new AccountStore(db, uid);
      const remote = await store.load();
      this.account = store;
      if (remote) {
        this.data = mergeData(this.data, remote);
      }
      this.status = { mode: 'account', detail: ACCOUNT_DETAIL };
      this.persistLocal();
      await store.save(this.data);
      this.status.lastSavedAccount = new Date().toISOString();
    } catch (e) {
      this.status = { mode: 'account-error', detail: `Could not reach account storage (${(e as Error).message}). Progress is being saved in this browser only for now.` };
    }
    this.emit();
  }

  private persistLocal() {
    if (!this.hasLocal) return;
    if (localSet(LOCAL_KEY, JSON.stringify(this.data))) this.status.lastSavedLocal = new Date().toISOString();
  }

  update(mutator: (d: AppData) => void) {
    const next = structuredClone(this.data);
    mutator(next);
    next.updatedAt = new Date().toISOString();
    this.data = next;
    this.persistLocal();
    this.scheduleAccountSave();
    this.emit();
  }

  replace(data: AppData) {
    this.data = { ...data, updatedAt: new Date().toISOString() };
    this.persistLocal();
    this.scheduleAccountSave();
    this.emit();
  }

  private scheduleAccountSave() {
    if (!this.account) return;
    if (this.accountTimer) clearTimeout(this.accountTimer);
    this.accountTimer = setTimeout(async () => {
      try {
        await this.account!.save(this.data);
        this.status = { ...this.status, mode: 'account', detail: ACCOUNT_DETAIL, lastSavedAccount: new Date().toISOString() };
      } catch (e) {
        this.status = { ...this.status, mode: 'account-error', detail: `Saving to account storage failed (${(e as Error).message}). Progress is still saved in this browser.` };
      }
      this.emit();
    }, 1500);
  }
}

export const persistence = new Persistence();
