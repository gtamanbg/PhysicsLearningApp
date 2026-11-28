/**
 * Clearly scoped DC circuit solver for the series/parallel lab.
 * Supports ONLY series–parallel networks of resistors fed by one ideal
 * voltage source (no bridges, no multiple sources). Faults are modelled as
 * a resistor becoming open (R = ∞) or short (R = 0). Meters are ideal unless
 * the "misuse" demonstration is chosen.
 */

export type Net = { r: string } | { series: Net[] } | { par: Net[] };

export interface ResistorState { id: string; R: number; fault: 'ok' | 'open' | 'short' }

export interface SolveResult {
  total: { V: number; I: number; Req: number };
  parts: Record<string, { V: number; I: number; P: number; R: number }>;
  shortedSource: boolean;
}

function effR(r: ResistorState): number {
  return r.fault === 'open' ? Infinity : r.fault === 'short' ? 0 : r.R;
}

export function req(net: Net, rs: Record<string, ResistorState>): number {
  if ('r' in net) return effR(rs[net.r]);
  if ('series' in net) return net.series.reduce((a, n) => a + req(n, rs), 0);
  const parts = net.par.map((n) => req(n, rs));
  if (parts.some((x) => x === 0)) return 0;
  const g = parts.reduce((a, x) => a + (x === Infinity ? 0 : 1 / x), 0);
  return g === 0 ? Infinity : 1 / g;
}

function solveNode(net: Net, V: number, I: number, rs: Record<string, ResistorState>, out: SolveResult['parts']) {
  if ('r' in net) {
    const st = rs[net.r];
    const R = effR(st);
    out[net.r] = { V, I, P: V * I, R };
    return;
  }
  if ('series' in net) {
    const total = req(net, rs);
    if (total === Infinity) {
      const opens = net.series.filter((n) => req(n, rs) === Infinity);
      for (const n of net.series) solveNode(n, opens.includes(n) ? V / opens.length : 0, 0, rs, out);
    } else {
      for (const n of net.series) solveNode(n, I * req(n, rs), I, rs, out);
    }
    return;
  }
  const rsPar = net.par.map((n) => req(n, rs));
  if (rsPar.some((x) => x === 0)) {
    const shorts = net.par.filter((_, i) => rsPar[i] === 0);
    net.par.forEach((n, i) => solveNode(n, 0, rsPar[i] === 0 ? I / shorts.length : 0, rs, out));
  } else {
    net.par.forEach((n, i) => solveNode(n, V, rsPar[i] === Infinity ? 0 : V / rsPar[i], rs, out));
  }
}

export function solve(net: Net, Vs: number, rs: Record<string, ResistorState>): SolveResult {
  const R = req(net, rs);
  const out: SolveResult['parts'] = {};
  if (R === 0) {
    // the ideal model breaks down (infinite current): flag it, leave parts undefined (NaN)
    for (const id of Object.keys(rs)) out[id] = { V: 0, I: NaN, P: NaN, R: effR(rs[id]) };
    return { total: { V: Vs, I: Infinity, Req: 0 }, parts: out, shortedSource: true };
  }
  const I = R === Infinity ? 0 : Vs / R;
  solveNode(net, Vs, I, rs, out);
  return { total: { V: Vs, I, Req: R }, parts: out, shortedSource: false };
}

export const CONFIGS: Record<string, { label: string; net: Net; ids: string[]; description: string }> = {
  single: { label: 'One resistor', net: { r: 'R1' }, ids: ['R1'], description: 'A single resistor across the source.' },
  series2: { label: 'Two in series', net: { series: [{ r: 'R1' }, { r: 'R2' }] }, ids: ['R1', 'R2'], description: 'R1 and R2 in series: one path, the same current through both.' },
  series3: { label: 'Three in series', net: { series: [{ r: 'R1' }, { r: 'R2' }, { r: 'R3' }] }, ids: ['R1', 'R2', 'R3'], description: 'Three resistors in series.' },
  parallel2: { label: 'Two in parallel', net: { par: [{ r: 'R1' }, { r: 'R2' }] }, ids: ['R1', 'R2'], description: 'R1 and R2 in parallel: the same voltage across both, the current splits.' },
  parallel3: { label: 'Three in parallel', net: { par: [{ r: 'R1' }, { r: 'R2' }, { r: 'R3' }] }, ids: ['R1', 'R2', 'R3'], description: 'Three resistors in parallel.' },
  mixed: { label: 'R1 + (R2 ∥ R3)', net: { series: [{ r: 'R1' }, { par: [{ r: 'R2' }, { r: 'R3' }] }] }, ids: ['R1', 'R2', 'R3'], description: 'R1 in series with the parallel pair R2 ∥ R3.' },
};

/**
 * Two-source network: branch 1 = source E1 with R1, branch 2 = source E2 with
 * R2, branch 3 = R3; all three branches connected between node A (top) and
 * node B (bottom, reference 0 V). Ideal sources, + terminal towards A.
 * Currents are defined as flowing UP each source branch into A (I1, I2) and
 * DOWN through R3 (I3). A negative value means the opposite direction.
 */
export function twoSourceNetwork(E1: number, R1: number, E2: number, R2: number, R3: number) {
  if (R1 <= 0 || R2 <= 0 || R3 <= 0) throw new RangeError('resistances must be positive');
  const VA = (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2 + 1 / R3);
  const I1 = (E1 - VA) / R1, I2 = (E2 - VA) / R2, I3 = VA / R3;
  return { VA, I1, I2, I3, P1: E1 * I1, P2: E2 * I2 };
}
