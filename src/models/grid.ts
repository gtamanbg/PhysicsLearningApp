/**
 * An illustrative 24-hour balance of a country-sized power system. The
 * demand shape, the clear-day solar shape and all capacities are invented
 * round numbers chosen to show the idea (not Bulgarian or any real data).
 * Every quarter-hour, supply must equal demand: what nuclear (constant),
 * wind (constant average) and solar do not cover must come from dispatchable
 * plants (gas, hydro, coal) or storage; any excess must be stored, exported
 * or curtailed.
 */

export const STEP_H = 0.25;
const N = 24 / STEP_H;

/** Illustrative demand (GW) at hour h: night minimum, morning rise, evening peak. */
export function demandGW(h: number): number {
  return 3.5 + 0.9 * Math.exp(-(((h - 9) / 3) ** 2)) + 1.5 * Math.exp(-(((h - 19.5) / 2.2) ** 2));
}

/** Clear-day solar output per GW installed (GW): zero at night, 0.8 at solar noon (13:00). */
export function solarPerGW(h: number): number {
  return h > 6 && h < 20 ? 0.8 * Math.sin((Math.PI * (h - 6)) / 14) : 0;
}

export interface GridInputs { nuclearGW: number; windGW: number; solarGW: number; storageGWh: number; storagePowerGW: number; roundTrip?: number }

export function gridDay(inp: GridInputs) {
  const t = Array.from({ length: N }, (_, i) => (i + 0.5) * STEP_H);
  const demand = t.map(demandGW);
  const solar = t.map((h) => inp.solarGW * solarPerGW(h));
  const residual = t.map((_, i) => demand[i] - inp.nuclearGW - inp.windGW - solar[i]);
  // actual charging power each step, stopping once the store is full
  let stored = 0;
  const charge = residual.map((r) => {
    const room = (inp.storageGWh - stored) / STEP_H;
    const c = Math.max(0, Math.min(inp.storagePowerGW, -r, room));
    stored += c * STEP_H;
    return c;
  });
  const usable = stored * (inp.roundTrip ?? 0.8);
  const shaved = (level: number) => residual.reduce((s, r) => s + Math.min(inp.storagePowerGW, Math.max(0, r - level)) * STEP_H, 0);
  let lo = 0, hi = Math.max(0, ...residual);
  if (usable > 0 && hi > 0) {
    if (shaved(0) <= usable) hi = 0;
    else for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (shaved(mid) > usable) lo = mid; else hi = mid; }
  }
  const level = usable > 0 ? hi : Infinity;
  const discharge = residual.map((r) => (usable > 0 ? Math.min(inp.storagePowerGW, Math.max(0, r - level)) : 0));
  const dispatchable = residual.map((r, i) => Math.max(0, r - discharge[i]));
  const surplus = residual.map((r, i) => Math.max(0, -r - charge[i]));
  let maxRamp = 0;
  for (let i = 1; i < N; i++) maxRamp = Math.max(maxRamp, (dispatchable[i] - dispatchable[i - 1]) / STEP_H);
  const sum = (a: number[]) => a.reduce((s, x) => s + x * STEP_H, 0);
  return {
    t, demand, solar, residual, dispatchable, discharge, surplus,
    peakDispatchable: Math.max(...dispatchable),
    minDispatchable: Math.min(...dispatchable),
    dispatchableGWh: sum(dispatchable),
    surplusGWh: sum(surplus),
    demandGWh: sum(demand),
    solarGWh: sum(solar),
    maxRampGWperH: maxRamp,
  };
}
