/* Figures for capacitance, impedance, power factor and complex phasors. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

const head = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 9;
  return <path d={`M${x2},${y2} L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)} L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)} Z`} style={{ fill: c }} />;
};
const trimZeros = (t: string) => (t.includes('.') ? t.replace(/0+$/, '').replace(/\.$/, '') : t);
const fmt = (x: number) => trimZeros(Math.abs(x) >= 100 ? x.toFixed(0) : Math.abs(x) >= 10 ? x.toFixed(1) : x.toFixed(2));
export const _fmtForTest = fmt;

/** A complex number a + jb on the complex plane, with modulus and argument. */
export function ComplexPlane({ re = 3, im = 4 }: { re?: number; im?: number }) {
  const r = Math.hypot(re, im), deg = (Math.atan2(im, re) * 180) / Math.PI;
  const m = Math.max(5, Math.ceil(Math.max(Math.abs(re), Math.abs(im)) + 1));
  const ox = 230, oy = 150, k = 110 / m;
  const x = ox + re * k, y = oy - im * k;
  return (
    <Svg w={620} h={300} label={`Complex plane: the number ${fmt(re)} ${im < 0 ? '−' : '+'} j${fmt(Math.abs(im))} is the point ${fmt(re)} along the real axis and ${fmt(im)} along the imaginary axis; as an arrow from the origin its length (modulus) is ${fmt(r)} and its angle (argument) is ${deg.toFixed(1)}°.`}>
      <line x1={ox - 130} y1={oy} x2={ox + 130} y2={oy} style={{ stroke: 'var(--muted)', strokeWidth: 1.5 }} />{head(ox - 130, oy, ox + 134, oy, 'var(--muted)')}
      <line x1={ox} y1={oy + 130} x2={ox} y2={oy - 130} style={{ stroke: 'var(--muted)', strokeWidth: 1.5 }} />{head(ox, oy + 130, ox, oy - 134, 'var(--muted)')}
      <text x={ox + 136} y={oy + 16} style={Tm}>real (Re)</text><text x={ox + 8} y={oy - 124} style={Tm}>imaginary (j)</text>
      <line x1={x} y1={oy} x2={x} y2={y} style={{ stroke: 'var(--muted)', strokeDasharray: '4 3' }} /><line x1={ox} y1={y} x2={x} y2={y} style={{ stroke: 'var(--muted)', strokeDasharray: '4 3' }} />
      <line x1={ox} y1={oy} x2={x} y2={y} style={{ stroke: 'var(--accent)', strokeWidth: 3 }} />{head(ox, oy, x, y, 'var(--accent)')}
      <circle cx={x} cy={y} r={4} style={{ fill: 'var(--accent)' }} />
      <text x={x + 8} y={y - 6} style={{ ...Tb, fill: 'var(--accent)' }}>{fmt(re)} {im < 0 ? '−' : '+'} j{fmt(Math.abs(im))}</text>
      <path d={`M${ox + 30},${oy} A30,30 0 0,${im >= 0 ? 0 : 1} ${ox + 30 * Math.cos((deg * Math.PI) / 180)},${oy - 30 * Math.sin((deg * Math.PI) / 180)}`} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 1.5 }} />
      <text x={ox + 36} y={oy - (im >= 0 ? 8 : -18)} style={{ ...T, fill: 'var(--el)' }}>θ = {deg.toFixed(1)}°</text>
      <text x={380} y={40} style={Tb}>rectangular: {fmt(re)} {im < 0 ? '−' : '+'} j{fmt(Math.abs(im))}</text>
      <text x={380} y={60} style={Tb}>polar: {fmt(r)} ∠ {deg.toFixed(1)}°</text>
      <text x={380} y={84} style={Tm}>|z| = √(a² + b²)</text><text x={380} y={100} style={Tm}>θ = arctan(b/a) (check quadrant)</text>
    </Svg>
  );
}

/** Parallel-plate capacitor with charges and field lines. */
export function CapacitorPlates() {
  return (
    <Svg w={520} h={240} label="Parallel-plate capacitor: two metal plates of area A separated by a gap d filled with an insulator (dielectric). The left plate carries positive charge +Q, the right plate −Q; straight field lines run from + to − across the gap. A source of voltage V is connected across the plates.">
      <rect x={160} y={40} width={12} height={140} style={{ fill: 'var(--el)' }} /><rect x={300} y={40} width={12} height={140} style={{ fill: 'var(--accent)' }} />
      <rect x={172} y={40} width={128} height={140} style={{ fill: 'var(--warn)', opacity: 0.12 }} />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><text x={148} y={58 + i * 24} style={Tb}>+</text><text x={318} y={58 + i * 24} style={Tb}>−</text><line x1={176} y1={53 + i * 24} x2={292} y2={53 + i * 24} style={{ stroke: 'var(--muted)', strokeWidth: 1.2 }} /><path d={`M292,${53 + i * 24} l-7,-4 v8 z`} style={{ fill: 'var(--muted)' }} /></g>)}
      <line x1={172} y1={196} x2={300} y2={196} style={{ stroke: 'var(--ink)' }} /><text x={236} y={212} text-anchor="middle" style={Tb}>d</text>
      <text x={110} y={110} style={Tb}>+Q</text><text x={340} y={110} style={Tb}>−Q</text>
      <text x={236} y={32} text-anchor="middle" style={Tm}>dielectric (ε_r)</text><text x={166} y={232} text-anchor="middle" style={Tm}>plate area A</text>
      <text x={380} y={150} style={T}>C = ε₀ε_r A / d</text><text x={380} y={170} style={T}>Q = C V</text><text x={380} y={190} style={T}>W = ½ C V²</text>
    </Svg>
  );
}

