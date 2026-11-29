/* College figures: log–log power law, 3D vector with unit vectors, dot-product projection, relative velocity, launch-angle range curves. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';
import { launch } from '../../models/col1';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Pendulum periods on log–log axes: slope ½ reveals T ∝ L^½. */
export function PowerLawPlot() {
  const Ls = [0.1, 0.2, 0.4, 0.8, 1.6, 3.2];
  const pts: [number, number][] = Ls.map((L) => [Math.log10(L), Math.log10(2 * Math.PI * Math.sqrt(L / 9.81))]);
  return (
    <Plot title="Pendulum period against length on logarithmic axes (log₁₀ of each). The points lie on a straight line of slope ½: T ∝ L^½, exactly the exponent that dimensional analysis predicts."
      x={{ min: -1.2, max: 0.7, label: 'log₁₀(L / 1 m)' }} y={{ min: -0.5, max: 0.7, label: 'log₁₀(T / 1 s)' }}
      series={[{ points: sample((x) => 0.5 * x + Math.log10(2 * Math.PI / Math.sqrt(9.81)), -1.2, 0.7, 2), dash: '5 4', color: 'var(--muted)' }]}
      markers={pts.map(([x, y]) => ({ x, y, r: 4 }))}
      vlines={[{ x: 0, dash: '2 4', label: 'L = 1 m' }]} />
  );
}

/** A vector in 3D with its components along the unit vectors. */
export function Vector3D() {
  const ox = 150, oy = 200;
  const P = (x: number, y: number, z: number) => [ox + x * 50 - y * 28, oy - z * 50 + y * 20] as [number, number];
  const [px, py] = P(3, 2, 2.5), [fx, fy] = P(3, 2, 0), [ax] = P(3, 0, 0);
  return (
    <Svg w={540} h={260} label="A vector A = 3 î + 2 ĵ + 2.5 k̂ drawn from the origin in three dimensions, with dashed lines dropping to its footprint in the x–y plane, and the unit vectors î, ĵ, k̂ along the axes. Its magnitude is √(9 + 4 + 6.25) ≈ 4.39.">
      <Arrow x1={ox} y1={oy} x2={ox + 230} y2={oy} c="var(--muted)" w={1.5} /><text x={ox + 236} y={oy + 4} style={Tm}>x</text>
      <Arrow x1={ox} y1={oy} x2={ox - 110} y2={oy + 78} c="var(--muted)" w={1.5} /><text x={ox - 124} y={oy + 86} style={Tm}>y</text>
      <Arrow x1={ox} y1={oy} x2={ox} y2={oy - 180} c="var(--muted)" w={1.5} /><text x={ox - 4} y={oy - 186} style={Tm}>z</text>
      <Arrow x1={ox} y1={oy} x2={ox + 50} y2={oy} c="var(--el)" w={3} /><text x={ox + 40} y={oy + 18} style={Tb}>î</text>
      <Arrow x1={ox} y1={oy} x2={ox - 28} y2={oy + 20} c="var(--el)" w={3} /><text x={ox - 44} y={oy + 20} style={Tb}>ĵ</text>
      <Arrow x1={ox} y1={oy} x2={ox} y2={oy - 50} c="var(--el)" w={3} /><text x={ox - 16} y={oy - 40} style={Tb}>k̂</text>
      <line x1={ax} y1={oy} x2={fx} y2={fy} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <line x1={ox} y1={oy} x2={fx} y2={fy} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <line x1={fx} y1={fy} x2={px} y2={py} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <Arrow x1={ox} y1={oy} x2={px} y2={py} c="var(--accent)" w={3.5} />
      <text x={px + 8} y={py} style={{ ...Tb, fill: 'var(--accent)' }}>A = 3î + 2ĵ + 2.5k̂</text>
      <text x={330} y={150} style={T}>|A| = √(3² + 2² + 2.5²) ≈ 4.39</text>
    </Svg>
  );
}

