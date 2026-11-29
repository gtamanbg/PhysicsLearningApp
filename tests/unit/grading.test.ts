import { describe, expect, it } from 'vitest';
import { parseNumberPrefix, parseNumberOnly } from '../../src/grading/numbers';
import { parseUnit, sameDims } from '../../src/grading/units';
import { gradeMcq, gradeNumeric, gradeSteps } from '../../src/grading/grade';
import type { McqExercise, StepSpec } from '../../src/content/types';

const num = (s: string) => { const r = parseNumberPrefix(s); if (!r.ok) throw new Error(r.error); return r.num; };

describe('number parsing (decimal comma and point)', () => {
  it('accepts a decimal comma and a decimal point equally', () => {
    expect(num('2,5').value).toBe(2.5);
    expect(num('2.5').value).toBe(2.5);
    expect(num('2,5 A').rest).toBe('A');
  });
  it('always reads a single comma as decimal and says so', () => {
    const n = num('1,234');
    expect(n.value).toBeCloseTo(1.234, 12);
    expect(n.interpretation).toContain('comma = decimal separator');
  });
  it('rejects mixed or repeated separators as ambiguous', () => {
    expect(parseNumberPrefix('1.234,5').ok).toBe(false);
    expect(parseNumberPrefix('1,234,5').ok).toBe(false);
    expect(parseNumberPrefix('1,234.5').ok).toBe(false);
  });
  it('accepts space-grouped thousands only in groups of three', () => {
    expect(num('7 200 000 J').value).toBe(7200000);
    expect(num('1 234,5').value).toBeCloseTo(1234.5, 9);
    expect(num('7 200 J').value).toBe(7200); // no-break space
  });
  it('accepts scientific notation in several spellings', () => {
    expect(num('3e8').value).toBe(3e8);
    expect(num('3E8 m/s').value).toBe(3e8);
    expect(num('3×10^8').value).toBeCloseTo(3e8, 0);
    expect(num('3*10^-3').value).toBeCloseTo(3e-3, 15);
    expect(num('1,6×10^-19 C').value).toBeCloseTo(1.6e-19, 30);
    expect(num('3×10⁸').value).toBeCloseTo(3e8, 0);
  });
  it('reads Unicode minus signs', () => {
    expect(num('−5').value).toBe(-5);
    expect(num('-0,25').value).toBe(-0.25);
  });
  it('rejects empty and non-numeric input with a message', () => {
    expect(parseNumberPrefix('').ok).toBe(false);
    expect(parseNumberPrefix('abc').ok).toBe(false);
    expect(parseNumberOnly('5 m').ok).toBe(false);
  });
});

describe('unit parsing and dimensions', () => {
  const f = (u: string) => { const r = parseUnit(u); if (!r.ok) throw new Error(r.error); return r.unit; };
  it('converts common units to SI', () => {
    expect(f('kWh').factor).toBeCloseTo(3.6e6, 3);
    expect(f('km/h').factor).toBeCloseTo(1000 / 3600, 12);
    expect(f('mm^2').factor).toBeCloseTo(1e-6, 18);
    expect(f('mm²').factor).toBeCloseTo(1e-6, 18);
    expect(f('mA').factor).toBeCloseTo(1e-3, 15);
    expect(f('kΩ').factor).toBe(1000);
    expect(f('kohm').factor).toBe(1000);
    expect(f('MJ').factor).toBe(1e6);
    expect(f('µA').factor).toBeCloseTo(1e-6, 18);
  });
  it('accepts Bulgarian Cyrillic symbols', () => {
    expect(f('кВт·ч').factor).toBeCloseTo(3.6e6, 3);
    expect(f('мА').factor).toBeCloseTo(1e-3, 15);
    expect(sameDims(f('Ом').dims, f('Ω').dims)).toBe(true);
    expect(f('м/с').factor).toBe(1);
    expect(f('см').factor).toBeCloseTo(0.01, 15);
  });
  it('builds derived dimensions correctly', () => {
    expect(sameDims(f('N').dims, f('kg m/s^2').dims)).toBe(true);
    expect(sameDims(f('J').dims, f('Nm').dims)).toBe(true);
    expect(sameDims(f('W').dims, f('V A').dims)).toBe(true);
    expect(sameDims(f('Ω').dims, f('V/A').dims)).toBe(true);
    expect(sameDims(f('J/(kg K)').dims, f('m^2/(s^2 K)').dims)).toBe(true);
    expect(sameDims(f('m/s').dims, f('A').dims)).toBe(false);
  });
  it('rejects Celsius and unknown units', () => {
    expect(parseUnit('°C').ok).toBe(false);
    expect(parseUnit('furlong').ok).toBe(false);
  });
});

