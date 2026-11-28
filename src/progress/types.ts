import type { ErrorTag } from '../content/types';

export const DATA_SCHEMA = 'physics-learning-app/progress';
export const DATA_VERSION = 1;

export type Support = 'independent' | 'hinted' | 'revealed';
export type AttemptMode = 'learn' | 'assess' | 'review' | 'readiness' | 'diagnostic';

export interface Attempt {
  id: string;
  ts: string;
  /** node (lesson / math unit) id */
  node: string;
  /** exercise id */
  ex: string;
  /** content version of the node at attempt time */
  cv: number;
  seed?: number;
  mode: AttemptMode;
  correct: boolean;
  support: Support;
  hintLevel: number;
  /** learner's raw response (truncated) */
  response: string;
  tag?: ErrorTag;
  confidence?: 1 | 2 | 3;
  /** "I do not know" (diagnostic only) */
  dontKnow?: boolean;
}

export interface Visit { first: string; last: string; count: number; lastSection?: string }

export interface ReviewState { box: number; due: string; last?: string; history: { ts: string; passed: boolean }[] }

export interface Difficulty {
  id: string;
  created: string;
  node?: string;
  ex?: string;
  text: string;
  tag?: ErrorTag;
  auto: boolean;
  resolved?: string;
}

export interface SyllabusItem { id: string; code: string; title: string; notes: string; links: string[] }

export interface Prefs {
  mode: 'learn' | 'assess';
  reducedMotion: 'system' | 'on' | 'off';
  decimalComma: boolean;
  route: string;
  theme: 'system' | 'light' | 'dark';
  textSize: 'normal' | 'large';
}

export interface AppData {
  schema: typeof DATA_SCHEMA;
  version: number;
  createdAt: string;
  updatedAt: string;
  prefs: Prefs;
  visits: Record<string, Visit>;
  attempts: Attempt[];
  /** math readiness evidence and explicit learner choices */
  math: Record<string, { readinessPassed?: string; readinessScore?: string; skippedWithWarning?: string; selfDeclared?: string }>;
  /** learner override: "treat as not mastered" */
  demoted: Record<string, string>;
  reviews: Record<string, ReviewState>;
  bookmarks: string[];
  notes: Record<string, { text: string; updated: string }>;
  difficulties: Difficulty[];
  returnTo?: { node: string; section: string; label: string; ts: string };
  diagnostic?: { ts: string; results: Record<string, 'correct' | 'incorrect' | 'dontknow'> };
  readinessChecks: Record<string, { ts: string; score: number; total: number }>;
  syllabus: SyllabusItem[];
  /** seeds currently shown for parameterised exercises, so a reload shows the same numbers */
  seeds: Record<string, number>;
  /** dismissed prerequisite warnings: node -> ts */
  prereqAck: Record<string, string>;
}

export function emptyData(now = new Date().toISOString()): AppData {
  return {
    schema: DATA_SCHEMA,
    version: DATA_VERSION,
    createdAt: now,
    updatedAt: now,
    prefs: { mode: 'learn', reducedMotion: 'system', decimalComma: false, route: 'route-school', theme: 'system', textSize: 'normal' },
    visits: {},
    attempts: [],
    math: {},
    demoted: {},
    reviews: {},
    bookmarks: [],
    notes: {},
    difficulties: [],
    readinessChecks: {},
    syllabus: [],
    seeds: {},
    prereqAck: {},
  };
}
