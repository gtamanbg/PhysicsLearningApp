import type { CurriculumNode, Exercise, Lesson, MathUnit, Module, Track } from './types';
import { MODULES, PLANNED, ROUTES, TRACKS } from './curriculum';
import { LESSONS } from './lessons';
import { MATH_UNITS } from './math';

export { TRACKS, MODULES, ROUTES, PLANNED };
export { GLOSSARY, GLOSSARY_MAP } from './glossary';
export { FORMULAS } from './formulas';
export { SOURCES, SOURCE_MAP } from './sources';

export const NODES: CurriculumNode[] = [...LESSONS, ...MATH_UNITS, ...PLANNED];
export const NODE_MAP = new Map<string, CurriculumNode>(NODES.map((n) => [n.id, n]));
export const TRACK_MAP = new Map<string, Track>(TRACKS.map((t) => [t.id, t]));
export const MODULE_MAP = new Map<string, Module>(MODULES.map((m) => [m.id, m]));

export function getNode(id: string): CurriculumNode | undefined { return NODE_MAP.get(id); }
export function isDelivered(n: CurriculumNode | undefined): n is Lesson | MathUnit { return !!n && n.kind !== 'planned'; }
export function nodeTrack(n: CurriculumNode): string { return n.kind === 'math' ? 'math' : n.track; }

export function practiceOf(n: CurriculumNode): Exercise[] { return n.kind === 'planned' ? [] : n.practice; }

export function exerciseById(nodeId: string, exId: string): Exercise | undefined {
  const n = getNode(nodeId);
  if (!n || n.kind === 'planned') return undefined;
  return n.practice.find((e) => e.id === exId) ?? (n.kind === 'math' ? n.readiness.find((e) => e.id === exId) : undefined);
}

/** All math units a node needs (required prerequisites + lesson math box). */
export function mathNeeds(n: CurriculumNode): string[] {
  const ids = new Set<string>();
  for (const p of n.prerequisites.required) if (getNode(p)?.kind === 'math') ids.add(p);
  if (n.kind === 'lesson') for (const m of n.math) ids.add(m.unit);
  return [...ids];
}

/** Lessons and math units that list `id` as a prerequisite or as part of their maths box. */
export function dependents(id: string): CurriculumNode[] {
  return NODES.filter((n) => n.prerequisites.required.includes(id) || n.prerequisites.optional.includes(id) || (n.kind === 'lesson' && n.math.some((m) => m.unit === id)));
}

export const DELIVERED_LESSONS = LESSONS;
export const DELIVERED_MATH = MATH_UNITS;
