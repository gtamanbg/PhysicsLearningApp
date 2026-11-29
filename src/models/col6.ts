/** College models: geometric and wave optics, special relativity, early quantum physics. */
import { thinLens } from './hs5';

export const C = 2.998e8;
export const H = 6.626e-34;
export const KB = 1.381e-23;
export const SIGMA = 5.670e-8;
export const WIEN_B = 2.898e-3;
export const M_E = 9.109e-31;
export const E_CH = 1.602e-19;

/** Spherical mirror (f = R/2, concave positive): same equation as a thin lens. */
export const mirror = (f: number, dObj: number) => thinLens(f, dObj);
/** Lensmaker’s equation (R positive when the centre of curvature is on the outgoing side). */
export const lensmaker = (n: number, R1: number, R2: number) => 1 / ((n - 1) * (1 / R1 - 1 / R2));
/** Two thin lenses a distance d apart; object at dObj before lens 1. */
export function twoLens(f1: number, f2: number, d: number, dObj: number) {
  const a = thinLens(f1, dObj);
  const d2 = d - a.di;
  const b = thinLens(f2, d2);
  return { di1: a.di, m1: a.m, dObj2: d2, di2: b.di, m2: b.m, m: a.m * b.m };
}
export const telescopeM = (fo: number, fe: number) => -fo / fe;

/** Double-slit intensity at angle θ (radians), ignoring the single-slit envelope. */
export const doubleSlit = (d: number, lambda: number, theta: number) => Math.cos((Math.PI * d * Math.sin(theta)) / lambda) ** 2;
/** Single-slit intensity (sin β / β)². */
export function singleSlit(a: number, lambda: number, theta: number) {
  const b = (Math.PI * a * Math.sin(theta)) / lambda;
  return Math.abs(b) < 1e-9 ? 1 : (Math.sin(b) / b) ** 2;
}
/** N-slit grating intensity, normalised to 1 at the principal maxima. */
export function grating(N: number, d: number, lambda: number, theta: number) {
  const p = (Math.PI * d * Math.sin(theta)) / lambda;
  const s = Math.sin(p);
  return Math.abs(s) < 1e-9 ? 1 : (Math.sin(N * p) / (N * s)) ** 2;
}
export const fringeSpacing = (lambda: number, L: number, d: number) => (lambda * L) / d;
/** Grating angle in degrees for order m, or null if the order does not exist. */
export function gratingAngle(d: number, m: number, lambda: number) {
  const s = (m * lambda) / d;
  return Math.abs(s) > 1 ? null : (Math.asin(s) * 180) / Math.PI;
}
/** Minimum thickness of a quarter-wave anti-reflection coating. */
export const arCoating = (lambda: number, n: number) => lambda / (4 * n);
export const rayleigh = (lambda: number, D: number) => (1.22 * lambda) / D;

export const gamma = (beta: number) => 1 / Math.sqrt(1 - beta * beta);
export const velocityAdd = (u: number, v: number) => (u + v) / (1 + u * v);
/** Kinetic energy relativistic and classical, in units of mc². */
export const relKE = (beta: number) => ({ rel: gamma(beta) - 1, classical: 0.5 * beta * beta });

/** Planck spectral radiance B_λ (W per m² per sr per m). */
export function planck(lambda: number, T: number) {
  return (2 * H * C * C) / lambda ** 5 / Math.expm1((H * C) / (lambda * KB * T));
}
export const wienPeak = (T: number) => WIEN_B / T;
export const stefan = (T: number, e = 1) => e * SIGMA * T ** 4;
export const comptonShift = (thetaDeg: number) => (H / (M_E * C)) * (1 - Math.cos((thetaDeg * Math.PI) / 180));
export const deBroglie = (m: number, v: number) => H / (m * v);
/** de Broglie wavelength of a charge accelerated from rest through V volts (non-relativistic). */
export const deBroglieV = (V: number, m = M_E, q = E_CH) => H / Math.sqrt(2 * m * q * V);
export const bohrRadius = (n: number) => 5.29e-11 * n * n;
