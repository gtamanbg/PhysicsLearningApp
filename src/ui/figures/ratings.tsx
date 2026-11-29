/* Rating plates, markings and PV figures. All labels are invented examples, not real products. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { maxPowerPoint, pvCurrent } from '../../models/evpv';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;
const S = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 2 } as const;

const ClassI = ({ x, y }: { x: number; y: number }) => (
  <g><circle cx={x} cy={y} r={16} style={S} /><line x1={x} y1={y - 11} x2={x} y2={y + 1} style={S} />{[0, 1, 2].map((i) => <line key={i} x1={x - 9 + i * 3} y1={y + 2 + i * 4} x2={x + 9 - i * 3} y2={y + 2 + i * 4} style={S} />)}</g>
);
const ClassII = ({ x, y }: { x: number; y: number }) => <g><rect x={x - 15} y={y - 15} width={30} height={30} style={S} /><rect x={x - 8} y={y - 8} width={16} height={16} style={S} /></g>;
const ClassIII = ({ x, y }: { x: number; y: number }) => <g><path d={`M${x},${y - 17} L${x + 17},${y} L${x},${y + 17} L${x - 17},${y} Z`} style={S} /><text x={x} y={y + 4} text-anchor="middle" style={{ ...Tb, fontSize: '10px' }}>III</text></g>;

/** Example markings: an appliance label, protection-class symbols, a circuit-breaker and an RCD front. */
export function RatingLabels() {
  return (
    <Svg w={680} h={330} label="Sheet of example markings (invented, not real products). An appliance label reading 220–240 V tilde, 50/60 Hz, 2000–2400 W, IPX4, with the class II symbol (two nested squares). The three protection-class symbols: class I (protective-earth symbol in a circle), class II (double square), class III (diamond with III). A circuit-breaker front marked B16, 230/400 V tilde, and 6000 in a rectangle (rated short-circuit breaking capacity 6000 A). An RCD front marked 40 A, IΔn 0.03 A, 230 V tilde, with the type A symbol (a sine wave and pulsating half-waves).">
      {/* appliance label */}
      <rect x={10} y={10} width={250} height={150} rx={8} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <text x={24} y={34} style={Tb}>Kettle (example)</text>
      <text x={24} y={60} style={T}>220–240 V ~   50/60 Hz</text>
      <text x={24} y={82} style={T}>2000–2400 W</text>
      <text x={24} y={104} style={T}>IPX4</text>
      <ClassII x={220} y={110} />
      <text x={24} y={146} style={Tm}>~ = AC · class II: no earth needed</text>
      {/* class symbols */}
      <text x={300} y={30} style={Tb}>Protection classes</text>
      <ClassI x={320} y={70} /><text x={346} y={66} style={T}>Class I: basic insulation +</text><text x={346} y={80} style={T}>protective conductor (PE)</text>
      <ClassII x={320} y={115} /><text x={346} y={112} style={T}>Class II: double or reinforced</text><text x={346} y={126} style={T}>insulation, no PE</text>
      <ClassIII x={320} y={160} /><text x={346} y={157} style={T}>Class III: supplied only from</text><text x={346} y={171} style={T}>safety extra-low voltage (SELV)</text>
      {/* breaker */}
      <rect x={10} y={185} width={110} height={135} rx={6} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <rect x={45} y={195} width={40} height={26} rx={4} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)' }} />
      <text x={65} y={250} text-anchor="middle" style={{ ...Tb, fontSize: '16px' }}>B16</text>
      <text x={65} y={272} text-anchor="middle" style={Tm}>230/400 V ~</text>
      <rect x={42} y={281} width={46} height={20} style={S} /><text x={65} y={296} text-anchor="middle" style={Tb}>6000</text>
      <text x={130} y={232} style={Tm}>B = trip characteristic</text><text x={130} y={248} style={Tm}>16 = rated current (A)</text><text x={130} y={264} style={Tm}>boxed 6000 = breaking</text><text x={130} y={278} style={Tm}>capacity 6000 A (6 kA)</text>
      {/* RCD */}
      <rect x={290} y={185} width={130} height={135} rx={6} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <text x={355} y={212} text-anchor="middle" style={Tb}>40 A</text>
      <text x={355} y={234} text-anchor="middle" style={Tb}>IΔn 0.03 A</text>
      <text x={355} y={254} text-anchor="middle" style={Tm}>230 V ~</text>
      <rect x={330} y={264} width={50} height={40} style={S} />
      <path d="M335,278 q5,-10 10,0 t10,0 t10,0 t10,0" style={{ ...S, strokeWidth: 1.5 }} />
      <path d="M335,298 q5,-10 10,0 M355,298 q5,-10 10,0" style={{ ...S, strokeWidth: 1.5 }} /><line x1={345} y1={298} x2={355} y2={298} style={{ ...S, strokeWidth: 1.5 }} /><line x1={365} y1={298} x2={375} y2={298} style={{ ...S, strokeWidth: 1.5 }} />
      <text x={430} y={212} style={Tm}>40 A = rated current the RCD can</text><text x={430} y={226} style={Tm}>carry (it gives NO overcurrent protection)</text>
      <text x={430} y={248} style={Tm}>IΔn = rated residual operating current</text>
      <text x={430} y={276} style={Tm}>symbol: type A — detects AC and</text><text x={430} y={290} style={Tm}>pulsating DC residual currents</text>
      <text x={430} y={318} style={Tm}>Invented examples; check real markings.</text>
    </Svg>
  );
}

