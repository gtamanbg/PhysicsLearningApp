/* High-school mechanics figures: friction graph, balance beam, inverse square, circular motion, energy track, collisions, machines. */
import { Plot } from './Plot';
import { Svg } from './circuits';
import { gAtAltitude, R_EARTH } from '../../models/hs2';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;
export function Arrow({ x1, y1, x2, y2, c = 'var(--el)', w = 2.5 }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 9;
  return <g><line x1={x1} y1={y1} x2={x2 - 4 * Math.cos(a)} y2={y2 - 4 * Math.sin(a)} style={{ stroke: c, strokeWidth: w }} />
    <path d={`M${x2},${y2} L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)} L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)} Z`} style={{ fill: c }} /></g>;
}

/** Friction force against applied force: static friction matches the push up to μsN, then kinetic friction μkN. */
export function FrictionGraph({ fsMax = 60, fk = 45, Fmax = 100 }: { fsMax?: number; fk?: number; Fmax?: number }) {
  return (
    <Plot title={`Friction against applied push: static friction rises with the push up to its maximum (${fsMax} N), the block starts to slide, and friction drops to the kinetic value (${fk} N).`}
      x={{ min: 0, max: Fmax, label: 'applied horizontal force (N)' }} y={{ min: 0, max: fsMax * 1.3, label: 'friction force (N)' }}
      series={[{ points: [[0, 0], [fsMax, fsMax]], width: 2.5 }, { points: [[fsMax, fsMax], [fsMax, fk]], dash: '4 4', color: 'var(--muted)' }, { points: [[fsMax, fk], [Fmax, fk]], width: 2.5, color: 'var(--el)' }]}
      markers={[{ x: fsMax, y: fsMax, label: `μsN = ${fsMax} N`, anchor: 'end', dy: -8 }, { x: Fmax * 0.8, y: fk, label: `μkN = ${fk} N`, dy: -10 }]}
      vlines={[{ x: fsMax, label: 'starts to slide', dash: '2 4' }]} />
  );
}

/** A seesaw: two loads at given distances from a central pivot. */
export function BalanceBeam({ m1 = 30, d1 = 2, m2 = 40, d2 = 1.5, unit = 'kg' }: { m1?: number; d1?: number; m2?: number; d2?: number; unit?: string }) {
  const k = 100, cx = 300, by = 120;
  const x1 = cx - d1 * k, x2 = cx + d2 * k;
  return (
    <Svg w={600} h={230} label={`A beam on a central pivot. ${m1} ${unit} sits ${d1} m to the left, ${m2} ${unit} sits ${d2} m to the right. Anticlockwise moment ${m1}g × ${d1}, clockwise moment ${m2}g × ${d2}.`}>
      <rect x={cx - 260} y={by - 6} width={520} height={10} rx={3} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)', strokeWidth: 1.2 }} />
      <path d={`M${cx},${by + 4} L${cx - 20},${by + 44} L${cx + 20},${by + 44} Z`} style={{ fill: 'var(--muted)' }} />
      <rect x={x1 - 22} y={by - 46} width={44} height={40} rx={4} style={{ fill: 'var(--el)', opacity: 0.8 }} /><text x={x1} y={by - 21} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>{m1} {unit}</text>
      <rect x={x2 - 22} y={by - 46} width={44} height={40} rx={4} style={{ fill: 'var(--accent)', opacity: 0.85 }} /><text x={x2} y={by - 21} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>{m2} {unit}</text>
      <line x1={x1} y1={by + 60} x2={cx} y2={by + 60} style={{ stroke: 'var(--ink)' }} /><text x={(x1 + cx) / 2} y={by + 78} text-anchor="middle" style={T}>{d1} m</text>
      <line x1={cx} y1={by + 60} x2={x2} y2={by + 60} style={{ stroke: 'var(--ink)' }} /><text x={(x2 + cx) / 2} y={by + 78} text-anchor="middle" style={T}>{d2} m</text>
      <text x={cx} y={by + 100} text-anchor="middle" style={Tm}>pivot</text>
      <text x={20} y={24} style={T}>anticlockwise moment = {m1} {unit} × g × {d1} m</text>
      <text x={580} y={24} text-anchor="end" style={T}>clockwise moment = {m2} {unit} × g × {d2} m</text>
    </Svg>
  );
}

