/**
 * Figures for reading circuit diagrams: an extended IEC-style symbol set,
 * one circuit drawn three ways (schematic, single-line, installation plan),
 * conductor identification, and a labelled-node circuit for topology work.
 * Symbol shapes follow common IEC 60617 practice as taught in European
 * courses; the standard itself was not consulted (paid). Drawing offices and
 * older Bulgarian drawings may use variants — always read the drawing’s legend.
 */
import { AcSource, Cell, Dot, Fuse, Lamp, Meter, Resistor, Svg, Switch, Wire } from './circuits';

const W = { stroke: 'var(--ink)', strokeWidth: 2, fill: 'none' } as const;
const T = { fill: 'var(--ink)', fontSize: '13px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

// ---------------------------------------------------------------- extra symbols (centred at x,y, leads to ±30 horizontally)
const leads = (x: number, y: number, a = 14) => <><line x1={x - 30} y1={y} x2={x - a} y2={y} style={W} /><line x1={x + a} y1={y} x2={x + 30} y2={y} style={W} /></>;

export function VariableResistor({ x, y }: { x: number; y: number }) {
  return <g><Resistor x={x} y={y} /><line x1={x - 18} y1={y + 14} x2={x + 16} y2={y - 14} style={W} /><path d={`M${x + 16},${y - 14} l-9,2 l6,6 z`} style={{ fill: 'var(--ink)' }} /></g>;
}
export function Capacitor({ x, y }: { x: number; y: number }) {
  return <g>{leads(x, y, 5)}<line x1={x - 5} y1={y - 14} x2={x - 5} y2={y + 14} style={{ ...W, strokeWidth: 3 }} /><line x1={x + 5} y1={y - 14} x2={x + 5} y2={y + 14} style={{ ...W, strokeWidth: 3 }} /></g>;
}
export function Inductor({ x, y }: { x: number; y: number }) {
  return <g>{leads(x, y, 20)}<path d={`M${x - 20},${y} a5,6 0 0,1 10,0 a5,6 0 0,1 10,0 a5,6 0 0,1 10,0 a5,6 0 0,1 10,0`} style={W} /></g>;
}
export function Diode({ x, y }: { x: number; y: number }) {
  return <g>{leads(x, y, 9)}<path d={`M${x - 9},${y - 10} L${x + 7},${y} L${x - 9},${y + 10} Z`} style={{ fill: 'var(--ink)' }} /><line x1={x + 9} y1={y - 10} x2={x + 9} y2={y + 10} style={{ ...W, strokeWidth: 2.5 }} /></g>;
}
export function Machine({ x, y, letter }: { x: number; y: number; letter: 'M' | 'G' }) {
  return <g>{leads(x, y)}<circle cx={x} cy={y} r={14} style={{ ...W, fill: 'var(--surface)' }} /><text x={x} y={y + 5} text-anchor="middle" style={Tb}>{letter}</text></g>;
}
export function TransformerSym({ x, y }: { x: number; y: number }) {
  return <g><line x1={x - 30} y1={y} x2={x - 19} y2={y} style={W} /><line x1={x + 19} y1={y} x2={x + 30} y2={y} style={W} /><circle cx={x - 6} cy={y} r={12} style={W} /><circle cx={x + 6} cy={y} r={12} style={W} /></g>;
}
/** Circuit-breaker: switch with a cross at the fixed contact (IEC style). */
export function Breaker({ x, y, label }: { x: number; y: number; label?: string }) {
  return <g><Switch x={x} y={y} closed={false} /><path d={`M${x + 10},${y - 4} l8,8 M${x + 18},${y - 4} l-8,8`} style={{ ...W, strokeWidth: 1.8 }} />{label && <text x={x} y={y - 20} text-anchor="middle" style={Tm}>{label}</text>}</g>;
}
/** RCD, drawn in a simplified way: switching device with a residual-current sensor (IΔ). */
export function RcdSym({ x, y }: { x: number; y: number }) {
  return <g><Switch x={x} y={y} closed={false} /><ellipse cx={x} cy={y + 14} rx={9} ry={5} style={W} /><text x={x + 13} y={y + 19} style={Tm}>IΔ</text></g>;
}
export function Earth({ x, y }: { x: number; y: number }) {
  return <g><line x1={x} y1={y - 18} x2={x} y2={y} style={W} /><line x1={x - 13} y1={y} x2={x + 13} y2={y} style={W} /><line x1={x - 8} y1={y + 5} x2={x + 8} y2={y + 5} style={W} /><line x1={x - 3} y1={y + 10} x2={x + 3} y2={y + 10} style={W} /></g>;
}
export function ProtectiveEarth({ x, y }: { x: number; y: number }) {
  return <g><Earth x={x} y={y - 2} /><circle cx={x} cy={y + 2} r={16} style={{ ...W, strokeWidth: 1.5 }} /></g>;
}
export function Crossing({ x, y }: { x: number; y: number }) {
  return <g><line x1={x - 30} y1={y} x2={x + 30} y2={y} style={W} /><line x1={x} y1={y - 20} x2={x} y2={y + 20} style={W} /></g>;
}
export function Junction({ x, y }: { x: number; y: number }) {
  return <g><line x1={x - 30} y1={y} x2={x + 30} y2={y} style={W} /><line x1={x} y1={y} x2={x} y2={y + 20} style={W} /><Dot x={x} y={y} /></g>;
}
/** Plan symbols (installation drawings): socket outlet with protective contact, one-way switch. */
export function PlanSocket({ x, y }: { x: number; y: number }) {
  return <g><path d={`M${x - 12},${y} a12,12 0 0,1 24,0`} style={W} /><line x1={x - 12} y1={y} x2={x + 12} y2={y} style={W} /><line x1={x} y1={y} x2={x} y2={y + 14} style={W} /><line x1={x - 14} y1={y - 15} x2={x + 14} y2={y - 15} style={W} /></g>;
}
export function PlanSwitch({ x, y }: { x: number; y: number }) {
  return <g><circle cx={x} cy={y} r={5} style={{ ...W, fill: 'var(--surface)' }} /><line x1={x + 3.5} y1={y - 3.5} x2={x + 16} y2={y - 16} style={W} /><line x1={x + 16} y1={y - 16} x2={x + 21} y2={y - 11} style={W} /></g>;
}

type SymKey = 'cell' | 'ac' | 'resistor' | 'variable' | 'capacitor' | 'inductor' | 'lamp' | 'diode' | 'motor' | 'generator' | 'transformer' | 'switch' | 'fuse' | 'breaker' | 'rcd' | 'ammeter' | 'voltmeter' | 'junction' | 'crossing' | 'earth' | 'pe' | 'plan-socket' | 'plan-switch';
const SYM: Record<SymKey, [string, string, (x: number, y: number) => preact.JSX.Element]> = {
  cell: ['cell / battery (DC)', 'галваничен елемент / батерия', (x, y) => <Cell x={x} y={y} o="h" />],
  ac: ['AC source', 'източник на променливо напрежение', (x, y) => <g transform={`rotate(90 ${x} ${y})`}><AcSource x={x} y={y} /></g>],
  resistor: ['resistor', 'резистор', (x, y) => <Resistor x={x} y={y} />],
  variable: ['variable resistor', 'променлив резистор', (x, y) => <VariableResistor x={x} y={y} />],
  capacitor: ['capacitor', 'кондензатор', (x, y) => <Capacitor x={x} y={y} />],
  inductor: ['inductor (coil)', 'бобина', (x, y) => <Inductor x={x} y={y} />],
  lamp: ['lamp / luminaire', 'лампа / осветително тяло', (x, y) => <Lamp x={x} y={y} />],
  diode: ['diode (conducts left → right)', 'диод', (x, y) => <Diode x={x} y={y} />],
  motor: ['motor', 'двигател', (x, y) => <Machine x={x} y={y} letter="M" />],
  generator: ['generator', 'генератор', (x, y) => <Machine x={x} y={y} letter="G" />],
  transformer: ['transformer', 'трансформатор', (x, y) => <TransformerSym x={x} y={y} />],
  switch: ['switch (shown open)', 'ключ (изключен)', (x, y) => <Switch x={x} y={y} closed={false} />],
  fuse: ['fuse', 'стопяем предпазител', (x, y) => <Fuse x={x} y={y} />],
  breaker: ['circuit-breaker (MCB)', 'автоматичен прекъсвач', (x, y) => <Breaker x={x} y={y} />],
  rcd: ['RCD (simplified)', 'дефектнотокова защита (опростено)', (x, y) => <RcdSym x={x} y={y - 5} />],
  ammeter: ['ammeter', 'амперметър', (x, y) => <Meter x={x} y={y} kind="A" />],
  voltmeter: ['voltmeter', 'волтметър', (x, y) => <Meter x={x} y={y} kind="V" />],
  junction: ['junction: connected', 'възел: свързани', (x, y) => <Junction x={x} y={y - 8} />],
  crossing: ['crossing: NOT connected', 'пресичане без връзка', (x, y) => <Crossing x={x} y={y} />],
  earth: ['earth', 'заземяване', (x, y) => <Earth x={x} y={y + 2} />],
  pe: ['protective earth', 'защитно заземяване', (x, y) => <ProtectiveEarth x={x} y={y} />],
  'plan-socket': ['plan: socket with protective contact', 'план: контакт със защитен контакт', (x, y) => <PlanSocket x={x} y={y + 4} />],
  'plan-switch': ['plan: one-way switch', 'план: еднополюсен ключ', (x, y) => <PlanSwitch x={x - 6} y={y + 6} />],
};

export function SymbolSheet({ keys = Object.keys(SYM) as SymKey[], bg = true }: { keys?: SymKey[]; bg?: boolean }) {
  const cols = 2, colW = 330, rowH = 48, rows = Math.ceil(keys.length / cols);
  return (
    <Svg w={cols * colW} h={rows * rowH + 10} label={`Circuit symbols: ${keys.map((k) => SYM[k][0]).join(', ')}`}>
      {keys.map((k, i) => {
        const cx = (i % cols) * colW + 46, cy = Math.floor(i / cols) * rowH + 28;
        return (
          <g key={k}>
            {SYM[k][2](cx, cy)}
            <text x={cx + 46} y={cy - 2} style={T}>{SYM[k][0]}</text>
            {bg && <text x={cx + 46} y={cy + 13} style={Tm} lang="bg">{SYM[k][1]}</text>}
          </g>
        );
      })}
    </Svg>
  );
}

/** One symbol, large, for identification questions. */
export function SymbolCard({ k }: { k: SymKey }) {
  return <Svg w={200} h={90} label="A circuit symbol to identify"><g transform="translate(100 45) scale(1.6) translate(-100 -45)">{SYM[k][2](100, 45)}</g></Svg>;
}

/** The same lighting circuit drawn three ways. */
export function DiagramTypes() {
  const strokes = (x: number, y: number, n: number) => Array.from({ length: n }, (_, i) => <line key={i} x1={x - 6 + i * 6} y1={y + 7} x2={x + 2 + i * 6} y2={y - 7} style={{ ...W, strokeWidth: 1.6 }} />);
  return (
    <Svg w={960} h={300} label="One lighting circuit drawn three ways. Left, the schematic diagram: the line conductor L runs through a circuit-breaker and a switch to the lamp, the neutral N returns from the lamp, and the protective conductor PE connects to the luminaire body. Middle, the single-line diagram: one line with three short oblique strokes meaning three conductors, the circuit-breaker symbol rated 10 A, and the lamp with its switch. Right, the installation plan: a room outline with the luminaire symbol on the ceiling, the switch symbol beside the door and the cable route drawn as a line with three strokes.">
      {/* (a) schematic */}
      <text x={20} y={22} style={Tb}>(a) Schematic (принципна схема)</text>
      <text x={24} y={70} style={T}>L</text><text x={24} y={170} style={T}>N</text><text x={20} y={240} style={T}>PE</text>
      <Wire pts={[[40, 66], [80, 66]]} /><Breaker x={110} y={66} label="10 A" /><Wire pts={[[140, 66], [170, 66]]} /><Switch x={200} y={66} closed={false} /><Wire pts={[[230, 66], [270, 66], [270, 100]]} />
      <g transform="rotate(90 270 130)"><Lamp x={270} y={130} /></g>
      <Wire pts={[[270, 160], [270, 166], [40, 166]]} />
      <Wire pts={[[40, 236], [300, 236], [300, 130], [284, 130]]} />
      <line x1={40} y1={236} x2={300} y2={236} style={{ stroke: 'var(--ok)', strokeWidth: 2, strokeDasharray: '8 4' }} />
      <text x={150} y={262} text-anchor="middle" style={Tm}>every conductor drawn; shows how it works</text>
      {/* (b) single-line */}
      <text x={340} y={22} style={Tb}>(b) Single-line (еднолинейна схема)</text>
      <Wire pts={[[360, 120], [410, 120]]} /><Breaker x={440} y={120} label="10 A" /><Wire pts={[[470, 120], [580, 120]]} />{strokes(520, 120, 3)}
      <text x={526} y={102} text-anchor="middle" style={Tm}>3 conductors</text>
      <Lamp x={610} y={120} />
      <text x={360} y={150} style={Tm}>from the board</text>
      <text x={480} y={190} text-anchor="middle" style={Tm}>one line per circuit; strokes or a number</text>
      <text x={480} y={204} text-anchor="middle" style={Tm}>give how many conductors it contains</text>
      {/* (c) plan */}
      <text x={680} y={22} style={Tb}>(c) Installation plan (план)</text>
      <rect x={690} y={50} width={250} height={200} style={{ ...W, strokeWidth: 4, stroke: 'var(--muted)' }} />
      <rect x={690} y={200} width={8} height={40} style={{ fill: 'var(--surface)', stroke: 'none' }} />
      <path d="M690,200 A40,40 0 0,1 730,240" style={{ ...W, strokeWidth: 1, strokeDasharray: '3 3' }} />
      <text x={700} y={268} style={Tm}>door</text>
      <circle cx={815} cy={150} r={13} style={{ ...W, fill: 'var(--surface)' }} /><path d="M806,141 l18,18 M806,159 l18,-18" style={W} />
      <PlanSwitch x={712} y={178} />
      <path d="M716,174 Q716,150 802,150" style={{ ...W, strokeWidth: 1.5, strokeDasharray: '6 3' }} />{strokes(760, 150, 3)}
      <text x={815} y={185} text-anchor="middle" style={Tm}>ceiling luminaire</text>
      <text x={815} y={280} text-anchor="middle" style={Tm}>where things are, not how they connect</text>
    </Svg>
  );
}

/** Conductor identification by colour (harmonised European colours). */
export function ConductorColours() {
  const row = (y: number, label: string, desc: string, colours: string[], striped = false) => (
    <g>
      {striped ? <g><rect x={30} y={y - 9} width={180} height={18} rx={9} style={{ fill: '#3a9a3a' }} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={36 + i * 20} y={y - 9} width={9} height={18} style={{ fill: '#e8c900' }} />)}</g>
        : <g>{colours.map((c, i) => <rect key={i} x={30 + i * 62} y={y - 9} width={56} height={18} rx={9} style={{ fill: c, stroke: 'var(--line)' }} />)}</g>}
      <text x={230} y={y - 1} style={Tb}>{label}</text><text x={230} y={y + 14} style={Tm}>{desc}</text>
    </g>
  );
  return (
    <Svg w={620} h={190} label="Harmonised conductor colours: line conductors brown, black or grey; neutral blue; protective conductor green-and-yellow stripes only.">
      {row(30, 'L / L1, L2, L3 — line (фаза)', 'brown, black, grey', ['#7a4a1e', '#111111', '#8c8c8c'])}
      {row(80, 'N — neutral (нулев проводник)', 'blue', ['#2563c9'])}
      {row(130, 'PE — protective conductor (защитен)', 'green-and-yellow, used for nothing else', [], true)}
      <text x={30} y={176} style={Tm}>Colours of older installations may differ. Never decide what a conductor is from its colour alone.</text>
    </Svg>
  );
}

