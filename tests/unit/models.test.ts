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

describe('instrument models (hand-calculated fixtures)', () => {
  it('voltmeter loading on a 1 MΩ + 1 MΩ divider', async () => {
    const { dividerReading } = await import('../../src/models/instruments');
    const d = dividerReading(12, 1e6, 1e6, 10e6);
    expect(d.trueV).toBeCloseTo(6, 10);
    expect(d.measured).toBeCloseTo(5.7143, 3); // 12 × 0.90909 / 1.90909 MΩ
    expect(d.errorPct).toBeCloseTo(-4.762, 2);
  });
  it('ammeter burden, shunt, multiplier and digital uncertainty', async () => {
    const m = await import('../../src/models/instruments');
    const a = m.ammeterReading(12, 6, 0.5);
    expect(a.measured).toBeCloseTo(1.84615, 4);
    expect(a.burdenV).toBeCloseTo(0.92308, 4);
    expect(m.shuntFor(0.001, 50, 1)).toBeCloseTo(0.05005, 5);
    expect(m.multiplierFor(0.001, 50, 10)).toBeCloseTo(9950, 6);
    expect(m.readingUncertainty(230, 0.5, 2, 0.1).u).toBeCloseTo(1.35, 10);
  });
});

describe('two-source network (Kirchhoff)', () => {
  it('E1 12 V/2 Ω, E2 6 V/3 Ω, R3 6 Ω', async () => {
    const { twoSourceNetwork } = await import('../../src/models/circuits');
    const n = twoSourceNetwork(12, 2, 6, 3, 6);
    expect(n.VA).toBeCloseTo(8, 10);
    expect(n.I1).toBeCloseTo(2, 10);
    expect(n.I2).toBeCloseTo(-0.66667, 4);
    expect(n.I3).toBeCloseTo(1.33333, 4);
    expect(n.P1).toBeCloseTo(24, 10);
    expect(n.P2).toBeCloseTo(-4, 10); // source 2 absorbs 4 W
  });
  it('E1 10 V/1 Ω, E2 5 V/1 Ω, R3 2 Ω (practice item kl-q4)', async () => {
    const { twoSourceNetwork } = await import('../../src/models/circuits');
    const n = twoSourceNetwork(10, 1, 5, 1, 2);
    expect([n.VA, n.I1, n.I2, n.I3].map((x) => Number(x.toFixed(10)))).toEqual([6, 4, -1, 3]);
  });
});

describe('conductor models', () => {
  it('resistance, area and temperature', async () => {
    const c = await import('../../src/models/conductors');
    expect(c.wireResistance(1.72e-8, 20, 2.5)).toBeCloseTo(0.1376, 6);
    expect(c.areaFromDiameter(1.78)).toBeCloseTo(2.48846, 4);
    expect(c.resistanceAt(4.8, 0.0039, 75)).toBeCloseTo(5.8296, 6);
    expect(c.riseFromResistance(8, 9.25, 0.0039)).toBeCloseTo(40.064, 2);
  });
  it('two-wire voltage drop: 16 A, 25 m, 2.5 mm² copper', async () => {
    const c = await import('../../src/models/conductors');
    const d20 = c.twoWireDrop({ material: c.MATERIALS.cu, lengthM: 25, areaMm2: 2.5, current: 16 });
    expect(d20.Rloop).toBeCloseTo(0.344, 6);
    expect(d20.dV).toBeCloseTo(5.504, 6);
    expect(d20.percent).toBeCloseTo(2.3930, 3);
    expect(d20.Ploss).toBeCloseTo(88.064, 4);
    const d70 = c.twoWireDrop({ material: c.MATERIALS.cu, lengthM: 25, areaMm2: 2.5, current: 16, tempC: 70 });
    expect(d70.dV).toBeCloseTo(6.5773, 3); // 5.504 × 1.195
  });
});

describe('fault-finding board', () => {
  it('healthy board and single faults', async () => {
    const f = await import('../../src/models/faultboard');
    const h = f.solveBoard('none');
    expect(h.I).toBeCloseTo(1.5, 10);
    expect(h.V.C).toBeCloseTo(6, 10);
    expect(h.V.D).toBe(0);
    const l2 = f.solveBoard('l2-open');
    expect(l2.I).toBeCloseTo(1, 10);
    expect(l2.V.C).toBeCloseTo(8, 10);
    expect(f.lampLook(l2.lamps.L1.P, h.lamps.L1.P)).toBe('dim'); // 4 W vs 9 W
    expect(f.lampLook(l2.lamps.L2.P, h.lamps.L2.P)).toBe('off');
    expect(f.lampLook(l2.lamps.L3.P, h.lamps.L3.P)).toBe('bright'); // 8 W vs 4.5 W
    const j = f.solveBoard('joint-high');
    expect(j.I).toBeCloseTo(0.75, 10);
    expect(j.joint.V).toBeCloseTo(6, 10);
    expect(j.joint.P).toBeCloseTo(4.5, 10);
    const w = f.solveBoard('return-open');
    expect(f.meterReading(w, 'D', 'N')).toBe(12);
    expect(f.meterReading(w, 'C', 'D')).toBe(0);
    expect(f.meterReading(f.solveBoard('fuse-open'), 'P', 'A')).toBe(12);
    const l1 = f.solveBoard('l1-open');
    expect([l1.V["B'"], l1.V.C]).toEqual([12, 0]);
    for (const fault of f.FAULTS) expect(f.meterReading(f.solveBoard(fault.id), 'P', 'N')).toBe(12);
  });
});

describe('energy, efficiency and loads (hand-calculated fixtures)', () => {
  it('efficiency chain, cost, resistive power at low voltage, heating time', async () => {
    const e = await import('../../src/models/energy');
    const ch = e.energyChain(2000, [0.9, 0.95, 0.7]);
    expect(ch.Pout).toBeCloseTo(1197, 6);
    expect(ch.stages.map((s) => Number(s.loss.toFixed(6)))).toEqual([200, 90, 513]);
    expect(e.chainEfficiency([0.92, 0.95, 0.8])).toBeCloseTo(0.6992, 10);
    const c = e.energyCost(2000, 3, 0.15);
    expect(c.kWh).toBeCloseTo(6, 10);
    expect(c.cost).toBeCloseTo(0.9, 10);
    expect(c.J).toBeCloseTo(21.6e6, 0);
    expect(e.resistivePowerAt(2000, 230, 207)).toBeCloseTo(1620, 6);
    expect(e.heatingTime(1.5, 4186, 85, 2000, 0.9)).toBeCloseTo(296.508, 2); // 533 715 J / 1800 W
    expect(e.heatingTime(1.0, 4186, 80, 2200, 0.9)).toBeCloseTo(169.13, 2);
    expect(e.temperatureRise(30, 10, 10)).toBeCloseTo(18.964, 3); // 30 (1 − e⁻¹)
  });
  it('parallel loads and the default household profile', async () => {
    const e = await import('../../src/models/energy');
    expect(e.parallelLoadCurrent([2200, 1200, 900]).I).toBeCloseTo(18.696, 3);
    const { DEFAULT_APPLIANCES } = await import('../../src/ui/figures/energy');
    const p = e.loadProfile(DEFAULT_APPLIANCES);
    // 18:00–19:00: heater 2000 + oven 2500 + lights 300 + TV 150 + fridge 50 + standby 30
    expect(p.peak).toBe(5030);
    // 1.2 + 0.72 + 0.5 + 4 + 2.5 + 1.5 + 0.75 + 1.5 kWh
    expect(p.kWh).toBeCloseTo(12.67, 10);
    expect(p.connected).toBe(8030);
    expect(p.average).toBeCloseTo(527.917, 2);
    const moved = e.loadProfile(DEFAULT_APPLIANCES.map((a) => (a.id === 'boiler' ? { ...a, start: 23 } : a)));
    expect(moved.peak).toBe(3030);
    expect(moved.kWh).toBeCloseTo(12.67, 10); // energy unchanged; wraps past midnight
  });
});

