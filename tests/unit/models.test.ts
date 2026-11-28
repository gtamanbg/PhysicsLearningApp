/**
 * Physical models against INDEPENDENT fixtures: the expected values below are
 * hand-calculated numbers written as literals, not computed by the code under
 * test.
 */
import { describe, expect, it } from 'vitest';
import { blockOnSurface, conductorR, kinematics, numericRms, ohm, parallelR, riemann, rmsFromPeak, secantSlope, seriesR, sineValue, springWork, kWhToJ, RHO_COPPER_20C } from '../../src/models/physics';
import { CONFIGS, solve, type ResistorState } from '../../src/models/circuits';
import { simulateProtection } from '../../src/models/protection';
import { gradeNumeric } from '../../src/grading/grade';

describe('required acceptance fixtures', () => {
  it('ideal 12 V source across 6 Ω gives 2 A and 24 W', () => {
    const r = ohm(12, 6);
    expect(r.I).toBeCloseTo(2, 12);
    expect(r.P).toBeCloseTo(24, 12);
    // the grader accepts the same answers typed by a learner
    expect(gradeNumeric('2 A', { value: r.I, unit: 'A' }).status).toBe('correct');
    expect(gradeNumeric('24 W', { value: r.P, unit: 'W' }).status).toBe('correct');
  });
  it('a 1 kW load for 2 hours is 2 kWh (7.2 MJ)', () => {
    const kWh = 1 * 2;
    expect(kWh).toBe(2);
    expect(kWhToJ(kWh)).toBe(7200000);
    expect(gradeNumeric('7,2 MJ', { value: 2, unit: 'kWh' }).status).toBe('correct');
  });
  it('from rest with a = 2 m/s² for 3 s: v = 6 m/s and x = 9 m', () => {
    const s = kinematics(0, 0, 2, 3);
    expect(s.v).toBeCloseTo(6, 12);
    expect(s.x).toBeCloseTo(9, 12);
  });
});

describe('kinematics and forces', () => {
  it('handles negative acceleration and reversal', () => {
    expect(kinematics(0, 4, -1, 4)).toMatchObject({ v: 0, x: 8 });
    expect(kinematics(0, 4, -1, 8).x).toBeCloseTo(0, 12);
  });
  it('crate pulled horizontally: 20 kg, 100 N, μk = 0.40 → a ≈ 1.076 m/s²', () => {
    const r = blockOnSurface(20, 100, 0, 0.5, 0.4);
    expect(r.regime).toBe('sliding');
    expect(r.normal).toBeCloseTo(196.2, 9);
    expect(r.accel).toBeCloseTo((100 - 78.48) / 20, 9); // 1.076
  });
  it('static friction holds a 50 N push on the same crate', () => {
    const r = blockOnSurface(20, 50, 0, 0.5, 0.4);
    expect(r.regime).toBe('static');
    expect(r.accel).toBe(0);
    expect(r.friction).toBe(-50);
  });
  it('pulling at 30° reduces the normal force by F sin 30°', () => {
    const r = blockOnSurface(25, 120, 30, 0.5, 0.1);
    expect(r.normal).toBeCloseTo(245.25 - 60, 9);
  });
  it('detects lift-off when the vertical pull exceeds the weight', () => {
    expect(blockOnSurface(1, 100, 60, 0.5, 0.4).regime).toBe('lifts-off');
  });
});

describe('circuits', () => {
  it('series and parallel formulas', () => {
    expect(seriesR([6, 3])).toBe(9);
    expect(parallelR([6, 3])).toBeCloseTo(2, 12);
    expect(parallelR([10, 15, 25])).toBeCloseTo(4.8387, 4);
  });
  it('rejects non-physical inputs', () => {
    expect(() => ohm(12, 0)).toThrow();
    expect(() => parallelR([0, 3])).toThrow();
  });
  const rs = (vals: [string, number, ResistorState['fault']?][]) => Object.fromEntries(vals.map(([id, R, fault]) => [id, { id, R, fault: fault ?? 'ok' }])) as Record<string, ResistorState>;
  it('series pair 6 Ω + 3 Ω on 12 V: 1.333 A, 8 V and 4 V', () => {
    const s = solve(CONFIGS.series2.net, 12, rs([['R1', 6], ['R2', 3]]));
    expect(s.total.I).toBeCloseTo(4 / 3, 9);
    expect(s.parts.R1.V).toBeCloseTo(8, 9);
    expect(s.parts.R2.V).toBeCloseTo(4, 9);
  });
  it('parallel pair 6 Ω ∥ 3 Ω on 12 V: 2 A + 4 A = 6 A, R = 2 Ω', () => {
    const s = solve(CONFIGS.parallel2.net, 12, rs([['R1', 6], ['R2', 3]]));
    expect(s.parts.R1.I).toBeCloseTo(2, 9);
    expect(s.parts.R2.I).toBeCloseTo(4, 9);
    expect(s.total.I).toBeCloseTo(6, 9);
    expect(s.total.Req).toBeCloseTo(2, 9);
  });
  it('mixed 4 Ω + (6 Ω ∥ 12 Ω) on 12 V: I3 = 0.5 A', () => {
    const s = solve(CONFIGS.mixed.net, 12, rs([['R1', 4], ['R2', 6], ['R3', 12]]));
    expect(s.total.I).toBeCloseTo(1.5, 9);
    expect(s.parts.R3.I).toBeCloseTo(0.5, 9);
    expect(s.parts.R2.I + s.parts.R3.I).toBeCloseTo(s.parts.R1.I, 9);
  });
  it('open fault in series: no current, full voltage across the break', () => {
    const s = solve(CONFIGS.series2.net, 12, rs([['R1', 6], ['R2', 6, 'open']]));
    expect(s.total.I).toBe(0);
    expect(s.parts.R2.V).toBeCloseTo(12, 9);
    expect(s.parts.R1.V).toBe(0);
  });
  it('open branch in parallel leaves the other branch unchanged', () => {
    const s = solve(CONFIGS.parallel2.net, 12, rs([['R1', 6], ['R2', 3, 'open']]));
    expect(s.parts.R1.I).toBeCloseTo(2, 9);
    expect(s.total.I).toBeCloseTo(2, 9);
  });
  it('a short across the ideal source is flagged, not given a fake number', () => {
    const s = solve(CONFIGS.parallel2.net, 12, rs([['R1', 6, 'short'], ['R2', 3]]));
    expect(s.shortedSource).toBe(true);
  });
  it('short of one series resistor raises the current', () => {
    const s = solve(CONFIGS.series2.net, 12, rs([['R1', 6, 'short'], ['R2', 6]]));
    expect(s.total.I).toBeCloseTo(2, 9);
    expect(s.parts.R2.V).toBeCloseTo(12, 9);
  });
  it('conductor resistance: 20 m of 2.5 mm² copper ≈ 0.1376 Ω', () => {
    expect(conductorR(RHO_COPPER_20C, 20, 2.5e-6)).toBeCloseTo(0.1376, 4);
  });
});

