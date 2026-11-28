/**
 * Content schema. Curriculum content (lessons, math units, exercises,
 * glossary, formulas, sources) is plain typed data validated by
 * scripts/validate-content.ts. UI components only render it.
 *
 * Inline text markup (see src/lib/markup.tsx):
 *   $...$            inline TeX (KaTeX, trust disabled)
 *   **bold**  _em_   emphasis
 *   {g:term-id|text} glossary link     {l:node-id|text} lesson/math link
 * Everything else is escaped. Raw HTML is never rendered from content.
 */

export type TrackId = 'hs' | 'el' | 'col' | 'math';

/**
 * Content states, with explicit criteria (also documented in CURRICULUM.md):
 *  planned        – title, place in the map and prerequisites only; no lesson body.
 *  draft          – body written but not yet checked against the required-section
 *                   rules or its sources.
 *  source-checked – passes the automated structural validator, its numbers are
 *                   checked by independent unit-test fixtures, and its explanations
 *                   were written against the cited sources.
 *  learner-ready  – source-checked AND all interactive/visual components render and
 *                   pass the end-to-end tests. (Not the same as review by a
 *                   qualified human educator, which has NOT happened.)
 */
export type ContentStatus = 'planned' | 'draft' | 'source-checked' | 'learner-ready';

export interface SymbolDef {
  /** TeX for the symbol, e.g. "v" or "\\Delta x" */
  s: string;
  name: string;
  /** SI unit as TeX, e.g. "\\mathrm{m/s}" ; use "1" for dimensionless */
  unit: string;
}

export type EquationKind = 'definition' | 'law' | 'model' | 'approximation' | 'consequence' | 'identity';

export interface FigureRef {
  /** id of a registered figure component (src/ui/figures/registry.tsx) */
  fig: string;
  /** props passed to the figure */
  props?: Record<string, unknown>;
  caption: string;
  /** full text alternative describing what the figure shows */
  alt: string;
}

export type CalloutKind =
  | 'definition' | 'law' | 'approximation' | 'consequence' | 'analogy'
  | 'misconception' | 'safety' | 'note' | 'limits' | 'jurisdiction' | 'supervised';

export interface WorkedExample {
  title: string;
  /** 1. Situation in words */
  situation: string;
  /** 2. Known quantities (inline markup, usually TeX) */
  known: string[];
  unknown: string;
  /** 3. Chosen model and its assumptions */
  model: string;
  /** 4. Diagram (optional but encouraged) */
  diagram?: FigureRef;
  /** 5. Relevant relationships (TeX display strings) */
  relations: string[];
  /** 6. Symbolic rearrangement (TeX display strings) */
  rearrange?: string[];
  /** 7. Substitution with units (TeX) */
  substitute: string[];
  /** 8. Result (TeX) */
  result: string;
  /** 9. Interpretation */
  interpret: string;
  /** plausibility / dimensional / limiting-case check */
  check: string;
  commonMistakes?: string[];
  /** degree of learner independence: 'guided' examples are fully worked,
   *  'faded' examples leave the last steps as a prompt to try first */
  style?: 'guided' | 'faded';
}

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'eq'; tex: string; kind: EquationKind; symbols?: SymbolDef[]; conditions?: string; formula?: string }
  | { t: 'callout'; kind: CalloutKind; title: string; body: string[] }
  | { t: 'figure'; figure: FigureRef }
  | { t: 'interactive'; id: string; props?: Record<string, unknown>; intro?: string }
  | { t: 'example'; example: WorkedExample }
  | { t: 'derivation'; title: string; blocks: Block[] }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'external'; title: string; url: string; provider: string; note: string; license: string };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

// ---------------------------------------------------------------- exercises

/** Error categories the grader may suggest (never asserts) */
export type ErrorTag = 'model' | 'algebra' | 'unit' | 'arithmetic' | 'sign' | 'rounding' | 'inverted' | 'reading';

export interface Hints {
  /** 1. conceptual cue */
  concept: string;
  /** 2. help choosing a relationship */
  relation: string;
  /** 3. partially worked step */
  partial: string;
  /** 4. full solution */
  solution: string;
}

export interface NumericAnswerSpec {
  value: number;
  /** canonical unit string understood by the unit parser, '' for dimensionless */
  unit: string;
  /** relative tolerance (default 0.01 = 1 %) */
  relTol?: number;
  /** absolute tolerance in canonical SI of `unit` (default 0) */
  absTol?: number;
  /** if true a bare number without unit is rejected (default true when unit != '') */
  requireUnit?: boolean;
  /** conversion exercises: the answer must be expressed in exactly this unit
   *  (an equal quantity in another unit is returned as a format request, not marked wrong) */
  expressIn?: string;
}

/** Known wrong-answer signatures for an exercise ("this specific value means...") */
export interface Misconception {
  value: number;
  unit?: string;
  relTol?: number;
  tag: ErrorTag;
  message: string;
}

interface ExerciseBase {
  id: string;
  prompt: string;
  figure?: FigureRef;
  hints: Hints;
  /** skills exercised: 'math:<unit-id>' or 'phys:<concept>' */
  skills: string[];
  difficulty: 1 | 2 | 3;
  /** representation being practised */
  format?: 'conceptual' | 'numerical' | 'graph' | 'diagram' | 'prediction' | 'multi-step' | 'explanation';
}

