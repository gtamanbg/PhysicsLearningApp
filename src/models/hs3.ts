/** High-school models: pressure, fluids, buoyancy, heat, heat transfer, gases, heat engines. */

export const G = 9.81;
export const P_ATM = 101325;
export const R_GAS = 8.314;

export const pressure = (F: number, A: number) => F / A;
/** Gauge pressure at depth h in a liquid of density rho; absolute adds the surface pressure. */
export function hydrostatic(rho: number, h: number, p0 = P_ATM, g = G) {
  const gauge = rho * g * h;
  return { gauge, absolute: p0 + gauge };
}
/** Hydraulic press: same pressure on both pistons. */
export const hydraulicForce = (F1: number, A1: number, A2: number) => (F1 * A2) / A1;

/** Object of density rhoObj and volume V placed in a fluid of density rhoFluid. */
export function buoyancy(rhoObj: number, V: number, rhoFluid: number, g = G) {
  const weight = rhoObj * V * g;
  const floats = rhoObj < rhoFluid;
  const fracSub = floats ? rhoObj / rhoFluid : 1;
  const Fb = rhoFluid * g * V * fracSub;
  return { weight, floats, fracSub, Fb, apparentWeight: floats ? 0 : weight - Fb, FbFull: rhoFluid * g * V };
}

export const heatQ = (m: number, c: number, dT: number) => m * c * dT;
export const latentQ = (m: number, L: number) => m * L;
/** Final temperature when two bodies exchange heat only with each other (no change of state). */
export const mixTemperature = (m1: number, c1: number, T1: number, m2: number, c2: number, T2: number) =>
  (m1 * c1 * T1 + m2 * c2 * T2) / (m1 * c1 + m2 * c2);

/** Steady conduction through a slab: P = kAΔT/d. */
export const conduction = (k: number, A: number, dT: number, d: number) => (k * A * dT) / d;
/** Heat loss through a building element with U-value (W/(m²K)). */
export const uLoss = (U: number, A: number, dT: number) => U * A * dT;

export const idealGasP = (n: number, T: number, V: number) => (n * R_GAS * T) / V;
/** Combined gas law: returns the unknown p2 given p1, V1, T1, V2, T2 (temperatures in K). */
export const combinedP2 = (p1: number, V1: number, T1: number, V2: number, T2: number) => (p1 * V1 * T2) / (T1 * V2);

export const carnotEfficiency = (Th: number, Tc: number) => 1 - Tc / Th;
export const carnotCopHeating = (Th: number, Tc: number) => Th / (Th - Tc);
export const carnotCopCooling = (Th: number, Tc: number) => Tc / (Th - Tc);