/** g against distance from the Earth's centre: inverse-square fall-off. */
export function InverseSquare() {
  const pts: [number, number][] = [];
  for (let r = 1; r <= 7.0001; r += 0.05) pts.push([r, gAtAltitude((r - 1) * R_EARTH)]);
  return (
    <Plot title="Gravitational field strength against distance from the Earth's centre, in Earth radii: 9.82 N/kg at the surface, 8.7 N/kg at the International Space Station (400 km up), a quarter at 2 radii, a ninth at 3 radii, 0.56 N/kg at GPS satellite height (about 4.2 radii)."
      x={{ min: 0, max: 7, label: 'distance from the Earth’s centre (Earth radii)' }} y={{ min: 0, max: 11, label: 'g (N/kg)' }}
      series={[{ points: pts, width: 2.5 }]}
      areas={[{ points: [[0, 0], [1, 0], [1, 11], [0, 11]], color: 'var(--muted)', opacity: 0.15 }]}
      markers={[{ x: 1, y: 9.82, label: 'surface 9.8', dy: -6 }, { x: 1.063, y: 8.69, label: 'ISS 8.7', anchor: 'start', dy: 14 }, { x: 2, y: 2.45, label: '¼ at 2R', dy: -8 }, { x: 3, y: 1.09, label: '1/9 at 3R', dy: -8 }, { x: 4.17, y: 0.56, label: 'GPS 0.56', dy: -8 }]} />
  );
}