describe('magnetism, induction and control logic (hand-calculated fixtures)', () => {
  it('fields, force and Faraday', async () => {
    const m = await import('../../src/models/magnetism');
    expect(m.wireField(16, 0.05)).toBeCloseTo(6.4e-5, 12);
    expect(m.wireField(25, 0.02)).toBeCloseTo(2.5e-4, 12);
    // 2e-7 × 16 × (1/0.047 − 1/0.053) = 3.2e-6 × 2.408668
    expect(m.pairField(16, 0.006, 0.05)).toBeCloseTo(7.7077e-6, 9);
    expect(m.solenoidField(1000, 0.1, 0.2)).toBeCloseTo(2.51327e-3, 7);
    expect(m.forceOnWire(0.5, 10, 0.2)).toBeCloseTo(1.0, 12);
    expect(m.forceOnWire(0.5, 10, 0.2, 0)).toBeCloseTo(0, 12);
    expect(m.flux(0.8, 20e-4)).toBeCloseTo(1.6e-3, 12);
    expect(m.faradayEmf(200, 2e-4, 0.02)).toBeCloseTo(2.0, 12);
    expect(m.faradayEmf(50, 1.6e-3, 0.05)).toBeCloseTo(1.6, 12);
    expect(() => m.pairField(1, 0.006, 0.002)).toThrow();
  });
  it('start/stop circuit with self-holding contact', async () => {
    const c = await import('../../src/models/control');
    const on = { supply: true, start: false, stop: false, overloadTripped: false };
    const seq = [{ ...on, start: true }, on, { ...on, supply: false }, on, { ...on, stop: true }, on];
    expect(c.runSequence(seq)).toEqual([true, true, false, false, false, false]);
    // overload trips while running, then is reset: stays off until Start
    expect(c.runSequence([{ ...on, start: true }, on, { ...on, overloadTripped: true }, on, { ...on, start: true }, on])).toEqual([true, true, false, false, true, true]);
    // Start and Stop pressed together: Stop wins
    expect(c.nextK(false, { ...on, start: true, stop: true })).toBe(false);
    expect(c.coilCurrent(24, 480)).toEqual({ I: 0.05, P: 1.2 });
  });
});

describe('inductance, transformers and the power system (hand-calculated fixtures)', () => {
  it('inductance, RL transient, stored energy', async () => {
    const m = await import('../../src/models/inductance');
    expect(m.solenoidInductance(500, 2e-4, 0.05)).toBeCloseTo(1.25664e-3, 8); // 4π×10⁻⁷ × 1000
    expect(m.selfInducedEmf(2, 0.5, 0.01)).toBeCloseTo(100, 10);
    expect(m.selfInducedEmf(0.5, 0.24, 1e-5)).toBeCloseTo(12000, 6);
    expect(m.inductorEnergy(0.5, 0.24)).toBeCloseTo(0.0144, 12);
    expect(m.inductorEnergy(0.3, 2)).toBeCloseTo(0.6, 12);
    expect(m.timeConstant(0.8, 40)).toBeCloseTo(0.02, 12);
    expect(m.rlRise(24, 100, 0.5, 0.005)).toBeCloseTo(0.151708, 5); // 0.24 (1 − e⁻¹)
    expect(m.rlRise(12, 60, 0.3, 0.005)).toBeCloseTo(0.126424, 5);
    expect(m.rlDecay(0.24, 100, 0.5, 0.005)).toBeCloseTo(0.088292, 5); // 0.24 e⁻¹
  });
  it('transformer and transmission', async () => {
    const m = await import('../../src/models/inductance');
    const t = m.idealTransformer(230, 1150, 60, 4.8);
    expect([t.Vs, t.Is, t.S].map((x) => Number(x.toFixed(10)))).toEqual([12, 2.5, 30]);
    expect(t.Ip).toBeCloseTo(0.130435, 5);
    expect(m.ratedCurrent(100, 24)).toBeCloseTo(4.16667, 4);
    expect(m.transformerEfficiency(1000, 1, 1, 5).eta).toBeCloseTo(0.994036, 5);
    expect(m.transformerEfficiency(1000, 0.5, 1, 5).eta).toBeCloseTo(0.995520, 5); // 500 / 502.25
    const a = m.transmissionLoss(10e6, 20e3, 5), b = m.transmissionLoss(10e6, 110e3, 5);
    expect([a.I, a.loss, a.fraction]).toEqual([500, 1.25e6, 0.125]);
    expect(b.loss).toBeCloseTo(41322.3, 1);
    expect(a.loss / b.loss).toBeCloseTo(30.25, 6);
    expect(m.capacityFactor(13000, 10)).toBeCloseTo(0.148402, 5);
  });
  it('grid balance behaves as described', async () => {
    const g = await import('../../src/models/grid');
    const base = g.gridDay({ nuclearGW: 2, windGW: 0.4, solarGW: 0, storageGWh: 0, storagePowerGW: 0 });
    // peak demand sampled at 19.375 h / 19.625 h: 3.5 + 1.5 e^{-(0.125/2.2)²} ≈ 4.99517 GW, minus 2.4 GW
    expect(base.peakDispatchable).toBeCloseTo(2.59517, 3);
    expect(base.surplusGWh).toBe(0);
    const sunny = g.gridDay({ nuclearGW: 2, windGW: 0.4, solarGW: 5, storageGWh: 0, storagePowerGW: 0 });
    expect(sunny.surplusGWh).toBeGreaterThan(5);
    expect(base.peakDispatchable - sunny.peakDispatchable).toBeLessThan(0.05 * base.peakDispatchable); // evening peak falls by under 5 % (0.11 of 2.6 GW)
    const stored = g.gridDay({ nuclearGW: 2, windGW: 0.4, solarGW: 5, storageGWh: 4, storagePowerGW: 1 });
    expect(stored.surplusGWh).toBeCloseTo(sunny.surplusGWh - 4, 6); // 4 GWh absorbed
    expect(stored.peakDispatchable).toBeLessThan(sunny.peakDispatchable - 0.5);
    expect(stored.discharge.reduce((s, x) => s + x * g.STEP_H, 0)).toBeCloseTo(3.2, 3); // 80 % of 4 GWh
  });
});

