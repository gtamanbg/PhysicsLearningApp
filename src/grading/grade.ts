import type { ErrorTag, McqExercise, Misconception, NumericAnswerSpec, StepSpec } from '../content/types';
import { formatNumber, parseNumberPrefix } from './numbers';
import { describeDims, isDimless, parseUnit, sameDims } from './units';

/**
 * Numeric grading.
 *  - unit normalisation: the answer is converted to SI before comparison, so
 *    "7,2 MJ" and "2 kWh" are both accepted for 2 kWh;
 *  - tolerance: |given − expected| ≤ max(absTol, relTol·|expected|), relTol
 *    defaults to 1 % (the delivered exercises use 3-significant-figure data);
 *  - dimension check: an answer in an incompatible unit is marked wrong with an
 *    explanation of what that unit measures;
 *  - format problems (no number, unknown unit, missing unit) are NOT counted as
 *    wrong attempts: the learner is asked to correct the format.
 * Diagnoses are offered as possibilities ("this would happen if…"), never as
 * certainties, because a single final number rarely shows where an error arose.
 */

export type GradeStatus = 'correct' | 'incorrect' | 'invalid';

export interface Diagnosis { tag: ErrorTag; message: string; confidence: 'specific' | 'possible' }

export interface NumericGrade {
  status: GradeStatus;
  message: string;
  /** echo of how the input was read */
  interpretation?: string;
  diagnosis?: Diagnosis;
  valueSI?: number;
  expectedSI: number;
  expectedText: string;
}

export const DEFAULT_REL_TOL = 0.01;

export function expectedSI(spec: NumericAnswerSpec): { si: number; text: string } {
  const pu = parseUnit(spec.unit);
  if (!pu.ok) throw new Error(`Exercise has invalid unit "${spec.unit}": ${pu.error}`);
  return { si: spec.value * pu.unit.factor, text: `${formatNumber(spec.value, 3)}${spec.unit ? ' ' + spec.unit : ''}` };
}

function within(a: number, b: number, rel: number, abs: number): boolean {
  return Math.abs(a - b) <= Math.max(abs, rel * Math.abs(b)) + 1e-15;
}

export function gradeNumeric(input: string, spec: NumericAnswerSpec, misconceptions: Misconception[] = []): NumericGrade {
  const exp = expectedSI(spec);
  const expUnit = parseUnit(spec.unit);
  if (!expUnit.ok) throw new Error('invalid spec');
  const base = { expectedSI: exp.si, expectedText: exp.text };

  const pn = parseNumberPrefix(input);
  if (!pn.ok) return { ...base, status: 'invalid', message: pn.error };
  const { value, rest, interpretation } = pn.num;

  const pu = parseUnit(rest);
  if (!pu.ok) return { ...base, status: 'invalid', message: `${pu.error} Examples of accepted units: A, mA, V, kΩ, W, kWh, m/s, km/h, m/s^2, N, J.`, interpretation };

  const needUnit = spec.requireUnit ?? !isDimless(expUnit.unit.dims);
  if (!rest && needUnit) {
    return { ...base, status: 'invalid', message: `Add a unit to your number. This question asks for ${describeDims(expUnit.unit.dims)}.`, interpretation };
  }
  const unit = rest ? pu.unit : expUnit.unit; // bare number allowed only when no unit is required
  if (!sameDims(unit.dims, expUnit.unit.dims)) {
    return {
      ...base,
      status: 'incorrect',
      interpretation,
      message: `Your unit "${rest}" measures ${describeDims(unit.dims)}, but the question asks for ${describeDims(expUnit.unit.dims)}.`,
      diagnosis: { tag: 'unit', confidence: 'specific', message: 'The units are dimensionally incompatible. This usually means the wrong relationship was used, or the quantity being asked for was misidentified.' },
    };
  }

  const vSI = value * unit.factor;
  const rel = spec.relTol ?? DEFAULT_REL_TOL;
  const abs = (spec.absTol ?? 0) * expUnit.unit.factor;
  if (spec.expressIn) {
    const want = parseUnit(spec.expressIn);
    if (want.ok && Math.abs(unit.factor / want.unit.factor - 1) > 1e-9) {
      if (within(vSI, exp.si, rel, abs)) {
        return { ...base, status: 'invalid', valueSI: vSI, interpretation, message: `That is the same quantity, but this question asks you to express it in ${spec.expressIn}. Convert it and enter the number in ${spec.expressIn}.` };
      }
      return { ...base, status: 'invalid', valueSI: vSI, interpretation, message: `Please give the answer in ${spec.expressIn}.` };
    }
  }
  if (within(vSI, exp.si, rel, abs)) {
    const equiv = rest && rest !== spec.unit ? ` (${formatNumber(value, 4)} ${rest} = ${exp.text})` : '';
    return { ...base, status: 'correct', valueSI: vSI, interpretation, message: `Correct${equiv}.` };
  }
  return { ...base, status: 'incorrect', valueSI: vSI, interpretation, message: 'Not correct yet.', diagnosis: diagnose(vSI, exp.si, misconceptions, rel, spec.unit) };
}

/**
 * Suggest a possible cause for a wrong number. Exercise-specific
 * misconception signatures are checked first (these are authored, so they
 * are "specific"), then generic patterns, which are only "possible".
 */
