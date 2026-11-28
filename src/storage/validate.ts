import { DATA_SCHEMA, DATA_VERSION, emptyData, type AppData, type Attempt } from '../progress/types';

/**
 * Validation, migration and merging of learning data. Used for imports, for
 * data loaded from browser storage and for data loaded from the account store,
 * so a corrupted or foreign object is never applied blindly.
 */

export const EXPORT_KIND = 'physics-learning-app/export';

export interface ExportFile {
  kind: typeof EXPORT_KIND;
  exportVersion: 1;
  exportedAt: string;
  data: AppData;
}

export type ValidationResult = { ok: true; data: AppData; warnings: string[] } | { ok: false; errors: string[] };

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const isStr = (x: unknown): x is string => typeof x === 'string';
const isIso = (x: unknown) => isStr(x) && !Number.isNaN(Date.parse(x));

/** Migrations from older data versions, keyed by source version. */
const MIGRATIONS: Record<number, (d: Record<string, unknown>) => Record<string, unknown>> = {
  // 1 -> 2 will go here when the data model changes; never delete old ones.
};

function validAttempt(a: unknown): a is Attempt {
  return isObj(a) && isStr(a.id) && isIso(a.ts) && isStr(a.node) && isStr(a.ex) && typeof a.correct === 'boolean'
    && ['independent', 'hinted', 'revealed'].includes(a.support as string)
    && ['learn', 'assess', 'review', 'readiness', 'diagnostic'].includes(a.mode as string);
}

export function validateData(raw: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!isObj(raw)) return { ok: false, errors: ['The data is not a JSON object.'] };
  if (raw.schema !== DATA_SCHEMA) return { ok: false, errors: [`Unknown data format (expected schema "${DATA_SCHEMA}").`] };
  let version = typeof raw.version === 'number' ? raw.version : NaN;
  if (!Number.isInteger(version)) return { ok: false, errors: ['Missing data version.'] };
  if (version > DATA_VERSION) return { ok: false, errors: [`This file was made by a newer version of the app (data version ${version}; this app understands up to ${DATA_VERSION}).`] };
  let d: Record<string, unknown> = raw;
  while (version < DATA_VERSION) {
    const m = MIGRATIONS[version];
    if (!m) return { ok: false, errors: [`No migration from data version ${version}.`] };
    d = m(d);
    version++;
    warnings.push(`Migrated data from version ${version - 1} to ${version}.`);
  }

  const base = emptyData();
  const out: AppData = { ...base };
  out.createdAt = isIso(d.createdAt) ? (d.createdAt as string) : base.createdAt;
  out.updatedAt = isIso(d.updatedAt) ? (d.updatedAt as string) : base.updatedAt;
  out.prefs = { ...base.prefs, ...(isObj(d.prefs) ? (d.prefs as object) : {}) } as AppData['prefs'];

  if (!Array.isArray(d.attempts)) errors.push('"attempts" must be a list.');
  else {
    const good = d.attempts.filter(validAttempt);
    if (good.length < d.attempts.length) warnings.push(`${d.attempts.length - good.length} malformed attempt record(s) were skipped.`);
    out.attempts = good.map((a) => ({ ...a, response: String(a.response ?? '').slice(0, 300), hintLevel: Number(a.hintLevel) || 0, cv: Number(a.cv) || 1 }));
  }
  const recs: (keyof AppData)[] = ['visits', 'math', 'demoted', 'reviews', 'notes', 'readinessChecks', 'seeds', 'prereqAck'];
  for (const k of recs) {
    const v = d[k];
    if (v === undefined) continue;
    if (!isObj(v)) errors.push(`"${k}" must be an object.`);
    else (out as unknown as Record<string, unknown>)[k] = v;
  }
  for (const k of ['bookmarks', 'difficulties', 'syllabus'] as const) {
    const v = d[k];
    if (v === undefined) continue;
    if (!Array.isArray(v)) errors.push(`"${k}" must be a list.`);
    else (out as unknown as Record<string, unknown>)[k] = v;
  }
  if (d.bookmarks && Array.isArray(d.bookmarks)) out.bookmarks = (d.bookmarks as unknown[]).filter(isStr);
  if (isObj(d.returnTo)) out.returnTo = d.returnTo as AppData['returnTo'];
  if (isObj(d.diagnostic)) out.diagnostic = d.diagnostic as AppData['diagnostic'];
  // notes: ensure text strings
  for (const [k, n] of Object.entries(out.notes)) if (!isObj(n) || !isStr((n as Record<string, unknown>).text)) delete out.notes[k];
  for (const [k, r] of Object.entries(out.reviews)) if (!isObj(r) || !isIso((r as Record<string, unknown>).due)) delete out.reviews[k];
  if (errors.length) return { ok: false, errors };
  return { ok: true, data: out, warnings };
}

