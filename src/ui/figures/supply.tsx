/* Single- and three-phase supply figures. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { instantaneous, neutralCurrent, polar } from '../../models/threephase';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;
const PH = ['var(--el)', 'var(--ink)', 'var(--muted)'] as const; // L1 brown, L2 black, L3 grey (EN 60445 colours)

/** Distribution transformer secondary → consumer: L, N, PE to a load with a metal case. */
export function SinglePhaseSupply() {
  const line = (y: number, colour: string, dash?: string) => <line x1={150} y1={y} x2={520} y2={y} style={{ stroke: colour, strokeWidth: 3, strokeDasharray: dash }} />;
  return (
    <Svg w={660} h={290} label="Single-phase supply. Left: one winding of the distribution transformer’s secondary; its lower end is the star point, connected to earth at the transformer. From the top of the winding the line conductor L (brown) runs to the consumer; from the star point the neutral N (blue) runs to the consumer. The protective conductor PE (green-yellow) runs from the earthing system to the consumer. At the consumer, a load is connected between L and N, and its metal case is connected to PE. Voltages: L to N 230 V; L to earth 230 V; N to earth close to 0 V.">
      {/* transformer winding */}
      <path d="M100,60 a10,10 0 0,1 0,20 a10,10 0 0,1 0,20 a10,10 0 0,1 0,20 a10,10 0 0,1 0,20 a10,10 0 0,1 0,20" style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <text x={10} y={22} style={Tb}>transformer</text><text x={10} y={38} style={Tm}>secondary (one phase)</text>
      <line x1={100} y1={60} x2={150} y2={60} style={{ stroke: 'var(--el)', strokeWidth: 3 }} />
      <line x1={100} y1={160} x2={100} y2={130 + 30} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
      <line x1={100} y1={160} x2={150} y2={160} style={{ stroke: 'var(--accent)', strokeWidth: 3 }} />
      <line x1={100} y1={160} x2={100} y2={236} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
      {[0, 1, 2].map((i) => <line key={i} x1={86 + i * 5} y1={236 + i * 6} x2={114 - i * 5} y2={236 + i * 6} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />)}
      <text x={110} y={226} style={Tm}>star point earthed</text>
      <line x1={100} y1={210} x2={150} y2={210} style={{ stroke: 'var(--ok)', strokeWidth: 3 }} />
      <line x1={150} y1={210} x2={520} y2={210} style={{ stroke: 'var(--ok)', strokeWidth: 3 }} /><line x1={150} y1={210} x2={520} y2={210} style={{ stroke: 'var(--warn)', strokeWidth: 3, strokeDasharray: '10 10' }} />
      {line(60, 'var(--el)')}{line(160, 'var(--accent)')}
      <text x={300} y={52} style={Tb}>L (brown)</text><text x={300} y={152} style={Tb}>N (blue)</text><text x={300} y={202} style={Tb}>PE (green-yellow)</text>
      {/* load */}
      <rect x={520} y={40} width={100} height={190} rx={8} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <text x={570} y={258} text-anchor="middle" style={Tm}>metal case</text>
      <rect x={555} y={90} width={30} height={60} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} /><text x={570} y={125} text-anchor="middle" style={Tb}>load</text>
      <polyline points="520,60 570,60 570,90" style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 2.5 }} />
      <polyline points="520,160 570,160 570,150" style={{ fill: 'none', stroke: 'var(--accent)', strokeWidth: 2.5 }} />
      <polyline points="520,210 560,210" style={{ fill: 'none', stroke: 'var(--ok)', strokeWidth: 2.5 }} /><circle cx={560} cy={210} r={4} style={{ fill: 'var(--ok)' }} />
      <text x={200} y={110} style={T}>L–N: 230 V · L–earth: 230 V · N–earth: close to 0 V</text>
      <text x={10} y={284} style={Tm}>How N and PE are arranged between transformer and building depends on the earthing system (planned lesson).</text>
    </Svg>
  );
}

/** Three phase voltages over one cycle (20 ms). */
export function ThreePhaseWaves({ t0 }: { t0?: number }) {
  const ms = (k: 0 | 1 | 2) => sample((t) => instantaneous(k, t / 1000), 0, 20, 300);
  return (
    <Plot title="Three phase voltages, each 325 V peak (230 V RMS), shifted by one third of a cycle (120°, 6.67 ms). At every instant their sum is zero." x={{ min: 0, max: 20, label: 'time (ms)', ticks: [0, 5, 10, 15, 20] }} y={{ min: -360, max: 360, label: 'voltage to neutral (V)' }}
      series={[{ points: ms(0), color: PH[0], width: 2.5 }, { points: ms(1), color: PH[1], dash: '7 4' }, { points: ms(2), color: PH[2], dash: '2 3', width: 2.5 }]}
      vlines={t0 !== undefined ? [{ x: t0, label: `t = ${t0} ms` }] : [{ x: 20 / 3, label: '6.67 ms = 120°' }]}
      legend={[{ label: 'L1', color: PH[0] }, { label: 'L2', color: PH[1], dash: '7 4' }, { label: 'L3', color: PH[2], dash: '2 3' }]} />
  );
}

const arrowPath = (x1: number, y1: number, x2: number, y2: number) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 10;
  return `M${x2},${y2} L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)} L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)} Z`;
};

