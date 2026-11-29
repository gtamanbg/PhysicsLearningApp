/* College figures: incline–pulley system, drag curves, banked curve, energy diagram, impulse, 2D collision. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';
import { linearDrag, quadDrag, doubleWell } from '../../models/col2';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Block on an incline tied over a pulley to a hanging mass, with forces. */
export function InclinePulleyFig() {
  const x0 = 60, y0 = 230, x1 = 380, y1 = 50; // incline from (x0,y0) to (x1,y1)
  const th = Math.atan2(y0 - y1, x1 - x0);
  const bx = 220, by = y0 - (bx - x0) * Math.tan(th);
  const ux = Math.cos(th), uy = -Math.sin(th);
  const nx = -Math.sin(th), ny = -Math.cos(th);
  return (
    <Svg w={560} h={280} label="A block of mass m₁ on a rough incline at angle θ is tied by a string over a pulley at the top to a hanging mass m₂. Forces on m₁: weight m₁g down, normal force N perpendicular to the slope, tension T up the slope, kinetic friction opposing the motion. Forces on m₂: weight m₂g down, tension T up.">
      <path d={`M${x0},${y0} L${x1},${y1} L${x1},${y0} Z`} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)' }} />
      <g transform={`rotate(${(-th * 180) / Math.PI} ${bx} ${by})`}><rect x={bx - 25} y={by - 32} width={50} height={32} style={{ fill: 'var(--el)', opacity: 0.85 }} /><text x={bx} y={by - 12} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>m₁</text></g>
      <circle cx={x1 + 10} cy={y1 - 10} r={12} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <line x1={bx + 20 * ux - 16 * nx * -1} y1={by + 20 * uy - 16} x2={x1 + 2} y2={y1 - 20} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <line x1={x1 + 22} y1={y1 - 10} x2={x1 + 22} y2={150} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <rect x={x1 + 6} y={150} width={32} height={36} style={{ fill: 'var(--warn)', opacity: 0.85 }} /><text x={x1 + 22} y={173} text-anchor="middle" style={Tb}>m₂</text>
      <Arrow x1={bx} y1={by - 16} x2={bx} y2={by + 50} c="var(--ink)" /><text x={bx + 6} y={by + 48} style={T}>m₁g</text>
      <Arrow x1={bx} y1={by - 16} x2={bx + 55 * nx} y2={by - 16 + 55 * ny} c="var(--accent)" /><text x={bx + 55 * nx - 16} y={by - 16 + 55 * ny} style={T}>N</text>
      <Arrow x1={bx} y1={by - 16} x2={bx + 60 * ux} y2={by - 16 + 60 * uy} c="var(--el)" /><text x={bx + 60 * ux + 4} y={by - 16 + 60 * uy - 4} style={T}>T</text>
      <Arrow x1={bx - 10} y1={by - 6} x2={bx - 10 - 40 * ux} y2={by - 6 - 40 * uy} c="var(--warn)" /><text x={bx - 64} y={by + 28} style={T}>friction</text>
      <Arrow x1={x1 + 22} y1={186} x2={x1 + 22} y2={240} c="var(--ink)" /><text x={x1 + 30} y={236} style={T}>m₂g</text>
      <Arrow x1={x1 + 30} y1={150} x2={x1 + 30} y2={115} c="var(--el)" /><text x={x1 + 36} y={126} style={T}>T</text>
      <text x={x0 + 50} y={y0 - 8} style={T}>θ</text>
    </Svg>
  );
}

/** Velocity against time with no drag, linear drag and quadratic drag. */
export function DragCurves() {
  const lin = linearDrag(80, 15), quad = quadDrag(80, 1.0, 1.2, 0.7);
  return (
    <Plot title={`Speed of an 80 kg falling body from rest: no drag (straight line), linear drag (terminal ${lin.vt.toFixed(1)} m/s) and quadratic drag (terminal ${quad.vt.toFixed(1)} m/s, spread-eagled skydiver).`}
      x={{ min: 0, max: 20, label: 'time (s)' }} y={{ min: 0, max: 70, label: 'speed (m/s)' }}
      series={[{ points: sample((t) => 9.81 * t, 0, 7, 2), color: 'var(--muted)', dash: '5 4' }, { points: sample(lin.v, 0, 20, 200), color: 'var(--el)', width: 2.5 }, { points: sample(quad.v, 0, 20, 200), width: 2.5 }]}
      hlines={[{ y: quad.vt, label: `v_t = ${quad.vt.toFixed(1)} m/s`, dash: '3 4' }]}
      legend={[{ label: 'no drag', color: 'var(--muted)', dash: '5 4' }, { label: 'linear drag', color: 'var(--el)' }, { label: 'quadratic drag', color: 'var(--accent)' }]} />
  );
}