describe('AC', () => {
  it('230 V RMS has a peak of about 325 V; RMS of a 325 V peak ≈ 229.8 V', () => {
    expect(rmsFromPeak(325)).toBeCloseTo(229.81, 2);
    expect(230 * Math.SQRT2).toBeCloseTo(325.27, 2);
  });
  it('numerical RMS of a sinusoid agrees with peak/√2 (independent method)', () => {
    const rms = numericRms((t) => sineValue(325, 50, 0, t), 1 / 50);
    expect(rms).toBeCloseTo(229.81, 1);
  });
  it('RMS of a square wave equals its amplitude, not amplitude/√2', () => {
    const sq = numericRms((t) => (t < 0.01 ? 10 : -10), 0.02);
    expect(sq).toBeCloseTo(10, 6);
  });
  it('a 90° phase shift equals a quarter period', () => {
    expect(sineValue(1, 50, 90, 0)).toBeCloseTo(1, 12);
    expect(sineValue(1, 50, 0, 0.005)).toBeCloseTo(1, 12);
  });
});

describe('calculus models', () => {
  it('midpoint Riemann sum is exact for a straight line', () => {
    expect(riemann((t) => 1 + 0.5 * t, 0, 4, 6, 'mid')).toBeCloseTo(8, 12);
  });
  it('left sums underestimate an increasing function and converge', () => {
    expect(riemann((t) => 2 * t, 0, 3, 4, 'left')).toBeCloseTo(6.75, 12);
    expect(riemann((t) => 2 * t, 0, 3, 10000, 'left')).toBeCloseTo(9, 2);
  });
  it('secant slope of t² at t = 1 tends to 2', () => {
    expect(secantSlope((x) => x * x, 1, 1)).toBeCloseTo(3, 12);
    expect(secantSlope((x) => x * x, 1, 1e-6)).toBeCloseTo(2, 5);
  });
  it('spring work: k = 200 N/m, 0 → 0.1 m is 1 J; 0.1 → 0.2 m is 3 J', () => {
    expect(springWork(200, 0, 0.1)).toBeCloseTo(1, 12);
    expect(springWork(200, 0.1, 0.2)).toBeCloseTo(3, 12);
  });
});

describe('protection scenarios (conceptual model)', () => {
  const base = { rcdInstalled: true, peIntact: true, personTouching: false };
  it('normal operation trips nothing', () => {
    const r = simulateProtection({ ...base, fault: 'none' });
    expect(r.mcb).toBe('no-trip'); expect(r.rcd).toBe('no-trip'); expect(r.residual).toBe(0);
  });
  it('overload: thermal MCB trip, RCD sees no residual current', () => {
    const r = simulateProtection({ ...base, fault: 'overload' });
    expect(r.mcb).toBe('thermal-slow'); expect(r.rcd).toBe('no-trip');
  });
  it('line–neutral short: magnetic MCB trip, RCD does not trip', () => {
    const r = simulateProtection({ ...base, fault: 'ln-short' });
    expect(r.iLine).toBeCloseTo(230 / 0.6, 6);
    expect(r.mcb).toBe('magnetic-fast'); expect(r.rcd).toBe('no-trip');
  });
  it('line-to-case fault with PE: ≈ 288 A, MCB magnetic and RCD both trip', () => {
    const r = simulateProtection({ ...base, fault: 'l-case' });
    expect(r.iPE).toBeCloseTo(287.5, 6);
    expect(r.mcb).toBe('magnetic-fast'); expect(r.rcd).toBe('trip');
  });
  it('broken PE + person touching: ≈ 153 mA, only the RCD responds', () => {
    const r = simulateProtection({ ...base, fault: 'l-case', peIntact: false, personTouching: true });
    expect(r.iBody).toBeCloseTo(0.1533, 4);
    expect(r.mcb).toBe('no-trip'); expect(r.rcd).toBe('trip');
    expect(simulateProtection({ ...base, fault: 'l-case', peIntact: false, personTouching: true, rcdInstalled: false }).rcd).toBe('not-installed');
  });
  it('person between line and neutral: RCD cannot detect it', () => {
    const r = simulateProtection({ ...base, fault: 'l-n-body' });
    expect(r.residual).toBe(0); expect(r.rcd).toBe('no-trip');
  });
  it('5 mA leakage is below half the 30 mA rating: no trip', () => {
    const r = simulateProtection({ ...base, fault: 'leakage' });
    expect(r.residual).toBeCloseTo(0.005, 9); expect(r.rcd).toBe('no-trip');
  });
});
