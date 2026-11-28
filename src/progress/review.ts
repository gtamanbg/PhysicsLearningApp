import type { AppData, ReviewState } from './types';

/**
 * Spaced review (a simple Leitner schedule).
 *  - When a node first becomes provisionally mastered it enters box 0, due in 1 day.
 *  - A review round for a node asks 2 of its practice items (parameterised
 *    items get fresh numbers). Passing = every review item correct without hints.
 *  - Pass: move up one box; the next review is due after INTERVALS[box] days.
 *  - Fail: back to box 0, due again in 1 day.
 *  - Review sessions mix items from several due nodes (interleaving).
 */
export const INTERVALS_DAYS = [1, 3, 7, 16, 35, 80];

const DAY = 86_400_000;

export function addDays(iso: string | Date, days: number): string {
  return new Date(new Date(iso).getTime() + days * DAY).toISOString();
}

export function enterSchedule(now: Date): ReviewState {
  return { box: 0, due: addDays(now, INTERVALS_DAYS[0]), history: [] };
}

export function applyReview(state: ReviewState, passed: boolean, now: Date): ReviewState {
  const box = passed ? Math.min(state.box + 1, INTERVALS_DAYS.length - 1) : 0;
  return {
    box,
    due: addDays(now, passed ? INTERVALS_DAYS[box] : INTERVALS_DAYS[0]),
    last: now.toISOString(),
    history: [...state.history, { ts: now.toISOString(), passed }].slice(-30),
  };
}

export function dueNodes(data: AppData, now = new Date()): string[] {
  return Object.entries(data.reviews)
    .filter(([, r]) => new Date(r.due) <= now)
    .sort((a, b) => a[1].due.localeCompare(b[1].due))
    .map(([id]) => id);
}

export function describeSchedule(r: ReviewState | undefined): string {
  if (!r) return 'Not scheduled: reviews start once the lesson is provisionally mastered.';
  const d = new Date(r.due);
  return `Box ${r.box + 1} of ${INTERVALS_DAYS.length}; next review ${d.toLocaleDateString('en-GB')} (interval ${INTERVALS_DAYS[r.box]} day${INTERVALS_DAYS[r.box] === 1 ? '' : 's'}).`;
}