/** Circuit with labelled nodes A–D for topology questions. */
export function NodeCircuit({ values = true }: { values?: boolean }) {
  const v = (s: string) => (values ? s : undefined);
  return (
    <Svg w={500} h={300} label="Circuit with four labelled nodes. A source sits between node A (top left) and node D (bottom left). R1 runs from A to B. R2 and R3 are both connected between B and C. R4 runs from C to D. A lamp is connected from A, around the outside, back to D.">
      <Wire pts={[[60, 115], [60, 60], [120, 60]]} /><Resistor x={150} y={60} label="R1" value={v('4 Ω')} /><Wire pts={[[180, 60], [340, 60]]} />
      <Wire pts={[[240, 60], [240, 100]]} /><Resistor x={240} y={130} o="v" label="R2" value={v('6 Ω')} /><Wire pts={[[240, 160], [240, 220]]} />
      <Wire pts={[[340, 60], [340, 100]]} /><Resistor x={340} y={130} o="v" label="R3" value={v('12 Ω')} /><Wire pts={[[340, 160], [340, 220], [240, 220]]} />
      <Wire pts={[[240, 220], [180, 220]]} /><Resistor x={150} y={220} label="R4" value={v('2 Ω')} /><Wire pts={[[120, 220], [60, 220], [60, 175]]} />
      <Cell x={60} y={145} label={values ? '12 V' : ''} />
      <Wire pts={[[60, 60], [60, 25], [440, 25], [440, 115]]} /><g transform="rotate(90 440 145)"><Lamp x={440} y={145} /></g><Wire pts={[[440, 175], [440, 265], [60, 265], [60, 220]]} />
      <text x={456} y={150} style={T}>lamp</text>
      {([[60, 60, 'A'], [240, 60, 'B'], [240, 220, 'C'], [60, 220, 'D']] as [number, number, string][]).map(([x, y, n]) => <g key={n}><Dot x={x} y={y} /><text x={x + 7} y={y + (y < 100 ? -8 : 18)} style={{ ...Tb, fill: 'var(--accent)' }}>{n}</text></g>)}
      <Dot x={340} y={60} /><Dot x={340} y={220} />
    </Svg>
  );
}