export interface McqOption { id: string; text: string; correct: boolean; explain: string }

export interface McqExercise extends ExerciseBase { kind: 'mcq'; options: McqOption[]; multi?: boolean }

export interface NumericExercise extends ExerciseBase {
  kind: 'numeric';
  answer: NumericAnswerSpec;
  misconceptions?: Misconception[];
  /** label in front of the input, e.g. "I =" */
  label?: string;
}

export interface StepSpec {
  id: string;
  prompt: string;
  label?: string;
  answer: NumericAnswerSpec;
  misconceptions?: Misconception[];
  /** what an error at this step usually indicates */
  errorIfWrong: ErrorTag;
}

export interface MultiStepExercise extends ExerciseBase { kind: 'multistep'; steps: StepSpec[] }

export interface OpenExercise extends ExerciseBase {
  kind: 'open';
  /** criteria the learner checks their own answer against */
  rubric: string[];
  modelAnswer: string;
}

/** Parameterised exercise: generated deterministically from a seed. */
export interface ParamSpec { min: number; max: number; step: number }
export interface Generated {
  prompt: string;
  answer: NumericAnswerSpec;
  misconceptions?: Misconception[];
  hints: Hints;
  /** physical-validity assertion checked by the validator for every seed */
  valid: boolean;
}
export interface ParamExercise extends Omit<ExerciseBase, 'prompt' | 'hints'> {
  kind: 'param';
  /** static description used in lists / search */
  prompt: string;
  label?: string;
  params: Record<string, ParamSpec>;
  generate: (p: Record<string, number>) => Generated;
  hints: Hints; // generic hints, overridden by generated ones
}

export type Exercise = McqExercise | NumericExercise | MultiStepExercise | OpenExercise | ParamExercise;

// ---------------------------------------------------------------- lessons

export interface MathSkillNeed {
  /** short skill statement */
  skill: string;
  /** why this lesson needs it */
  why: string;
  /** math unit id */
  unit: string;
}

export interface Connection {
  id: string;
  relation: 'foundation' | 'application' | 'extension' | 'parallel' | 'enrichment';
  note: string;
}

export interface SourceCitation { source: string; locator: string; usedFor: string }

export interface Lesson {
  kind: 'lesson';
  id: string;
  /** content version: increment when exercises change meaningfully */
  version: number;
  track: Exclude<TrackId, 'math'>;
  module: string;
  title: string;
  bgTitle: string;
  status: ContentStatus;
  summary: string;
  minutes: number;
  objectives: string[];
  prerequisites: { required: string[]; optional: string[] };
  /** "Mathematics for this lesson" */
  math: MathSkillNeed[];
  opening: { question: string; body: string[] };
  sections: Section[];
  practice: Exercise[];
  review: { points: string[] };
  connections: Connection[];
  sources: SourceCitation[];
  glossary: string[];
  /** formula ids from the formula reference that this lesson introduces */
  formulas: string[];
  /** documented reason when fewer than 2 examples / 6 practice items */
  structureNote?: string;
  /** limits of scope / safety statement shown at end */
  scopeNote?: string;
}

export interface MathUnit {
  kind: 'math';
  id: string;
  version: number;
  module: string;
  title: string;
  bgTitle: string;
  status: ContentStatus;
  summary: string;
  minutes: number;
  objectives: string[];
  prerequisites: { required: string[]; optional: string[] };
  sections: Section[];
  practice: Exercise[];
  /** short readiness check (also used by skip-with-evidence) */
  readiness: Exercise[];
  usedBy: string[];
  sources: SourceCitation[];
  glossary: string[];
}

/** Planned item in the map: no body. */
export interface PlannedNode {
  kind: 'planned';
  id: string;
  track: TrackId;
  module: string;
  title: string;
  bgTitle?: string;
  status: 'planned';
  summary: string;
  prerequisites: { required: string[]; optional: string[] };
  optional?: boolean;
  /** e.g. 'calculus-extension', 'enrichment' */
  tags?: string[];
}

export type CurriculumNode = Lesson | MathUnit | PlannedNode;

export interface Module {
  id: string;
  track: TrackId;
  title: string;
  bgTitle: string;
  summary: string;
  /** ordered node ids */
  nodes: string[];
  optional?: boolean;
}

export interface Track {
  id: TrackId;
  title: string;
  bgTitle: string;
  letter: string;
  summary: string;
  scope: string[];
  /** math units that matter for the track as a whole */
  mathOverview: string[];
  modules: string[];
}

export interface Route {
  id: string;
  title: string;
  summary: string;
  /** ordered node ids (lessons and math units) */
  nodes: string[];
}

export interface GlossaryTerm {
  id: string;
  en: string;
  bg: string;
  /** optional alternative Bulgarian forms */
  bgAlt?: string[];
  def: string;
  symbol?: string;
  unit?: string;
  see?: string[];
  /** node ids where the term is taught */
  where?: string[];
}

export interface Formula {
  id: string;
  name: string;
  tex: string;
  symbols: SymbolDef[];
  validity: string;
  kind: EquationKind;
  where: string[];
}

export interface Source {
  id: string;
  title: string;
  author: string;
  edition?: string;
  url: string;
  accessed: string;
  license: string;
  /** honest verification status */
  verification: string;
  notes?: string;
}