/** Free-body diagram for a car on a banked curve. */
export function BankedCurveFig() {
  const cx = 260, cy = 170, th = (20 * Math.PI) / 180;
  return (
    <Svg w={560} h={260} label="A car on a road banked at angle θ, seen from behind, turning to the left (centre of the curve to the left). Forces: weight mg down; normal force N perpendicular to the road surface. The horizontal component N sin θ points towards the centre and supplies the centripetal force at the ideal speed; the vertical component N cos θ balances the weight.">
      <path d={`M${cx - 200},${cy + 200 * Math.tan(th) - 40} L${cx + 200},${cy - 200 * Math.tan(th) - 40} L${cx + 200},${cy + 60} L${cx - 200},${cy + 60} Z`} transform={`rotate(0)`} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)' }} />
      <g transform={`rotate(${(-th * 180) / Math.PI} ${cx} ${cy - 40})`}><rect x={cx - 40} y={cy - 80} width={80} height={36} rx={6} style={{ fill: 'var(--el)', opacity: 0.85 }} /></g>
      <Arrow x1={cx} y1={cy - 62} x2={cx} y2={cy + 10} c="var(--ink)" /><text x={cx + 6} y={cy + 6} style={T}>mg</text>
      <Arrow x1={cx} y1={cy - 62} x2={cx - 90 * Math.sin(th)} y2={cy - 62 - 90 * Math.cos(th)} c="var(--accent)" /><text x={cx - 90 * Math.sin(th) - 6} y={cy - 160} style={T}>N</text>
      <line x1={cx} y1={cy - 62} x2={cx - 90 * Math.sin(th)} y2={cy - 62} style={{ stroke: 'var(--muted)', strokeDasharray: '4 3' }} /><text x={cx - 110} y={cy - 50} style={Tm}>← N sin θ (towards centre)</text>
      <text x={30} y={30} style={Tb}>ideal speed: tan θ = v²/(gR)</text>
      <text x={30} y={48} style={Tm}>centre of the curve ← left</text>
    </Svg>
  );
}

/** Potential-energy diagram with turning points for one energy. */
export function EnergyDiagramFig() {
  const w = doubleWell(1, 4);
  return (
    <Plot title="Potential energy U(x) = x⁴ − 4x² (J, x in m). A particle with total energy E = −2 J is trapped in one well, oscillating between turning points where U = E; with E = +1 J it can cross the central hump. Minima at x = ±√2 are stable equilibria; the maximum at x = 0 is unstable."
      x={{ min: -2.4, max: 2.4, label: 'x (m)' }} y={{ min: -5, max: 6, label: 'energy (J)' }}
      series={[{ points: sample(w.U, -2.4, 2.4, 300), width: 2.5 }]}
      hlines={[{ y: -2, label: 'E = −2 J', dash: '4 3', color: 'var(--el)' }, { y: 1, label: 'E = +1 J', dash: '4 3', color: 'var(--warn)' }]}
      markers={[{ x: Math.SQRT2, y: -4, label: 'stable', dy: 16 }, { x: -Math.SQRT2, y: -4, label: 'stable', dy: 16 }, { x: 0, y: 0, label: 'unstable', dy: -10 }]} />
  );
}

/** Force–time graph of a kick: impulse is the area. */
export function ImpulseFig() {
  return (
    <Plot title="Force on a ball during a 4 ms kick, rising to a peak of 2000 N and falling again. The impulse is the area under the curve: ½ × 0.004 s × 2000 N = 4 N·s, equal to the ball’s change in momentum."
      x={{ min: 0, max: 5, label: 'time (ms)' }} y={{ min: 0, max: 2300, label: 'force (N)' }}
      series={[{ points: [[0, 0], [2, 2000], [4, 0]], width: 2.5 }]}
      areas={[{ points: [[0, 0], [2, 2000], [4, 0], [0, 0]], opacity: 0.25 }]}
      markers={[{ x: 2, y: 2000, label: 'peak 2000 N', dy: -8 }, { x: 2, y: 600, label: 'area = impulse = 4 N·s', r: 0 }]} />
  );
}

/** Two vehicles colliding at right angles and moving off together. */
export function Collision2DFig() {
  const ox = 260, oy = 170;
  return (
    <Svg w={560} h={260} label="A 1500 kg car travelling east at 20 m/s and a 2500 kg van travelling north at 15 m/s collide at a junction and lock together. Total momentum before: 30 000 kg·m/s east and 37 500 kg·m/s north. Afterwards the wreck moves at 12.0 m/s at 51° north of east.">
      <Arrow x1={60} y1={oy} x2={ox - 14} y2={oy} c="var(--el)" w={3} /><text x={70} y={oy - 10} style={T}>car 1500 kg, 20 m/s E</text>
      <Arrow x1={ox} y1={250} x2={ox} y2={oy + 14} c="var(--warn)" w={3} /><text x={ox + 8} y={240} style={T}>van 2500 kg, 15 m/s N</text>
      <circle cx={ox} cy={oy} r={10} style={{ fill: 'var(--muted)' }} />
      <Arrow x1={ox} y1={oy} x2={ox + 90} y2={oy - 112} c="var(--accent)" w={3.5} /><text x={ox + 96} y={oy - 112} style={{ ...Tb, fill: 'var(--accent)' }}>12.0 m/s at 51° N of E</text>
      <text x={330} y={210} style={Tm}>pₓ = 30 000, p_y = 37 500 kg·m/s</text>
    </Svg>
  );
}