/** Dot product as a projection. */
export function DotProjection({ deg = 35 }: { deg?: number }) {
  const ox = 70, oy = 190, LA = 300, LB = 220, th = (deg * Math.PI) / 180;
  const bx = ox + LB * Math.cos(th), by = oy - LB * Math.sin(th);
  const px = ox + LB * Math.cos(th) * Math.cos(0);
  return (
    <Svg w={520} h={230} label={`Vectors A along the x-axis and B at ${deg}° to it. The projection of B onto A has length |B| cos ${deg}°, shown as a shaded segment; A · B = |A| |B| cos θ is |A| times that projection.`}>
      <Arrow x1={ox} y1={oy} x2={ox + LA} y2={oy} c="var(--el)" w={3} /><text x={ox + LA + 6} y={oy + 4} style={Tb}>A</text>
      <Arrow x1={ox} y1={oy} x2={bx} y2={by} c="var(--accent)" w={3} /><text x={bx + 6} y={by} style={Tb}>B</text>
      <line x1={bx} y1={by} x2={px} y2={oy} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <rect x={ox} y={oy - 4} width={px - ox} height={8} style={{ fill: 'var(--warn)', opacity: 0.5 }} />
      <path d={`M${ox + 50},${oy} A50,50 0 0 0 ${ox + 50 * Math.cos(th)},${oy - 50 * Math.sin(th)}`} style={{ fill: 'none', stroke: 'var(--ink)' }} />
      <text x={ox + 56} y={oy - 14} style={T}>θ</text>
      <text x={ox} y={oy + 26} style={T}>|B| cos θ (projection of B on A)</text>
      <text x={20} y={24} style={Tb}>A · B = |A| |B| cos θ = AₓBₓ + A_yB_y + A_zB_z</text>
    </Svg>
  );
}

/** Relative velocity: a plane in a crosswind. */
export function RelativeVelocityFig() {
  const ox = 200, oy = 230;
  return (
    <Svg w={520} h={260} label="Relative velocity: an aircraft heads north at 200 km/h relative to the air; the air moves east at 50 km/h relative to the ground. The velocity relative to the ground is the vector sum, 206 km/h at 14° east of north.">
      <Arrow x1={ox} y1={oy} x2={ox} y2={oy - 200} c="var(--el)" w={3} /><text x={ox - 8} y={oy - 100} text-anchor="end" style={T}>v(plane rel. air) 200</text>
      <Arrow x1={ox} y1={oy - 200} x2={ox + 50} y2={oy - 200} c="var(--warn)" w={3} /><text x={ox + 56} y={oy - 196} style={T}>v(air rel. ground) 50</text>
      <Arrow x1={ox} y1={oy} x2={ox + 50} y2={oy - 200} c="var(--accent)" w={3.5} /><text x={ox + 40} y={oy - 70} style={{ ...Tb, fill: 'var(--accent)' }}>v(plane rel. ground)</text><text x={ox + 40} y={oy - 54} style={{ ...Tb, fill: 'var(--accent)' }}>≈ 206 km/h, 14° E of N</text>
      <text x={330} y={40} style={Tb}>v_PG = v_PA + v_AG</text>
      <text x={330} y={60} style={Tm}>subscripts chain like fractions</text>
    </Svg>
  );
}

/** Range against launch angle for launches from several heights. */
export function RangeVsAngle({ v0 = 15 }: { v0?: number }) {
  const hs = [0, 5, 20], cols = ['var(--accent)', 'var(--el)', 'var(--warn)'];
  return (
    <Plot title={`Range against launch angle at ${v0} m/s from heights 0, 5 and 20 m (no air resistance). On level ground the maximum is at 45°; launching from higher up moves the best angle lower.`}
      x={{ min: 0, max: 90, label: 'launch angle (°)' }} y={{ min: 0, max: 56, label: 'range (m)' }}
      series={hs.map((h, i) => ({ points: sample((a) => launch(v0, a, h).range, 0, 90, 180), color: cols[i], width: 2.5 }))}
      legend={hs.map((h, i) => ({ label: `h = ${h} m`, color: cols[i] }))} />
  );
}
