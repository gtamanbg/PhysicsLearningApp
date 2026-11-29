/**
 * Ratings, short-circuit levels, batteries, EV charging and photovoltaics —
 * idealised, illustrative models. All typical figures are labelled as such
 * where they are used; none is a design value.
 */

// ---------------------------------------------------------------- ratings and fault level
/** Rated current of a three-phase transformer at line voltage V_L. */
export const transformerRatedCurrent = (S: number, VL = 400) => S / (Math.sqrt(3) * VL);

/**
 * Prospective three-phase short-circuit current at the transformer’s LV
 * terminals (infinite upstream network): I_sc = I_rated × 100/u_k. With an
 * extra per-phase cable impedance Zc (Ω) the magnitudes are simply added —
 * a conservative-ish illustration, not a design calculation.
 */
export function shortCircuitCurrent(S: number, ukPercent: number, VL = 400, Zcable = 0) {
  const ZT = (ukPercent / 100) * (VL * VL) / S; // per-phase transformer impedance, Ω
  const Isc = VL / (Math.sqrt(3) * (ZT + Zcable));
  return { ZT, Irated: transformerRatedCurrent(S, VL), Isc };
}

export const IP_SOLIDS: Record<number, string> = {
  0: 'not protected',
  1: 'objects > 50 mm (back of a hand)',
  2: 'objects > 12.5 mm (fingers)',
  3: 'objects > 2.5 mm (tools, thick wires)',
  4: 'objects > 1 mm (wires, screws)',
  5: 'dust-protected (some dust may enter, not enough to interfere)',
  6: 'dust-tight',
};
export const IP_WATER: Record<number, string> = {
  0: 'not protected',
  1: 'vertically dripping water',
  2: 'dripping water with the enclosure tilted up to 15°',
  3: 'spraying water up to 60° from vertical',
  4: 'splashing water from any direction',
  5: 'water jets',
  6: 'powerful water jets',
  7: 'temporary immersion',
  8: 'continuous immersion (conditions set by the manufacturer)',
  9: 'high-pressure, high-temperature jets',
};
export function decodeIP(code: string) {
  const m = /^IP([0-6X])([0-9X])/i.exec(code.trim());
  if (!m) return null;
  const a = m[1].toUpperCase(), b = m[2].toUpperCase();
  return { solids: a === 'X' ? 'not stated' : IP_SOLIDS[Number(a)], water: b === 'X' ? 'not stated' : IP_WATER[Number(b)] };
}

// ---------------------------------------------------------------- batteries and EVs
export const batteryEnergyKWh = (V: number, Ah: number) => (V * Ah) / 1000;
export const batteryCurrent = (P: number, V: number) => P / V;
/** C-rate: current as a multiple of capacity per hour (1C empties the battery in an hour). */
export const cRate = (I: number, Ah: number) => I / Ah;

/** Charging time (h) from state of charge s1 to s2 (fractions) of a battery of E kWh at charger power P kW with efficiency η. */
export function chargeTimeH(EkWh: number, s1: number, s2: number, PkW: number, eta = 0.9) {
  if (!(PkW > 0) || !(eta > 0)) throw new RangeError('power and efficiency must be positive');
  const stored = EkWh * Math.max(0, s2 - s1);
  const fromGrid = stored / eta;
  return { stored, fromGrid, hours: fromGrid / PkW };
}

/** Line current of a charger drawing P (W) at 230 V on 1 or 3 phases (balanced, cos φ ≈ 1). */
export const chargerCurrent = (P: number, phases: 1 | 3) => P / (phases * 230);

export const CHARGERS = [
  { id: 'mode2', label: 'Socket cable (Mode 2), 10 A single-phase', P: 2.3, phases: 1 as const },
  { id: 'w37', label: 'Wallbox 16 A single-phase', P: 3.7, phases: 1 as const },
  { id: 'w11', label: 'Wallbox 16 A three-phase', P: 11, phases: 3 as const },
  { id: 'w22', label: 'Wallbox 32 A three-phase', P: 22, phases: 3 as const },
  { id: 'dc50', label: 'DC fast charger 50 kW', P: 50, phases: 3 as const },
];

// ---------------------------------------------------------------- photovoltaics
/** Illustrative PV module I–V curve: I = Isc (1 − e^((V − Voc)/a)), V in 0…Voc. */
export const pvCurrent = (V: number, Isc = 10, Voc = 40, a = 2.5) => Math.max(0, Isc * (1 - Math.exp((V - Voc) / a)));

export function maxPowerPoint(Isc = 10, Voc = 40, a = 2.5) {
  let best = { V: 0, I: Isc, P: 0 };
  for (let i = 0; i <= 4000; i++) {
    const V = (Voc * i) / 4000, I = pvCurrent(V, Isc, Voc, a), P = V * I;
    if (P > best.P) best = { V, I, P };
  }
  return best;
}

/** Annual energy (kWh) of a PV system: kWp × specific yield (kWh per kWp per year). */
export const pvAnnualKWh = (kWp: number, specificYield: number) => kWp * specificYield;

/** Module power at cell temperature T (°C) with temperature coefficient γ (per K, negative), relative to 25 °C. */
export const pvTempFactor = (T: number, gamma = -0.004) => 1 + gamma * (T - 25);

/**
 * One illustrative day of a household with PV and an optional battery, in
 * 15-minute steps. Clear-day PV shape (summer: 06–20 h, peak 0.75 × kWp;
 * winter: 08–16 h, peak 0.45 × kWp). Household: 0.3 kW base, 1 kW 07–08 h,
 * 1.5 kW 18–22 h. Battery charged only from surplus PV, discharged to cover
 * load, round-trip efficiency 90 % (applied on charging).
 */
export function pvHouseholdDay(kWp: number, season: 'summer' | 'winter', batteryKWh: number, batteryKW = 3) {
  const step = 0.25, n = 96;
  const [start, end, peak] = season === 'summer' ? [6, 20, 0.75] : [8, 16, 0.45];
  let soc = 0;
  const out = { pv: [] as number[], load: [] as number[], direct: 0, toBattery: 0, fromBattery: 0, exported: 0, imported: 0, pvTotal: 0, loadTotal: 0 };
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) * step;
    const pv = t > start && t < end ? kWp * peak * Math.sin((Math.PI * (t - start)) / (end - start)) : 0;
    const load = 0.3 + (t >= 7 && t < 8 ? 1 : 0) + (t >= 18 && t < 22 ? 1.5 : 0);
    out.pv.push(pv); out.load.push(load);
    out.pvTotal += pv * step; out.loadTotal += load * step;
    const direct = Math.min(pv, load);
    out.direct += direct * step;
    let surplus = pv - direct, deficit = load - direct;
    if (surplus > 0 && batteryKWh > 0) {
      const c = Math.min(surplus, batteryKW, ((batteryKWh - soc) / step) / 0.9);
      soc += c * step * 0.9; out.toBattery += c * step; surplus -= c;
    }
    if (deficit > 0 && soc > 0) {
      const d = Math.min(deficit, batteryKW, soc / step);
      soc -= d * step; out.fromBattery += d * step; deficit -= d;
    }
    out.exported += surplus * step; out.imported += deficit * step;
  }
  return { ...out, selfConsumption: out.pvTotal > 0 ? (out.direct + out.toBattery) / out.pvTotal : 0, selfSufficiency: out.loadTotal > 0 ? (out.direct + out.fromBattery) / out.loadTotal : 0 };
}
