/** College models: thermodynamic processes of an ideal gas, kinetic theory, entropy. */

export const R = 8.314;
export const KB = 1.381e-23;
export const NA = 6.022e23;

export type Process = 'isothermal' | 'isobaric' | 'isochoric' | 'adiabatic';

/** Ideal gas (n mol, Cv in units of R) from (V1, T1) to V2 (or to T2 for isochoric). Returns W by gas, Q in, ΔU, final state and a p(V) path. */
export function gasProcess(kind: Process, n: number, V1: number, T1: number, V2: number, cvR = 1.5, T2iso?: number) {
  const Cv = cvR * R, gamma = (cvR + 1) / cvR;
  const p1 = (n * R * T1) / V1;
  let T2 = T1, W = 0, p2 = p1, path: (V: number) => number = () => p1;
  if (kind === 'isothermal') { T2 = T1; W = n * R * T1 * Math.log(V2 / V1); p2 = (n * R * T2) / V2; path = (V) => (n * R * T1) / V; }
  else if (kind === 'isobaric') { T2 = (T1 * V2) / V1; W = p1 * (V2 - V1); p2 = p1; path = () => p1; }
  else if (kind === 'isochoric') { V2 = V1; T2 = T2iso ?? T1; W = 0; p2 = (n * R * T2) / V1; path = () => p1; }
  else { T2 = T1 * Math.pow(V1 / V2, gamma - 1); p2 = p1 * Math.pow(V1 / V2, gamma); W = (p1 * V1 - p2 * V2) / (gamma - 1); path = (V) => p1 * Math.pow(V1 / V, gamma); }
  const dU = n * Cv * (T2 - T1);
  return { p1, p2, T2, V2, W, dU, Q: kind === 'adiabatic' ? 0 : dU + W, gamma, path };
}

export const vrms = (T: number, M: number) => Math.sqrt((3 * R * T) / M);
export const vmostProbable = (T: number, M: number) => Math.sqrt((2 * R * T) / M);
export const vmean = (T: number, M: number) => Math.sqrt((8 * R * T) / (Math.PI * M));
export const meanKE = (T: number) => 1.5 * KB * T;
/** Maxwell–Boltzmann speed distribution (probability density per m/s). */
export function maxwell(T: number, M: number) {
  const a = M / (2 * R * T);
  return (v: number) => 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * v * v * Math.exp(-a * v * v);
}
/** Pressure from kinetic theory: p = (1/3)(N/V) m v_rms². */
export const kineticPressure = (N: number, V: number, m: number, v2: number) => (N * m * v2) / (3 * V);

/** Entropy change of a body of heat capacity C (J/K) going from T1 to T2. */
export const entropyHeat = (C: number, T1: number, T2: number) => C * Math.log(T2 / T1);
/** Isothermal expansion entropy nR ln(V2/V1). */
export const entropyIsothermal = (n: number, V1: number, V2: number) => n * R * Math.log(V2 / V1);
/** Mixing two masses of water: final temperature and entropy changes. */
export function mixEntropy(m1: number, T1: number, m2: number, T2: number, c = 4186) {
  const Tf = (m1 * T1 + m2 * T2) / (m1 + m2);
  const s1 = entropyHeat(m1 * c, T1, Tf), s2 = entropyHeat(m2 * c, T2, Tf);
  return { Tf, s1, s2, total: s1 + s2 };
}
/** Number of microstates with k of N molecules in the left half: binomial C(N, k). */
export function binom(N: number, k: number) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (N - k + i)) / i;
  return r;
}
