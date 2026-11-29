/** College models: connected bodies, drag, banked curves, potential-energy curves, collisions. */

export const G = 9.81;
const rad = (d: number) => (d * Math.PI) / 180;

/** Block m1 on an incline (angle θ, kinetic friction μ) tied over a pulley to a hanging mass m2. Positive a: m2 descends. */
export function inclinePulley(m1: number, m2: number, deg: number, mu: number, g = G) {
  const s = Math.sin(rad(deg)), c = Math.cos(rad(deg));
  const drive = m2 * g - m1 * g * s;
  const fric = mu * m1 * g * c;
  let a: number;
  if (Math.abs(drive) <= fric) a = 0; // treated as stuck (μs taken equal to μk here)
  else a = (drive - Math.sign(drive) * fric) / (m1 + m2);
  const T = m2 * (g - a);
  return { a, T, moving: a !== 0, direction: a > 0 ? 'm2 down' : a < 0 ? 'm2 up' : 'at rest' };
}
/** Ideal Atwood machine. */
export const atwood = (m1: number, m2: number, g = G) => ({ a: ((m2 - m1) * g) / (m1 + m2), T: (2 * m1 * m2 * g) / (m1 + m2) });

/** Linear drag F = −bv from rest: v(t) = v_t(1 − e^(−t/τ)). */
export function linearDrag(m: number, b: number, g = G) {
  const vt = (m * g) / b, tau = m / b;
  return { vt, tau, v: (t: number) => vt * (1 - Math.exp(-t / tau)) };
}
/** Quadratic drag F = ½CρAv² from rest: v(t) = v_t tanh(gt/v_t). */
export function quadDrag(m: number, C: number, rho: number, A: number, g = G) {
  const vt = Math.sqrt((2 * m * g) / (C * rho * A));
  return { vt, v: (t: number) => vt * Math.tanh((g * t) / vt) };
}

/** Banked curve: ideal (frictionless) speed and the speed range with static friction μ. */
export function bankedCurve(R: number, deg: number, mu: number, g = G) {
  const t = Math.tan(rad(deg)), s = Math.sin(rad(deg)), c = Math.cos(rad(deg));
  const ideal = Math.sqrt(R * g * t);
  const maxDen = c - mu * s;
  const vmax = maxDen > 0 ? Math.sqrt((R * g * (s + mu * c)) / maxDen) : Infinity;
  const minNum = s - mu * c;
  const vmin = minNum > 0 ? Math.sqrt((R * g * minNum) / (c + mu * s)) : 0;
  return { ideal, vmin, vmax };
}

/** A double-well potential U(x) = a x⁴ − b x² (J, m) and its force. */
export const doubleWell = (a: number, b: number) => ({ U: (x: number) => a * x ** 4 - b * x * x, F: (x: number) => -(4 * a * x ** 3 - 2 * b * x) });
/** Turning points of motion with energy E in U(x) on a grid (sign changes of E − U). */
export function turningPoints(U: (x: number) => number, E: number, a: number, b: number, n = 4000) {
  const pts: number[] = [];
  let prev = E - U(a);
  for (let i = 1; i <= n; i++) {
    const x = a + ((b - a) * i) / n, cur = E - U(x);
    if ((prev < 0 && cur >= 0) || (prev >= 0 && cur < 0)) {
      const x0 = x - (b - a) / n;
      pts.push(x0 + ((x - x0) * prev) / (prev - cur));
    }
    prev = cur;
  }
  return pts;
}

/** One-dimensional elastic collision (closed form). */
export function elastic1D(m1: number, v1: number, m2: number, v2: number) {
  return { u1: ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2), u2: ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2) };
}
/** Perfectly inelastic collision in 2D. */
export function stick2D(m1: number, v1: [number, number], m2: number, v2: [number, number]) {
  const px = m1 * v1[0] + m2 * v2[0], py = m1 * v1[1] + m2 * v2[1], M = m1 + m2;
  const v: [number, number] = [px / M, py / M];
  return { v, speed: Math.hypot(...v), angle: (Math.atan2(v[1], v[0]) * 180) / Math.PI };
}
/** Centre of mass of point masses on a line. */
export const centreOfMass = (ms: number[], xs: number[]) => ms.reduce((a, m, i) => a + m * xs[i], 0) / ms.reduce((a, b) => a + b, 0);
/** Impulse of a force F(t) sampled over [0, T] (trapezium rule). */
export function impulse(F: (t: number) => number, T: number, n = 2000) {
  let s = 0;
  for (let i = 0; i < n; i++) { const a = (T * i) / n, b = (T * (i + 1)) / n; s += ((F(a) + F(b)) / 2) * (b - a); }
  return s;
}
