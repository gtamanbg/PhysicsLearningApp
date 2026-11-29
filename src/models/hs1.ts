/** High-school models: uncertainty, density, vectors, free fall and projectiles (no air resistance). */

export const G = 9.81;

export function meanAndSpread(xs: number[]) {
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
  const half = (Math.max(...xs) - Math.min(...xs)) / 2;
  return { mean, half, pct: (100 * half) / Math.abs(mean) };
}
/** Sum or difference: absolute uncertainties add. */
export const addUnc = (...us: number[]) => us.reduce((a, b) => a + b, 0);
/** Product or quotient: percentage uncertainties add. */
export const pctUnc = (...pairs: [number, number][]) => pairs.reduce((a, [v, u]) => a + (100 * u) / Math.abs(v), 0);

export const density = (m: number, V: number) => m / V;

export const resultant = (a: number, b: number) => Math.hypot(a, b);
export const angleDeg = (opp: number, adj: number) => (Math.atan2(opp, adj) * 180) / Math.PI;

/** Vertical motion with up positive: y(t) = y0 + v0 t − ½ g t². Time to reach y = 0 (ground). */
export function vertical(y0: number, v0: number, g = G) {
  const tGround = (v0 + Math.sqrt(v0 * v0 + 2 * g * y0)) / g;
  const tTop = v0 > 0 ? v0 / g : 0;
  const yMax = y0 + (v0 > 0 ? (v0 * v0) / (2 * g) : 0);
  return { tGround, vImpact: v0 - g * tGround, tTop, yMax, y: (t: number) => y0 + v0 * t - 0.5 * g * t * t };
}

/** Projectile from height h0 with speed v0 at angle θ above horizontal. */
export function projectile(v0: number, deg: number, h0 = 0, g = G) {
  const th = (deg * Math.PI) / 180;
  const vx = v0 * Math.cos(th), vy = v0 * Math.sin(th);
  const vert = vertical(h0, vy, g);
  return { vx, vy, tFlight: vert.tGround, range: vx * vert.tGround, hMax: vert.yMax, tTop: vert.tTop, path: (t: number) => [vx * t, vert.y(t)] as [number, number] };
}
/** Level-ground range R = v² sin 2θ / g. */
export const levelRange = (v0: number, deg: number, g = G) => (v0 * v0 * Math.sin((2 * deg * Math.PI) / 180)) / g;