export function diagnose(vSI: number, eSI: number, misconceptions: Misconception[], rel = DEFAULT_REL_TOL, defaultUnit = ''): Diagnosis | undefined {
  for (const m of misconceptions) {
    // a misconception value without its own unit is expressed in the answer's unit
    const pu = parseUnit(m.unit ?? defaultUnit);
    const mSI = pu.ok ? m.value * pu.unit.factor : m.value;
    if (within(vSI, mSI, m.relTol ?? rel, 0)) return { tag: m.tag, message: m.message, confidence: 'specific' };
  }
  if (eSI !== 0 && within(vSI, -eSI, rel, 0)) {
    return { tag: 'sign', confidence: 'possible', message: 'Your answer has the right size but the opposite sign. Check the chosen positive direction and the signs of the quantities you substituted.' };
  }
  if (eSI !== 0 && vSI !== 0) {
    const ratio = vSI / eSI;
    const conv: [number, string][] = [[3.6, 'm/s ↔ km/h (factor 3.6)'], [60, 'minutes ↔ seconds or hours ↔ minutes (factor 60)'], [3600, 'hours ↔ seconds (factor 3600)'], [1000, 'a kilo- or milli- prefix (factor 1000)'], [1e6, 'a mega- or micro- prefix, or mm² ↔ m² (factor 10⁶)'], [100, 'a centi- prefix or a percentage (factor 100)']];
    for (const [f, label] of conv) {
      if (within(ratio, f, rel * 2, 0) || within(ratio, 1 / f, rel * 2, 0)) {
        return { tag: 'unit', confidence: 'possible', message: `Your number differs from the expected value by a factor of ${formatNumber(f, 4)}. That pattern often comes from a unit conversion involving ${label}. Check each conversion.` };
      }
    }
    const lg = Math.log10(Math.abs(ratio));
    if (Math.abs(lg - Math.round(lg)) < 0.004 && Math.round(lg) !== 0 && ratio > 0) {
      return { tag: 'unit', confidence: 'possible', message: `Your number is off by a factor of 10^${Math.round(lg)}. This is often a prefix or powers-of-ten slip.` };
    }
    if (within(vSI, eSI, Math.max(0.05, rel * 4), 0)) {
      return { tag: 'rounding', confidence: 'possible', message: 'You are close (within about 5 %). Check whether you rounded an intermediate value too early, or used a slightly different constant.' };
    }
  }
  return { tag: 'model', confidence: 'possible', message: 'The final number alone does not show where the difference arose. Compare your reasoning with the next hint: first the model, then the rearrangement, then the arithmetic.' };
}

// --------------------------------------------------------------- multi-step

export interface StepGrade { stepId: string; grade: NumericGrade }
export interface MultiStepGrade {
  status: GradeStatus;
  steps: StepGrade[];
  /** first step where the submitted work diverges */
  firstWrong?: { stepId: string; tag: ErrorTag; message: string };
}

const STEP_MEANING: Record<ErrorTag, string> = {
  model: 'This step chooses the physical model or relationship, so the divergence points to a modelling choice rather than arithmetic.',
  algebra: 'This step is the rearrangement, so the divergence points to an algebra (rearranging) error.',
  unit: 'This step is a unit conversion, so the divergence points to a conversion error.',
  arithmetic: 'This step is a calculation with values already chosen, so the divergence points to an arithmetic slip.',
  sign: 'This step fixes directions and signs, so the divergence points to a sign error.',
  rounding: 'This step is rounding, so the divergence points to rounding.',
  inverted: 'This step forms a ratio; the divergence suggests it may have been inverted.',
  reading: 'This step reads a value from a graph or diagram, so the divergence points to a reading error.',
};

export function gradeSteps(inputs: Record<string, string>, steps: StepSpec[]): MultiStepGrade {
  const out: StepGrade[] = steps.map((s) => ({ stepId: s.id, grade: gradeNumeric(inputs[s.id] ?? '', s.answer, s.misconceptions) }));
  if (out.some((g) => g.grade.status === 'invalid')) return { status: 'invalid', steps: out };
  const idx = out.findIndex((g) => g.grade.status !== 'correct');
  if (idx < 0) return { status: 'correct', steps: out };
  const s = steps[idx];
  return {
    status: 'incorrect',
    steps: out,
    firstWrong: { stepId: s.id, tag: out[idx].grade.diagnosis?.confidence === 'specific' ? out[idx].grade.diagnosis!.tag : s.errorIfWrong, message: `The first step that differs is “${s.prompt}”. ${STEP_MEANING[s.errorIfWrong]}` },
  };
}

// --------------------------------------------------------------- mcq

export interface McqGrade { status: GradeStatus; correct: boolean; explanations: { id: string; text: string; correct: boolean; chosen: boolean }[] }

export function gradeMcq(ex: McqExercise, chosen: string[]): McqGrade {
  if (chosen.length === 0) return { status: 'invalid', correct: false, explanations: [] };
  const correctIds = ex.options.filter((o) => o.correct).map((o) => o.id).sort();
  const ok = correctIds.length === chosen.length && [...chosen].sort().every((c, i) => c === correctIds[i]);
  return {
    status: ok ? 'correct' : 'incorrect',
    correct: ok,
    explanations: ex.options.map((o) => ({ id: o.id, text: o.explain, correct: o.correct, chosen: chosen.includes(o.id) })),
  };
}