describe('single- and three-phase supply (hand-calculated fixtures)', () => {
  it('line voltage, instantaneous sum, power', async () => {
    const m = await import('../../src/models/threephase');
    expect(m.lineVoltage(230)).toBeCloseTo(398.3717, 3); // 230 √3
    for (const t of [0, 0.0013, 0.0071, 0.0155]) expect(m.instantaneous(0, t) + m.instantaneous(1, t) + m.instantaneous(2, t)).toBeCloseTo(0, 9);
    expect(m.instantaneous(0, 0.005)).toBeCloseTo(325.27, 2); // 230 √2 at a quarter cycle
    expect(m.threePhaseCurrent(9000, 400)).toBeCloseTo(12.9904, 3);
    expect(m.threePhaseCurrent(15000, 400)).toBeCloseTo(21.6506, 3);
    expect(m.threePhasePower(400, 10)).toBeCloseTo(6928.2, 1);
  });
  it('neutral current of resistive loads', async () => {
    const m = await import('../../src/models/threephase');
    expect(m.neutralCurrent(10, 10, 10).magnitude).toBe(0);
    expect(m.neutralCurrent(10, 10, 4).magnitude).toBeCloseTo(6, 9); // √(100+100+16−100−40−40)
    expect(m.neutralCurrent(20, 10, 10).magnitude).toBeCloseTo(10, 9);
    expect(m.neutralCurrent(10, 0, 0).magnitude).toBeCloseTo(10, 9);
  });
  it('broken neutral: loads in series across the line voltage', async () => {
    const m = await import('../../src/models/threephase');
    const eq = m.brokenNeutral(10, 10, 0); // equal loads on L1, L2, nothing on L3
    expect(eq.loadV[0]).toBeCloseTo(199.186, 2);
    expect(eq.loadV[1]).toBeCloseTo(199.186, 2);
    const un = m.brokenNeutral(10, 5, 0); // R on L1, 2R on L2
    expect(un.loadV[0]).toBeCloseTo(132.791, 2);
    expect(un.loadV[1]).toBeCloseTo(265.581, 2);
    expect(m.brokenNeutral(10, 10, 10).shiftMag).toBe(0);
  });
  it('single-phase socket readings and neutral rise', async () => {
    const m = await import('../../src/models/threephase');
    expect(m.neutralRise(16, 0.172)).toBeCloseTo(2.752, 6);
    expect(m.socketReadings('healthy')).toEqual({ LN: 230, LPE: 230, NPE: 2 });
    expect(m.socketReadings('open-neutral')).toEqual({ LN: 0, LPE: 230, NPE: 230 });
    expect(m.socketReadings('reversed')).toEqual({ LN: 230, LPE: 2, NPE: 230 });
    expect(m.socketReadings('open-pe').LPE).toBeNull();
  });
});

describe('machines and earthing systems (hand-calculated fixtures)', () => {
  it('generator, motor speed, back-emf, rating-plate arithmetic', async () => {
    const m = await import('../../src/models/machines');
    expect(m.generatorPeakEmf(100, 0.5, 0.04, 3000)).toBeCloseTo(628.3185, 3); // 2 × 100π
    expect(m.generatorFrequency(20, 150)).toBeCloseTo(50, 12);
    expect(m.generatorFrequency(1, 3000)).toBeCloseTo(50, 12);
    expect([1, 2, 3, 4].map((p) => m.synchronousSpeed(50, p))).toEqual([3000, 1500, 1000, 750]);
    expect(m.slip(1500, 1440)).toBeCloseTo(0.04, 12);
    expect(m.rotorSpeed(1500, 0.04)).toBeCloseTo(1440, 9);
    expect(m.dcMotorCurrent(230, 210, 2)).toBeCloseTo(10, 12);
    expect(m.dcMotorCurrent(230, 0, 2)).toBeCloseTo(115, 12);
    expect(m.motorLineCurrent(4000, 400, 0.82, 0.86)).toBeCloseTo(8.1869, 3);
    expect(m.shaftTorque(4000, 1440)).toBeCloseTo(26.526, 2); // 4000 / (2π × 24)
  });
  it('three windings give a constant-size rotating field; swapping two phases reverses it', async () => {
    const m = await import('../../src/models/machines');
    for (const th of [0, 30, 77, 180, 290]) {
      const f = m.rotatingField(th);
      expect(f.magnitude).toBeCloseTo(1.5, 9);
      const angDiff = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180); // smallest angle between, 0…180
      expect(angDiff(f.angleDeg, th)).toBeCloseTo(0, 6);
      const r = m.rotatingField(th, true);
      expect(r.magnitude).toBeCloseTo(1.5, 9);
      expect(angDiff(r.angleDeg, -th)).toBeCloseTo(0, 6);
    }
  });
  it('earthing systems: TN vs TT fault, broken PEN', async () => {
    const e = await import('../../src/models/earthing');
    const tn = e.earthingFault('TN-S', 'line-case');
    expect(tn.Zs).toBeCloseTo(0.8, 12);
    expect(tn.If).toBeCloseTo(287.5, 9);
    expect(tn.touch).toBeCloseTo(100.625, 9);
    expect(tn.mcb).toBe('magnetic-fast');
    const tt = e.earthingFault('TT', 'line-case', { RA: 50 });
    expect(tt.Zs).toBeCloseTo(52.45, 9);
    expect(tt.If).toBeCloseTo(4.38513, 4);
    expect(tt.touch).toBeCloseTo(219.256, 2);
    expect(tt.mcb).toBe('no-trip');
    expect(tt.rcd).toBe('not-installed');
    expect(e.earthingFault('TT', 'line-case', { RA: 50, rcd: true }).rcd).toBe('trip');
    expect(e.earthingFault('TN-C', 'line-case', { rcd: true }).rcd).toBe('not-possible');
    expect(e.earthingFault('TN-C', 'neutral-break').touch).toBe(230);
    expect(e.earthingFault('TN-S', 'neutral-break').touch).toBe(0);
    expect(e.earthingFault('TN-C-S', 'neutral-break').danger).toBe('high');
  });
});

describe('capacitance, impedance, power factor and complex phasors (hand-calculated fixtures)', () => {
  it('capacitors', async () => {
    const m = await import('../../src/models/reactive');
    expect(m.plateCapacitance(0.01, 1e-4, 3)).toBeCloseTo(2.6562e-9, 12);
    expect(m.capEnergy(1e-3, 400)).toBeCloseTo(80, 9);
    expect(m.capCharge(100e-6, 12)).toBeCloseTo(1.2e-3, 12);
    expect(m.seriesC(4.7, 10)).toBeCloseTo(3.19728, 4);
    expect(m.parallelC(10, 22)).toBe(32);
    expect(m.timeToDischarge(400, 50, 1e4, 470e-6)).toBeCloseTo(9.7734, 3); // 4.7 ln 8
    expect(m.rcDischarge(325, 1e5, 330e-6, 33)).toBeCloseTo(119.56, 1);
    expect(m.rcCharge(10, 1e3, 1e-3, 1)).toBeCloseTo(6.3212, 3);
  });
  it('reactance, series impedance, resonance, parallel complex impedance', async () => {
    const m = await import('../../src/models/reactive');
    expect(m.XL(50, 0.2)).toBeCloseTo(62.832, 2);
    expect(m.XC(50, 47e-6)).toBeCloseTo(67.726, 2);
    expect(m.resonantFrequency(0.1, 1e-4)).toBeCloseTo(50.329, 2);
    const rl = m.seriesRLC(230, 50, 10, 0.1, 0);
    expect(rl.Z).toBeCloseTo(32.969, 2);
    expect(rl.I).toBeCloseTo(6.976, 2);
    expect(rl.phiDeg).toBeCloseTo(72.34, 1);
    expect(rl.VR).toBeCloseTo(69.76, 1);
    expect(rl.VL).toBeCloseTo(219.2, 1);
    const rc = m.seriesRLC(230, 50, 100, 0, 10e-6);
    expect(rc.Z).toBeCloseTo(333.65, 1);
    expect(rc.phiDeg).toBeCloseTo(-72.56, 1);
    const pz = m.parallelZ(m.cplx(100), m.cplx(0, -100));
    expect(pz.re).toBeCloseTo(50, 9);
    expect(pz.im).toBeCloseTo(-50, 9);
    const I = m.div(m.cplx(230), m.cplx(10, m.XL(50, 0.1)));
    expect(m.abs(I)).toBeCloseTo(6.976, 2);
    expect(m.argDeg(I)).toBeCloseTo(-72.34, 1);
  });
  it('AC power and power-factor correction', async () => {
    const m = await import('../../src/models/reactive');
    expect(m.acPower(230, 10, (Math.acos(0.8) * 180) / Math.PI).P).toBeCloseTo(1840, 6);
    const c = m.pfCorrection(2000, 0.7, 0.95);
    expect(c.Q1).toBeCloseTo(2040.4, 1);
    expect(c.Qc).toBeCloseTo(1383.0, 0);
    expect(c.C * 1e6).toBeCloseTo(83.22, 1);
    expect(c.I1).toBeCloseTo(12.422, 2);
    expect(c.I2).toBeCloseTo(9.153, 2);
    expect(m.pfCorrection(1000, 0.6, 0.95).C * 1e6).toBeCloseTo(60.45, 1);
    expect(m.capReactivePower(c.C)).toBeCloseTo(c.Qc, 6);
    // complex power of the coil: P = I²R, Q = I²X_L
    const I = m.div(m.cplx(230), m.cplx(10, m.XL(50, 0.1)));
    const S = m.complexPower(m.cplx(230), I);
    expect(S.re).toBeCloseTo(486.7, 0);
    expect(S.im).toBeCloseTo(1528.9, 0);
    // capacitor correction by adding currents gives cos φ = 0.95
    const Iload = m.polar(2000 / (230 * 0.7), -(Math.acos(0.7) * 180) / Math.PI);
    const Ic = m.mul(m.cplx(0, 2 * Math.PI * 50 * c.C), m.cplx(230));
    const It = m.add(Iload, Ic);
    expect(m.abs(It)).toBeCloseTo(9.153, 2);
    expect(Math.cos((m.argDeg(It) * Math.PI) / 180)).toBeCloseTo(0.95, 6);
  });
  it('figure number formatting keeps significant zeros (regression)', async () => {
    const { _fmtForTest: f } = await import('../../src/ui/figures/reactive');
    expect([f(2000), f(2040.4), f(10), f(100), f(2.5), f(31.4), f(0.7), f(-50)]).toEqual(['2000', '2040', '10', '100', '2.5', '31.4', '0.7', '-50']);
  });
});

