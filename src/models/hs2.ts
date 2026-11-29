/** High-school mechanics models: friction, moments, gravitation, circular motion, energy, momentum, machines. */

export const G = 9.81;
export const G_NEWTON = 6.674e-11;
export const M_EARTH = 5.97e24;
export const R_EARTH = 6.371e6;

/** Block on a level surface pushed horizontally with force F. */
export function frictionBlock(F: number, m: number, muS: number, muK: number, g = G) {
  const N = m * g, fsMax = muS * N, fk = muK * N;
  const sliding = F > fsMax;
  const friction = sliding ? fk : F;
  const net = F - friction;
  return { N, fsMax, fk, sliding, friction, net, a: net / m };
}
/** Angle at which a block starts to slide down a slope: tan θ = μs. */
export const slipAngle = (muS: number) => (Math.atan(muS) * 180) / Math.PI;
/** Shortest stopping distance on a level road, friction-limited: v²/(2μg). */
export const brakingDistance = (v: number, mu: number, g = G) => (v * v) / (2 * mu * g);

/** Net moment about a pivot of point loads [force, signed distance] (anticlockwise positive for d < 0, i.e. left of pivot). */
export function moments(loads: [number, number][]) {
  let acw = 0, cw = 0;
  for (const [F, d] of loads) { if (d < 0) acw += F * -d; else cw += F * d; }
  return { acw, cw, net: cw - acw };
}
/** Uniform beam of length L and weight W on supports at both ends, with point loads [F, x from left]. */
export function beamSupports(L: number, W: number, loads: [number, number][]) {
  const total = W + loads.reduce((a, [F]) => a + F, 0);
  const momA = W * (L / 2) + loads.reduce((a, [F, x]) => a + F * x, 0);
  const RB = momA / L;
  return { RA: total - RB, RB };
}

export const gravForce = (m1: number, m2: number, r: number) => (G_NEWTON * m1 * m2) / (r * r);
export const gSurface = (M: number, R: number) => (G_NEWTON * M) / (R * R);
export const gAtAltitude = (h: number, M = M_EARTH, R = R_EARTH) => (G_NEWTON * M) / ((R + h) * (R + h));

export const centripetalAcc = (v: number, r: number) => (v * v) / r;
export const speedFromPeriod = (r: number, T: number) => (2 * Math.PI * r) / T;
export function circularOrbit(r: number, M = M_EARTH) {
  const v = Math.sqrt((G_NEWTON * M) / r);
  return { v, T: (2 * Math.PI * r) / v };
}

/** Speed at the bottom of a drop h when a fraction `loss` of the energy is dissipated. */
export function rampEnergy(m: number, h: number, loss = 0, g = G) {
  const Ep = m * g * h, dissipated = loss * Ep, Ek = Ep - dissipated;
  return { Ep, Ek, dissipated, v: Math.sqrt((2 * Ek) / m), efficiency: Ep > 0 ? Ek / Ep : 1 };
}

/** One-dimensional collision; e = 1 elastic, e = 0 perfectly inelastic (coefficient of restitution). */
export function collide(m1: number, v1: number, m2: number, v2: number, e = 1) {
  const p = m1 * v1 + m2 * v2, M = m1 + m2;
  const u1 = (p + m2 * e * (v2 - v1)) / M;
  const u2 = (p + m1 * e * (v1 - v2)) / M;
  const ke = (m: number, v: number) => 0.5 * m * v * v;
  return { u1, u2, pBefore: p, pAfter: m1 * u1 + m2 * u2, keBefore: ke(m1, v1) + ke(m2, v2), keAfter: ke(m1, u1) + ke(m2, u2) };
}
export const impulseForce = (m: number, dv: number, dt: number) => (m * dv) / dt;

export function machine(load: number, effort: number, effortDist: number, loadDist: number) {
  const MA = load / effort, VR = effortDist / loadDist;
  return { MA, VR, efficiency: MA / VR, workIn: effort * effortDist, workOut: load * loadDist };
}