/** Uniform circular motion: velocity tangent, acceleration towards the centre. */
export function CircularMotionFig() {
  const cx = 200, cy = 150, r = 100;
  const angs = [30, 150, 270];
  return (
    <Svg w={560} h={300} label="A ball moving anticlockwise in a circle at constant speed. At three positions the velocity arrow is tangent to the circle and the acceleration arrow points to the centre. If the string breaks, the ball leaves along the tangent, not outwards.">
      <circle cx={cx} cy={cy} r={r} style={{ fill: 'none', stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <circle cx={cx} cy={cy} r={3} style={{ fill: 'var(--ink)' }} />
      {angs.map((a) => {
        const t = (a * Math.PI) / 180, x = cx + r * Math.cos(t), y = cy - r * Math.sin(t);
        const tx = -Math.sin(t), ty = -Math.cos(t);
        return <g key={a}>
          <circle cx={x} cy={y} r={8} style={{ fill: 'var(--accent)' }} />
          <Arrow x1={x} y1={y} x2={x + 60 * tx} y2={y + 60 * ty} c="var(--accent)" />
          <Arrow x1={x} y1={y} x2={x + 45 * (cx - x) / r} y2={y + 45 * (cy - y) / r} c="var(--el)" />
        </g>;
      })}
      <line x1={cx + r * Math.cos(Math.PI / 6)} y1={cy - r * Math.sin(Math.PI / 6)} x2={cx + r * Math.cos(Math.PI / 6) - 130 * Math.sin(Math.PI / 6)} y2={cy - r * Math.sin(Math.PI / 6) - 130 * Math.cos(Math.PI / 6)} style={{ stroke: 'var(--muted)', strokeDasharray: '2 4' }} />
      <rect x={360} y={70} width={14} height={4} style={{ fill: 'var(--accent)' }} /><text x={382} y={76} style={T}>velocity v (tangent)</text>
      <rect x={360} y={96} width={14} height={4} style={{ fill: 'var(--el)' }} /><text x={382} y={102} style={T}>acceleration v²/r (to centre)</text>
      <text x={360} y={134} style={Tm}>dotted: path if the string breaks</text>
      <text x={360} y={152} style={Tm}>(along the tangent, not outwards)</text>
    </Svg>
  );
}

/** A track with three points and energy bars (no friction). */
export function EnergyTrack({ h0 = 30, loss = 0 }: { h0?: number; loss?: number }) {
  const pts: [string, number, number][] = [['A', 60, h0], ['B', 260, 0], ['C', 450, h0 / 3]];
  const ky = 5, base = 220;
  const E = h0, path = 'M30,' + (base - h0 * ky) + ' C120,' + (base - h0 * ky) + ' 180,' + base + ' 260,' + base + ' S380,' + (base - (h0 / 3) * ky) + ' 450,' + (base - (h0 / 3) * ky) + ' L540,' + (base - (h0 / 3) * ky);
  return (
    <Svg w={600} h={380} label={`A frictionless track: the car starts at rest at A, ${h0} m high, swoops to B at ground level and climbs to C at ${(h0 / 3).toFixed(0)} m. Bars show the total energy split between potential (height) and kinetic (motion): all potential at A, all kinetic at B, one third potential and two thirds kinetic at C. The total stays the same.`}>
      <path d={path} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 3 }} />
      {pts.map(([n, x, h], i) => {
        const pe = h / E, ke = 1 - pe - (i ? loss : 0);
        const bx = x - 14, bh = 80, by = 350;
        return <g key={n}>
          <circle cx={x} cy={base - h * ky - 9} r={8} style={{ fill: 'var(--accent)' }} />
          <text x={x} y={base - h * ky - 24} text-anchor="middle" style={Tb}>{n}</text>
          <rect x={bx} y={by - bh * pe} width={12} height={bh * pe} style={{ fill: 'var(--el)' }} />
          <rect x={bx + 14} y={by - bh * ke} width={12} height={bh * ke} style={{ fill: 'var(--accent)' }} />
          <text x={x} y={by + 16} text-anchor="middle" style={Tm}>Ep · Ek</text>
        </g>;
      })}
      <rect x={300} y={20} width={12} height={10} style={{ fill: 'var(--el)' }} /><text x={318} y={29} style={T}>potential energy</text>
      <rect x={450} y={20} width={12} height={10} style={{ fill: 'var(--accent)' }} /><text x={468} y={29} style={T}>kinetic energy</text>
      <line x1={20} y1={262} x2={580} y2={262} style={{ stroke: 'var(--line)' }} />
    </Svg>
  );
}

/** Two carts before and after a collision, with momenta. */
export function CollisionCarts({ m1 = 2, v1 = 3, m2 = 1, v2 = 0, u = 2 }: { m1?: number; v1?: number; m2?: number; v2?: number; u?: number }) {
  const cart = (x: number, y: number, m: number, c: string) => <g><rect x={x} y={y} width={70} height={34} rx={4} style={{ fill: c, opacity: 0.85 }} /><circle cx={x + 16} cy={y + 40} r={7} style={{ fill: 'var(--ink)' }} /><circle cx={x + 54} cy={y + 40} r={7} style={{ fill: 'var(--ink)' }} /><text x={x + 35} y={y + 22} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>{m} kg</text></g>;
  return (
    <Svg w={600} h={250} label={`Before: a ${m1} kg cart at ${v1} m/s moves towards a ${m2} kg cart at ${v2} m/s; total momentum ${m1 * v1 + m2 * v2} kg m/s. After they stick together: ${m1 + m2} kg moving at ${u} m/s; total momentum ${(m1 + m2) * u} kg m/s. Momentum is conserved.`}>
      <text x={20} y={26} style={Tb}>before</text>
      {cart(60, 50, m1, 'var(--el)')}<Arrow x1={135} y1={67} x2={135 + v1 * 25} y2={67} c="var(--ink)" /><text x={140} y={58} style={T}>{v1} m/s</text>
      {cart(330, 50, m2, 'var(--accent)')}<text x={410} y={72} style={T}>{v2 === 0 ? 'at rest' : `${v2} m/s`}</text>
      <text x={590} y={74} text-anchor="end" style={Tm}>p = {m1 * v1 + m2 * v2} kg·m/s</text>
      <line x1={20} y1={118} x2={580} y2={118} style={{ stroke: 'var(--muted)', strokeDasharray: '3 5' }} />
      <text x={20} y={146} style={Tb}>after (stuck together)</text>
      {cart(220, 170, m1, 'var(--el)')}{cart(292, 170, m2, 'var(--accent)')}<Arrow x1={368} y1={187} x2={368 + u * 25} y2={187} c="var(--ink)" /><text x={372} y={178} style={T}>{u} m/s</text>
      <text x={590} y={194} text-anchor="end" style={Tm}>p = {(m1 + m2) * u} kg·m/s</text>
    </Svg>
  );
}