/** Illustrative I–V and P–V curves of a PV module with its maximum power point. */
export function PvCurves() {
  const mpp = maxPowerPoint();
  return (
    <Plot title={`Illustrative PV module at full sun: short-circuit current 10 A, open-circuit voltage 40 V; maximum power ${mpp.P.toFixed(0)} W at ${mpp.V.toFixed(1)} V and ${mpp.I.toFixed(2)} A.`} x={{ min: 0, max: 42, label: 'module voltage (V)' }} y={{ min: 0, max: 12, label: 'current (A) · power (× 30 W)' }}
      series={[{ points: sample((v) => pvCurrent(v), 0, 40, 300) }, { points: sample((v) => (v * pvCurrent(v)) / 30, 0, 40, 300), color: 'var(--el)', dash: '7 4' }]}
      markers={[{ x: mpp.V, y: mpp.I, label: 'MPP', color: 'var(--accent)' }, { x: mpp.V, y: mpp.P / 30, label: `${mpp.P.toFixed(0)} W`, color: 'var(--el)', anchor: 'end' }]}
      vlines={[{ x: mpp.V, label: `${mpp.V.toFixed(1)} V` }]}
      legend={[{ label: 'current I', color: 'var(--accent)' }, { label: 'power P = V·I (÷ 30)', color: 'var(--el)', dash: '7 4' }]} />
  );
}

/** One day of a household with PV (and battery): PV output and load. */
export function PvDayChart({ pv, load }: { pv: number[]; load: number[] }) {
  const step = 24 / pv.length;
  const stepPts = (a: number[]): [number, number][] => a.flatMap((v, i) => [[i * step, v], [(i + 1) * step, v]] as [number, number][]);
  const ymax = Math.max(2.5, Math.ceil(Math.max(...pv, ...load) + 0.5));
  return (
    <Plot title="PV output and household load over one illustrative day" x={{ min: 0, max: 24, label: 'time of day (h)', ticks: [0, 3, 6, 9, 12, 15, 18, 21, 24] }} y={{ min: 0, max: ymax, label: 'power (kW)' }}
      areas={[{ points: [[0, 0], ...stepPts(pv), [24, 0]], color: 'var(--warn)', opacity: 0.45 }]}
      series={[{ points: stepPts(load), color: 'var(--ink)', width: 2.5 }]}
      legend={[{ label: 'household load', color: 'var(--ink)' }, { label: 'PV output (shaded)', color: 'var(--warn)' }]} />
  );
}
