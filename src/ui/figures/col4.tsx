/* College figures: Carnot cycle on a p–V diagram, molecule–wall collision, microstates of molecules in two halves. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';
import { binom } from '../../models/col4';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Carnot cycle for 1 mol of monatomic gas between 500 K and 300 K. */
export function CarnotCycle() {
  const nR = 8.314, Th = 500, Tc = 300, g = 5 / 3;
  const VA = 10, VB = 20; // litres
  const VC = VB * Math.pow(Th / Tc, 1 / (g - 1)), VD = VA * Math.pow(Th / Tc, 1 / (g - 1));
  const p = (T0: number) => (V: number) => (nR * T0) / V; // kPa with V in L
  const ad = (V0: number, T0: number) => (V: number) => p(T0)(V0) * Math.pow(V0 / V, g);
  return (
    <Plot title={`Carnot cycle for 1 mol of monatomic ideal gas between 500 K and 300 K: isothermal expansion A→B at 500 K (heat Q_h in), adiabatic expansion B→C, isothermal compression C→D at 300 K (heat Q_c out), adiabatic compression D→A. The enclosed area is the net work per cycle; efficiency 1 − 300/500 = 40 %.`}
      x={{ min: 0, max: 50, label: 'volume (L)' }} y={{ min: 0, max: 560, label: 'pressure (kPa)' }}
      series={[{ points: sample(p(Th), VA, VB, 60), width: 2.5, color: 'var(--warn)' }, { points: sample(ad(VB, Th), VB, VC, 60), width: 2.5 }, { points: sample(p(Tc), VD, VC, 60), width: 2.5, color: 'var(--el)' }, { points: sample(ad(VA, Th), VA, VD, 60), width: 2.5 }]}
      markers={[{ x: VA, y: p(Th)(VA), label: 'A', dy: -8 }, { x: VB, y: p(Th)(VB), label: 'B', dy: -8 }, { x: VC, y: p(Tc)(VC), label: 'C', dy: -8 }, { x: VD, y: p(Tc)(VD), label: 'D', anchor: 'end', dy: 14 }]}
      legend={[{ label: 'isotherm 500 K', color: 'var(--warn)' }, { label: 'isotherm 300 K', color: 'var(--el)' }, { label: 'adiabats', color: 'var(--accent)' }]} />
  );
}

/** A molecule bouncing off a wall: momentum change 2mvₓ. */
export function WallCollision() {
  return (
    <Svg w={560} h={220} label="A gas molecule of mass m strikes a wall with velocity component vₓ towards it and rebounds elastically with −vₓ: its momentum changes by 2mvₓ, and the wall receives an equal and opposite impulse. It returns after a round trip of length 2L, so the average force from one molecule is mvₓ²/L. Summing over N molecules gives p = Nm⟨v²⟩/(3V).">
      <rect x={440} y={20} width={20} height={180} style={{ fill: 'var(--muted)' }} />
      <rect x={60} y={20} width={20} height={180} style={{ fill: 'var(--muted)', opacity: 0.4 }} />
      <circle cx={400} cy={80} r={10} style={{ fill: 'var(--accent)' }} /><Arrow x1={410} y1={80} x2={436} y2={80} c="var(--el)" /><text x={330} y={66} style={T}>before: +vₓ</text>
      <circle cx={400} cy={150} r={10} style={{ fill: 'var(--accent)' }} /><Arrow x1={390} y1={150} x2={340} y2={150} c="var(--el)" /><text x={300} y={136} style={T}>after: −vₓ</text>
      <text x={470} y={110} style={Tb}>wall</text>
      <line x1={80} y1={196} x2={440} y2={196} style={{ stroke: 'var(--ink)' }} /><text x={260} y={214} text-anchor="middle" style={T}>L</text>
      <text x={100} y={50} style={Tb}>Δp = 2mvₓ per hit</text>
      <text x={100} y={70} style={T}>one hit every 2L/vₓ</text>
      <text x={100} y={90} style={T}>average force mvₓ²/L</text>
      <text x={100} y={120} style={Tm}>N molecules, ⟨vₓ²⟩ = ⟨v²⟩/3:</text>
      <text x={100} y={140} style={Tb}>p = N m ⟨v²⟩ / (3V)</text>
    </Svg>
  );
}

/** Number of ways to put k of N molecules in the left half of a box. */
export function Microstates({ N = 20 }: { N?: number }) {
  const pts: [number, number][] = Array.from({ length: N + 1 }, (_, k) => [k, binom(N, k)]);
  const max = binom(N, Math.floor(N / 2));
  return (
    <Plot title={`Number of microstates for k of ${N} molecules in the left half of a box: ${max.toLocaleString('en')} ways for an even split, but only 1 way for all ${N} on one side. With 10²³ molecules the peak is so sharp that an uneven split is never seen: entropy S = k_B ln W is greatest for the even distribution.`}
      x={{ min: 0, max: N, label: 'molecules in the left half (k)' }} y={{ min: 0, max: max * 1.1, label: 'number of microstates W (thousands)', ticks: [0, 50000, 100000, 150000, 200000].filter((t) => t <= max * 1.1), tickFormat: (v) => `${v / 1000}` }}
      series={[{ points: pts, width: 2 }]}
      markers={[{ x: N / 2, y: max, label: `${max.toLocaleString('en')} (even split)`, dy: -8 }, { x: N, y: 1, label: 'all on one side: 1', anchor: 'end', dy: -10 }]} />
  );
}