describe('ratings, batteries, EV charging and PV (hand-calculated fixtures)', () => {
  it('transformer rated and short-circuit current; IP codes', async () => {
    const m = await import('../../src/models/evpv');
    const a = m.shortCircuitCurrent(630e3, 6);
    expect(a.Irated).toBeCloseTo(909.33, 1);
    expect(a.Isc).toBeCloseTo(15155.4, 0); // 909.33 × 100/6
    expect(m.shortCircuitCurrent(400e3, 4).Isc).toBeCloseTo(14433.8, 0);
    expect(m.shortCircuitCurrent(630e3, 6, 400, 0.05).Isc).toBeLessThan(5000); // 50 mΩ of cable dominates
    expect(m.decodeIP('IP44')).toEqual({ solids: m.IP_SOLIDS[4], water: m.IP_WATER[4] });
    expect(m.decodeIP('IPX4')?.solids).toBe('not stated');
    expect(m.decodeIP('XY12')).toBeNull();
  });
  it('batteries and EV charging', async () => {
    const m = await import('../../src/models/evpv');
    expect(m.batteryEnergyKWh(51.2, 200)).toBeCloseTo(10.24, 9);
    expect(m.batteryCurrent(5000, 51.2)).toBeCloseTo(97.656, 2);
    expect(m.cRate(50, 100)).toBe(0.5);
    const c = m.chargeTimeH(60, 0.2, 0.8, 11, 0.9);
    expect(c.stored).toBeCloseTo(36, 9);
    expect(c.fromGrid).toBeCloseTo(40, 9);
    expect(c.hours).toBeCloseTo(3.6364, 3);
    expect(m.chargeTimeH(60, 0.2, 0.8, 2.3, 0.9).hours).toBeCloseTo(17.391, 2);
    expect(m.chargerCurrent(11000, 3)).toBeCloseTo(15.942, 2);
    expect(m.chargerCurrent(22000, 3)).toBeCloseTo(31.884, 2);
  });
  it('PV: yield, temperature, MPP, household day energy balance', async () => {
    const m = await import('../../src/models/evpv');
    expect(m.pvAnnualKWh(5, 1300)).toBe(6500);
    expect(m.pvTempFactor(65)).toBeCloseTo(0.84, 9);
    const mpp = m.maxPowerPoint();
    expect(mpp.V).toBeGreaterThan(30);
    expect(mpp.V).toBeLessThan(36);
    expect(mpp.P).toBeCloseTo(mpp.V * mpp.I, 9);
    expect(m.pvCurrent(0)).toBeCloseTo(10 * (1 - Math.exp(-16)), 9);
    expect(m.pvCurrent(40)).toBe(0);
    const d0 = m.pvHouseholdDay(5, 'summer', 0);
    expect(d0.pvTotal).toBeCloseTo((3.75 * 14 * 2) / Math.PI, 1); // ≈ 33.4 kWh
    expect(d0.loadTotal).toBeCloseTo(14.2, 9);
    const d = m.pvHouseholdDay(5, 'summer', 10);
    expect(d.direct + d.toBattery + d.exported).toBeCloseTo(d.pvTotal, 9);
    expect(d.direct + d.fromBattery + d.imported).toBeCloseTo(d.loadTotal, 9);
    expect(d.selfConsumption).toBeGreaterThan(d0.selfConsumption);
    expect(d.imported).toBeLessThan(d0.imported);
  });
});

describe('quadratics, exponentials and differential equations (hand-calculated fixtures)', () => {
  it('quadratic roots and discriminant', async () => {
    const m = await import('../../src/models/mathfn');
    expect(m.quadraticRoots(1, -5, 6).roots).toEqual([2, 3]);
    expect(m.quadraticRoots(2, 3, -2).roots).toEqual([-2, 0.5]);
    expect(m.quadraticRoots(1, 2, 5)).toEqual({ D: -16, roots: [] });
    expect(m.quadraticRoots(2, -4, 2).roots).toEqual([1]);
    const ball = m.quadraticRoots(4.905, -20, 15).roots;
    expect(ball[0]).toBeCloseTo(0.9907, 3);
    expect(ball[1]).toBeCloseTo(3.0866, 3);
    const b2 = m.quadraticRoots(4.9, -25, 20).roots;
    expect(b2[0]).toBeCloseTo(0.99344, 4);
    expect(b2[1]).toBeCloseTo(4.10860, 4);
    expect(m.vertexX(3, -12)).toBe(2);
  });
  it('exponentials and logarithms', async () => {
    const m = await import('../../src/models/mathfn');
    expect(m.halfLifeFromK(0.1)).toBeCloseTo(6.9315, 4);
    expect(m.timeToReach(400, 50, 1 / 4.7)).toBeCloseTo(9.7734, 3);
    expect(m.expDecay(800, m.kFromHalfLife(8), 24)).toBeCloseTo(100, 9);
    expect(m.decibels(100)).toBeCloseTo(20, 12);
    expect(m.expDecay(8, 0.5, 2)).toBeCloseTo(2.9430, 4);
  });
  it('Euler’s method: worked example and convergence', async () => {
    const m = await import('../../src/models/mathfn');
    const p = { y0: 10, k: 0.5 };
    const pts = m.euler('decay', 0.2, 0.4, p);
    expect(pts.map(([, y]) => Number(y.toFixed(10)))).toEqual([10, 9, 8.1]);
    expect(m.exact('decay', 0.4, p)).toBeCloseTo(8.1873, 4);
    const err = (h: number) => Math.abs(m.euler('decay', h, 6, p).at(-1)![1] - m.exact('decay', 6, p));
    expect(err(0.05)).toBeLessThan(err(0.5) / 5); // error roughly ∝ h
    const app = m.euler('approach', 0.01, 6, { y0: 0, k: 0.5, Y: 10 }).at(-1)![1];
    expect(app).toBeCloseTo(m.exact('approach', 6, { y0: 0, k: 0.5, Y: 10 }), 1);
    // explicit Euler on the oscillator gains amplitude with a large step
    const osc = m.euler('oscillator', 0.5, 10, { y0: 1, k: 2 });
    expect(Math.max(...osc.map(([, x]) => Math.abs(x)))).toBeGreaterThan(1.5);
  });
});