/** Right-angled triangle for impedance (R, X, Z) or power (P, Q, S). */
export function RightTriangle2({ a = 10, b = 31.4, kind = 'impedance' }: { a?: number; b?: number; kind?: 'impedance' | 'power' }) {
  const lbl = kind === 'impedance' ? { a: 'R', b: 'X', c: 'Z', ua: 'Ω', ub: 'Ω', uc: 'Ω' } : { a: 'P', b: 'Q', c: 'S', ua: 'W', ub: 'var', uc: 'VA' };
  const c = Math.hypot(a, b), deg = (Math.atan2(b, a) * 180) / Math.PI;
  const s = 220 / Math.max(Math.abs(a), Math.abs(b), 1);
  const ox = 60, oy = b >= 0 ? 250 : 40, ax = ox + a * s, by = oy - b * s;
  return (
    <Svg w={520} h={290} label={`${kind === 'impedance' ? 'Impedance' : 'Power'} triangle: ${lbl.a} = ${fmt(a)} ${lbl.ua} along the base, ${lbl.b} = ${fmt(b)} ${lbl.ub} upright, hypotenuse ${lbl.c} = ${fmt(c)} ${lbl.uc}; angle φ = ${deg.toFixed(1)}°${kind === 'power' ? `, power factor cos φ = ${Math.cos((deg * Math.PI) / 180).toFixed(2)}` : ''}.`}>
      <polyline points={`${ox},${oy} ${ax},${oy} ${ax},${by} ${ox},${oy}`} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <line x1={ox} y1={oy} x2={ax} y2={by} style={{ stroke: 'var(--accent)', strokeWidth: 3.5 }} />
      <text x={(ox + ax) / 2} y={oy + (b >= 0 ? 20 : -8)} text-anchor="middle" style={Tb}>{lbl.a} = {fmt(a)} {lbl.ua}</text>
      <text x={ax + 8} y={(oy + by) / 2} style={Tb}>{lbl.b} = {fmt(b)} {lbl.ub}</text>
      <text x={(ox + ax) / 2 - 16} y={(oy + by) / 2 - 8} text-anchor="end" style={{ ...Tb, fill: 'var(--accent)' }}>{lbl.c} = {fmt(c)} {lbl.uc}</text>
      <text x={ox + 44} y={oy + (b >= 0 ? -8 : 18)} style={{ ...T, fill: 'var(--el)' }}>φ = {deg.toFixed(1)}°</text>
      {kind === 'power' && <text x={300} y={b >= 0 ? 40 : 270} style={Tm}>cos φ = P/S = {Math.cos((deg * Math.PI) / 180).toFixed(3)}</text>}
    </Svg>
  );
}

/** Voltage and current waveforms with a phase shift φ (current lags for φ > 0). */
export function VIWaves({ phi = 60, Vp = 325, Ip = 10 }: { phi?: number; Vp?: number; Ip?: number }) {
  const w = (t: number) => (2 * Math.PI * t) / 20;
  return (
    <Plot title={`Voltage and current over one 20 ms cycle; the current ${phi > 0 ? 'lags' : phi < 0 ? 'leads' : 'is in phase with'} the voltage${phi !== 0 ? ` by ${Math.abs(phi)}° (${(Math.abs(phi) / 18).toFixed(2)} ms)` : ''}.`} x={{ min: 0, max: 20, label: 'time (ms)', ticks: [0, 5, 10, 15, 20] }} y={{ min: -1.15, max: 1.15, label: 'relative to peak', ticks: [-1, 0, 1] }}
      series={[{ points: sample((t) => Math.sin(w(t)), 0, 20, 300), color: 'var(--accent)', width: 2.5 }, { points: sample((t) => Math.sin(w(t) - (phi * Math.PI) / 180), 0, 20, 300), color: 'var(--el)', dash: '7 4', width: 2.5 }]}
      legend={[{ label: `voltage (peak ${Vp} V)`, color: 'var(--accent)' }, { label: `current (peak ${Ip} A)`, color: 'var(--el)', dash: '7 4' }]} />
  );
}
