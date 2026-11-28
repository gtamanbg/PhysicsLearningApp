import { describe, expect, it } from 'vitest';
import { evidence, readinessScore } from '../../src/progress/mastery';
import { applyReview, dueNodes, enterSchedule, INTERVALS_DAYS } from '../../src/progress/review';
import { emptyData, DATA_SCHEMA, type AppData, type Attempt } from '../../src/progress/types';
import { makeExport, mergeData, parseImport, validateData } from '../../src/storage/validate';
import { DELIVERED_LESSONS, DELIVERED_MATH, NODES, getNode } from '../../src/content';
import type { Exercise, NumericAnswerSpec } from '../../src/content/types';
import { gradeNumeric, gradeSteps } from '../../src/grading/grade';
import { drawParams } from '../../src/lib/rng';
import { DIAGNOSTIC } from '../../src/content/diagnostic';

const lesson = getNode('el-ohms-law-power')!;
const practice = lesson.kind === 'lesson' ? lesson.practice : [];
let n = 0;
const att = (ex: string, correct: boolean, support: Attempt['support'] = 'independent', node = 'el-ohms-law-power'): Attempt =>
  ({ id: `t${n++}`, ts: new Date(2026, 0, 1, 0, 0, n).toISOString(), node, ex, cv: 1, mode: 'learn', correct, support, hintLevel: support === 'independent' ? 0 : support === 'hinted' ? 2 : 4, response: '' });

describe('mastery rules', () => {
  it('opening a page is not evidence of mastery', () => {
    const d = emptyData(); d.visits['el-ohms-law-power'] = { first: 'x', last: 'x', count: 3 };
    expect(evidence(d, 'el-ohms-law-power', practice).status).toBe('learning');
  });
  it('revealed and hinted answers do not count as independent evidence', () => {
    const d = emptyData();
    d.attempts = practice.map((p) => att(p.id, true, 'revealed'));
    const e1 = evidence(d, 'el-ohms-law-power', practice);
    expect(e1.status).toBe('practiced'); expect(e1.independent).toBe(0); expect(e1.revealedOnly).toBe(practice.length);
    d.attempts = practice.map((p) => att(p.id, true, 'hinted'));
    expect(evidence(d, 'el-ohms-law-power', practice).status).toBe('practiced');
  });
  it('needs ceil(0.7 n) independent correct items including a numerical one', () => {
    const d = emptyData();
    const need = Math.ceil(0.7 * practice.length);
    const numeric = practice.filter((p) => p.kind !== 'mcq' && p.kind !== 'open');
    const nonNumeric = practice.filter((p) => p.kind === 'mcq' || p.kind === 'open');
    d.attempts = [...numeric, ...nonNumeric].slice(0, need - 1).map((p) => att(p.id, true));
    expect(evidence(d, 'el-ohms-law-power', practice).status).toBe('practiced');
    d.attempts = [...numeric, ...nonNumeric].slice(0, need).map((p) => att(p.id, true));
    expect(evidence(d, 'el-ohms-law-power', practice).status).toBe('mastered');
  });
  it('the learner can demote but the status then never shows mastered', () => {
    const d = emptyData();
    d.attempts = practice.map((p) => att(p.id, true));
    d.demoted['el-ohms-law-power'] = 'now';
    expect(evidence(d, 'el-ohms-law-power', practice).status).toBe('practiced');
  });
  it('mastered items become due for review when the date passes', () => {
    const d = emptyData();
    d.attempts = practice.map((p) => att(p.id, true));
    d.reviews['el-ohms-law-power'] = { box: 0, due: '2026-01-02T00:00:00.000Z', history: [] };
    expect(evidence(d, 'el-ohms-law-power', practice, new Date('2026-01-03')).status).toBe('due');
    expect(evidence(d, 'el-ohms-law-power', practice, new Date('2026-01-01T12:00:00Z')).status).toBe('mastered');
  });
  it('readiness checks pass at 80 % independent', () => {
    expect(readinessScore([att('a', true), att('b', true), att('c', true), att('d', true), att('e', false)], 5).passed).toBe(true);
    expect(readinessScore([att('a', true), att('b', true), att('c', true), att('d', true, 'hinted'), att('e', false)], 5).passed).toBe(false);
  });
});

describe('spaced review schedule', () => {
  it('enters box 0 due in one day, moves up on pass, resets on fail', () => {
    const t0 = new Date('2026-03-01T10:00:00Z');
    const s0 = enterSchedule(t0);
    expect(s0.box).toBe(0);
    expect(new Date(s0.due).getTime() - t0.getTime()).toBe(INTERVALS_DAYS[0] * 86400000);
    const s1 = applyReview(s0, true, t0);
    expect(s1.box).toBe(1);
    expect(new Date(s1.due).getTime() - t0.getTime()).toBe(INTERVALS_DAYS[1] * 86400000);
    const s2 = applyReview(s1, false, t0);
    expect(s2.box).toBe(0);
    expect(s2.history.map((h) => h.passed)).toEqual([true, false]);
  });
  it('lists due items oldest first', () => {
    const d = emptyData();
    d.reviews = { b: { box: 0, due: '2026-01-05T00:00:00Z', history: [] }, a: { box: 0, due: '2026-01-02T00:00:00Z', history: [] }, c: { box: 0, due: '2027-01-01T00:00:00Z', history: [] } };
    expect(dueNodes(d, new Date('2026-02-01'))).toEqual(['a', 'b']);
  });
});