describe('high-school models: uncertainty, vectors, free fall, projectiles', () => {
  it('uncertainty rules', async () => {
    const m = await import('../../src/models/hs1');
    const r = m.meanAndSpread([14.2, 14.5, 14.3, 14.6, 14.4]);
    expect(r.mean).toBeCloseTo(14.4, 10);
    expect(r.half).toBeCloseTo(0.2, 10);
    expect(m.pctUnc([250, 1], [92, 2])).toBeCloseTo(2.5739, 3);
    expect(m.addUnc(0.1, 0.1)).toBeCloseTo(0.2, 12);
    expect(m.density(162, 60)).toBeCloseTo(2.7, 12);
  });
  it('vectors and free fall against hand-calculated values', async () => {
    const m = await import('../../src/models/hs1');
    expect(m.resultant(3, 4)).toBe(5);
    expect(m.angleDeg(4, 3)).toBeCloseTo(53.1301, 4);
    const drop = m.vertical(20, 0);
    expect(drop.tGround).toBeCloseTo(2.0193, 4);
    expect(Math.abs(drop.vImpact)).toBeCloseTo(19.8091, 4);
    const up = m.vertical(0, 15);
    expect(up.tTop).toBeCloseTo(1.5291, 4);
    expect(up.yMax).toBeCloseTo(11.4679, 4);
    expect(up.tGround).toBeCloseTo(3.0581, 4);
  });
  it('projectiles: level range, complementary angles, horizontal launch', async () => {
    const m = await import('../../src/models/hs1');
    expect(m.projectile(20, 30).range).toBeCloseTo(35.3119, 3);
    expect(m.projectile(20, 60).range).toBeCloseTo(m.projectile(20, 30).range, 9);
    expect(m.projectile(20, 30).hMax).toBeCloseTo(5.0968, 4);
    expect(m.levelRange(25, 45)).toBeCloseTo(63.7105, 3);
    expect(m.projectile(3, 0, 1.25).range).toBeCloseTo(1.5145, 4);
    // launching from a height: the best angle drops below 45°
    const best = [35, 40, 45].map((a) => m.projectile(10, a, 10).range);
    expect(best[1]).toBeGreaterThan(best[2]);
  });
});

describe('high-school mechanics models: friction, moments, gravitation, circular motion, energy, momentum, machines', () => {
  it('friction: static up to the limit, then kinetic', async () => {
    const m = await import('../../src/models/hs2');
    const still = m.frictionBlock(40, 10, 0.6, 0.45);
    expect(still.sliding).toBe(false);
    expect(still.friction).toBe(40);
    expect(still.fsMax).toBeCloseTo(58.86, 9);
    const crate = m.frictionBlock(200, 40, 0.5, 0.4);
    expect(crate.sliding).toBe(true);
    expect(crate.a).toBeCloseTo(1.076, 3);
    expect(m.slipAngle(0.6)).toBeCloseTo(30.9638, 4);
    expect(m.brakingDistance(20, 0.8)).toBeCloseTo(25.4842, 4);
  });
  it('moments and beam supports', async () => {
    const m = await import('../../src/models/hs2');
    const seesaw = m.moments([[30, -2], [40, 1.5]]);
    expect(seesaw.net).toBeCloseTo(0, 12);
    const beam = m.beamSupports(4, 200, [[600, 1]]);
    expect(beam.RB).toBeCloseTo(250, 9);
    expect(beam.RA).toBeCloseTo(550, 9);
  });
  it('gravitation and orbits against hand-calculated values', async () => {
    const m = await import('../../src/models/hs2');
    expect(m.gSurface(5.97e24, 6.37e6)).toBeCloseTo(9.8195, 3);
    expect(m.gravForce(5.97e24, 7.35e22, 3.84e8) / 1e20).toBeCloseTo(1.9860, 3);
    expect(m.gAtAltitude(400e3)).toBeCloseTo(8.6911, 3);
    const iss = m.circularOrbit(6.77e6);
    expect(iss.v).toBeCloseTo(7671.6, 0);
    expect(iss.T / 60).toBeCloseTo(92.4, 1);
    expect(m.centripetalAcc(10, 20)).toBe(5);
    expect(m.speedFromPeriod(0.25, 0.05)).toBeCloseTo(31.4159, 4);
  });
  it('energy, collisions and machines', async () => {
    const m = await import('../../src/models/hs2');
    expect(m.rampEnergy(500, 20).v).toBeCloseTo(19.8091, 4);
    expect(m.rampEnergy(500, 20, 0.5).v).toBeCloseTo(14.0071, 4);
    const stick = m.collide(2, 3, 1, 0, 0);
    expect(stick.u1).toBeCloseTo(2, 12);
    expect(stick.u2).toBeCloseTo(2, 12);
    expect(stick.keBefore).toBeCloseTo(9, 12);
    expect(stick.keAfter).toBeCloseTo(6, 12);
    const el = m.collide(1, 2, 1, 0, 1); // equal masses swap velocities
    expect(el.u1).toBeCloseTo(0, 12);
    expect(el.u2).toBeCloseTo(2, 12);
    expect(el.keAfter).toBeCloseTo(el.keBefore, 12);
    expect(m.impulseForce(70, 15, 0.1)).toBeCloseTo(10500, 9);
    const block = m.machine(800, 250, 4, 1);
    expect(block.MA).toBeCloseTo(3.2, 12);
    expect(block.efficiency).toBeCloseTo(0.8, 12);
  });
});

describe('high-school fluids and thermal models', () => {
  it('pressure, hydrostatics, hydraulics and buoyancy', async () => {
    const m = await import('../../src/models/hs3');
    expect(m.pressure(589, 1e-4)).toBeCloseTo(5.89e6, 3);
    const d = m.hydrostatic(1025, 20);
    expect(d.gauge).toBeCloseTo(201105, 3);
    expect(d.absolute).toBeCloseTo(302430, 3);
    expect(m.hydraulicForce(100, 5, 250)).toBeCloseTo(5000, 9);
    const al = m.buoyancy(2700, 5e-4, 1000);
    expect(al.floats).toBe(false);
    expect(al.weight).toBeCloseTo(13.2435, 4);
    expect(al.apparentWeight).toBeCloseTo(8.3385, 4);
    expect(m.buoyancy(917, 1, 1025).fracSub).toBeCloseTo(0.894634, 5);
  });
  it('heat, mixing, conduction and U-values', async () => {
    const m = await import('../../src/models/hs3');
    expect(m.heatQ(1.5, 4186, 85)).toBeCloseTo(533715, 6);
    expect(m.latentQ(0.2, 334e3)).toBeCloseTo(66800, 6);
    expect(m.mixTemperature(0.2, 4186, 80, 0.3, 4186, 20)).toBeCloseTo(44, 9);
    expect(m.mixTemperature(0.5, 900, 100, 1, 4186, 20)).toBeCloseTo(27.7653, 3);
    expect(m.conduction(0.7, 12, 20, 0.25)).toBeCloseTo(672, 9);
    expect(m.uLoss(2.8, 10, 21)).toBeCloseTo(588, 9);
  });
  it('gas laws and thermodynamic limits', async () => {
    const m = await import('../../src/models/hs3');
    expect(m.idealGasP(1, 273.15, 0.022414)).toBeCloseTo(101325, -2);
    expect(m.combinedP2(100, 1, 300, 0.25, 300)).toBeCloseTo(400, 9);
    expect(m.combinedP2(3.2, 1, 283.15, 1, 313.15)).toBeCloseTo(3.5390, 3);
    expect(m.carnotEfficiency(840, 300)).toBeCloseTo(0.642857, 5);
    expect(m.carnotCopHeating(308.15, 273.15)).toBeCloseTo(8.8043, 3);
  });
});

