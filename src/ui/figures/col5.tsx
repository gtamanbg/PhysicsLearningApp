/* College figures: dipole field map, equipotential profile, energy under the V–Q line, charged particle orbit, rod on rails, resonance curves. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';
import { fieldAt, seriesRLC } from '../../models/col5';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Field direction arrows around an electric dipole. */
export function DipoleField() {
  const charges = [{ q: 1e-9, x: -0.05, y: 0 }, { q: -1e-9, x: 0.05, y: 0 }];
  const cx = 300, cy = 150, s = 2200;
  const arrows: preact.JSX.Element[] = [];
  for (let i = -6; i <= 6; i++) for (let j = -2; j <= 2; j++) {
    const x = i * 0.022, y = j * 0.022;
    if (Math.hypot(x + 0.05, y) < 0.015 || Math.hypot(x - 0.05, y) < 0.015) continue;
    const f = fieldAt(charges, x, y), L = 16;
    const ux = f.Ex / f.E, uy = f.Ey / f.E, px = cx + x * s, py = cy - y * s;
    arrows.push(<Arrow key={`${i},${j}`} x1={px - (L / 2) * ux} y1={py + (L / 2) * uy} x2={px + (L / 2) * ux} y2={py - (L / 2) * uy} c="var(--el)" w={1.3} />);
  }
  return (
    <Svg w={600} h={280} label="Electric field direction around a dipole: a positive charge on the left and an equal negative charge on the right. Arrows point away from the positive charge and towards the negative one; between them the field points from + to −, and beyond the charges it curves back round.">
      {arrows}
      <circle cx={cx - 0.05 * s} cy={cy} r={12} style={{ fill: 'var(--warn)' }} /><text x={cx - 0.05 * s} y={cy + 4} text-anchor="middle" style={Tb}>+</text>
      <circle cx={cx + 0.05 * s} cy={cy} r={12} style={{ fill: 'var(--accent)' }} /><text x={cx + 0.05 * s} y={cy + 4} text-anchor="middle" style={Tb}>−</text>
      <text x={20} y={18} style={Tm}>arrows show field direction (all drawn the same length)</text>
    </Svg>
  );
}

/** Potential along the axis of a +q and −q pair. */
export function PotentialProfile() {
  const charges = [{ q: 2e-6, x: 0, y: 0 }, { q: -2e-6, x: 0.1, y: 0 }];
  const V = (x: number) => fieldAt(charges, x, 0).V / 1e6;
  return (
    <Plot title="Potential (MV) along the line through +2 µC at x = 0 and −2 µC at x = 0.10 m. V is zero at the midpoint although the field there is large: the field is the negative slope of V, E = −dV/dx, steepest between the charges."
      x={{ min: -0.1, max: 0.2, label: 'x (m)' }} y={{ min: -2, max: 2, label: 'V (MV)' }}
      series={[{ points: sample(V, -0.1, -0.006, 100), width: 2.5 }, { points: sample(V, 0.006, 0.094, 150), width: 2.5 }, { points: sample(V, 0.106, 0.2, 100), width: 2.5 }]}
      hlines={[{ y: 0, dash: '3 4' }]}
      markers={[{ x: 0.05, y: 0, label: 'V = 0, E ≠ 0', dy: -10 }]} />
  );
}

/** Energy stored = area under the V–Q line. */
export function CapacitorEnergyPlot() {
  return (
    <Plot title="Charging a 0.885 nF capacitor to 100 V: the voltage rises in proportion to the charge, V = Q/C. The work to add each bit of charge dQ is V dQ, so the stored energy is the triangular area ½QV = 4.43 µJ."
      x={{ min: 0, max: 100, label: 'charge Q (nC)' }} y={{ min: 0, max: 120, label: 'voltage V (V)' }}
      series={[{ points: [[0, 0], [88.54, 100]], width: 2.5 }]}
      areas={[{ points: [[0, 0], [88.54, 100], [88.54, 0], [0, 0]], opacity: 0.25 }]}
      markers={[{ x: 88.54, y: 100, label: '88.5 nC at 100 V', anchor: 'end', dy: -8 }, { x: 60, y: 25, label: 'area = ½QV', r: 0 }]} />
  );
}

