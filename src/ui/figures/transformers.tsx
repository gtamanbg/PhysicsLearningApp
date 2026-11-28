/* Figures for inductance, transformers and the power system. */
import { Cell, Dot, Resistor, Svg, Switch, Wire } from './circuits';
import { Diode, Inductor } from './diagrams';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** DC source, switch, coil (L with its resistance R) and an optional freewheel diode. */
export function InductorSwitch({ diode = true, closed = true }: { diode?: boolean; closed?: boolean }) {
  return (
    <Svg w={510} h={260} label={`Circuit: a DC source with its positive terminal at the top, a switch (${closed ? 'closed' : 'open'}), then a coil drawn as an inductance L in series with its winding resistance R. ${diode ? 'A freewheel diode is connected across the coil, pointing towards the positive side, so it does not conduct while the switch is closed but gives the coil current a path when the switch opens.' : 'No diode is fitted across the coil.'}`}>
      <Wire pts={[[60, 105], [60, 50], [120, 50]]} /><Switch x={150} y={50} closed={closed} /><text x={150} y={34} text-anchor="middle" style={T}>switch</text>
      <Wire pts={[[180, 50], [300, 50], [300, 70]]} />
      <g transform="rotate(90 300 100)"><Inductor x={300} y={100} /></g><text x={316} y={104} style={Tb}>L</text>
      <Wire pts={[[300, 130], [300, 140]]} /><Resistor x={300} y={170} o="v" label="R" /><Wire pts={[[300, 200], [300, 230], [60, 230], [60, 165]]} />
      <Cell x={60} y={135} label="V" />
      <rect x={282} y={62} width={56} height={152} rx={8} style={{ fill: 'none', stroke: 'var(--muted)', strokeDasharray: '4 4' }} /><text x={250} y={226} style={Tm}>the coil</text>
      {diode && <>
        <Wire pts={[[300, 50], [400, 50], [400, 110]]} /><g transform="rotate(-90 400 140)"><Diode x={400} y={140} /></g><Wire pts={[[400, 170], [400, 230], [300, 230]]} />
        <Dot x={300} y={50} /><Dot x={300} y={230} />
        <text x={412} y={144} style={T}>freewheel</text><text x={412} y={158} style={T}>diode</text>
      </>}
    </Svg>
  );
}

/** Two windings on a closed laminated iron core. */
export function TransformerDiagram({ Np = 1150, Ns = 60, Vp = 230 }: { Np?: number; Ns?: number; Vp?: number }) {
  const Vs = (Vp * Ns) / Np;
  const turns = (x: number, n: number, side: 'l' | 'r') => Array.from({ length: n }, (_, i) => {
    const y = 70 + i * (120 / n);
    return <ellipse key={`${side}${i}`} cx={x} cy={y + 60 / n} rx={26} ry={4} style={{ fill: 'none', stroke: side === 'l' ? 'var(--accent)' : 'var(--el)', strokeWidth: 2 }} />;
  });
  return (
    <Svg w={640} h={260} label={`Transformer: a closed rectangular iron core. The primary winding of ${Np} turns on the left leg is connected to ${Vp} V AC; the secondary winding of ${Ns} turns on the right leg gives ${Vs.toFixed(1)} V. An alternating magnetic flux circulates round the core and links both windings.`}>
      <path d="M180,40 h200 v180 h-200 Z M210,70 h140 v120 h-140 Z" style={{ fill: 'var(--surface-2)', fillRule: 'evenodd', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={180} y1={46 + i * 30} x2={210} y2={46 + i * 30} style={{ stroke: 'var(--line)', strokeWidth: 1 }} />)}
      {turns(195, 8, 'l')}{turns(365, 4, 'r')}
      <path d="M232,55 h96 M365,92 v76 M328,205 h-96 M195,168 v-76" style={{ fill: 'none', stroke: 'var(--warn)', strokeWidth: 2, strokeDasharray: '6 4' }} />
      <path d="M328,55 l-9,-5 v10 z M365,168 l-5,-9 h10 z M232,205 l9,-5 v10 z M195,92 l-5,9 h10 z" style={{ fill: 'var(--warn)' }} />
      <text x={280} y={130} text-anchor="middle" style={{ ...T, fill: 'var(--warn)' }}>flux Φ</text>
      <line x1={169} y1={80} x2={90} y2={80} style={{ stroke: 'var(--accent)', strokeWidth: 2 }} /><line x1={169} y1={182} x2={90} y2={182} style={{ stroke: 'var(--accent)', strokeWidth: 2 }} />
      <text x={30} y={125} style={Tb}>V_p = {Vp} V</text><text x={30} y={142} style={Tm}>primary, {Np} turns</text>
      <line x1={391} y1={100} x2={470} y2={100} style={{ stroke: 'var(--el)', strokeWidth: 2 }} /><line x1={391} y1={162} x2={470} y2={162} style={{ stroke: 'var(--el)', strokeWidth: 2 }} />
      <text x={476} y={125} style={Tb}>V_s = {Vs.toFixed(1)} V</text><text x={476} y={142} style={Tm}>secondary, {Ns} turns</text>
      <text x={280} y={242} text-anchor="middle" style={Tm}>laminated iron core (thin insulated sheets reduce eddy currents)</text>
    </Svg>
  );
}

