/* Energy-flow (Sankey) diagram, heating curve and daily load profile. */
import { Plot, sample } from './Plot';
import { energyChain, loadProfile, temperatureRise, type Appliance } from '../../models/energy';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
// strip trailing zeros only after a decimal point (2.50 → 2.5, 2.00 → 2, but 20 stays 20)
const trimZeros = (t: string) => (t.includes('.') ? t.replace(/0+$/, '').replace(/\.$/, '') : t);
const fmtW = (w: number) => (w >= 1000 ? `${trimZeros((w / 1000).toFixed(w >= 10000 ? 0 : 2))} kW` : `${Math.round(w)} W`);

/** Sankey-style energy-flow diagram: band width ∝ power; losses branch downwards at each stage. */
export function Sankey({ Pin = 2000, stages = [{ name: 'motor', eta: 0.9 }, { name: 'gearbox', eta: 0.95 }, { name: 'pump', eta: 0.7 }], output = 'useful output' }: { Pin?: number; stages?: { name: string; eta: number }[]; output?: string }) {
  const ch = energyChain(Pin, stages.map((s) => s.eta));
  const H = 90, yT = 46, x0 = 20, W = 600;
  const h = (p: number) => Math.max(0.8, (H * p) / Pin);
  const xs = stages.map((_, i) => (stages.length === 1 ? 260 : 130 + (i * (W - 330)) / (stages.length - 1)));
  const parts: preact.JSX.Element[] = [];
  let xPrev = x0;
  ch.stages.forEach((s, i) => {
    const X = xs[i];
    const hl = h(s.loss), hin = h(s.Pin), hout = h(s.Pout);
    // incoming band up to the stage
    parts.push(<rect key={`b${i}`} x={xPrev} y={yT} width={X - xPrev} height={hin} style={{ fill: 'var(--accent)', opacity: 0.75 }} />);
    // loss leg turning down
    const yLossTop = yT + hout;
    parts.push(<path key={`l${i}`} d={`M${X},${yLossTop} L${X},${yT + hin} L${X + hl},${yT + hin} L${X + hl},${yLossTop}Z M${X},${yT + hin} L${X},${190} L${X + hl},${190} L${X + hl},${yT + hin}Z`} style={{ fill: 'var(--warn)', opacity: 0.7 }} />);
    parts.push(<path key={`a${i}`} d={`M${X - 5},190 L${X + hl + 5},190 L${X + hl / 2},202 Z`} style={{ fill: 'var(--warn)' }} />);
    parts.push(<text key={`n${i}`} x={X + hl / 2} y={yT - 8} text-anchor="middle" style={T}>{stages[i].name} ({Math.round(stages[i].eta * 100)} %)</text>);
    parts.push(<text key={`lt${i}`} x={X + hl / 2} y={218} text-anchor="middle" style={Tm}>loss {fmtW(s.loss)}</text>);
    xPrev = X + hl;
    parts.push(<rect key={`c${i}`} x={X} y={yT} width={hl} height={hout} style={{ fill: 'var(--accent)', opacity: 0.75 }} />);
    if (i === ch.stages.length - 1) parts.push(<rect key="out" x={xPrev} y={yT} width={W - 40 - xPrev} height={hout} style={{ fill: 'var(--accent)', opacity: 0.75 }} />);
  });
  const lastOutH = h(ch.Pout);
  return (
    <svg viewBox={`0 0 ${W + 100} 232`} width={W + 100} height={232} role="img" aria-label={`Energy-flow diagram. Input ${fmtW(Pin)}. ${ch.stages.map((s, i) => `${stages[i].name}, efficiency ${Math.round(stages[i].eta * 100)} %, loses ${fmtW(s.loss)}`).join('; ')}. ${output}: ${fmtW(ch.Pout)}, overall efficiency ${(ch.eta * 100).toFixed(1)} %.`}>
      {parts}
      <text x={x0} y={yT - 8} style={{ ...T, fontWeight: 700 }}>input {fmtW(Pin)}</text>
      <path d={`M${W - 40},${yT - 6} L${W - 22},${yT + lastOutH / 2} L${W - 40},${yT + lastOutH + 6} Z`} style={{ fill: 'var(--accent)' }} />
      <text x={W - 18} y={yT + lastOutH / 2 - 4} style={{ ...T, fontWeight: 700 }}>{fmtW(ch.Pout)}</text>
      <text x={W - 18} y={yT + lastOutH / 2 + 12} style={Tm}>{output}</text>
      <text x={W - 18} y={yT + lastOutH / 2 + 26} style={Tm}>η = {(ch.eta * 100).toFixed(1)} %</text>
    </svg>
  );
}