/** A positive particle circling in a field into the page. */
export function ParticleInB() {
  const cx = 230, cy = 130, R = 90;
  return (
    <Svg w={560} h={260} label="A positive charge moving in a uniform magnetic field pointing into the page (crosses). The magnetic force qv × B is always perpendicular to the velocity and points to the centre, so the charge moves in a circle of radius r = mv/(qB) at constant speed; the force does no work.">
      {Array.from({ length: 7 }, (_, i) => Array.from({ length: 5 }, (_, j) => <text key={`${i}-${j}`} x={60 + i * 48} y={40 + j * 48} style={Tm}>×</text>))}
      <circle cx={cx} cy={cy} r={R} style={{ fill: 'none', stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <circle cx={cx + R} cy={cy} r={8} style={{ fill: 'var(--warn)' }} /><text x={cx + R} y={cy + 4} text-anchor="middle" style={Tb}>+</text>
      <Arrow x1={cx + R} y1={cy} x2={cx + R} y2={cy - 60} c="var(--accent)" /><text x={cx + R + 8} y={cy - 50} style={T}>v</text>
      <Arrow x1={cx + R} y1={cy} x2={cx + R - 55} y2={cy} c="var(--el)" /><text x={cx + R - 50} y={cy + 18} style={T}>F = qv × B</text>
      <text x={400} y={60} style={Tb}>B into the page (×)</text>
      <text x={400} y={84} style={T}>r = mv/(qB)</text>
      <text x={400} y={104} style={T}>f = qB/(2πm)</text>
      <text x={400} y={130} style={Tm}>force ⟂ velocity: no work done</text>
    </Svg>
  );
}

/** A rod sliding on rails in a magnetic field. */
export function RodOnRails() {
  return (
    <Svg w={560} h={240} label="A conducting rod of length L slides at speed v along two rails joined by a resistor R, in a magnetic field B out of the page. The circuit area grows, the flux increases, and an emf BLv drives a current I = BLv/R round the loop. The current in the rod feels a force BIL opposing the motion (Lenz’s law).">
      {Array.from({ length: 8 }, (_, i) => Array.from({ length: 3 }, (_, j) => <circle key={`${i}-${j}`} cx={110 + i * 50} cy={70 + j * 50} r={3} style={{ fill: 'var(--muted)' }} />))}
      <line x1={60} y1={45} x2={520} y2={45} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} />
      <line x1={60} y1={195} x2={520} y2={195} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} />
      <rect x={52} y={95} width={16} height={50} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} /><text x={30} y={124} style={Tb}>R</text>
      <line x1={60} y1={45} x2={60} y2={95} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} /><line x1={60} y1={145} x2={60} y2={195} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
      <rect x={355} y={40} width={12} height={160} style={{ fill: 'var(--warn)' }} />
      <Arrow x1={372} y1={120} x2={440} y2={120} c="var(--accent)" w={3} /><text x={446} y={124} style={Tb}>v</text>
      <Arrow x1={350} y1={150} x2={300} y2={150} c="var(--el)" w={3} /><text x={260} y={146} style={T}>F = BIL</text>
      <text x={372} y={60} style={T}>L</text>
      <text x={200} y={225} style={Tm}>B out of the page (•): emf = BLv, I = BLv/R</text>
    </Svg>
  );
}

/** Resonance curves for series RLC with three resistances. */
export function ResonanceCurves() {
  const Rs = [5, 10, 30], cols = ['var(--accent)', 'var(--el)', 'var(--muted)'];
  return (
    <Plot title="Current against frequency for a series RLC circuit (L = 0.1 H, C = 100 µF, 230 V) with R = 5, 10 and 30 Ω. All peak at the resonant frequency 50.3 Hz, where X_L = X_C; smaller R gives a taller, sharper peak (higher Q)."
      x={{ min: 20, max: 100, label: 'frequency (Hz)' }} y={{ min: 0, max: 50, label: 'current (A)' }}
      series={Rs.map((R, i) => ({ points: sample((f) => seriesRLC(R, 0.1, 100e-6, f).I, 20, 100, 300), color: cols[i], width: 2.5 }))}
      vlines={[{ x: 50.33, label: 'f₀', dash: '3 4' }]}
      legend={Rs.map((R, i) => ({ label: `R = ${R} Ω`, color: cols[i] }))} />
  );
}