/** Phasor diagram: three phase voltages (and optionally L1–L2 line voltage) or three currents with their neutral sum. */
export function PhasorDiagram({ currents, showLine = true }: { currents?: [number, number, number]; showLine?: boolean }) {
  const cx0 = 200, cy0 = 150, Rpx = 100;
  const toXY = (re: number, im: number, k: number) => [cx0 + re * k, cy0 - im * k] as [number, number];
  const names = ['L1', 'L2', 'L3'];
  if (currents) {
    const maxI = Math.max(1, ...currents);
    const k = Rpx / maxI;
    const n = neutralCurrent(...currents);
    // tip-to-tail sum to show the neutral current
    let tip: [number, number] = [cx0, cy0];
    const chain = currents.map((I, i) => { const p = polar(I, [0, -120, 120][i]); const from = tip; tip = [tip[0] + p.re * k * 0.5, tip[1] - p.im * k * 0.5]; return [from, tip] as [[number, number], [number, number]]; });
    return (
      <Svg w={560} h={300} label={`Phasor diagram of three load currents: L1 ${currents[0]} A, L2 ${currents[1]} A, L3 ${currents[2]} A, 120° apart. Their phasor sum, the neutral current, is ${n.magnitude.toFixed(1)} A.`}>
        {currents.map((I, i) => { const p = polar(I, [0, -120, 120][i]); const [x, y] = toXY(p.re, p.im, k); return I > 0 ? <g key={i}><line x1={cx0} y1={cy0} x2={x} y2={y} style={{ stroke: PH[i], strokeWidth: 3 }} /><path d={arrowPath(cx0, cy0, x, y)} style={{ fill: PH[i] }} /><text x={x + (x >= cx0 ? 6 : -6)} y={y + 4} text-anchor={x >= cx0 ? 'start' : 'end'} style={Tb}>I{names[i].slice(1)} = {I} A</text></g> : null; })}
        {chain.map(([[x1, y1], [x2, y2]], i) => (currents[i] > 0 ? <g key={`c${i}`}><line x1={x1 + 0} y1={y1} x2={x2} y2={y2} style={{ stroke: PH[i], strokeWidth: 1.5, strokeDasharray: '4 3', opacity: 0.8 }} /></g> : null))}
        {n.magnitude > 0.01 && <g><line x1={cx0} y1={cy0} x2={tip[0]} y2={tip[1]} style={{ stroke: 'var(--accent)', strokeWidth: 3 }} /><path d={arrowPath(cx0, cy0, tip[0], tip[1])} style={{ fill: 'var(--accent)' }} /></g>}
        <circle cx={cx0} cy={cy0} r={3} style={{ fill: 'var(--ink)' }} />
        <text x={10} y={270} style={{ ...Tb, fill: 'var(--accent)' }}>neutral current I_N = {n.magnitude.toFixed(1)} A</text>
        <text x={10} y={288} style={Tm}>Dashed: the currents added tip to tail (half scale); their sum is the neutral current.</text>
      </Svg>
    );
  }
  const V = [0, -120, 120].map((d) => polar(230, d));
  const pts = V.map((v) => toXY(v.re, v.im, Rpx / 230));
  return (
    <Svg w={560} h={300} label={`Phasor diagram of the three phase voltages, each 230 V, 120° apart.${showLine ? ' The line voltage between L1 and L2 is the difference of the two phasors: 230 × √3 ≈ 400 V.' : ''}`}>
      {pts.map(([x, y], i) => <g key={i}><line x1={cx0} y1={cy0} x2={x} y2={y} style={{ stroke: PH[i], strokeWidth: 3 }} /><path d={arrowPath(cx0, cy0, x, y)} style={{ fill: PH[i] }} /><text x={x + (i === 0 ? 8 : -8)} y={y + (i === 1 ? 16 : i === 2 ? -6 : 4)} text-anchor={i === 0 ? 'start' : 'end'} style={Tb}>{names[i]}: 230 V</text></g>)}
      <path d={`M${cx0 + 40},${cy0} A40,40 0 0,1 ${cx0 + 40 * Math.cos((120 * Math.PI) / 180)},${cy0 - 40 * Math.sin((120 * Math.PI) / 180)}`} style={{ fill: 'none', stroke: 'var(--muted)', strokeWidth: 1.5 }} /><text x={cx0 + 14} y={cy0 - 44} style={Tm}>120°</text>
      {showLine && <g><line x1={pts[1][0]} y1={pts[1][1]} x2={pts[0][0]} y2={pts[0][1]} style={{ stroke: 'var(--accent)', strokeWidth: 2.5, strokeDasharray: '7 4' }} /><text x={(pts[0][0] + pts[1][0]) / 2 + 10} y={(pts[0][1] + pts[1][1]) / 2 + 10} style={{ ...Tb, fill: 'var(--accent)' }}>L1–L2: 400 V</text></g>}
      <circle cx={cx0} cy={cy0} r={4} style={{ fill: 'var(--accent)' }} /><text x={cx0 - 10} y={cy0 + 18} text-anchor="end" style={T}>N</text>
      <text x={10} y={288} style={Tm}>Phasor length = RMS value; angle = phase. Line voltage = difference of two phase phasors.</text>
    </Svg>
  );
}
