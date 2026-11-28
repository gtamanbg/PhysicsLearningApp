/**
 * Magnetism and induction models (SI units). Ideal geometries: an infinitely
 * long straight conductor, a long air-cored (or uniformly cored) solenoid,
 * uniform fields. Used for orders of magnitude, not for device design.
 */

/** Magnetic constant μ₀ (T·m/A), taken as 4π × 10⁻⁷ (it differs from this by less than 1 part in 10⁹ since 2019). */
export const MU0 = 4 * Math.PI * 1e-7;

/** Field of a long straight conductor at distance r (m): B = μ₀I/(2πr). */
export function wireField(I: number, r: number): number {
  if (!(r > 0)) throw new RangeError('r must be positive');
  return (MU0 * Math.abs(I)) / (2 * Math.PI * r);
}

/**
 * Net field of a go-and-return pair (currents +I and −I, centres d apart) at
 * distance r from the midpoint, on the line through both conductors
 * (the direction of largest field). For r ≫ d it falls off as 1/r².
 */
export function pairField(I: number, d: number, r: number): number {
  if (!(r > d / 2)) throw new RangeError('point must be outside the pair');
  return ((MU0 * Math.abs(I)) / (2 * Math.PI)) * Math.abs(1 / (r - d / 2) - 1 / (r + d / 2));
}

/** Field inside a long solenoid of N turns over length L (m): B = μ_r μ₀ N I / L (μ_r = 1 for air; iron cores saturate). */
export function solenoidField(N: number, L: number, I: number, muR = 1): number {
  if (!(L > 0)) throw new RangeError('length must be positive');
  return (muR * MU0 * N * I) / L;
}

/** Force on a straight conductor of length L (m) carrying I in a uniform field B at angle θ to it: F = BIL sin θ. */
export function forceOnWire(B: number, I: number, L: number, thetaDeg = 90): number {
  return B * I * L * Math.sin((thetaDeg * Math.PI) / 180);
}

/** Magnetic flux through a flat area A (m²) in a uniform field B, θ = angle between B and the normal to the area. */
export function flux(B: number, A: number, thetaDeg = 0): number {
  return B * A * Math.cos((thetaDeg * Math.PI) / 180);
}

/** Average induced emf magnitude for N turns when the flux through each changes by dPhi in dt: |ε| = N |ΔΦ|/Δt. */
export function faradayEmf(N: number, dPhi: number, dt: number): number {
  if (!(dt > 0)) throw new RangeError('dt must be positive');
  return (N * Math.abs(dPhi)) / dt;
}
