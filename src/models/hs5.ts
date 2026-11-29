/** High-school models: reflection, refraction, thin lenses, radioactive decay, photons and atomic energy levels. */

export const C_LIGHT = 3.0e8;
export const H_PLANCK = 6.626e-34;
export const EV = 1.602e-19;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Snell’s law n1 sin θ1 = n2 sin θ2. Returns the refraction angle in degrees, or null for total internal reflection. */
export function snell(n1: number, theta1: number, n2: number): number | null {
  const s = (n1 * Math.sin(rad(theta1))) / n2;
  return Math.abs(s) > 1 ? null : deg(Math.asin(s));
}
/** Critical angle for light going from n1 into a less dense n2 (degrees), or null if n1 ≤ n2. */
export const criticalAngle = (n1: number, n2: number) => (n1 > n2 ? deg(Math.asin(n2 / n1)) : null);
export const speedInMedium = (n: number) => C_LIGHT / n;

/** Thin lens, real-is-positive convention: 1/f = 1/d_o + 1/d_i. f < 0 for a diverging lens. */
export function thinLens(f: number, dObj: number) {
  if (Math.abs(dObj - f) < 1e-12) return { di: Infinity, m: Infinity, real: false, upright: false };
  const di = 1 / (1 / f - 1 / dObj);
  const m = -di / dObj;
  return { di, m, real: di > 0, upright: m > 0 };
}
export const lensPower = (f: number) => 1 / f;

/** Radioactive decay: remaining fraction after time t with half-life T. */
export const remaining = (N0: number, T: number, t: number) => N0 * Math.pow(0.5, t / T);
export const halfLivesElapsed = (T: number, t: number) => t / T;

/** Photon energy in joules and electronvolts from wavelength in metres. */
export function photon(lambda: number) {
  const f = C_LIGHT / lambda, E = H_PLANCK * f;
  return { f, E, eV: E / EV };
}
/** Photoelectric effect: maximum kinetic energy in eV, or null when the photon energy is below the work function. */
export const photoKE = (lambda: number, phiEV: number) => {
  const k = photon(lambda).eV - phiEV;
  return k > 0 ? k : null;
};
/** Hydrogen energy levels (Bohr model), eV. */
export const hydrogenLevel = (n: number) => -13.6 / (n * n);
/** Wavelength (m) of the photon emitted in a transition from n2 down to n1. */
export const hydrogenLine = (n2: number, n1: number) => (H_PLANCK * C_LIGHT) / ((hydrogenLevel(n2) - hydrogenLevel(n1)) * EV);
