import type { Exercise } from '../content/types';
import type { AppData, Attempt } from './types';

/**
 * Transparent, rule-based progression. These rules are shown to the learner
 * on the "How progress works" page; change them here and there together.
 *
 *  unseen                 – never opened, no attempts.
 *  learning               – opened, or fewer than min(4, n) different practice
 *                           items attempted (n = number of practice items).
 *  practiced              – at least min(4, n) different practice items attempted.
 *  provisionally mastered – at least ceil(0.7·n) different items answered
 *                           correctly INDEPENDENTLY (no hint, no revealed
 *                           solution), in learning, assessment or review mode,
 *                           including at least one numerical/multi-step item
 *                           when the node has one. Math units also reach it by
 *                           passing their readiness check (≥ 80 % independent).
 *  due for review         – provisionally mastered and its review date has passed.
 *
 *  Opening a page, reading hints, or revealing a solution never counts as
 *  mastery evidence. Hinted correct answers count as "practiced" evidence only.
 *  The learner may demote a node ("treat as not mastered"); they cannot
 *  self-promote one.
 */

export type NodeStatus = 'unseen' | 'learning' | 'practiced' | 'mastered' | 'due';

export const STATUS_LABEL: Record<NodeStatus, string> = {
  unseen: 'Unseen',
  learning: 'Learning',
  practiced: 'Practised',
  mastered: 'Provisionally mastered',
  due: 'Due for review',
};

export interface NodeEvidence {
  status: NodeStatus;
  attempted: number;
  independent: number;
  hintedOnly: number;
  revealedOnly: number;
  total: number;
  needed: number;
  reason: string;
}

const NUMERIC_KINDS = new Set(['numeric', 'multistep', 'param']);

export function attemptsFor(data: AppData, node: string): Attempt[] {
  return data.attempts.filter((a) => a.node === node && a.mode !== 'diagnostic');
}

export function evidence(data: AppData, node: string, practice: Exercise[], now = new Date(), readinessPassed = false): NodeEvidence {
  const atts = attemptsFor(data, node).filter((a) => a.mode !== 'readiness');
  const ids = new Set(practice.map((e) => e.id));
  const byEx = new Map<string, Attempt[]>();
  for (const a of atts) if (ids.has(a.ex)) byEx.set(a.ex, [...(byEx.get(a.ex) ?? []), a]);
  const n = practice.length;
  const attempted = byEx.size;
  let independent = 0, hintedOnly = 0, revealedOnly = 0;
  let numericIndependent = false;
  for (const [ex, list] of byEx) {
    if (list.some((a) => a.correct && a.support === 'independent')) {
      independent++;
      const kind = practice.find((p) => p.id === ex)?.kind;
      if (kind && NUMERIC_KINDS.has(kind)) numericIndependent = true;
    } else if (list.some((a) => a.correct && a.support === 'hinted')) hintedOnly++;
    else if (list.some((a) => a.support === 'revealed')) revealedOnly++;
  }
  const hasNumeric = practice.some((p) => NUMERIC_KINDS.has(p.kind));
  const needed = Math.ceil(0.7 * n);
  const minPractice = Math.min(4, n);
  const visited = !!data.visits[node];
  const demoted = !!data.demoted[node];

  let status: NodeStatus = 'unseen';
  let reason = 'Not opened yet.';
  const practiceMastery = independent >= needed && (!hasNumeric || numericIndependent);
  if (!demoted && (practiceMastery || readinessPassed)) {
    status = 'mastered';
    reason = readinessPassed && !practiceMastery
      ? 'Readiness check passed (at least 80 % answered independently).'
      : `${independent} of ${n} practice items answered correctly without hints (needed ${needed}${hasNumeric ? ', including a numerical one' : ''}).`;
    const rv = data.reviews[node];
    if (rv && new Date(rv.due) <= now) {
      status = 'due';
      reason = `Review was due on ${new Date(rv.due).toLocaleDateString('en-GB')}. Reviewing keeps the spacing schedule going.`;
    }
  } else if (attempted >= minPractice) {
    status = 'practiced';
    reason = `${attempted} items attempted; ${independent} correct without hints. ${needed} independent correct answers${hasNumeric ? ' (including a numerical one)' : ''} are needed for provisional mastery.`;
  } else if (visited || attempted > 0) {
    status = 'learning';
    reason = `${attempted} of ${minPractice} practice items attempted so far.`;
  }
  if (demoted && status !== 'unseen') reason += ' (You chose to treat this as not mastered.)';
  return { status, attempted, independent, hintedOnly, revealedOnly, total: n, needed, reason };
}

/** Readiness check score from one run of attempts (mode 'readiness'). */
export function readinessScore(runAttempts: Attempt[], total: number) {
  const ind = runAttempts.filter((a) => a.correct && a.support === 'independent').length;
  return { score: ind, total, passed: total > 0 && ind / total >= 0.8 };
}
