/**
 * Conductor materials, resistance from geometry, the linear temperature
 * model and illustrative single-phase voltage drop.
 *
 * Resistivities and temperature coefficients at 20 °C are the textbook values
 * of OpenStax College Physics 2e, section 20.3 (resistivity tables). Cable
 * data sheets and normative tables use slightly different values (copper is
 * often taken as 0.0175–0.0179 Ω·mm²/m to allow for stranding and purity), so
 * results here are illustrative and must not be used to select cables.
 */

export interface Material { id: string; name: string; bg: string; rho: number; alpha: number; note: string }

/** ρ in Ω·m at 20 °C; α in 1/K (per °C) near 20 °C. */
export const MATERIALS: Record<string, Material> = {
  cu: { id: 'cu', name: 'copper', bg: 'мед', rho: 1.72e-8, alpha: 3.9e-3, note: 'The usual conductor for installation cables.' },
  al: { id: 'al', name: 'aluminium', bg: 'алуминий', rho: 2.65e-8, alpha: 3.9e-3, note: 'Lighter and cheaper; used for larger cables and overhead lines.' },
  ag: { id: 'ag', name: 'silver', bg: 'сребро', rho: 1.59e-8, alpha: 3.8e-3, note: 'Lowest resistivity, too expensive for wiring; used on contacts.' },
  w: { id: 'w', name: 'tungsten', bg: 'волфрам', rho: 5.6e-8, alpha: 4.5e-3, note: 'Lamp filaments: very high melting point.' },
  fe: { id: 'fe', name: 'iron', bg: 'желязо', rho: 9.71e-8, alpha: 5.0e-3, note: '' },
  nicr: { id: 'nicr', name: 'nichrome', bg: 'нихром', rho: 1.0e-6, alpha: 0.4e-3, note: 'Heating elements: high resistivity, resists oxidation.' },
  cn: { id: 'cn', name: 'constantan', bg: 'константан', rho: 4.9e-7, alpha: 0.002e-3, note: 'Almost temperature-independent: measurement shunts and resistors.' },
};

/** Ω·m → Ω·mm²/m (the practical unit: resistance of 1 m of wire with 1 mm² cross-section). */
export const toOhmMm2PerM = (rho: number) => rho * 1e6;

/** Resistance of a uniform conductor, length in m, area in mm². */
export function wireResistance(rho: number, lengthM: number, areaMm2: number): number {
  if (!(lengthM >= 0) || !(areaMm2 > 0)) throw new RangeError('length must be ≥ 0 and area > 0');
  return (rho * lengthM) / (areaMm2 * 1e-6);
}

/** Cross-sectional area (mm²) of a round solid conductor of diameter d (mm). */
export const areaFromDiameter = (dMm: number) => (Math.PI * dMm * dMm) / 4;

/** Linear temperature model R(T) = R20 (1 + α (T − 20 °C)). Reasonable over roughly −20…+150 °C for metals. */
export function resistanceAt(R20: number, alpha: number, tC: number): number {
  return R20 * (1 + alpha * (tC - 20));
}

/** Temperature rise (K) implied by a measured resistance change, inverting the linear model. */
export function riseFromResistance(Rcold: number, Rhot: number, alpha: number): number {
  return (Rhot / Rcold - 1) / alpha;
}

/**
 * Illustrative voltage drop for a single-phase two-wire circuit feeding a
 * resistive load: current goes out on the line conductor and back on the
 * neutral, so the loop length is 2L. Ignores reactance, the effect of the
 * load voltage changing with the drop, and everything a real cable
 * selection must consider.
 */
export function twoWireDrop(opts: { material: Material; lengthM: number; areaMm2: number; current: number; tempC?: number; supplyV?: number }) {
  const { material, lengthM, areaMm2, current } = opts;
  const tempC = opts.tempC ?? 20, supplyV = opts.supplyV ?? 230;
  const Rloop20 = wireResistance(material.rho, 2 * lengthM, areaMm2);
  const Rloop = resistanceAt(Rloop20, material.alpha, tempC);
  const dV = current * Rloop;
  return { Rloop20, Rloop, dV, percent: (100 * dV) / supplyV, Vload: supplyV - dV, Ploss: current * current * Rloop };
}