/** Three simple machines: lever, pulley block, inclined plane. */
export function SimpleMachines() {
  return (
    <Svg w={720} h={260} label="Three simple machines. A lever: a small effort far from the pivot lifts a large load near it. A pulley block: the load hangs from two strands, so the effort is about half the load but the rope must be pulled twice as far. An inclined plane: pushing a load up a long gentle slope needs less force than lifting it straight up, over a longer distance.">
      <g>
        <text x={110} y={22} text-anchor="middle" style={Tb}>lever</text>
        <line x1={20} y1={150} x2={210} y2={120} style={{ stroke: 'var(--ink)', strokeWidth: 5 }} />
        <path d="M50,146 L38,175 L62,175 Z" style={{ fill: 'var(--muted)' }} />
        <rect x={14} y={118} width={30} height={30} style={{ fill: 'var(--el)', opacity: 0.8 }} /><text x={29} y={110} text-anchor="middle" style={T}>load</text>
        <Arrow x1={205} y1={80} x2={205} y2={116} c="var(--accent)" /><text x={200} y={72} text-anchor="middle" style={T}>effort</text>
        <text x={110} y={210} text-anchor="middle" style={Tm}>effort × long arm = load × short arm</text>
      </g>
      <g>
        <text x={360} y={22} text-anchor="middle" style={Tb}>pulley block</text>
        <line x1={300} y1={36} x2={420} y2={36} style={{ stroke: 'var(--ink)', strokeWidth: 4 }} />
        <circle cx={360} cy={62} r={18} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 2.5 }} />
        <circle cx={360} cy={140} r={18} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 2.5 }} />
        <line x1={360} y1={36} x2={360} y2={44} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
        <line x1={342} y1={62} x2={342} y2={140} style={{ stroke: 'var(--accent)', strokeWidth: 2 }} />
        <line x1={378} y1={62} x2={378} y2={140} style={{ stroke: 'var(--accent)', strokeWidth: 2 }} />
        <line x1={342} y1={62} x2={330} y2={200} style={{ stroke: 'var(--accent)', strokeWidth: 2 }} />
        <rect x={340} y={162} width={40} height={30} style={{ fill: 'var(--el)', opacity: 0.8 }} /><text x={402} y={184} style={T}>load</text>
        <Arrow x1={330} y1={190} x2={326} y2={226} c="var(--accent)" /><text x={300} y={242} style={T}>effort ≈ load / 2</text>
      </g>
      <g>
        <text x={590} y={22} text-anchor="middle" style={Tb}>inclined plane</text>
        <path d="M480,200 L700,200 L700,110 Z" style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
        <rect x={570} y={150} width={30} height={22} transform="rotate(-22.2 585 161)" style={{ fill: 'var(--el)', opacity: 0.85 }} />
        <Arrow x1={610} y1={148} x2={650} y2={132} c="var(--accent)" />
        <text x={590} y={222} text-anchor="middle" style={Tm}>long slope, small force; short lift, large force</text>
        <text x={706} y={160} style={Tm}>h</text>
      </g>
    </Svg>
  );
}
