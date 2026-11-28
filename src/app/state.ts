import { useEffect, useState } from 'preact/hooks';
import { persistence } from '../storage/persistence';
import type { AppData, Attempt, Difficulty, Prefs } from '../progress/types';
import { evidence, type NodeEvidence } from '../progress/mastery';
import { enterSchedule, applyReview } from '../progress/review';
import { getNode } from '../content';
import type { ErrorTag } from '../content/types';

export function uid(prefix = ''): string {
  const c = globalThis.crypto as Crypto | undefined;
  const id = c?.randomUUID ? c.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return prefix + id;
}

export function useData(): AppData {
  const [, setTick] = useState(0);
  useEffect(() => persistence.subscribe(() => setTick((t) => t + 1)), []);
  return persistence.data;
}

export function useStorageStatus() {
  useData();
  return persistence.status;
}

export function nodeEvidence(data: AppData, id: string, now = new Date()): NodeEvidence {
  const n = getNode(id);
  if (!n || n.kind === 'planned') return { status: 'unseen', attempted: 0, independent: 0, hintedOnly: 0, revealedOnly: 0, total: 0, needed: 0, reason: 'Planned content — not yet written.' };
  const readiness = n.kind === 'math' && !!data.math[id]?.readinessPassed;
  return evidence(data, id, n.practice, now, readiness);
}

// ---------------------------------------------------------------- actions

export const actions = {
  visit(node: string, section?: string) {
    persistence.update((d) => {
      const now = new Date().toISOString();
      const v = d.visits[node];
      d.visits[node] = v ? { ...v, last: now, count: section ? v.count : v.count + 1, lastSection: section ?? v.lastSection } : { first: now, last: now, count: 1, lastSection: section };
    });
  },

  recordAttempt(a: Omit<Attempt, 'id' | 'ts'>, autoDifficulty?: { tag: ErrorTag; message: string }) {
    persistence.update((d) => {
      const before = nodeEvidence(d, a.node).status;
      const att: Attempt = { ...a, id: uid('a-'), ts: new Date().toISOString(), response: a.response.slice(0, 300) };
      d.attempts.push(att);
      const after = nodeEvidence(d, a.node).status;
      if ((after === 'mastered' || after === 'due') && before !== 'mastered' && before !== 'due' && !d.reviews[a.node]) {
        d.reviews[a.node] = enterSchedule(new Date());
      }
      if (autoDifficulty && !a.correct) {
        const exists = d.difficulties.some((x) => x.auto && x.ex === a.ex && x.tag === autoDifficulty.tag && !x.resolved);
        if (!exists) d.difficulties.push({ id: uid('d-'), created: att.ts, node: a.node, ex: a.ex, tag: autoDifficulty.tag, text: autoDifficulty.message, auto: true });
      }
    });
  },

  completeReview(node: string, passed: boolean) {
    persistence.update((d) => {
      const cur = d.reviews[node] ?? enterSchedule(new Date());
      d.reviews[node] = applyReview(cur, passed, new Date());
    });
  },

  setReturnTo(node: string, section: string, label: string) {
    persistence.update((d) => { d.returnTo = { node, section, label, ts: new Date().toISOString() }; });
  },
  clearReturnTo() { persistence.update((d) => { delete d.returnTo; }); },

  toggleBookmark(key: string) {
    persistence.update((d) => { d.bookmarks = d.bookmarks.includes(key) ? d.bookmarks.filter((b) => b !== key) : [...d.bookmarks, key]; });
  },
  setNote(node: string, text: string) {
    persistence.update((d) => {
      if (!text.trim()) delete d.notes[node];
      else d.notes[node] = { text, updated: new Date().toISOString() };
    });
  },
  addDifficulty(text: string, node?: string) {
    persistence.update((d) => { d.difficulties.push({ id: uid('d-'), created: new Date().toISOString(), text, node, auto: false } as Difficulty); });
  },
  resolveDifficulty(id: string, resolved: boolean) {
    persistence.update((d) => { const x = d.difficulties.find((y) => y.id === id); if (x) x.resolved = resolved ? new Date().toISOString() : undefined; });
  },
  deleteDifficulty(id: string) {
    persistence.update((d) => { d.difficulties = d.difficulties.filter((y) => y.id !== id); });
  },
  setPref<K extends keyof Prefs>(k: K, v: Prefs[K]) {
    persistence.update((d) => { d.prefs[k] = v; });
  },
  demote(node: string, on: boolean) {
    persistence.update((d) => { if (on) d.demoted[node] = new Date().toISOString(); else delete d.demoted[node]; });
  },
  readinessResult(node: string, score: number, total: number, passed: boolean) {
    persistence.update((d) => {
      const now = new Date().toISOString();
      d.math[node] = { ...d.math[node], readinessScore: `${score}/${total}`, ...(passed ? { readinessPassed: now } : {}) };
      d.readinessChecks[node] = { ts: now, score, total };
      if (passed && !d.reviews[node]) d.reviews[node] = enterSchedule(new Date());
    });
  },
  groupReadiness(key: string, score: number, total: number) {
    persistence.update((d) => { d.readinessChecks[key] = { ts: new Date().toISOString(), score, total }; });
  },
  skipMathWithWarning(node: string) {
    persistence.update((d) => { d.math[node] = { ...d.math[node], skippedWithWarning: new Date().toISOString() }; });
  },
  ackPrereq(node: string) {
    persistence.update((d) => { d.prereqAck[node] = new Date().toISOString(); });
  },
  setSeed(key: string, seed: number) {
    persistence.update((d) => { d.seeds[key] = seed; });
  },
  saveDiagnostic(results: Record<string, 'correct' | 'incorrect' | 'dontknow'>) {
    persistence.update((d) => { d.diagnostic = { ts: new Date().toISOString(), results }; });
  },
  setSyllabus(items: AppData['syllabus']) {
    persistence.update((d) => { d.syllabus = items; });
  },
};
