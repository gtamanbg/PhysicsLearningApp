/** College models: vectors in 3D, projectile motion with vectors, relative velocity, power-law fitting for dimensional analysis. */

export type V3 = [number, number, number];
export const G = 9.81;

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (k: number, a: V3): V3 => [k * a[0], k * a[1], k * a[2]];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const mag = (a: V3) => Math.sqrt(dot(a, a));
/** Angle between two non-zero vectors, degrees. */
export const angleBetween = (a: V3, b: V3) => (Math.acos(Math.max(-1, Math.min(1, dot(a, b) / (mag(a) * mag(b))))) * 180) / Math.PI;
/** Scalar projection of a on b. */
export const projection = (a: V3, b: V3) => dot(a, b) / mag(b);

/** Launch from height h at speed v0 and angle θ; returns time of flight and range (level ground below). */
export function launch(v0: number, deg: number, h = 0, g = G) {
  const th = (deg * Math.PI) / 180, vx = v0 * Math.cos(th), vy = v0 * Math.sin(th);
  const t = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g;
  return { t, range: vx * t, vx, vy, impactSpeed: Math.hypot(vx, vy - g * t), impactAngle: (Math.atan2(g * t - vy, vx) * 180) / Math.PI };
}
/** Launch angle that maximises the range from height h (closed form). */
export const bestAngle = (v0: number, h: number, g = G) => (Math.atan(v0 / Math.sqrt(v0 * v0 + 2 * g * h)) * 180) / Math.PI;

/** Velocity of A relative to the ground given A relative to B and B relative to the ground. */
export const relVel = (vAB: V3, vBG: V3): V3 => add(vAB, vBG);

/** Least-squares slope of log y against log x (power-law exponent). */
export function powerLawExponent(xs: number[], ys: number[]) {
  const lx = xs.map(Math.log), ly = ys.map(Math.log), n = xs.length;
  const mx = lx.reduce((a, b) => a + b, 0) / n, my = ly.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) { num += (lx[i] - mx) * (ly[i] - my); den += (lx[i] - mx) ** 2; }
  const k = num / den;
  return { k, A: Math.exp(my - k * mx) };
}