/** Illustrative first-order heating of a conductor at two currents. */
export function HeatingCurve() {
  const tau = 10;
  return (
    <Plot title="Temperature rise of a conductor against time at current I and at 1.41 I (illustrative first-order model)" x={{ min: 0, max: 60, label: 'time (min)' }} y={{ min: 0, max: 70, label: 'temperature rise (K)' }}
      series={[{ points: sample((t) => temperatureRise(30, tau, t), 0, 60, 120) }, { points: sample((t) => temperatureRise(60, tau, t), 0, 60, 120), color: 'var(--el)', dash: '7 4' }]}
      hlines={[{ y: 30, label: 'steady rise at I: 30 K' }, { y: 60, label: 'at 1.41 I (twice the power): 60 K' }]}
      vlines={[{ x: tau }]}
      markers={[{ x: tau, y: temperatureRise(30, tau, tau), label: 'after one time constant τ: 63 % of the final rise', dy: 16 }]}
      legend={[{ label: 'current I', color: 'var(--accent)' }, { label: '1.41 × I', color: 'var(--el)', dash: '7 4' }]} />
  );
}

export const DEFAULT_APPLIANCES: Appliance[] = [
  { id: 'fridge', name: 'fridge (average)', bg: 'хладилник', power: 50, start: 0, hours: 24, kind: 'motor' },
  { id: 'standby', name: 'standby devices', bg: 'режим на готовност', power: 30, start: 0, hours: 24, kind: 'electronic' },
  { id: 'kettle', name: 'kettle', bg: 'електрическа кана', power: 2000, start: 7, hours: 0.25, kind: 'resistive' },
  { id: 'boiler', name: 'water heater', bg: 'бойлер', power: 2000, start: 17, hours: 2, kind: 'resistive' },
  { id: 'oven', name: 'electric oven', bg: 'фурна', power: 2500, start: 18, hours: 1, kind: 'resistive' },
  { id: 'lights', name: 'lighting', bg: 'осветление', power: 300, start: 18, hours: 5, kind: 'lighting' },
  { id: 'tv', name: 'TV and electronics', bg: 'телевизор и електроника', power: 150, start: 18, hours: 5, kind: 'electronic' },
  { id: 'washer', name: 'washing machine (average)', bg: 'пералня', power: 1000, start: 19, hours: 1.5, kind: 'motor' },
];

const LAYER_COLOURS = ['var(--accent)', 'var(--el)', 'var(--col)', 'var(--hs)', 'var(--bad)', 'var(--warn)', 'var(--ok)', 'var(--muted)'];
export const layerColour = (i: number) => LAYER_COLOURS[i % LAYER_COLOURS.length];

/** Stacked daily load profile (power against time of day). */
export function LoadProfileChart({ apps = DEFAULT_APPLIANCES }: { apps?: Appliance[] }) {
  const pr = loadProfile(apps);
  const n = pr.total.length;
  // cumulative stacks, drawn from the top layer down so each fills to the axis
  const cum: number[][] = [];
  apps.forEach((_, k) => cum.push(pr.layers[k].map((v, i) => v + (k > 0 ? cum[k - 1][i] : 0))));
  const step = (vals: number[]): [number, number][] => {
    const pts: [number, number][] = [[0, 0]];
    for (let i = 0; i < n; i++) { pts.push([i * pr.stepH, vals[i] / 1000], [(i + 1) * pr.stepH, vals[i] / 1000]); }
    pts.push([24, 0]);
    return pts;
  };
  const ymax = Math.max(1, Math.ceil((pr.peak / 1000 + 0.5) * 2) / 2);
  const areas = apps.map((_, k) => ({ points: step(cum[k]), color: layerColour(k), opacity: 0.85 })).reverse();
  const peakIdx = pr.total.indexOf(pr.peak);
  return (
    <div>
      <Plot title={`Daily load profile: peak ${fmtW(pr.peak)}, energy ${pr.kWh.toFixed(2)} kWh, average ${fmtW(pr.average)}`} x={{ min: 0, max: 24, label: 'time of day (h)', ticks: [0, 3, 6, 9, 12, 15, 18, 21, 24] }} y={{ min: 0, max: ymax, label: 'power (kW)' }}
        areas={areas}
        hlines={[{ y: pr.average / 1000, label: `average ${fmtW(pr.average)}`, color: 'var(--ink)' }]}
        markers={pr.peak > 0 ? [{ x: (peakIdx + 0.5) * pr.stepH, y: pr.peak / 1000, label: `peak ${fmtW(pr.peak)}`, anchor: peakIdx * pr.stepH > 16 ? 'end' : 'start', dy: -8 }] : []} />
      <ul class="legend-list small" aria-label="Appliances in the profile">
        {apps.map((a, k) => <li key={a.id}><span class="swatch" style={{ background: layerColour(k) }} aria-hidden="true" /> {a.name} — {fmtW(a.power)}</li>)}
      </ul>
    </div>
  );
}