/** Two-source, three-branch network with assumed current directions (Kirchhoff lesson). */
export function TwoSourceCircuit({ E1 = 12, R1 = 2, E2 = 6, R2 = 3, R3 = 6 }: { E1?: number; R1?: number; E2?: number; R2?: number; R3?: number }) {
  const acc = { fill: 'var(--accent)', fontSize: '12px', fontFamily: 'var(--font-ui)', fontWeight: 700 } as const;
  const arr = (x: number, up: boolean) => (
    <g style={{ stroke: 'var(--accent)', strokeWidth: 2.5, fill: 'none' }}>
      <line x1={x - 18} y1={up ? 150 : 110} x2={x - 18} y2={up ? 110 : 150} />
      <polyline points={up ? `${x - 24},${118} ${x - 18},${108} ${x - 12},${118}` : `${x - 24},${142} ${x - 18},${152} ${x - 12},${142}`} />
    </g>
  );
  return (
    <Svg w={460} h={260} label={`Network: E1 ${E1} V with R1 ${R1} ohm on the left, E2 ${E2} V with R2 ${R2} ohm in the middle, R3 ${R3} ohm on the right, all between node A (top) and node B (bottom). Both sources have their positive terminal towards A. Assumed directions: I1 and I2 upward into A, I3 downward through R3.`}>
      <Wire pts={[[60, 40], [400, 40]]} /><Wire pts={[[60, 230], [400, 230]]} />
      <Wire pts={[[60, 40], [60, 55]]} /><Resistor x={60} y={85} o="v" label="R₁" value={`${R1} Ω`} /><Wire pts={[[60, 115], [60, 150]]} /><Cell x={60} y={180} label={`${E1} V`} /><Wire pts={[[60, 210], [60, 230]]} />
      <Wire pts={[[230, 40], [230, 55]]} /><Resistor x={230} y={85} o="v" label="R₂" value={`${R2} Ω`} /><Wire pts={[[230, 115], [230, 150]]} /><Cell x={230} y={180} label={`${E2} V`} /><Wire pts={[[230, 210], [230, 230]]} />
      <Wire pts={[[400, 40], [400, 105]]} /><Resistor x={400} y={135} o="v" label="R₃" value={`${R3} Ω`} /><Wire pts={[[400, 165], [400, 230]]} />
      <Dot x={230} y={40} /><Dot x={230} y={230} />
      <text x={236} y={30} style={acc}>A</text><text x={236} y={250} style={acc}>B</text>
      {arr(60, true)}{arr(230, true)}{arr(400, false)}
      <text x={14} y={134} style={acc}>I₁</text><text x={184} y={134} style={acc}>I₂</text><text x={416} y={200} style={acc}>I₃</text>
      <text x={250} y={255} style={Tm}>arrows = assumed directions</text>
    </Svg>
  );
}
