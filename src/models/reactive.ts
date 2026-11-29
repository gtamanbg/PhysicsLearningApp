/**
 * Capacitance, reactance, impedance, AC power and power-factor correction,
 * plus complex (phasor) arithmetic. Ideal components; sinusoidal steady
 * state; RMS values. Angles in degrees unless stated.
 */
import { add, abs, argDeg, polar, type C } from './threephase';

export const EPS0 = 8.854e-12; // F/m, electric constant

// ---------------------------------------------------------------- complex numbers
export const cplx = (re: number, im = 0): C => ({ re, im });
export const mul = (a: C, b: C): C => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
export const conj = (a: C): C => ({ re: a.re, im: -a.im });
export function div(a: C, b: C): C {
  const d = b.re * b.re + b.im * b.im;
  if (d === 0) throw new RangeError('division by zero');
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
}
export const inv = (a: C) => div(cplx(1), a);
export { add, abs, argDeg, polar };
export const toPolar = (a: C) => ({ mag: abs(a), deg: argDeg(a) });

// ---------------------------------------------------------------- capacitors
/** Parallel-plate capacitor: C = ε₀ ε_r A / d. */
export const plateCapacitance = (A: number, d: number, epsR = 1) => (EPS0 * epsR * A) / d;
export const capEnergy = (C: number, V: number) => 0.5 * C * V * V;
export const capCharge = (C: number, V: number) => C * V;
export const parallelC = (...cs: number[]) => cs.reduce((a, b) => a + b, 0);
export const seriesC = (...cs: number[]) => 1 / cs.reduce((a, b) => a + 1 / b, 0);
/** RC charging from 0 towards V0: v(t) = V0 (1 − e^(−t/RC)). */
export const rcCharge = (V0: number, R: number, C: number, t: number) => V0 * (1 - Math.exp(-t / (R * C)));
/** RC discharge from V0: v(t) = V0 e^(−t/RC). */
export const rcDischarge = (V0: number, R: number, C: number, t: number) => V0 * Math.exp(-t / (R * C));
/** Time for a discharge from V0 to fall to V: t = RC ln(V0/V). */
export const timeToDischarge = (V0: number, V: number, R: number, C: number) => R * C * Math.log(V0 / V);

// ---------------------------------------------------------------- reactance and impedance
export const XL = (f: number, L: number) => 2 * Math.PI * f * L;
export const XC = (f: number, C: number) => (C > 0 ? 1 / (2 * Math.PI * f * C) : Infinity);
export const resonantFrequency = (L: number, C: number) => 1 / (2 * Math.PI * Math.sqrt(L * C));

/** Complex impedances of ideal components at frequency f. */
export const ZR = (R: number): C => cplx(R);
export const ZL = (f: number, L: number): C => cplx(0, XL(f, L));
export const ZC = (f: number, C: number): C => cplx(0, -XC(f, C));

/**
 * Series R–L–C on a voltage V (RMS, reference phase 0°). Omit a component by
 * passing L = 0 or C = 0 (C = 0 means "no capacitor", i.e. short-circuited, not open).
 */
export function seriesRLC(V: number, f: number, R: number, L: number, C: number) {
  const X = XL(f, L) - (C > 0 ? XC(f, C) : 0);
  const Z = Math.hypot(R, X);
  const phiDeg = (Math.atan2(X, R) * 180) / Math.PI; // voltage leads current by φ
  const I = V / Z;
  return { X, Z, phiDeg, I, VR: I * R, VL: I * XL(f, L), VC: C > 0 ? I * XC(f, C) : 0, pf: R / Z, Zc: cplx(R, X) };
}

/** Parallel combination of complex impedances. */
export const parallelZ = (...zs: C[]): C => inv(zs.reduce((a, z) => add(a, inv(z)), cplx(0)));

// ---------------------------------------------------------------- power
/** AC power from RMS V, I and the phase angle φ (current lags for φ > 0). */
export function acPower(V: number, I: number, phiDeg: number) {
  const ph = (phiDeg * Math.PI) / 180;
  return { P: V * I * Math.cos(ph), Q: V * I * Math.sin(ph), S: V * I, pf: Math.cos(ph) };
}

/** Complex power S = V I* = P + jQ. */
export const complexPower = (V: C, I: C): C => mul(V, conj(I));

/**
 * Single-phase power-factor correction with a parallel capacitor:
 * from cos φ1 to cos φ2 at real power P, voltage V, frequency f.
 */
export function pfCorrection(P: number, pf1: number, pf2: number, V = 230, f = 50) {
  const t1 = Math.tan(Math.acos(pf1)), t2 = Math.tan(Math.acos(pf2));
  const Q1 = P * t1, Q2 = P * t2, Qc = Q1 - Q2;
  const C = Qc / (2 * Math.PI * f * V * V);
  return { Q1, Q2, Qc, C, I1: P / (V * pf1), I2: P / (V * pf2), S1: P / pf1, S2: P / pf2 };
}

/** Capacitor reactive power at V, f: Q_C = V² ω C. */
export const capReactivePower = (C: number, V = 230, f = 50) => V * V * 2 * Math.PI * f * C;
