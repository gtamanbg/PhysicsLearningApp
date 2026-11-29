/* High-school figures: oscillators, wave anatomy, longitudinal waves, sound levels, field lines, bar magnet, AC generator. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Pendulum and mass on a spring, with amplitude marked. */
export function Oscillators() {
  const coil = Array.from({ length: 12 }, (_, i) => `L${i % 2 ? 412 : 388},${40 + i * 9}`).join(' ');
  return (
    <Svg w={560} h={260} label="Two oscillators. A simple pendulum: a bob on a string of length L swings between two extreme positions either side of the vertical, through the equilibrium position. A mass on a spring bounces up and down about its equilibrium position with amplitude A. One period T is the time for a complete back-and-forth cycle.">
      <line x1={80} y1={20} x2={220} y2={20} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} />
      <line x1={150} y1={20} x2={150} y2={190} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <line x1={150} y1={20} x2={96} y2={180} style={{ stroke: 'var(--muted)' }} />
      <line x1={150} y1={20} x2={204} y2={180} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <circle cx={96} cy={180} r={11} style={{ fill: 'var(--accent)', opacity: 0.35 }} />
      <circle cx={150} cy={190} r={11} style={{ fill: 'var(--accent)', opacity: 0.35 }} />
      <circle cx={204} cy={180} r={11} style={{ fill: 'var(--accent)' }} />
      <text x={186} y={96} style={T}>L</text>
      <text x={150} y={222} text-anchor="middle" style={Tb}>pendulum: T = 2π√(L/g)</text>
      <line x1={360} y1={20} x2={440} y2={20} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} />
      <path d={`M400,20 L400,40 ${coil} L400,150`} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <rect x={380} y={150} width={40} height={30} style={{ fill: 'var(--el)', opacity: 0.85 }} />
      <line x1={440} y1={130} x2={470} y2={130} style={{ stroke: 'var(--muted)', strokeDasharray: '3 3' }} />
      <line x1={440} y1={165} x2={470} y2={165} style={{ stroke: 'var(--muted)', strokeDasharray: '3 3' }} />
      <line x1={440} y1={200} x2={470} y2={200} style={{ stroke: 'var(--muted)', strokeDasharray: '3 3' }} />
      <text x={476} y={169} style={Tm}>equilibrium</text>
      <line x1={460} y1={165} x2={460} y2={200} style={{ stroke: 'var(--accent)', strokeWidth: 2 }} /><text x={476} y={194} style={T}>A</text>
      <text x={410} y={222} text-anchor="middle" style={Tb}>mass–spring: T = 2π√(m/k)</text>
    </Svg>
  );
}

/** A transverse wave with wavelength and amplitude marked. */
export function WaveAnatomy() {
  return (
    <Plot title="A transverse wave at one instant: displacement against distance. The wavelength λ is the distance between neighbouring crests; the amplitude A is the maximum displacement from the rest position."
      x={{ min: 0, max: 3, label: 'distance along the wave (m)' }} y={{ min: -1.6, max: 1.6, label: 'displacement (cm)' }}
      series={[{ points: sample((x) => Math.sin((2 * Math.PI * x) / 1.2), 0, 3, 300), width: 2.5 }, { points: [[0.3, 1.25], [1.5, 1.25]], color: 'var(--el)', width: 2 }, { points: [[1.5, 0], [1.5, 1]], color: 'var(--el)', width: 2 }]}
      hlines={[{ y: 0, dash: '3 4' }]}
      markers={[{ x: 0.9, y: 1.25, label: 'wavelength λ = 1.2 m', dy: -8 }, { x: 1.5, y: 0.5, label: 'amplitude A', anchor: 'start', dy: 4, r: 0 }, { x: 0.3, y: 1, label: 'crest', dy: -14, anchor: 'middle' }, { x: 0.9, y: -1, label: 'trough', dy: 18 }]} />
  );
}

/** Longitudinal wave: compressions and rarefactions in a row of particles. */
export function LongitudinalWave() {
  const xs = Array.from({ length: 60 }, (_, i) => 20 + i * 10 + 6 * Math.sin((2 * Math.PI * i) / 15));
  return (
    <Svg w={640} h={150} label="A longitudinal wave such as sound: the particles oscillate back and forth along the direction the wave travels, forming compressions (crowded) and rarefactions (spread out). The wavelength is the distance between neighbouring compressions.">
      {xs.map((x, i) => [0, 1, 2, 3].map((r) => <circle key={`${i}-${r}`} cx={x} cy={40 + r * 16} r={3} style={{ fill: 'var(--accent)' }} />))}
      <text x={xs[22]} y={22} text-anchor="middle" style={Tb}>compression</text>
      <text x={xs[30]} y={22} text-anchor="middle" style={Tm}>rarefaction</text>
      <line x1={xs[7]} y1={118} x2={xs[22]} y2={118} style={{ stroke: 'var(--el)', strokeWidth: 2 }} />
      <text x={(xs[7] + xs[22]) / 2} y={136} text-anchor="middle" style={T}>wavelength λ</text>
      <Arrow x1={420} y1={128} x2={520} y2={128} c="var(--ink)" /><text x={530} y={132} style={T}>wave travels</text>
    </Svg>
  );
}