describe('high-school waves and electrostatics models', () => {
  it('oscillators, waves and sound', async () => {
    const m = await import('../../src/models/hs4');
    expect(m.pendulumPeriod(1)).toBeCloseTo(2.00607, 4);
    expect(m.springPeriod(0.5, 20)).toBeCloseTo(0.993459, 5);
    expect(m.shm(5, 2)(1)).toBeCloseTo(-5, 12);
    expect(m.waveSpeed(5, 0.03)).toBeCloseTo(0.15, 12);
    expect(m.echoDistance(343, 1.2)).toBeCloseTo(205.8, 9);
    expect(m.soundSpeedAir(20)).toBeCloseTo(343.2, 1);
    expect(m.soundLevel(1e-6)).toBeCloseTo(60, 9);
  });
  it('Coulomb force and fields against hand-calculated values', async () => {
    const m = await import('../../src/models/hs4');
    expect(m.coulombForce(2e-6, -3e-6, 0.1)).toBeCloseTo(-5.394, 3);
    expect(m.pointField(5e-9, 0.3)).toBeCloseTo(499.44, 1);
    expect(m.uniformField(12, 0.004)).toBeCloseTo(3000, 9);
  });
});

describe('high-school optics and atomic models', () => {
  it('Snell, critical angle and thin lens against hand-calculated values', async () => {
    const m = await import('../../src/models/hs5');
    expect(m.snell(1, 40, 1.5)).toBeCloseTo(25.374, 2);
    expect(m.snell(1.5, 50, 1)).toBeNull();
    expect(m.criticalAngle(1.5, 1)).toBeCloseTo(41.810, 2);
    expect(m.criticalAngle(1, 1.5)).toBeNull();
    const cam = m.thinLens(10, 25);
    expect(cam.di).toBeCloseTo(16.6667, 3);
    expect(cam.m).toBeCloseTo(-0.66667, 4);
    expect(cam.real).toBe(true);
    const mag = m.thinLens(10, 6);
    expect(mag.di).toBeCloseTo(-15, 9);
    expect(mag.m).toBeCloseTo(2.5, 9);
    expect(mag.upright).toBe(true);
  });
  it('decay, photons and hydrogen lines', async () => {
    const m = await import('../../src/models/hs5');
    expect(m.remaining(80, 8, 24)).toBeCloseTo(10, 9);
    expect(m.photon(500e-9).eV).toBeCloseTo(2.4813, 3);
    expect(m.photoKE(400e-9, 2.3)).toBeCloseTo(0.8022, 3);
    expect(m.photoKE(700e-9, 4.3)).toBeNull();
    expect(m.hydrogenLevel(2)).toBeCloseTo(-3.4, 12);
    expect(m.hydrogenLine(3, 2) * 1e9).toBeCloseTo(656.7, 0);
    expect(m.hydrogenLine(4, 2) * 1e9).toBeCloseTo(486.6, 0);
  });
});

describe('college tools and kinematics', () => {
  it('vector algebra against hand values', async () => {
    const m = await import('../../src/models/col1');
    expect(m.mag([3, 2, 2.5])).toBeCloseTo(4.38748, 4);
    expect(m.dot([3, 2, 2.5], [1, -1, 2])).toBe(6);
    expect(m.angleBetween([3, 2, 2.5], [1, -1, 2])).toBeCloseTo(56.06, 1);
    expect(m.cross([1, 0, 0], [0, 1, 0])).toEqual([0, 0, 1]);
    expect(m.cross([2, 1, 0], [1, 3, 0])).toEqual([0, 0, 5]);
    expect(m.dot([10, 5, 0], [4, -2, 0])).toBe(30);
  });
  it('projectile from a height and the best angle', async () => {
    const m = await import('../../src/models/col1');
    const l = m.launch(15, 30, 20);
    expect(l.t).toBeCloseTo(2.9237, 3);
    expect(l.range).toBeCloseTo(37.98, 1);
    expect(l.impactSpeed).toBeCloseTo(24.847, 2);
    expect(m.bestAngle(15, 20)).toBeCloseTo(31.11, 1);
    expect(m.bestAngle(15, 0)).toBeCloseTo(45, 9);
    // the closed-form optimum really is the maximum
    const best = m.bestAngle(15, 20);
    expect(m.launch(15, best, 20).range).toBeGreaterThan(m.launch(15, best + 2, 20).range);
    expect(m.launch(15, best, 20).range).toBeGreaterThan(m.launch(15, best - 2, 20).range);
  });
  it('power-law exponent recovers ½ for pendulum periods', async () => {
    const m = await import('../../src/models/col1');
    const Ls = [0.1, 0.2, 0.4, 0.8, 1.6];
    const fit = m.powerLawExponent(Ls, Ls.map((L) => 2 * Math.PI * Math.sqrt(L / 9.81)));
    expect(fit.k).toBeCloseTo(0.5, 9);
    expect(m.relVel([0, 200, 0], [50, 0, 0])).toEqual([50, 200, 0]);
  });
});

describe('college dynamics', () => {
  it('connected bodies', async () => {
    const m = await import('../../src/models/col2');
    const a = m.atwood(3, 5);
    expect(a.a).toBeCloseTo(2.4525, 4);
    expect(a.T).toBeCloseTo(36.7875, 4);
    const ip = m.inclinePulley(4, 3, 30, 0.2);
    expect(ip.a).toBeCloseTo(0.4304, 3);
    expect(ip.T).toBeCloseTo(28.139, 2);
    expect(m.inclinePulley(4, 1, 30, 0.8).moving).toBe(false);
  });
  it('drag: terminal speeds, time constant and the ODE solution', async () => {
    const m = await import('../../src/models/col2');
    expect(m.quadDrag(80, 1.0, 1.2, 0.7).vt).toBeCloseTo(43.227, 2);
    const l = m.linearDrag(0.002, 0.001);
    expect(l.tau).toBeCloseTo(2, 12);
    expect(l.vt).toBeCloseTo(19.62, 9);
    expect(l.v(2)).toBeCloseTo(12.402, 2);
    // the analytic solution satisfies m dv/dt = mg − bv
    const t = 1.3, h = 1e-5;
    const dv = (l.v(t + h) - l.v(t - h)) / (2 * h);
    expect(0.002 * dv).toBeCloseTo(0.002 * 9.81 - 0.001 * l.v(t), 8);
  });
  it('banked curve and potential-energy diagram', async () => {
    const m = await import('../../src/models/col2');
    const b = m.bankedCurve(100, 15, 0.5);
    expect(b.ideal).toBeCloseTo(16.213, 2);
    expect(b.vmax).toBeCloseTo(29.49, 1);
    expect(b.vmin).toBe(0);
    expect(m.bankedCurve(100, 15, 0).vmin).toBeCloseTo(b.ideal, 9);
    const w = m.doubleWell(1, 4);
    expect(w.U(Math.SQRT2)).toBeCloseTo(-4, 12);
    expect(w.F(Math.SQRT2)).toBeCloseTo(0, 12);
    const tp = m.turningPoints(w.U, -2, -2.6, 2.6);
    expect(tp.length).toBe(4);
    expect(tp[3]).toBeCloseTo(Math.sqrt(2 + Math.SQRT2), 3);
  });
  it('collisions, impulse and centre of mass', async () => {
    const m = await import('../../src/models/col2');
    const e = m.elastic1D(1, 4, 3, 0);
    expect(e.u1).toBeCloseTo(-2, 12);
    expect(e.u2).toBeCloseTo(2, 12);
    const s = m.stick2D(1500, [20, 0], 2500, [0, 15]);
    expect(s.speed).toBeCloseTo(12.006, 2);
    expect(s.angle).toBeCloseTo(51.34, 1);
    expect(m.impulse((t) => 500 * t, 0.2)).toBeCloseTo(10, 6);
    expect(m.centreOfMass([2, 3], [0, 5])).toBeCloseTo(3, 12);
  });
});

