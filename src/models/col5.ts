/** College models: electrostatics, capacitance, RC circuits, magnetic forces, induction, AC circuits. */

export const K = 8.99e9;
export const EPS0 = 8.854e-12;
export const MU0 = 4 * Math.PI * 1e-7;
export const E_CH = 1.602e-19;
export const M_E = 9.109e-31;
export const M_P = 1.673e-27;

export type Charge = { q: number; x: number; y: number };
/** Electric field and potential of point charges at (x, y). */
export function fieldAt(charges: Charge[], x: number, y: number) {
  let Ex = 0, Ey = 0, V = 0;
  for (const c of charges) {
    const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r = Math.sqrt(r2);
    if (r < 1e-9) continue;
    Ex += (K * c.q * dx) / (r2 * r); Ey += (K * c.q * dy) / (r2 * r); V += (K * c.q) / r;
  }
  return { Ex, Ey, E: Math.hypot(Ex, Ey), V };
}
export const lineChargeField = (lambda: number, r: number) => (2 * K * lambda) / r;
export const sheetField = (sigma: number) => sigma / (2 * EPS0);
export const acceleratedSpeed = (V: number, q = E_CH, m = M_E) => Math.sqrt((2 * q * V) / m);

export const parallelPlateC = (A: number, d: number, kappa = 1) => (kappa * EPS0 * A) / d;
export const capEnergy = (C: number, V: number) => 0.5 * C * V * V;
export const energyDensity = (E: number) => 0.5 * EPS0 * E * E;
export const seriesC = (...cs: number[]) => 1 / cs.reduce((a, c) => a + 1 / c, 0);

/** RC charging from 0 with emf E. */
export function rcCharging(E: number, R: number, C: number) {
  const tau = R * C;
  return { tau, q: (t: number) => C * E * (1 - Math.exp(-t / tau)), i: (t: number) => (E / R) * Math.exp(-t / tau), heat: 0.5 * C * E * E, stored: 0.5 * C * E * E, supplied: C * E * E };
}

/** Charged particle in a uniform magnetic field (velocity ⟂ B). */
export function cyclotron(q: number, m: number, v: number, B: number) {
  const r = (m * v) / (Math.abs(q) * B);
  return { r, T: (2 * Math.PI * m) / (Math.abs(q) * B), f: (Math.abs(q) * B) / (2 * Math.PI * m) };
}
export const solenoidB = (N: number, l: number, I: number) => (MU0 * N * I) / l;
export const loopCentreB = (I: number, R: number) => (MU0 * I) / (2 * R);
export const parallelWireForce = (I1: number, I2: number, d: number) => (MU0 * I1 * I2) / (2 * Math.PI * d);

/** Conducting rod sliding on rails in field B. */
export function slidingRod(B: number, L: number, v: number, R: number) {
  const emf = B * L * v, I = emf / R, F = B * I * L;
  return { emf, I, F, P: F * v, Pelec: I * I * R };
}
export const solenoidL = (N: number, A: number, l: number) => (MU0 * N * N * A) / l;

/** Series RLC driven at frequency f by an rms voltage V. */
export function seriesRLC(R: number, L: number, C: number, f: number, V = 230) {
  const w = 2 * Math.PI * f, XL = w * L, XC = 1 / (w * C), X = XL - XC;
  const Z = Math.hypot(R, X), I = V / Z;
  return { XL, XC, Z, I, phase: (Math.atan2(X, R) * 180) / Math.PI, P: I * I * R };
}
export const resonance = (L: number, C: number) => 1 / (2 * Math.PI * Math.sqrt(L * C));
export const qFactor = (R: number, L: number, C: number) => Math.sqrt(L / C) / R;
