/**
 * Energy, efficiency, heating and load models for the power/efficiency and
 * load-estimation lessons. All illustrative: prices, factors and appliance
 * values are examples, not tariffs or normative design data.
 */

/** Overall efficiency of stages in series (each as a fraction 0–1). */
export function chainEfficiency(etas: number[]): number {
  return etas.reduce((a, e) => a * e, 1);
}

/** Power flowing through a chain: input, the power leaving each stage, and each stage's loss. */
export function energyChain(Pin: number, etas: number[]) {
  const stages: { Pin: number; Pout: number; loss: number }[] = [];
  let p = Pin;
  for (const e of etas) { const out = p * e; stages.push({ Pin: p, Pout: out, loss: p - out }); p = out; }
  return { Pin, Pout: p, eta: Pin > 0 ? p / Pin : 0, totalLoss: Pin - p, stages };
}

/** Energy in kWh and cost for a power (W) used for some hours, at a price per kWh. */
export function energyCost(powerW: number, hours: number, pricePerKWh: number) {
  const kWh = (powerW * hours) / 1000;
  return { kWh, J: kWh * 3.6e6, cost: kWh * pricePerKWh };
}

/** Power of a fixed-resistance (resistive) load at a voltage other than its rating: P ∝ V². */
export function resistivePowerAt(Prated: number, Vrated: number, V: number): number {
  return Prated * (V / Vrated) ** 2;
}

/** Time (s) for a heater of electrical power P and efficiency eta to raise mass m (kg) of specific heat c by dT (K). */
export function heatingTime(m: number, c: number, dT: number, P: number, eta = 1): number {
  if (!(P > 0) || !(eta > 0)) throw new RangeError('power and efficiency must be positive');
  return (m * c * dT) / (P * eta);
}

/**
 * First-order heating model (illustrative): temperature rise approaches its
 * final value ΔT∞ exponentially with time constant τ. ΔT∞ ∝ heating power,
 * so for a conductor of fixed resistance ΔT∞ ∝ I².
 */
export function temperatureRise(dTfinal: number, tau: number, t: number): number {
  return dTfinal * (1 - Math.exp(-t / tau));
}

// ---------------------------------------------------------------- loads

export interface Appliance { id: string; name: string; bg: string; power: number; start: number; hours: number; kind: 'resistive' | 'motor' | 'electronic' | 'lighting' }

/**
 * Power–time profile over 24 h in fixed steps. Each appliance runs at its
 * rated power from `start` (hour, 0–24) for `hours`, wrapping past midnight.
 */
export function loadProfile(apps: Appliance[], stepH = 0.25) {
  const n = Math.round(24 / stepH);
  const total = new Array<number>(n).fill(0);
  const layers = apps.map(() => new Array<number>(n).fill(0));
  apps.forEach((a, k) => {
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * stepH; // mid-step
      const rel = (t - a.start + 24) % 24;
      if (rel < a.hours) { layers[k][i] = a.power; total[i] += a.power; }
    }
  });
  const peak = Math.max(0, ...total);
  const kWh = total.reduce((s, p) => s + p * stepH, 0) / 1000;
  const average = (kWh * 1000) / 24;
  const connected = apps.reduce((s, a) => s + a.power, 0);
  return {
    stepH, total, layers, peak, kWh, average,
    loadFactor: peak > 0 ? average / peak : 0,
    connected,
    coincidence: connected > 0 ? peak / connected : 0,
    peakCurrent230: peak / 230,
  };
}

/** Current of parallel resistive loads on one supply voltage: the currents (and powers) add. */
export function parallelLoadCurrent(powersW: number[], V = 230) {
  const P = powersW.reduce((a, b) => a + b, 0);
  return { P, I: P / V, branch: powersW.map((p) => p / V) };
}
