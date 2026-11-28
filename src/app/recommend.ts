import { ROUTES, getNode, isDelivered } from '../content';
import type { AppData } from '../progress/types';
import { dueNodes } from '../progress/review';
import { nodeEvidence } from './state';
import { prereqSatisfied } from '../ui/components/NodeParts';

/**
 * Transparent rule-based recommendations (shown with their reasons).
 *  R1 Next on route: the first delivered item on your chosen route that is
 *     not provisionally mastered (math units you chose to skip count as done).
 *  R2 Before it: any of its required prerequisites without evidence.
 *  R3 Continue: the most recently opened lesson or unit that is not mastered.
 *  R4 Reviews: items whose review date has passed, oldest first.
 *  You can always ignore a recommendation and open anything from the map.
 */

export interface Rec { node: string; reason: string }

export function nextOnRoute(data: AppData, routeId: string): { next?: Rec; before: Rec[] } {
  const route = ROUTES.find((r) => r.id === routeId) ?? ROUTES[0];
  for (const id of route.nodes) {
    const n = getNode(id);
    if (!isDelivered(n)) continue;
    const st = nodeEvidence(data, id).status;
    if (st === 'mastered' || st === 'due') continue;
    if (n.kind === 'math' && (data.math[id]?.skippedWithWarning || data.math[id]?.selfDeclared)) continue;
    const before = n.prerequisites.required.filter((p) => isDelivered(getNode(p)) && !prereqSatisfied(data, p))
      .map((p) => ({ node: p, reason: `Required background for “${n.title}” with no evidence yet.` }));
    return { next: { node: id, reason: `Rule R1: the first item on “${route.title}” that is not yet provisionally mastered (${nodeEvidence(data, id).reason})` }, before };
  }
  return { before: [] };
}

export function continueWhere(data: AppData): Rec | undefined {
  const visited = Object.entries(data.visits).sort((a, b) => b[1].last.localeCompare(a[1].last));
  for (const [id] of visited) {
    const n = getNode(id);
    if (!isDelivered(n)) continue;
    const st = nodeEvidence(data, id).status;
    if (st !== 'mastered' && st !== 'due') return { node: id, reason: 'Rule R3: the most recently opened item that is not yet mastered.' };
  }
  return undefined;
}

export function attentionPrereqs(data: AppData): Rec[] {
  const out = new Map<string, string>();
  for (const id of Object.keys(data.visits)) {
    const n = getNode(id);
    if (!isDelivered(n)) continue;
    const st = nodeEvidence(data, id).status;
    if (st !== 'learning' && st !== 'practiced') continue;
    for (const p of n.prerequisites.required) if (isDelivered(getNode(p)) && !prereqSatisfied(data, p)) out.set(p, `Required by “${n.title}”, which you are working on.`);
  }
  return [...out].map(([node, reason]) => ({ node, reason }));
}

export function reviewsDue(data: AppData, now = new Date()): Rec[] {
  return dueNodes(data, now).map((id) => ({ node: id, reason: `Rule R4: review date ${new Date(data.reviews[id].due).toLocaleDateString('en-GB')} has passed.` }));
}
