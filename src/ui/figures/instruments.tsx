/* Figures for the measuring-instruments lesson. */
import { Dot, Resistor, Svg, Wire } from './circuits';
import { Arrow } from './math';

const W = { stroke: 'var(--ink)', strokeWidth: 2, fill: 'none' } as const;
const T = { fill: 'var(--ink)', fontSize: '13px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

function G({ x, y }: { x: number; y: number }) {
  return <g><line x1={x - 30} y1={y} x2={x - 14} y2={y} style={W} /><line x1={x + 14} y1={y} x2={x + 30} y2={y} style={W} /><circle cx={x} cy={y} r={14} style={{ ...W, fill: 'var(--surface)' }} /><text x={x} y={y + 5} text-anchor="middle" style={Tb}>G</text></g>;
}

/** Ammeter = sensitive meter G with a parallel shunt; voltmeter = G with a series multiplier. */
export function MeterInternals() {
  return (
    <Svg w={760} h={230} label="Left: an ammeter made from a sensitive meter G (full-scale current Ig, resistance Rg) with a low-resistance shunt in parallel; most of the measured current I flows through the shunt and only Ig through G. Right: a voltmeter made from the same meter with a large multiplier resistance in series, so that the full-scale voltage drives only Ig through G.">
      <text x={20} y={22} style={Tb}>Ammeter: meter + parallel shunt</text>
      <Wire pts={[[20, 110], [80, 110]]} /><Dot x={80} y={110} /><Dot x={280} y={110} />
      <Wire pts={[[80, 110], [80, 70], [150, 70]]} /><G x={180} y={70} /><Wire pts={[[210, 70], [280, 70], [280, 110]]} />
      <Wire pts={[[80, 110], [80, 150], [150, 150]]} /><Resistor x={180} y={150} label="R_sh" /><Wire pts={[[210, 150], [280, 150], [280, 110]]} />
      <Wire pts={[[280, 110], [340, 110]]} />
      <Arrow x1={26} y1={96} x2={70} y2={96} color="var(--accent)" w={2} /><text x={26} y={88} style={{ ...T, fill: 'var(--accent)' }}>I</text>
      <text x={180} y={48} text-anchor="middle" style={Tm}>small share Ig through G</text>
      <text x={180} y={190} text-anchor="middle" style={Tm}>most of I through the shunt</text>
      <text x={20} y={218} style={Tm}>total resistance ≈ R_sh: very small, so inserting it barely changes the circuit</text>

      <text x={420} y={22} style={Tb}>Voltmeter: meter + series multiplier</text>
      <Wire pts={[[420, 110], [470, 110]]} /><Resistor x={500} y={110} label="R_m (large)" /><Wire pts={[[530, 110], [590, 110]]} /><G x={620} y={110} /><Wire pts={[[650, 110], [720, 110]]} />
      <text x={420} y={150} style={Tm}>connected ACROSS two points; full-scale voltage drives only Ig</text>
      <text x={420} y={218} style={Tm}>total resistance R_m + Rg: very large, so it draws little current</text>
      <text x={420} y={180} style={Tm}>(digital meters: ≈10 MΩ input; analogue: “ohms per volt” × range)</text>
    </Svg>
  );
}

/** Clamp meter: one conductor in the jaw reads the current; line + neutral together read the difference. */
export function ClampMeter() {
  const jaw = (cx: number, cy: number) => <ellipse cx={cx} cy={cy} rx={54} ry={42} style={{ fill: 'none', stroke: 'var(--accent)', strokeWidth: 8, opacity: 0.7 }} />;
  const cond = (x: number, y: number, label: string, dir: 'out' | 'in') => (
    <g><circle cx={x} cy={y} r={13} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} />
      {dir === 'out' ? <circle cx={x} cy={y} r={3} style={{ fill: 'var(--ink)' }} /> : <path d={`M${x - 6},${y - 6} l12,12 M${x + 6},${y - 6} l-12,12`} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />}
      <text x={x} y={y + 30} text-anchor="middle" style={Tm}>{label}</text></g>
  );
  return (
    <Svg w={640} h={210} label="Clamp meter jaws seen end-on. Left: the jaw encloses only the line conductor carrying 8.7 A out; the meter reads 8.7 A. Right: the jaw encloses both line and neutral, carrying 8.7 A out and 8.7 A back; their magnetic fields cancel and the meter reads about zero, or only the residual (leakage) current.">
      <text x={20} y={22} style={Tb}>Around one conductor</text>
      {jaw(130, 105)}{cond(130, 105, 'L: 8.7 A out', 'out')}
      <text x={130} y={186} text-anchor="middle" style={{ ...Tb, fill: 'var(--accent)' }}>reads 8.7 A</text>
      <text x={340} y={22} style={Tb}>Around line AND neutral</text>
      {jaw(450, 105)}{cond(425, 105, 'L out', 'out')}{cond(475, 105, 'N back', 'in')}
      <text x={450} y={186} text-anchor="middle" style={{ ...Tb, fill: 'var(--accent)' }}>reads ≈ 0 (only leakage)</text>
      <text x={20} y={204} style={Tm}>• = current towards you, × = current away from you</text>
    </Svg>
  );
}