describe('export, import and merge', () => {
  const sample = (): AppData => { const d = emptyData('2026-01-01T00:00:00.000Z'); d.attempts = [att('oh-p1', true)]; d.notes.x = { text: 'old', updated: '2026-01-01T00:00:00Z' }; return d; };
  it('round-trips through a versioned export file', () => {
    const d = sample();
    const r = parseImport(JSON.stringify(makeExport(d)));
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.data.attempts).toHaveLength(1); expect(r.data.notes.x.text).toBe('old'); }
  });
  it('rejects invalid JSON, foreign data and newer versions', () => {
    expect(parseImport('{not json').ok).toBe(false);
    expect(parseImport(JSON.stringify({ hello: 1 })).ok).toBe(false);
    expect(validateData({ ...sample(), version: 99 }).ok).toBe(false);
    expect(validateData({ ...sample(), schema: 'other' }).ok).toBe(false);
    expect(parseImport(JSON.stringify({ kind: 'physics-learning-app/export', exportVersion: 7, data: sample() })).ok).toBe(false);
  });
  it('skips malformed attempts with a warning instead of failing', () => {
    const raw = { ...sample(), attempts: [att('a', true), { id: 'bad' }] };
    const r = validateData(raw);
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.data.attempts).toHaveLength(1); expect(r.warnings[0]).toContain('malformed'); }
  });
  it('merge keeps every attempt and the newer note', () => {
    const a = sample();
    const b = sample(); b.updatedAt = '2026-02-01T00:00:00.000Z'; b.attempts = [att('oh-p2', false)]; b.notes.x = { text: 'new', updated: '2026-02-01T00:00:00Z' };
    const m = mergeData(a, b);
    expect(m.attempts.map((x) => x.ex).sort()).toEqual(['oh-p1', 'oh-p2']);
    expect(m.notes.x.text).toBe('new');
    expect(m.schema).toBe(DATA_SCHEMA);
  });
});

describe('content self-consistency', () => {
  const fmt = (spec: NumericAnswerSpec, comma = false) => {
    const u = spec.expressIn ?? spec.unit;
    const s = Number(spec.value.toPrecision(6)).toString();
    return `${comma ? s.replace('.', ',') : s}${u ? ' ' + u : ''}`;
  };
  const all: [string, Exercise][] = [
    ...DELIVERED_LESSONS.flatMap((l) => l.practice.map((e) => [l.id, e] as [string, Exercise])),
    ...DELIVERED_MATH.flatMap((m) => [...m.practice, ...m.readiness].map((e) => [m.id, e] as [string, Exercise])),
    ...DIAGNOSTIC.map((d) => ['diagnostic', d.ex] as [string, Exercise]),
  ];
  it('every numerical answer key is accepted by the grader (point and comma)', () => {
    for (const [node, ex] of all) {
      if (ex.kind === 'numeric') {
        expect(gradeNumeric(fmt(ex.answer), ex.answer).status, `${node}/${ex.id}`).toBe('correct');
        expect(gradeNumeric(fmt(ex.answer, true), ex.answer).status, `${node}/${ex.id} comma`).toBe('correct');
      }
      if (ex.kind === 'multistep') {
        const inputs = Object.fromEntries(ex.steps.map((s) => [s.id, fmt(s.answer)]));
        expect(gradeSteps(inputs, ex.steps).status, `${node}/${ex.id}`).toBe('correct');
      }
      if (ex.kind === 'param') {
        for (const seed of [1, 7, 99, 12345]) {
          const g = ex.generate(drawParams(ex.params, seed));
          expect(gradeNumeric(fmt(g.answer), g.answer).status, `${node}/${ex.id} seed ${seed}`).toBe('correct');
        }
      }
    }
  });
  it('parameterised exercises are reproducible from their seed', () => {
    for (const [, ex] of all) if (ex.kind === 'param') {
      const a = ex.generate(drawParams(ex.params, 2024)), b = ex.generate(drawParams(ex.params, 2024));
      expect(a.prompt).toBe(b.prompt); expect(a.answer.value).toBe(b.answer.value);
    }
  });
  it('delivers at least 12 lessons and 10 maths units, all learner-ready, with 6+ practice items', () => {
    expect(DELIVERED_LESSONS.length).toBeGreaterThanOrEqual(12);
    expect(DELIVERED_MATH.length).toBeGreaterThanOrEqual(10);
    for (const l of DELIVERED_LESSONS) { expect(l.status).toBe('learner-ready'); expect(l.practice.length).toBeGreaterThanOrEqual(6); }
  });
  it('stable ids are unique', () => {
    const ids = NODES.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