describe('numeric grading', () => {
  it('accepts equivalent units (2 kWh = 7.2 MJ = 7 200 000 J)', () => {
    const spec = { value: 2, unit: 'kWh' };
    expect(gradeNumeric('2 kWh', spec).status).toBe('correct');
    expect(gradeNumeric('7,2 MJ', spec).status).toBe('correct');
    expect(gradeNumeric('7 200 000 J', spec).status).toBe('correct');
    expect(gradeNumeric('2000 Wh', spec).status).toBe('correct');
  });
  it('applies the default 1 % relative tolerance', () => {
    const spec = { value: 2, unit: 'A' };
    expect(gradeNumeric('2.019 A', spec).status).toBe('correct');
    expect(gradeNumeric('2.03 A', spec).status).toBe('incorrect');
    expect(gradeNumeric('1.985 A', spec).status).toBe('correct');
  });
  it('marks incompatible dimensions wrong, with an explanation', () => {
    const g = gradeNumeric('24 W', { value: 2, unit: 'A' });
    expect(g.status).toBe('incorrect');
    expect(g.diagnosis?.tag).toBe('unit');
    expect(g.message).toContain('power');
  });
  it('treats a missing or unknown unit as a format problem, not a wrong attempt', () => {
    expect(gradeNumeric('2', { value: 2, unit: 'A' }).status).toBe('invalid');
    expect(gradeNumeric('2 parsecs', { value: 2, unit: 'A' }).status).toBe('invalid');
    expect(gradeNumeric('', { value: 2, unit: 'A' }).status).toBe('invalid');
  });
  it('allows a bare number when no unit is required', () => {
    expect(gradeNumeric('0,01', { value: 0.01, unit: '' }).status).toBe('correct');
    expect(gradeNumeric('20', { value: 20, unit: '%', requireUnit: false }).status).toBe('correct');
  });
  it('requires the target unit in conversion exercises', () => {
    const spec = { value: 20, unit: 'm/s', expressIn: 'm/s' };
    expect(gradeNumeric('72 km/h', spec).status).toBe('invalid');
    expect(gradeNumeric('20 m/s', spec).status).toBe('correct');
  });
  it('uses authored misconception signatures as specific diagnoses', () => {
    const g = gradeNumeric('259,2 m/s', { value: 20, unit: 'm/s' }, [{ value: 259.2, tag: 'unit', message: 'multiplied by 3.6' }]);
    expect(g.status).toBe('incorrect');
    expect(g.diagnosis?.confidence).toBe('specific');
    expect(g.diagnosis?.message).toBe('multiplied by 3.6');
  });
  it('suggests sign and conversion slips only as possibilities', () => {
    expect(gradeNumeric('-2 A', { value: 2, unit: 'A' }).diagnosis).toMatchObject({ tag: 'sign', confidence: 'possible' });
    expect(gradeNumeric('72 m/s', { value: 20, unit: 'm/s' }).diagnosis).toMatchObject({ tag: 'unit', confidence: 'possible' });
    expect(gradeNumeric('2000 A', { value: 2, unit: 'A' }).diagnosis).toMatchObject({ tag: 'unit', confidence: 'possible' });
  });
  it('does not claim a cause when the number shows none', () => {
    const g = gradeNumeric('5.1 A', { value: 2, unit: 'A' });
    expect(g.diagnosis?.confidence).toBe('possible');
    expect(g.diagnosis?.message).toContain('does not show where');
  });
});

describe('multi-step and multiple choice', () => {
  const steps: StepSpec[] = [
    { id: 'a', prompt: 'convert', answer: { value: 20, unit: 'm/s' }, errorIfWrong: 'unit' },
    { id: 'b', prompt: 'acceleration', answer: { value: 0.5, unit: 'm/s^2' }, errorIfWrong: 'model' },
  ];
  it('locates the first step that differs', () => {
    const g = gradeSteps({ a: '20 m/s', b: '1,8 m/s^2' }, steps);
    expect(g.status).toBe('incorrect');
    expect(g.firstWrong?.stepId).toBe('b');
    expect(g.firstWrong?.tag).toBe('model');
  });
  it('accepts all-correct steps and refuses incomplete input', () => {
    expect(gradeSteps({ a: '72 km/h', b: '0.5 m/s²' }, steps).status).toBe('correct');
    expect(gradeSteps({ a: '20 m/s' }, steps).status).toBe('invalid');
  });
  it('grades single and multiple selection', () => {
    const ex = { id: 'x', kind: 'mcq', prompt: '', difficulty: 1, skills: [], hints: { concept: '', relation: '', partial: '', solution: '' }, options: [{ id: 'a', text: '', correct: true, explain: '' }, { id: 'b', text: '', correct: false, explain: '' }] } as McqExercise;
    expect(gradeMcq(ex, ['a']).correct).toBe(true);
    expect(gradeMcq(ex, ['b']).correct).toBe(false);
    expect(gradeMcq(ex, []).status).toBe('invalid');
    expect(gradeMcq({ ...ex, multi: true }, ['a', 'b']).correct).toBe(false);
  });
});

describe('pressure units', () => {
  it('accepts bar, mbar and atm as pressures', async () => {
    const { gradeNumeric } = await import('../../src/grading/grade');
    expect(gradeNumeric('2.5 bar', { value: 250000, unit: 'Pa' }).status).toBe('correct');
    expect(gradeNumeric('1013 mbar', { value: 101300, unit: 'Pa' }).status).toBe('correct');
    expect(gradeNumeric('1 atm', { value: 101325, unit: 'Pa' }).status).toBe('correct');
    expect(gradeNumeric('250 kPa', { value: 2.5, unit: 'bar' }).status).toBe('correct');
  });
});
