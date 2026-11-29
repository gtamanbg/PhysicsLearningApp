/** College models: rotation, rolling, angular momentum, gravitation and orbits, SHM, waves on strings. */

export const G = 9.81;
export const G_N = 6.674e-11;
export const M_E = 5.97e24;
export const R_E = 6.371e6;

/** Moments of inertia as multiples of M R² (rolling shapes) */
export const SHAPES: Record<string, { name: string; k: number }> = {
  hoop: { name: 'thin hoop', k: 1 },
  disc: { name: 'solid disc / cylinder', k: 0.5 },
  sphere: { name: 'solid sphere', k: 0.4 },
  shell: { name: 'hollow sphere', k: 2 / 3 },
};
export const pointMassesI = (ms: number[], rs: number[]) => ms.reduce((a, m, i) => a + m * rs[i] * rs[i], 0);
export const rodCentreI = (M: number, L: number) => (M * L * L) / 12;
export const parallelAxis = (Icm: number, M: number, d: number) => Icm + M * d * d;

/** Rolling without slipping down an incline of length L: acceleration, time, final speed. */
export function rollDown(k: number, deg: number, L: number, g = G) {
  const a = (g * Math.sin((deg * Math.PI) / 180)) / (1 + k);
  return { a, t: Math.sqrt((2 * L) / a), v: Math.sqrt(2 * a * L) };
}
/** Atwood machine with a pulley of moment of inertia I and radius R. */
export const atwoodPulley = (m1: number, m2: number, I: number, R: number, g = G) => {
  const a = ((m2 - m1) * g) / (m1 + m2 + I / (R * R));
  return { a, T1: m1 * (g + a), T2: m2 * (g - a) };
};
/** Constant angular acceleration. */
export const angularKinematics = (w0: number, alpha: number, t: number) => ({ w: w0 + alpha * t, theta: w0 * t + 0.5 * alpha * t * t });

/** Spinning skater: angular momentum conserved. */
export function skater(I1: number, w1: number, I2: number) {
  const w2 = (I1 * w1) / I2;
  return { w2, K1: 0.5 * I1 * w1 * w1, K2: 0.5 * I2 * w2 * w2 };
}

export const escapeSpeed = (M: number, R: number) => Math.sqrt((2 * G_N * M) / R);
export const orbitalPeriod = (r: number, M = M_E) => 2 * Math.PI * Math.sqrt((r * r * r) / (G_N * M));
export const gravPE = (M: number, m: number, r: number) => (-G_N * M * m) / r;
/** Orbit launched horizontally at distance r0 with speed v0 (2-body, central mass M). */
export function orbitFrom(r0: number, v0: number, M = M_E) {
  const mu = G_N * M;
  const eps = 0.5 * v0 * v0 - mu / r0; // specific energy
  const h = r0 * v0;
  const e = Math.sqrt(Math.max(0, 1 + (2 * eps * h * h) / (mu * mu)));
  const a = eps < 0 ? -mu / (2 * eps) : Infinity;
  return { eps, e, a, bound: eps < 0, T: eps < 0 ? 2 * Math.PI * Math.sqrt((a * a * a) / mu) : Infinity, rPeri: (h * h) / (mu * (1 + e)), rApo: e < 1 ? (h * h) / (mu * (1 - e)) : Infinity };
}
/** Numerically integrate an orbit (velocity Verlet) for drawing; returns [x, y] points in metres. */
export function orbitPath(r0: number, v0: number, tMax: number, M = M_E, n = 3000) {
  const mu = G_N * M, dt = tMax / n;
  let x = r0, y = 0, vx = 0, vy = v0;
  const acc = (px: number, py: number) => { const r3 = Math.pow(px * px + py * py, 1.5); return [(-mu * px) / r3, (-mu * py) / r3]; };
  let [ax, ay] = acc(x, y);
  const pts: [number, number][] = [[x, y]];
  for (let i = 0; i < n; i++) {
    x += vx * dt + 0.5 * ax * dt * dt; y += vy * dt + 0.5 * ay * dt * dt;
    const [nax, nay] = acc(x, y);
    vx += 0.5 * (ax + nax) * dt; vy += 0.5 * (ay + nay) * dt; ax = nax; ay = nay;
    pts.push([x, y]);
    if (Math.hypot(x, y) < R_E * 0.999) break;
  }
  return pts;
}

/** Damped SHM: x(t) = A e^(−γt) cos(ω_d t), with γ = b/(2m), ω_d = √(ω₀² − γ²). */
export function shmMotion(m: number, k: number, A: number, b = 0) {
  const w0 = Math.sqrt(k / m), gam = b / (2 * m), wd = Math.sqrt(Math.max(0, w0 * w0 - gam * gam));
  const x = (t: number) => A * Math.exp(-gam * t) * Math.cos(wd * t);
  const v = (t: number) => A * Math.exp(-gam * t) * (-gam * Math.cos(wd * t) - wd * Math.sin(wd * t));
  return { w0, wd, gam, T: (2 * Math.PI) / w0, x, v, U: (t: number) => 0.5 * k * x(t) ** 2, K: (t: number) => 0.5 * m * v(t) ** 2 };
}

export const stringWaveSpeed = (F: number, mu: number) => Math.sqrt(F / mu);
/** Standing waves on a string fixed at both ends. */
export const harmonic = (n: number, L: number, v: number) => ({ lambda: (2 * L) / n, f: (n * v) / (2 * L) });
/** Average power of a sinusoidal wave on a string. */
export const wavePower = (mu: number, w: number, A: number, v: number) => 0.5 * mu * w * w * A * A * v;
