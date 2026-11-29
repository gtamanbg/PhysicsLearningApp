/* High-school figures: precision/accuracy, density, vector addition, free-fall strobe, trajectories. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { projectile, G } from '../../models/hs1';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;
const head = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 10;
  return <path d={`M${x2},${y2} L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)} L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)} Z`} style={{ fill: c }} />;
};

/** Four targets: precise/imprecise × accurate/inaccurate. */
export function PrecisionAccuracy() {
  const sets: [string, number, number, number][] = [['precise and accurate', 0, 0, 6], ['precise, not accurate', 22, -18, 6], ['accurate, not precise', 0, 0, 26], ['neither', 20, 16, 26]];
  const offs = [[0.3, 0.8], [-0.7, 0.2], [0.6, -0.6], [-0.2, -0.9], [0.9, 0.1], [-0.8, -0.4]];
  return (
    <Svg w={640} h={200} label="Four targets with six shots each. Precise and accurate: tight group at the centre. Precise but not accurate: tight group away from the centre (a systematic error). Accurate but not precise: scattered around the centre (random errors). Neither: scattered and off-centre.">
      {sets.map(([name, dx, dy, spread], i) => {
        const cx = 85 + i * 157, cy = 90;
        return (
          <g key={name}>
            {[60, 42, 24, 8].map((rr) => <circle key={rr} cx={cx} cy={cy} r={rr} style={{ fill: rr === 8 ? 'var(--accent-weak)' : 'none', stroke: 'var(--muted)', strokeWidth: 1.2 }} />)}
            {offs.map(([a, b], k) => <circle key={k} cx={cx + dx + a * spread} cy={cy + dy + b * spread} r={4} style={{ fill: 'var(--el)' }} />)}
            <text x={cx} y={180} text-anchor="middle" style={Tb}>{name}</text>
          </g>
        );
      })}
    </Svg>
  );
}

/** Three blocks of equal mass (1 kg) and different volumes. */
export function DensityBlocks() {
  const blocks: [string, number, string][] = [['lead', 11340, 'var(--muted)'], ['aluminium', 2700, 'var(--accent)'], ['oak (approx.)', 700, 'var(--warn)']];
  return (
    <Svg w={620} h={220} label="Three blocks each with a mass of 1 kg: lead (density 11 340 kg per cubic metre) is a small cube about 4.5 cm on a side; aluminium (2700) about 7.2 cm; oak (about 700) about 11.3 cm. Same mass, different volumes: density is mass per volume.">
      {blocks.map(([n, rho, c], i) => {
        const side = Math.cbrt(1 / rho) * 100; // cm
        const s = side * 11, x = 40 + i * 200, y = 170 - s;
        return (
          <g key={n}>
            <rect x={x} y={y} width={s} height={s} style={{ fill: c, opacity: 0.55, stroke: 'var(--ink)', strokeWidth: 1.5 }} />
            <text x={x} y={192} style={Tb}>{n}</text>
            <text x={x} y={208} style={Tm}>ρ = {rho} kg/m³ · side {side.toFixed(1)} cm</text>
          </g>
        );
      })}
      <text x={20} y={22} style={T}>Each block: mass 1 kg. Volume V = m/ρ.</text>
    </Svg>
  );
}

