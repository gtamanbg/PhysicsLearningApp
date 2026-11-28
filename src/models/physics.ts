/**
 * Pure physical and mathematical models used by interactives, figures and
 * parameterised exercises. Each function states its idealisations.
 * Unit tests in tests/unit/models.test.ts check them against independent
 * hand-calculated fixtures.
 */

export const G_EARTH = 9.81; // m/s², standard value used in examples (9.80665 exactly by definition of g_n)

// ---------------------------------------------------------------- kinematics
/** Constant-acceleration motion along a line. Ideal: a is constant for all t ≥ 0. */
export function kinematics(x0: number, v0: number, a: number, t: number) {
  return { x: x0 + v0 * t + 0.5 * a * t * t, v: v0 + a * t, a };
}

// ---------------------------------------------------------------- forces
export interface BlockForces {
  weight: number;
  normal: number;
  appliedX: number;
  appliedY: number;
  friction: number; // signed, along x
  net: number; // along x
  accel: number;
  regime: 'static' | 'sliding' | 'lifts-off';
}

/**
 * Block on a horizontal surface pulled by force F at angle θ above horizontal.
 * Model: Coulomb friction with static coefficient μs and kinetic μk, block
 * initially at rest. If F sinθ ≥ mg the block leaves the surface (out of scope).
 */
export function blockOnSurface(m: number, F: number, thetaDeg: number, muS: number, muK: number, g = G_EARTH): BlockForces {
  const th = (thetaDeg * Math.PI) / 180;
  const Fx = F * Math.cos(th);
  const Fy = F * Math.sin(th);
  const W = m * g;
  const N = W - Fy;
  if (N <= 0) return { weight: W, normal: 0, appliedX: Fx, appliedY: Fy, friction: 0, net: Fx, accel: Fx / m, regime: 'lifts-off' };
  const maxStatic = muS * N;
  if (Math.abs(Fx) <= maxStatic) return { weight: W, normal: N, appliedX: Fx, appliedY: Fy, friction: -Fx, net: 0, accel: 0, regime: 'static' };
  const fk = -Math.sign(Fx) * muK * N;
  const net = Fx + fk;
  return { weight: W, normal: N, appliedX: Fx, appliedY: Fy, friction: fk, net, accel: net / m, regime: 'sliding' };
}

// ---------------------------------------------------------------- energy
export function kineticEnergy(m: number, v: number) { return 0.5 * m * v * v; }
export function potentialEnergy(m: number, h: number, g = G_EARTH) { return m * g * h; }
export function workConstantForce(F: number, d: number, thetaDeg = 0) { return F * d * Math.cos((thetaDeg * Math.PI) / 180); }
export function kWhToJ(kWh: number) { return kWh * 3.6e6; }

// ---------------------------------------------------------------- circuits
/** Ideal source, ideal wires, ohmic resistor. */
export function ohm(V: number, R: number) {
  if (R <= 0) throw new RangeError('R must be positive');
  const I = V / R;
  return { I, P: V * I };
}

export function seriesR(rs: number[]) { return rs.reduce((a, b) => a + b, 0); }
export function parallelR(rs: number[]) {
  if (rs.some((r) => r <= 0)) throw new RangeError('resistances must be positive');
  return 1 / rs.reduce((a, r) => a + 1 / r, 0);
}

/** Conductor resistance R = ρL/A. A in m². */
export function conductorR(rho: number, L: number, A: number) { return (rho * L) / A; }
export const RHO_COPPER_20C = 1.72e-8; // Ω·m, typical handbook value at 20 °C (annealed copper ≈ 1.72×10⁻⁸)
export const ALPHA_COPPER = 0.0039; // 1/K, approximate temperature coefficient near 20 °C

/** Linear temperature model R(T) = R20 (1 + α (T − 20 °C)); valid for modest ranges only. */
export function resistanceAtTemp(R20: number, alpha: number, tC: number) { return R20 * (1 + alpha * (tC - 20)); }

/**
 * Illustrative filament-lamp model: resistance rises with power dissipated.
 * NOT a manufacturer model — chosen only to show a non-ohmic I–V curve.
 * Solves I = V / R(I), R = R0 (1 + k I²) by fixed-point iteration.
 */
export function lampCurrent(V: number, R0 = 40, k = 40) {
  let I = V / R0;
  for (let i = 0; i < 60; i++) I = V / (R0 * (1 + k * I * I));
  return I;
}

// ---------------------------------------------------------------- AC
export function sineValue(amp: number, freq: number, phaseDeg: number, t: number) {
  return amp * Math.sin(2 * Math.PI * freq * t + (phaseDeg * Math.PI) / 180);
}
export function rmsFromPeak(peak: number) { return peak / Math.SQRT2; }
export function peakFromRms(rms: number) { return rms * Math.SQRT2; }

/** Numerical RMS over one period by sampling (independent check of 1/√2). */
export function numericRms(fn: (t: number) => number, T: number, n = 2000) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    const v = fn(((i + 0.5) / n) * T);
    s += v * v;
  }
  return Math.sqrt(s / n);
}

// ---------------------------------------------------------------- calculus
export function riemann(f: (x: number) => number, a: number, b: number, n: number, rule: 'left' | 'right' | 'mid' = 'mid') {
  const h = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) {
    const x = rule === 'left' ? a + i * h : rule === 'right' ? a + (i + 1) * h : a + (i + 0.5) * h;
    s += f(x) * h;
  }
  return s;
}

export function secantSlope(f: (x: number) => number, x: number, h: number) { return (f(x + h) - f(x)) / h; }

/** Spring (Hooke) work from x1 to x2: ½k(x2² − x1²). Ideal linear spring. */
export function springWork(k: number, x1: number, x2: number) { return 0.5 * k * (x2 * x2 - x1 * x1); }