describe('college rotation, gravitation, oscillations and waves', () => {
  it('rotation and rolling', async () => {
    const m = await import('../../src/models/col3');
    const s = m.rollDown(0.4, 20, 2);
    expect(s.a).toBeCloseTo(2.3966, 3);
    expect(s.v).toBeCloseTo(3.0961, 3);
    expect(s.t).toBeCloseTo(1.2919, 3);
    expect(m.pointMassesI([2, 3], [0.5, 0.2])).toBeCloseTo(0.62, 12);
    expect(m.parallelAxis(m.rodCentreI(1.2, 0.9), 1.2, 0.45)).toBeCloseTo(0.324, 12);
    const at = m.atwoodPulley(3, 5, 0.01, 0.1);
    expect(at.a).toBeCloseTo(2.18, 3);
    expect(at.T2 - at.T1).toBeCloseTo((0.01 * at.a) / 0.01, 9);
    const sk = m.skater(4, 2 * Math.PI, 1.6);
    expect(sk.w2 / (2 * Math.PI)).toBeCloseTo(2.5, 12);
    expect(sk.K2 / sk.K1).toBeCloseTo(2.5, 12);
  });
  it('gravitation and orbits', async () => {
    const m = await import('../../src/models/col3');
    expect(m.escapeSpeed(5.97e24, 6.37e6)).toBeCloseTo(11185, -1);
    expect(m.orbitalPeriod(1.2742e7)).toBeCloseTo(14318, -1);
    const r0 = 6.771e6, vc = Math.sqrt((6.674e-11 * 5.97e24) / r0);
    const circ = m.orbitFrom(r0, vc);
    expect(circ.e).toBeCloseTo(0, 6);
    expect(circ.T / 60).toBeCloseTo(92.4, 0);
    expect(m.orbitFrom(r0, Math.SQRT2 * vc * 1.001).bound).toBe(false);
    const ell = m.orbitFrom(r0, 1.2 * vc);
    expect(ell.bound).toBe(true);
    expect(ell.rPeri).toBeCloseTo(r0, -1);
    // numeric integration conserves the apoapsis distance to within 0.5 %
    const path = m.orbitPath(r0, 1.2 * vc, ell.T, 5.97e24, 20000);
    const rmax = Math.max(...path.map(([x, y]) => Math.hypot(x, y)));
    expect(Math.abs(rmax - ell.rApo) / ell.rApo).toBeLessThan(0.005);
  });
  it('SHM and waves', async () => {
    const m = await import('../../src/models/col3');
    const s = m.shmMotion(0.5, 20, 0.1);
    expect(s.T).toBeCloseTo(0.99346, 4);
    expect(s.K(s.T / 4) + s.U(s.T / 4)).toBeCloseTo(0.1, 9);
    const d = m.shmMotion(0.5, 20, 0.1, 0.5);
    expect(d.x(4 * s.T) ** 2).toBeLessThan(0.01);
    expect(m.stringWaveSpeed(70, 0.001)).toBeCloseTo(264.575, 2);
    expect(m.harmonic(1, 0.65, 264.575).f).toBeCloseTo(203.5, 1);
    expect(m.wavePower(0.1, 2 * Math.PI * 60, 0.005, 40)).toBeCloseTo(7.106, 2);
  });
});

describe('college thermodynamics', () => {
  it('ideal-gas processes obey the first law', async () => {
    const m = await import('../../src/models/col4');
    const iso = m.gasProcess('isothermal', 1, 0.025, 300, 0.05);
    expect(iso.W).toBeCloseTo(1728.8, 0);
    expect(iso.dU).toBeCloseTo(0, 9);
    const adi = m.gasProcess('adiabatic', 1, 0.025, 300, 0.05);
    expect(adi.T2).toBeCloseTo(188.99, 1);
    expect(adi.Q).toBeCloseTo(0, 6);
    expect(adi.W).toBeCloseTo(1384.4, 0);
    const bar = m.gasProcess('isobaric', 1, 0.025, 300, 0.025 * 4 / 3);
    expect(bar.T2).toBeCloseTo(400, 9);
    expect(bar.Q).toBeCloseTo(2078.5, 0);
    // numerical ∫p dV matches the closed-form work for the adiabat
    let W = 0; const N = 20000;
    for (let i = 0; i < N; i++) { const a = 0.025 + (0.025 * i) / N, b = 0.025 + (0.025 * (i + 1)) / N; W += ((adi.path(a) + adi.path(b)) / 2) * (b - a); }
    expect(W).toBeCloseTo(adi.W, 1);
  });
  it('kinetic theory', async () => {
    const m = await import('../../src/models/col4');
    expect(m.vrms(300, 0.028014)).toBeCloseTo(516.8, 0);
    expect(m.vrms(300, 0.004003)).toBeCloseTo(1367.2, 0);
    expect(m.meanKE(300)).toBeCloseTo(6.2145e-21, 24);
    // the Maxwell distribution is normalised
    const f = m.maxwell(300, 0.028014);
    let s = 0; for (let v = 0; v < 3000; v += 1) s += f(v + 0.5);
    expect(s).toBeCloseTo(1, 4);
  });
  it('entropy', async () => {
    const m = await import('../../src/models/col4');
    const mix = m.mixEntropy(1, 353.15, 1, 293.15);
    expect(mix.Tf).toBeCloseTo(323.15, 9);
    expect(mix.s1).toBeCloseTo(-371.6, 0);
    expect(mix.s2).toBeCloseTo(407.8, 0);
    expect(mix.total).toBeGreaterThan(0);
    expect(m.binom(20, 10)).toBe(184756);
    expect(m.entropyIsothermal(1, 1, 2)).toBeCloseTo(5.763, 3);
  });
});