/** Typical sound levels on the decibel scale. */
export function SoundLevels() {
  const items: [string, number][] = [['threshold of hearing', 0], ['rustling leaves', 20], ['quiet room', 30], ['conversation', 60], ['busy street', 80], ['angle grinder at 1 m', 100], ['rock concert', 110], ['threshold of pain', 130]];
  return (
    <Svg w={600} h={300} label="Decibel scale: threshold of hearing 0 dB, rustling leaves 20, quiet room 30, conversation 60, busy street 80, angle grinder at 1 m about 100, rock concert 110, threshold of pain 130 dB. Each 10 dB is ten times the intensity. Prolonged exposure above about 85 dB can damage hearing.">
      <rect x={60} y={20} width={24} height={260} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)' }} />
      <rect x={60} y={20} width={24} height={260 * (1 - 85 / 130)} style={{ fill: 'var(--warn)', opacity: 0.5 }} />
      {items.map(([n, dB]) => {
        const y = 280 - (dB / 130) * 260;
        return <g key={n}><line x1={84} y1={y} x2={100} y2={y} style={{ stroke: 'var(--ink)' }} /><text x={106} y={y + 4} style={T}>{dB} dB · {n}</text></g>;
      })}
      <text x={340} y={60} style={Tb}>above ≈ 85 dB:</text>
      <text x={340} y={78} style={T}>hearing protection for</text>
      <text x={340} y={96} style={T}>prolonged exposure</text>
      <text x={340} y={250} style={Tm}>+10 dB = 10 × the intensity</text>
      <text x={340} y={268} style={Tm}>(sounds about twice as loud)</text>
    </Svg>
  );
}

/** Electric field lines: a positive charge, a dipole, parallel plates. */
export function FieldLines() {
  const rays = (cx: number, cy: number, out: boolean) => Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6, x1 = cx + 14 * Math.cos(a), y1 = cy + 14 * Math.sin(a), x2 = cx + 52 * Math.cos(a), y2 = cy + 52 * Math.sin(a);
    return out ? <Arrow key={i} x1={x1} y1={y1} x2={x2} y2={y2} c="var(--el)" w={1.5} /> : <Arrow key={i} x1={x2} y1={y2} x2={x1} y2={y1} c="var(--el)" w={1.5} />;
  });
  return (
    <Svg w={680} h={220} label="Electric field lines. Left: a positive point charge, lines pointing radially outwards. Middle: a positive and a negative charge, lines running from + to −, curving between them. Right: two parallel plates, + on top and − below, with evenly spaced straight lines between them: a uniform field E = V/d.">
      <circle cx={90} cy={100} r={13} style={{ fill: 'var(--warn)' }} /><text x={90} y={105} text-anchor="middle" style={Tb}>+</text>
      {rays(90, 100, true)}
      <text x={90} y={200} text-anchor="middle" style={Tm}>positive point charge</text>
      <circle cx={260} cy={100} r={13} style={{ fill: 'var(--warn)' }} /><text x={260} y={105} text-anchor="middle" style={Tb}>+</text>
      <circle cx={400} cy={100} r={13} style={{ fill: 'var(--accent)' }} /><text x={400} y={105} text-anchor="middle" style={Tb}>−</text>
      {[-60, -30, 0, 30, 60].map((h) => <path key={h} d={`M273,100 Q330,${100 + h * 1.6} 387,100`} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 1.5 }} />)}
      <Arrow x1={325} y1={100} x2={335} y2={100} c="var(--el)" />
      <text x={330} y={200} text-anchor="middle" style={Tm}>a + and a − charge</text>
      <rect x={490} y={40} width={150} height={8} style={{ fill: 'var(--warn)' }} /><text x={650} y={48} style={Tb}>+</text>
      <rect x={490} y={150} width={150} height={8} style={{ fill: 'var(--accent)' }} /><text x={650} y={158} style={Tb}>−</text>
      {[505, 535, 565, 595, 625].map((x) => <Arrow key={x} x1={x} y1={52} x2={x} y2={146} c="var(--el)" w={1.5} />)}
      <text x={565} y={200} text-anchor="middle" style={Tm}>parallel plates: uniform field</text>
    </Svg>
  );
}