/** Chain from generation to consumers, with typical voltage levels. */
export function PowerSystemChain() {
  const box = (x: number, y: number, w: number, title: string, sub: string, colour = 'var(--accent)') => (
    <g>
      <rect x={x} y={y} width={w} height={54} rx={8} style={{ fill: 'var(--surface)', stroke: colour, strokeWidth: 2 }} />
      <text x={x + w / 2} y={y + 23} text-anchor="middle" style={Tb}>{title}</text>
      <text x={x + w / 2} y={y + 40} text-anchor="middle" style={Tm}>{sub}</text>
    </g>
  );
  const arr = (x1: number, y1: number, x2: number, y2: number, label?: string, dash?: string) => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = 9;
    return <g><line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: 'var(--ink)', strokeWidth: 2, strokeDasharray: dash }} /><path d={`M${x2},${y2} L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)} L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)} Z`} style={{ fill: 'var(--ink)' }} />{label && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 7} text-anchor="middle" style={Tm}>{label}</text>}</g>;
  };
  return (
    <Svg w={700} h={300} label="Power system chain. Top row: power station with generator (tens of kilovolts) → step-up transformer → transmission network at 400, 220 and 110 kV. Bottom row, right to left: substation steps down to medium voltage → distribution network at 20 kV (also 10 or 6 kV in places) → transformer station steps down to low voltage → low-voltage network 230/400 V to consumers. Dashed arrows: rooftop solar and other small generators feed in at low and medium voltage, so power can also flow upwards.">
      {box(10, 30, 150, 'Power station', 'generator: tens of kV')}
      {arr(160, 57, 200, 57)}
      {box(200, 30, 150, 'Step-up transformer', 'to high voltage')}
      {arr(350, 57, 390, 57)}
      {box(390, 30, 300, 'Transmission network (HV)', '400 kV · 220 kV · 110 kV', 'var(--el)')}
      {arr(600, 84, 600, 130)}
      {box(510, 130, 180, 'Substation', 'HV → MV')}
      {arr(510, 157, 470, 157)}
      {box(290, 130, 180, 'Distribution (MV)', 'typically 20 kV', 'var(--col)')}
      {arr(290, 157, 250, 157)}
      {box(80, 130, 170, 'Transformer station', 'MV → LV')}
      {arr(165, 184, 165, 220)}
      {box(10, 220, 320, 'Low-voltage network and consumers', '230 V single-phase · 400 V three-phase', 'var(--hs)')}
      {box(410, 230, 280, 'Small generators, prosumers', 'rooftop PV, batteries, small wind', 'var(--ok)')}
      {arr(410, 255, 334, 252, 'feed-in', '6 4')}
      {arr(500, 230, 420, 188, '', '6 4')}
      <text x={10} y={14} style={Tm}>Typical levels in the Bulgarian system — confirm current values with your course and the network operators.</text>
    </Svg>
  );
}