describe('college electromagnetism models', () => {
  it('electric field and potential', async () => {
    const m = await import('../../src/models/col5');
    const dip = [{ q: 2e-6, x: 0, y: 0 }, { q: -2e-6, x: 0.1, y: 0 }];
    const mid = m.fieldAt(dip, 0.05, 0);
    expect(mid.E).toBeCloseTo(1.4384e7, -3);
    expect(mid.Ex).toBeGreaterThan(0);
    expect(mid.V).toBeCloseTo(0, 6);
    expect(m.fieldAt(dip, -0.05, 0).V).toBeCloseTo(2.3973e5, -1);
    // zero-field point between +4 µC and +1 µC 0.3 m apart
    expect(m.fieldAt([{ q: 4e-6, x: 0, y: 0 }, { q: 1e-6, x: 0.3, y: 0 }], 0.2, 0).E).toBeLessThan(1e-6);
    // E = −dV/dx numerically
    const h = 1e-6, x = 0.13;
    expect(-(m.fieldAt(dip, x + h, 0).V - m.fieldAt(dip, x - h, 0).V) / (2 * h)).toBeCloseTo(m.fieldAt(dip, x, 0).Ex, -2);
    expect(m.lineChargeField(5e-9, 0.1)).toBeCloseTo(899, 6);
    expect(m.sheetField(1e-6)).toBeCloseTo(56471.6, 0);
    expect(m.acceleratedSpeed(1000)).toBeCloseTo(1.8755e7, -3);
  });
  it('capacitance and RC', async () => {
    const m = await import('../../src/models/col5');
    const C = m.parallelPlateC(0.01, 1e-4);
    expect(C).toBeCloseTo(8.854e-10, 15);
    expect(m.capEnergy(C, 100)).toBeCloseTo(4.427e-6, 9);
    expect(m.energyDensity(1e6) * 0.01 * 1e-4).toBeCloseTo(m.capEnergy(C, 100), 12);
    expect(m.seriesC(3, 6)).toBeCloseTo(2, 12);
    const rc = m.rcCharging(12, 1e4, 470e-6);
    expect(rc.tau).toBeCloseTo(4.7, 12);
    expect(rc.i(0)).toBeCloseTo(1.2e-3, 12);
    expect(rc.q(rc.tau * Math.log(10)) / (470e-6 * 12)).toBeCloseTo(0.9, 12);
    // heat in R by numerical integration equals ½CE²
    let Q = 0; const dt = rc.tau / 2000;
    for (let t = 0; t < 20 * rc.tau; t += dt) Q += rc.i(t + dt / 2) ** 2 * 1e4 * dt;
    expect(Q).toBeCloseTo(rc.heat, 5);
    expect(rc.supplied).toBeCloseTo(rc.heat + rc.stored, 12);
  });
  it('magnetic forces and induction', async () => {
    const m = await import('../../src/models/col5');
    const p = m.cyclotron(m.E_CH, m.M_P, 1e6, 0.5);
    expect(p.r).toBeCloseTo(0.020886, 5);
    expect(p.f).toBeCloseTo(7.620e6, -3);
    expect(m.cyclotron(m.E_CH, m.M_P, 2e6, 0.5).T).toBeCloseTo(p.T, 15);
    expect(m.solenoidB(1000, 0.5, 2)).toBeCloseTo(5.0265e-3, 7);
    expect(m.loopCentreB(5, 0.02)).toBeCloseTo(1.5708e-4, 8);
    expect(m.parallelWireForce(10, 10, 0.1)).toBeCloseTo(2e-4, 12);
    const rod = m.slidingRod(0.5, 0.2, 4, 2);
    expect(rod.emf).toBeCloseTo(0.4, 12); expect(rod.I).toBeCloseTo(0.2, 12); expect(rod.F).toBeCloseTo(0.02, 12); expect(rod.P).toBeCloseTo(0.08, 12);
    expect(rod.P).toBeCloseTo(rod.Pelec, 12);
    expect(m.solenoidL(500, 1e-3, 0.5)).toBeCloseTo(6.2832e-4, 8);
    expect(m.solenoidL(400, 2e-3, 0.25)).toBeCloseTo(1.6085e-3, 7);
  });
  it('series RLC', async () => {
    const m = await import('../../src/models/col5');
    const s = m.seriesRLC(20, 0.2, 47e-6, 50);
    expect(s.XL).toBeCloseTo(62.83, 2);
    expect(s.XC).toBeCloseTo(67.73, 2);
    expect(s.Z).toBeCloseTo(20.59, 2);
    expect(s.I).toBeCloseTo(11.17, 2);
    expect(s.phase).toBeCloseTo(-13.76, 1);
    const f0 = m.resonance(0.1, 100e-6);
    expect(f0).toBeCloseTo(50.33, 2);
    expect(m.seriesRLC(10, 0.1, 100e-6, f0).Z).toBeCloseTo(10, 9);
    expect(m.qFactor(10, 0.1, 100e-6)).toBeCloseTo(3.1623, 4);
    expect(m.qFactor(5, 0.2, 20e-6)).toBeCloseTo(20, 9);
  });
});

describe('college optics and modern physics models', () => {
  it('geometric optics', async () => {
    const m = await import('../../src/models/col6');
    expect(m.mirror(10, 30).di).toBeCloseTo(15, 9);
    expect(m.lensmaker(1.5, 20, -20)).toBeCloseTo(20, 9);
    expect(m.lensmaker(1.6, 30, -30)).toBeCloseTo(25, 9);
    const sys = m.twoLens(10, 15, 40, 15);
    expect(sys.di1).toBeCloseTo(30, 9);
    expect(sys.di2).toBeCloseTo(-30, 9);
    expect(sys.m).toBeCloseTo(-6, 9);
    expect(m.twoLens(20, 10, 80, 30).m).toBeCloseTo(2, 9);
    expect(m.telescopeM(120, 4)).toBeCloseTo(-30, 9);
  });
  it('wave optics', async () => {
    const m = await import('../../src/models/col6');
    expect(m.fringeSpacing(600e-9, 2, 2e-4)).toBeCloseTo(6e-3, 12);
    expect(m.gratingAngle(1e-3 / 600, 1, 589e-9)).toBeCloseTo(20.70, 2);
    expect(m.gratingAngle(1e-3 / 600, 2, 589e-9)).toBeCloseTo(44.98, 2);
    expect(m.gratingAngle(1e-3 / 600, 3, 589e-9)).toBeNull();
    expect(m.arCoating(600e-9, 1.38)).toBeCloseTo(108.7e-9, 10);
    expect(m.rayleigh(550e-9, 0.1)).toBeCloseTo(6.71e-6, 8);
    // bright fringe at d sin θ = λ, dark at λ/2; single-slit minimum at a sin θ = λ
    expect(m.doubleSlit(2e-4, 600e-9, Math.asin(600e-9 / 2e-4))).toBeCloseTo(1, 9);
    expect(m.doubleSlit(2e-4, 600e-9, Math.asin(300e-9 / 2e-4))).toBeCloseTo(0, 9);
    expect(m.singleSlit(5e-5, 600e-9, Math.asin(600e-9 / 5e-5))).toBeCloseTo(0, 9);
    expect(m.grating(8, 2e-6, 600e-9, Math.asin(0.3))).toBeCloseTo(1, 9);
  });
  it('relativity', async () => {
    const m = await import('../../src/models/col6');
    expect(m.gamma(0.6)).toBeCloseTo(1.25, 12);
    expect(m.gamma(0.995)).toBeCloseTo(10.01, 2);
    expect(m.velocityAdd(0.5, 0.5)).toBeCloseTo(0.8, 12);
    expect(m.velocityAdd(0.99, 1)).toBeCloseTo(1, 12);
    expect(m.relKE(0.8).rel * 938.27).toBeCloseTo(625.5, 1);
    expect(m.relKE(0.001).rel / m.relKE(0.001).classical).toBeCloseTo(1, 5);
  });
  it('photons and matter waves', async () => {
    const m = await import('../../src/models/col6');
    expect(m.wienPeak(5800) * 1e9).toBeCloseTo(499.7, 1);
    expect(m.stefan(1000)).toBeCloseTo(56700, 6);
    expect(m.comptonShift(180) * 1e12).toBeCloseTo(4.853, 3);
    expect(m.deBroglieV(100) * 1e9).toBeCloseTo(0.1227, 4);
    // Planck curve peaks where Wien says
    const T = 4000, lp = m.wienPeak(T);
    expect(m.planck(lp, T)).toBeGreaterThan(m.planck(lp * 0.98, T));
    expect(m.planck(lp, T)).toBeGreaterThan(m.planck(lp * 1.02, T));
    // ∫B dλ over all λ × π equals σT⁴
    let s = 0; const dl = 1e-9;
    for (let l = 50e-9; l < 200e-6; l += dl) s += m.planck(l + dl / 2, T) * dl;
    expect((Math.PI * s) / m.stefan(T)).toBeCloseTo(1, 2);
  });
});
