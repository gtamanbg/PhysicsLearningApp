/**
 * Single- and three-phase supply models. Ideal sinusoidal sources, 50 Hz,
 * phase voltage 230 V RMS by default; loads resistive unless stated.
 * Phasors are RMS complex numbers: L1 at 0°, L2 at −120°, L3 at +120°
 * (phase sequence L1–L2–L3).
 */

export interface C { re: number; im: number }
export const cx = (re: number, im = 0): C => ({ re, im });
export const polar = (mag: number, deg: number): C => ({ re: mag * Math.cos((deg * Math.PI) / 180), im: mag * Math.sin((deg * Math.PI) / 180) });
export const add = (a: C, b: C): C => ({ re: a.re + b.re, im: a.im + b.im });
export const sub = (a: C, b: C): C => ({ re: a.re - b.re, im: a.im - b.im });
export const scale = (a: C, k: number): C => ({ re: a.re * k, im: a.im * k });
export const abs = (a: C) => Math.hypot(a.re, a.im);
export const argDeg = (a: C) => (Math.atan2(a.im, a.re) * 180) / Math.PI;

export const PHASE_ANGLES = [0, -120, 120] as const;

export function phaseVoltages(Vph = 230): [C, C, C] {
  return [polar(Vph, 0), polar(Vph, -120), polar(Vph, 120)];
}

/** Line (phase-to-phase) voltage of a star system: √3 × phase voltage. */
export const lineVoltage = (Vph = 230) => Math.sqrt(3) * Vph;

/** Instantaneous phase voltage (V) of phase k (0, 1, 2) at time t (s). */
export function instantaneous(k: 0 | 1 | 2, t: number, Vph = 230, f = 50): number {
  return Math.SQRT2 * Vph * Math.sin(2 * Math.PI * f * t + (PHASE_ANGLES[k] * Math.PI) / 180);
}

/**
 * Neutral current for resistive loads drawing RMS currents Ia, Ib, Ic, each in
 * phase with its own phase voltage: the phasor sum. Magnitude
 * √(Ia² + Ib² + Ic² − IaIb − IbIc − IcIa).
 */
export function neutralCurrent(Ia: number, Ib: number, Ic: number) {
  const s = add(add(polar(Ia, 0), polar(Ib, -120)), polar(Ic, 120));
  const m = abs(s);
  // clean floating-point residue so a balanced load reports exactly 0 A
  return { phasor: s, magnitude: m < 1e-9 * Math.max(1, Ia, Ib, Ic) ? 0 : m };
}

/**
 * Broken (lost) neutral with resistive loads in star: the load star point
 * floats to the voltage that makes the three currents sum to zero
 * (Millman’s theorem). Loads are given by the current each would draw at the
 * nominal phase voltage (0 = nothing connected). Returns the star-point
 * shift and the voltage across each load.
 */
export function brokenNeutral(Ia: number, Ib: number, Ic: number, Vph = 230) {
  const V = phaseVoltages(Vph);
  const G = [Ia, Ib, Ic].map((I) => I / Vph); // conductances
  const gSum = G[0] + G[1] + G[2];
  if (gSum === 0) return { shift: cx(0), shiftMag: 0, loadV: [0, 0, 0] as number[] };
  const num = add(add(scale(V[0], G[0]), scale(V[1], G[1])), scale(V[2], G[2]));
  const Vn = scale(num, 1 / gSum);
  const loadV = V.map((v) => abs(sub(v, Vn))); // voltage from each line to the floating star point (across the load, if connected)
  const shiftMag = abs(Vn) < 1e-9 * Vph ? 0 : abs(Vn);
  return { shift: Vn, shiftMag, loadV };
}

/** Total power of a three-phase load: P = √3 V_L I cos φ (balanced) — equivalently 3 V_ph I cos φ. */
export const threePhasePower = (VL: number, I: number, pf = 1) => Math.sqrt(3) * VL * I * pf;

/** Line current of a balanced three-phase load of power P at line voltage V_L. */
export const threePhaseCurrent = (P: number, VL = 400, pf = 1) => P / (Math.sqrt(3) * VL * pf);

// ------------------------------------------------------------ single-phase socket

export type SocketCondition = 'healthy' | 'reversed' | 'open-neutral' | 'open-pe' | 'open-line';

/** Neutral voltage relative to earth at the load caused by the return current: I × R_N. */
export const neutralRise = (I: number, RN: number) => I * RN;

/**
 * Idealised voltmeter readings (RMS) at a socket under single faults, for a
 * 230 V supply. "N–PE" in a healthy circuit is the small neutral rise caused by
 * load currents (here 2 V as an illustration). For an open neutral, another
 * load on the same circuit is assumed switched on (otherwise the N terminal floats).
 * A null reading means the voltmeter has no defined reference (floating conductor).
 */
export function socketReadings(c: SocketCondition, nRise = 2): { LN: number | null; LPE: number | null; NPE: number | null } {
  switch (c) {
    case 'healthy': return { LN: 230, LPE: 230, NPE: nRise };
    case 'reversed': return { LN: 230, LPE: nRise, NPE: 230 };
    case 'open-neutral': return { LN: 0, LPE: 230, NPE: 230 };
    case 'open-pe': return { LN: 230, LPE: null, NPE: null };
    case 'open-line': return { LN: 0, LPE: 0, NPE: 0 };
  }
}