/** Head-to-tail addition of two perpendicular displacements. */
export function VectorAdd({ ax = 3, by = 4, unit = 'km' }: { ax?: number; by?: number; unit?: string }) {
  const k = 260 / Math.max(ax, by), ox = 60, oy = 290;
  const x1 = ox + ax * k, y2 = oy - by * k;
  const R = Math.hypot(ax, by), deg = (Math.atan2(by, ax) * 180) / Math.PI;
  return (
    <Svg w={520} h={320} label={`Vector addition: ${ax} ${unit} east, then ${by} ${unit} north, head to tail. The resultant from start to finish is ${R.toFixed(1)} ${unit} at ${deg.toFixed(1)}° north of east; the distance walked is ${ax + by} ${unit}.`}>
      <line x1={ox} y1={oy} x2={x1} y2={oy} style={{ stroke: 'var(--el)', strokeWidth: 3 }} />{head(ox, oy, x1, oy, 'var(--el)')}
      <line x1={x1} y1={oy} x2={x1} y2={y2} style={{ stroke: 'var(--el)', strokeWidth: 3 }} />{head(x1, oy, x1, y2, 'var(--el)')}
      <line x1={ox} y1={oy} x2={x1} y2={y2} style={{ stroke: 'var(--accent)', strokeWidth: 3.5 }} />{head(ox, oy, x1, y2, 'var(--accent)')}
      <text x={(ox + x1) / 2} y={oy + 20} text-anchor="middle" style={Tb}>{ax} {unit} east</text>
      <text x={x1 + 8} y={(oy + y2) / 2} style={Tb}>{by} {unit} north</text>
      <text x={(ox + x1) / 2 - 20} y={(oy + y2) / 2 - 10} text-anchor="end" style={{ ...Tb, fill: 'var(--accent)' }}>{R.toFixed(1)} {unit}</text>
      <text x={ox + 40} y={oy - 8} style={{ ...T, fill: 'var(--accent)' }}>{deg.toFixed(1)}°</text>
      <text x={330} y={40} style={Tm}>distance walked: {ax + by} {unit}</text><text x={330} y={56} style={Tm}>displacement: {R.toFixed(1)} {unit}</text>
    </Svg>
  );
}

/** Positions of a falling ball at equal time intervals (0.1 s), with labels in an evenly spaced column. */
export function FreeFallStrobe() {
  const n = 8, dt = 0.1, k = 110; // px per metre
  return (
    <Svg w={520} h={320} label="Strobe picture of a ball dropped from rest, positions every 0.1 s from 0 to 0.7 s. It has fallen 0, 5, 20, 44, 78, 123, 177 and 240 cm, and its speed rises by 0.98 m/s in each interval (0 to 6.87 m/s). The gaps between positions grow because the ball keeps speeding up.">
      <line x1={100} y1={16} x2={100} y2={300} style={{ stroke: 'var(--muted)', strokeDasharray: '3 4' }} />
      <text x={30} y={30} style={Tm}>start</text>
      {Array.from({ length: n }, (_, i) => {
        const t = i * dt, y = 0.5 * G * t * t;
        const py = 30 + y * k, ly = 30 + i * 38;
        return <g key={i}>
          <line x1={110} y1={py} x2={200} y2={ly - 4} style={{ stroke: 'var(--line)', strokeWidth: 1 }} />
          <circle cx={100} cy={py} r={7} style={{ fill: 'var(--accent)', opacity: 0.45 + (0.55 * i) / n }} />
          <text x={208} y={ly} style={T}>t = {t.toFixed(1)} s</text>
          <text x={290} y={ly} style={Tm}>fallen {(y * 100).toFixed(0)} cm · v = {(G * t).toFixed(2)} m/s</text>
        </g>;
      })}
    </Svg>
  );
}

/** Trajectories at several launch angles (same speed). */
export function Trajectories({ v0 = 20, angles = [15, 30, 45, 60, 75] }: { v0?: number; angles?: number[] }) {
  const cols = ['var(--muted)', 'var(--el)', 'var(--accent)', 'var(--col)', 'var(--hs)'];
  const maxR = (v0 * v0) / G;
  return (
    <Plot title={`Trajectories at ${v0} m/s for launch angles ${angles.join(', ')}° (no air resistance). 45° gives the longest range on level ground, ${maxR.toFixed(1)} m; complementary angles (30° and 60°) land at the same point.`}
      x={{ min: 0, max: maxR * 1.05, label: 'horizontal distance (m)' }} y={{ min: 0, max: (v0 * v0) / (2 * G) * 1.1, label: 'height (m)' }}
      series={angles.map((a, i) => { const p = projectile(v0, a); return { points: sample((t) => p.path(t)[1], 0, p.tFlight, 120).map(([t]) => p.path(t)), color: cols[i % cols.length], width: a === 45 ? 3 : 2 }; })}
      legend={angles.map((a, i) => ({ label: `${a}°`, color: cols[i % cols.length] }))} />
  );
}