export function parseImport(text: string): ValidationResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, errors: ['The file is not valid JSON.'] };
  }
  if (isObj(raw) && raw.kind === EXPORT_KIND) {
    if (raw.exportVersion !== 1) return { ok: false, errors: [`Unsupported export version ${String(raw.exportVersion)}.`] };
    return validateData(raw.data);
  }
  // also accept a bare data object
  return validateData(raw);
}

export function makeExport(data: AppData, now = new Date()): ExportFile {
  return { kind: EXPORT_KIND, exportVersion: 1, exportedAt: now.toISOString(), data };
}

/**
 * Merge two data sets without losing learning history:
 *  - attempts: union by id (never dropped);
 *  - visits: earliest first visit, latest last visit, larger count;
 *  - notes: newer `updated` wins per node;
 *  - difficulties, syllabus items: union by id;
 *  - bookmarks: union;
 *  - reviews, math evidence, prefs and remaining fields: from the more
 *    recently updated data set.
 */
export function mergeData(a: AppData, b: AppData): AppData {
  const [older, newer] = a.updatedAt <= b.updatedAt ? [a, b] : [b, a];
  const attempts = new Map<string, Attempt>();
  for (const x of [...older.attempts, ...newer.attempts]) attempts.set(x.id, x);
  const visits: AppData['visits'] = { ...older.visits };
  for (const [k, v] of Object.entries(newer.visits)) {
    const o = visits[k];
    visits[k] = o ? { first: o.first < v.first ? o.first : v.first, last: o.last > v.last ? o.last : v.last, count: Math.max(o.count, v.count), lastSection: o.last > v.last ? o.lastSection : v.lastSection } : v;
  }
  const notes: AppData['notes'] = { ...older.notes };
  for (const [k, v] of Object.entries(newer.notes)) if (!notes[k] || notes[k].updated < v.updated) notes[k] = v;
  const unionById = <T extends { id: string }>(x: T[], y: T[]) => { const m = new Map<string, T>(); for (const i of [...x, ...y]) m.set(i.id, i); return [...m.values()]; };
  return {
    ...older,
    ...newer,
    createdAt: older.createdAt < newer.createdAt ? older.createdAt : newer.createdAt,
    attempts: [...attempts.values()].sort((p, q) => p.ts.localeCompare(q.ts)),
    visits,
    notes,
    difficulties: unionById(older.difficulties, newer.difficulties),
    syllabus: unionById(older.syllabus, newer.syllabus),
    bookmarks: [...new Set([...older.bookmarks, ...newer.bookmarks])],
    math: { ...older.math, ...newer.math },
    readinessChecks: { ...older.readinessChecks, ...newer.readinessChecks },
  };
}

export function summarize(d: AppData) {
  const nodes = new Set(d.attempts.map((a) => a.node));
  return {
    attempts: d.attempts.length,
    nodesWithAttempts: nodes.size,
    visited: Object.keys(d.visits).length,
    notes: Object.keys(d.notes).length,
    bookmarks: d.bookmarks.length,
    difficulties: d.difficulties.length,
    reviews: Object.keys(d.reviews).length,
    createdAt: d.createdAt,
    updatedAt: d.updatedAt,
  };
}
