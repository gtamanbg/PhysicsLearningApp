/* College figures: radian measure, moment-of-inertia shapes, torque, gravitational potential, SHM as circle projection, travelling wave snapshots. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Arc length s = rθ; tangential speed v = ωr. */
export function RadianFig() {
  const cx = 160, cy = 160, R = 110, th = 1.0;
  const x = cx + R * Math.cos(th), y = cy - R * Math.sin(th);
  return (
    <Svg w={520} h={290} label="A disc rotating about its centre. A point at radius r moves through an arc of length s when the disc turns through angle θ (in radians): s = rθ. Its tangential speed is v = ωr and its tangential acceleration a_t = αr; points further out move faster.">
      <circle cx={cx} cy={cy} r={R} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)' }} />
      <line x1={cx} y1={cy} x2={cx + R} y2={cy} style={{ stroke: 'var(--ink)' }} />
      <line x1={cx} y1={cy} x2={x} y2={y} style={{ stroke: 'var(--ink)' }} />
      <path d={`M${cx + R},${cy} A${R},${R} 0 0 0 ${x},${y}`} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 4 }} />
      <path d={`M${cx + 30},${cy} A30,30 0 0 0 ${cx + 30 * Math.cos(th)},${cy - 30 * Math.sin(th)}`} style={{ fill: 'none', stroke: 'var(--ink)' }} />
      <text x={cx + 36} y={cy - 12} style={T}>θ</text><text x={cx + 50} y={cy + 16} style={T}>r</text>
      <text x={cx + R + 8} y={cy - 50} style={{ ...Tb, fill: 'var(--el)' }}>s = rθ</text>
      <Arrow x1={x} y1={y} x2={x - 60 * Math.sin(th)} y2={y - 60 * Math.cos(th)} c="var(--accent)" /><text x={x - 70} y={y - 52} style={T}>v = ωr</text>
      <text x={320} y={60} style={Tb}>angle θ in radians</text>
      <text x={320} y={80} style={T}>ω = dθ/dt (rad/s)</text>
      <text x={320} y={100} style={T}>α = dω/dt (rad/s²)</text>
      <text x={320} y={130} style={Tm}>one revolution = 2π rad</text>
    </Svg>
  );
}

/** Common moments of inertia. */
export function InertiaShapes() {
  const items: [string, string][] = [['thin hoop', 'MR²'], ['solid disc, cylinder', '½MR²'], ['solid sphere', '⅖MR²'], ['hollow sphere', '⅔MR²'], ['rod, axis at centre', '¹⁄₁₂ML²'], ['rod, axis at one end', '⅓ML²']];
  return (
    <Svg w={620} h={210} label={'Moments of inertia of common uniform bodies: ' + items.map(([a, b]) => `${a}: ${b}`).join('; ') + '. The further the mass lies from the axis, the larger I.'}>
      {items.map(([n, f], i) => {
        const x = 10 + (i % 3) * 203, y = 20 + Math.floor(i / 3) * 95;
        return <g key={n}>
          <rect x={x} y={y} width={196} height={80} rx={8} style={{ fill: 'var(--accent-weak)', stroke: 'var(--line)' }} />
          {i === 0 && <circle cx={x + 40} cy={y + 40} r={24} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 4 }} />}
          {i === 1 && <circle cx={x + 40} cy={y + 40} r={24} style={{ fill: 'var(--el)', opacity: 0.7 }} />}
          {i === 2 && <circle cx={x + 40} cy={y + 40} r={24} style={{ fill: 'url(#sph)' }} />}
          {i === 3 && <circle cx={x + 40} cy={y + 40} r={24} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 2.5, strokeDasharray: '3 2' }} />}
          {i >= 4 && <><rect x={x + 10} y={y + 37} width={60} height={6} style={{ fill: 'var(--el)' }} /><line x1={i === 4 ? x + 40 : x + 10} y1={y + 18} x2={i === 4 ? x + 40 : x + 10} y2={y + 62} style={{ stroke: 'var(--ink)', strokeDasharray: '3 3' }} /></>}
          <text x={x + 86} y={y + 36} style={Tb}>{f}</text>
          <text x={x + 86} y={y + 54} style={Tm}>{n}</text>
        </g>;
      })}
      <defs><radialGradient id="sph" cx="0.35" cy="0.35"><stop offset="0" stop-color="var(--surface)" /><stop offset="1" stop-color="var(--el)" /></radialGradient></defs>
    </Svg>
  );
}

/** Torque: τ = rF sin φ on a spanner. */
export function TorqueFig() {
  const ox = 120, oy = 170, L = 240, F = 90, phi = (60 * Math.PI) / 180;
  return (
    <Svg w={560} h={260} label="A spanner of length r turning a nut, pushed by force F at angle φ to the handle. Only the component F sin φ, perpendicular to the handle, turns it: τ = rF sin φ, equivalently r times the lever arm. The torque vector points out of the page (anticlockwise turning) by the right-hand rule: τ = r × F.">
      <circle cx={ox} cy={oy} r={16} style={{ fill: 'var(--muted)' }} />
      <rect x={ox} y={oy - 8} width={L} height={16} rx={6} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)' }} />
      <Arrow x1={ox + L} y1={oy} x2={ox + L + F * Math.cos(phi)} y2={oy - F * Math.sin(phi)} c="var(--el)" w={3} /><text x={ox + L + 50} y={oy - 84} style={Tb}>F</text>
      <line x1={ox + L} y1={oy} x2={ox + L + 80} y2={oy} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <path d={`M${ox + L + 34},${oy} A34,34 0 0 0 ${ox + L + 34 * Math.cos(phi)},${oy - 34 * Math.sin(phi)}`} style={{ fill: 'none', stroke: 'var(--ink)' }} /><text x={ox + L + 38} y={oy - 14} style={T}>φ</text>
      <line x1={ox} y1={oy + 30} x2={ox + L} y2={oy + 30} style={{ stroke: 'var(--ink)' }} /><text x={ox + L / 2} y={oy + 48} text-anchor="middle" style={T}>r</text>
      <text x={20} y={30} style={Tb}>τ = r F sin φ = |r × F|</text>
      <text x={20} y={50} style={Tm}>only the perpendicular component F sin φ turns the nut</text>
    </Svg>
  );
}