/** Field lines around a bar magnet. */
export function BarMagnet() {
  const loops = [30, 55, 85, 120];
  return (
    <Svg w={560} h={260} label="Magnetic field lines around a bar magnet: they leave the north pole, loop round outside the magnet and enter the south pole. They are closest together near the poles, where the field is strongest. A compass needle lines up along the field lines.">
      {loops.map((h) => <g key={h}>
        <path d={`M370,130 C420,${130 - h * 1.6} 140,${130 - h * 1.6} 190,130`} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 1.5 }} />
        <path d={`M370,130 C420,${130 + h * 1.6} 140,${130 + h * 1.6} 190,130`} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 1.5 }} />
      </g>)}
      <Arrow x1={286} y1={130 - 85 * 1.2} x2={274} y2={130 - 85 * 1.2} c="var(--el)" />
      <Arrow x1={286} y1={130 + 85 * 1.2} x2={274} y2={130 + 85 * 1.2} c="var(--el)" />
      <rect x={190} y={112} width={90} height={36} style={{ fill: 'var(--accent)' }} /><text x={235} y={135} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>S</text>
      <rect x={280} y={112} width={90} height={36} style={{ fill: 'var(--warn)' }} /><text x={325} y={135} text-anchor="middle" style={Tb}>N</text>
      <text x={20} y={24} style={Tm}>Field lines run from N to S outside the magnet.</text>
    </Svg>
  );
}

/** A simple AC generator: coil rotating in a field, slip rings, sinusoidal output. */
export function AcGenerator() {
  return (
    <Svg w={640} h={240} label="A simple AC generator: a coil turned between the poles of a magnet. As it rotates, the magnetic flux through it changes continuously, inducing an alternating emf, collected by slip rings and brushes. The output is a sine wave whose frequency equals the number of turns per second.">
      <rect x={30} y={70} width={50} height={90} style={{ fill: 'var(--warn)' }} /><text x={55} y={120} text-anchor="middle" style={Tb}>N</text>
      <rect x={230} y={70} width={50} height={90} style={{ fill: 'var(--accent)' }} /><text x={255} y={120} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>S</text>
      {[95, 115, 135].map((y) => <Arrow key={y} x1={84} y1={y} x2={226} y2={y} c="var(--muted)" w={1} />)}
      <path d="M120,60 L190,60 L190,170 L120,170 Z" style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 3 }} transform="rotate(-25 155 115)" />
      <line x1={155} y1={170} x2={155} y2={200} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
      <ellipse cx={155} cy={205} rx={16} ry={5} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <ellipse cx={155} cy={218} rx={16} ry={5} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <text x={180} y={222} style={Tm}>slip rings</text>
      <text x={155} y={40} text-anchor="middle" style={T}>coil turned at f revolutions per second</text>
      <g transform="translate(330 0)">
        <line x1={10} y1={120} x2={290} y2={120} style={{ stroke: 'var(--muted)' }} />
        <path d={`M10,120 ${Array.from({ length: 141 }, (_, i) => `L${10 + i * 2},${120 - 70 * Math.sin((i / 140) * 4 * Math.PI)}`).join(' ')}`} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 2.5 }} />
        <text x={150} y={225} text-anchor="middle" style={T}>output emf: a sine wave, one cycle per turn</text>
      </g>
    </Svg>
  );
}

/** Typical daily energy use of household appliances (illustrative). */
export function HouseholdEnergyChart() {
  const items: [string, number, number][] = [['fridge-freezer (A-class)', 150, 24 * 0.6 / 24], ['electric kettle', 2000, 0.25], ['washing machine (40 °C)', 2000, 0.4], ['oven', 2500, 0.5], ['television', 90, 4], ['LED lamps (6 × 8 W)', 48, 5], ['router + standby', 15, 24], ['fan heater', 2000, 3]];
  const rows = items.map(([n, W, h]) => [n, W, n.startsWith('fridge') ? 0.9 : (W * h) / 1000] as [string, number, number]);
  const max = 6.5, x0 = 220, Wd = 250;
  return (
    <Svg w={640} h={300} label={'Typical daily energy use (illustrative): ' + rows.map(([n, , e]) => `${n} ${e.toFixed(2)} kWh`).join('; ') + '. Heating appliances used for hours dominate; small loads left on all day also add up.'}>
      {rows.map(([n, W, e], i) => {
        const y = 20 + i * 33;
        return <g key={n}>
          <text x={x0 - 8} y={y + 15} text-anchor="end" style={T}>{n}</text>
          <rect x={x0} y={y} width={Math.max(2, (Wd * e) / max)} height={20} style={{ fill: e > 2 ? 'var(--warn)' : 'var(--accent)', opacity: 0.85 }} />
          <text x={x0 + (Wd * e) / max + 6} y={y + 15} style={Tm}>{e.toFixed(2)} kWh/day · {W} W</text>
        </g>;
      })}
      <text x={x0} y={292} style={Tm}>energy = power × time; figures are typical, not measured</text>
    </Svg>
  );
}