/** Gravitational potential energy −GMm/r outside the Earth. */
export function GravityWell() {
  const RE = 6.371;
  return (
    <Plot title="Gravitational potential energy of a 1 kg mass against distance from the Earth’s centre (in thousands of km): U = −GMm/r, −62.5 MJ at the surface, rising towards zero far away. The escape energy from the surface is 62.5 MJ per kilogram (escape speed 11.2 km/s)."
      x={{ min: 0, max: 60, label: 'distance from the Earth’s centre (10³ km)' }} y={{ min: -70, max: 5, label: 'U per kg (MJ)' }}
      series={[{ points: sample((r) => (-6.674e-11 * 5.97e24) / (r * 1e6) / 1e6, RE, 60, 200), width: 2.5 }]}
      areas={[{ points: [[0, -70], [RE, -70], [RE, 5], [0, 5]], color: 'var(--muted)', opacity: 0.15 }]}
      hlines={[{ y: 0, dash: '3 4', label: 'U = 0 at infinity' }]}
      markers={[{ x: RE, y: -62.54, label: 'surface −62.5 MJ', anchor: 'start', dy: 4 }, { x: 42.16, y: -9.45, label: 'geostationary −9.45 MJ', dy: -10 }]} />
  );
}

/** SHM as the projection of uniform circular motion. */
export function ShmCircle() {
  const cx = 130, cy = 140, R = 90, th = 0.9;
  return (
    <Svg w={600} h={280} label="Simple harmonic motion as the shadow of uniform circular motion: a point moving round a circle of radius A at angular speed ω projects onto a diameter as x = A cos ωt. Beside it, the graph of x against time is a cosine wave of amplitude A and period 2π/ω.">
      <circle cx={cx} cy={cy} r={R} style={{ fill: 'none', stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <line x1={cx - R - 10} y1={cy} x2={cx + R + 10} y2={cy} style={{ stroke: 'var(--ink)' }} />
      <line x1={cx} y1={cy} x2={cx + R * Math.cos(th)} y2={cy - R * Math.sin(th)} style={{ stroke: 'var(--ink)' }} />
      <circle cx={cx + R * Math.cos(th)} cy={cy - R * Math.sin(th)} r={7} style={{ fill: 'var(--accent)' }} />
      <line x1={cx + R * Math.cos(th)} y1={cy - R * Math.sin(th)} x2={cx + R * Math.cos(th)} y2={cy} style={{ stroke: 'var(--muted)', strokeDasharray: '3 3' }} />
      <circle cx={cx + R * Math.cos(th)} cy={cy} r={7} style={{ fill: 'var(--el)' }} />
      <text x={cx + 18} y={cy - 6} style={T}>ωt</text><text x={cx + R * Math.cos(th) - 8} y={cy + 22} style={T}>x = A cos ωt</text>
      <g transform="translate(290 0)">
        <line x1={0} y1={cy} x2={290} y2={cy} style={{ stroke: 'var(--muted)' }} />
        <path d={`M0,${cy - R} ${Array.from({ length: 121 }, (_, i) => `L${i * 2.4},${cy - R * Math.cos((i / 60) * 2 * Math.PI)}`).join(' ')}`} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 2.5 }} />
        <text x={150} y={270} text-anchor="middle" style={Tm}>x against t: period 2π/ω</text>
      </g>
    </Svg>
  );
}

/** A travelling wave at two instants. */
export function TravellingWave() {
  const k = (2 * Math.PI) / 2, w = (2 * Math.PI) / 0.5;
  return (
    <Plot title="The wave y = A sin(kx − ωt) at t = 0 (solid) and t = 0.1 s (dashed), with λ = 2 m and T = 0.5 s: the whole shape has moved forward by vt = 0.4 m, where v = ω/k = λ/T = 4 m/s."
      x={{ min: 0, max: 6, label: 'x (m)' }} y={{ min: -1.5, max: 1.5, label: 'y (cm)' }}
      series={[{ points: sample((x) => Math.sin(k * x), 0, 6, 300), width: 2.5 }, { points: sample((x) => Math.sin(k * x - w * 0.1), 0, 6, 300), dash: '5 4', color: 'var(--el)' }]}
      hlines={[{ y: 0, dash: '3 4' }]}
      markers={[{ x: 0.5, y: 1, label: 'crest at t = 0', dy: -8 }, { x: 0.9, y: 1, label: 'at t = 0.1 s', anchor: 'start', dy: 14 }]} />
  );
}
