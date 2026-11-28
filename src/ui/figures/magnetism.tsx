/* Magnetism and control-circuit figures. */
import { Svg } from './circuits';
import type { ComponentChildren } from 'preact';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;
const W = { stroke: 'var(--ink)', strokeWidth: 2, fill: 'none' } as const;

const arrowHead = (x: number, y: number, ang: number, c = 'var(--accent)') => {
  const L = 8, a = (ang * Math.PI) / 180;
  const p1 = [x - L * Math.cos(a - 0.45), y - L * Math.sin(a - 0.45)], p2 = [x - L * Math.cos(a + 0.45), y - L * Math.sin(a + 0.45)];
  return <path d={`M${x},${y} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]} Z`} style={{ fill: c }} />;
};

/** Field lines round a straight conductor, current into and out of the page. */
export function WireField() {
  const panel = (cx: number, into: boolean) => (
    <g>
      {[28, 50, 74].map((r) => (
        <g key={r}>
          <circle cx={cx} cy={110} r={r} style={{ fill: 'none', stroke: 'var(--accent)', strokeWidth: 1.6 }} />
          {/* arrow at the top of each circle: clockwise for current into the page */}
          {arrowHead(cx, 110 - r, into ? 0 : 180)}
        </g>
      ))}
      <circle cx={cx} cy={110} r={11} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} />
      {into ? <><line x1={cx - 6} y1={104} x2={cx + 6} y2={116} style={W} /><line x1={cx - 6} y1={116} x2={cx + 6} y2={104} style={W} /></> : <circle cx={cx} cy={110} r={3} style={{ fill: 'var(--ink)' }} />}
      <text x={cx} y={206} text-anchor="middle" style={Tb}>{into ? 'current into the page (⊗)' : 'current out of the page (⊙)'}</text>
      <text x={cx} y={222} text-anchor="middle" style={Tm}>{into ? 'field lines clockwise' : 'field lines anticlockwise'}</text>
    </g>
  );
  return (
    <Svg w={540} h={250} label="Two cross-sections of a straight conductor. Left: current into the page, circular field lines around it pointing clockwise. Right: current out of the page, field lines anticlockwise. The field gets weaker with distance; the circles are drawn further apart outward.">
      {panel(140, true)}{panel(400, false)}
      <text x={270} y={240} text-anchor="middle" style={Tm}>Right-hand grip: thumb along the current, fingers curl the way the field lines go.</text>
    </Svg>
  );
}

/** Cross-section of an electromagnetic relay with a changeover contact. */
export function RelayAnatomy({ energised = false }: { energised?: boolean }) {
  const ang = energised ? -8 : 0; // armature rotation (degrees) about the hinge
  const tipY = energised ? 97 : 69; // moving contact: pushed down with the armature
  return (
    <Svg w={560} h={260} label={`Electromagnetic relay, ${energised ? 'energised: the coil’s field pulls the armature down onto the core, and the moving contact (COM) touches the normally-open contact (NO)' : 'not energised: the spring holds the armature up, and the moving contact (COM) rests on the normally-closed contact (NC)'}. Coil terminals A1 and A2; contact terminals 11 (COM), 12 (NC) and 14 (NO).`}>
      {/* yoke and core */}
      <path d="M60,220 L60,120 L80,120 L80,200 L200,200 L200,220 Z" style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <rect x={130} y={120} width={30} height={80} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      {/* coil */}
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={118} y={128 + i * 9} width={54} height={8} rx={3} style={{ fill: energised ? 'var(--warn)' : 'var(--accent-weak)', stroke: 'var(--ink)', strokeWidth: 1 }} />)}
      <text x={180} y={170} style={T}>coil</text><text x={208} y={214} style={Tm}>iron core and yoke</text>
      <line x1={118} y1={196} x2={100} y2={240} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} /><text x={84} y={252} style={Tm}>A1</text>
      <line x1={172} y1={196} x2={190} y2={240} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} /><text x={186} y={252} style={Tm}>A2</text>
      {/* armature hinged at (70,108) */}
      <g transform={`rotate(${-ang} 70 108)`}>
        <rect x={62} y={100} width={160} height={12} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
        <line x1={222} y1={106} x2={300} y2={106} style={{ stroke: 'var(--ink)', strokeWidth: 2, strokeDasharray: '4 3' }} />
      </g>
      <text x={100} y={94} style={T}>armature</text>
      {/* spring */}
      <path d={`M210,${energised ? 104 : 100} l0,-8 l8,-4 l-16,-6 l16,-6 l-16,-6 l8,-4 l0,-8`} style={{ ...W, strokeWidth: 1.5 }} /><text x={222} y={70} style={Tm}>spring</text>
      {/* contacts: NC above the moving contact, NO below */}
      <line x1={300} y1={tipY} x2={420} y2={tipY} style={{ stroke: 'var(--accent)', strokeWidth: 3 }} /><text x={430} y={tipY + 4} style={Tb}>11 COM</text>
      <line x1={340} y1={63} x2={420} y2={63} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} /><text x={430} y={58} style={T}>12 NC</text>
      <line x1={340} y1={103} x2={420} y2={103} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} /><text x={430} y={116} style={T}>14 NO</text>
      <line x1={300} y1={tipY} x2={300} y2={106} style={{ stroke: 'var(--ink)', strokeWidth: 1.5, strokeDasharray: '4 3' }} />
      <text x={300} y={150} style={{ ...Tb, fill: energised ? 'var(--warn)' : 'var(--muted)' }}>{energised ? 'Coil energised: COM–NO closed' : 'Coil off: COM–NC closed'}</text>
      <text x={300} y={170} style={Tm}>The contacts are insulated from the coil circuit.</text>
    </Svg>
  );
}

// ------------------------------------------------------------ start/stop circuit

const hi = (on: boolean) => ({ stroke: on ? 'var(--accent)' : 'var(--ink)', strokeWidth: on ? 3.5 : 2, fill: 'none' });

function Seg({ pts, on }: { pts: [number, number][]; on: boolean }) {
  return <polyline points={pts.map((p) => p.join(',')).join(' ')} style={hi(on)} />;
}

/** Contact symbol on a horizontal line from x to x+40: NO or NC, drawn open or closed. */
function Contact({ x, y, closed, nc, label, sub, button, on }: { x: number; y: number; closed: boolean; nc?: boolean; label: string; sub?: string; button?: boolean; on: boolean }) {
  const blade: ComponentChildren = closed
    ? <line x1={x + 8} y1={y} x2={x + 34} y2={y} style={hi(on)} />
    : <line x1={x + 8} y1={y} x2={x + 32} y2={y - 13} style={hi(false)} />;
  return (
    <g>
      <line x1={x} y1={y} x2={x + 8} y2={y} style={hi(on)} /><line x1={x + 32} y1={y} x2={x + 40} y2={y} style={hi(on)} />
      {blade}
      {nc && <line x1={x + 32} y1={y} x2={x + 32} y2={y - 8} style={hi(false)} />}
      {button && <><line x1={x + 20} y1={closed !== !!nc ? y - 2 : y - 8} x2={x + 20} y2={y - 22} style={{ stroke: 'var(--ink)', strokeWidth: 1.5, strokeDasharray: '3 2' }} /><line x1={x + 13} y1={y - 22} x2={x + 27} y2={y - 22} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} /></>}
      <text x={x + 20} y={y + 18} text-anchor="middle" style={T}>{label}</text>
      {sub && <text x={x + 20} y={y + 31} text-anchor="middle" style={Tm}>{sub}</text>}
    </g>
  );
}

export interface LatchState { K: boolean; start: boolean; stop: boolean; overloadTripped: boolean; supply: boolean; hold?: boolean }

/** Start/stop control circuit with self-holding contact, plus the power circuit it switches. */
export function LatchingCircuit({ K = false, start = false, stop = false, overloadTripped = false, supply = true, hold = true }: Partial<LatchState>) {
  const toStop = supply && !overloadTripped;
  const up = toStop && !stop;
  const startOn = up && start, holdOn = up && K && hold, coil = startOn || holdOn;
  const motor = K && supply;
  const y = 70, yb = 120;
  return (
    <Svg w={640} h={300} label={`Control circuit: control supply, overload contact F (95–96, normally closed${overloadTripped ? ', tripped open' : ''}), Stop button S1 (normally closed${stop ? ', pressed' : ''}), then in parallel the Start button S2 (normally open${start ? ', pressed' : ''})${hold ? ' and contactor K’s own auxiliary contact 13–14' : ' (no self-holding contact fitted)'}, then the coil of contactor K (A1–A2). Contactor ${K ? 'energised' : 'released'}. Power circuit: supply through K’s main contacts to motor M, which is ${motor ? 'running' : 'stopped'}.`}>
      <text x={20} y={22} style={Tb}>Control circuit</text>
      <line x1={30} y1={40} x2={30} y2={170} style={hi(supply)} /><text x={10} y={186} style={Tm}>control supply {supply ? 'on' : 'off'}</text>
      <Seg pts={[[30, y], [60, y]]} on={toStop || supply} />
      <Contact x={60} y={y} closed={!overloadTripped} nc label="F" sub="overload 95–96" on={supply} />
      <Seg pts={[[100, y], [140, y]]} on={toStop} />
      <Contact x={140} y={y} closed={!stop} nc button label="S1 Stop" on={toStop} />
      <Seg pts={[[180, y], [230, y]]} on={up} />
      <Seg pts={[[230, y], [230, yb]]} on={up && hold} />
      <Seg pts={[[230, y], [260, y]]} on={up} />
      <Contact x={260} y={y} closed={start} button label="S2 Start" on={startOn} />
      <Seg pts={[[300, y], [350, y]]} on={startOn || holdOn} />
      {hold ? <>
        <Seg pts={[[230, yb], [260, yb]]} on={up} />
        <Contact x={260} y={yb} closed={K} label="K 13–14" sub="self-holding" on={holdOn} />
        <Seg pts={[[300, yb], [350, yb], [350, y]]} on={holdOn} />
      </> : <text x={240} y={yb + 4} style={Tm}>(no self-holding contact)</text>}
      <Seg pts={[[350, y], [390, y]]} on={coil} />
      <rect x={390} y={y - 14} width={44} height={28} style={{ fill: coil ? 'var(--accent-weak)' : 'var(--surface)', stroke: coil ? 'var(--accent)' : 'var(--ink)', strokeWidth: 2 }} />
      <text x={412} y={y + 5} text-anchor="middle" style={Tb}>K</text><text x={412} y={y + 30} text-anchor="middle" style={Tm}>coil A1–A2</text>
      <Seg pts={[[434, y], [470, y], [470, 170], [30, 170]]} on={coil} />

      <text x={500} y={22} style={Tb}>Power circuit</text>
      <line x1={520} y1={40} x2={520} y2={110} style={hi(supply)} />
      <text x={530} y={52} style={Tm}>supply</text>
      <g>
        <line x1={520} y1={110} x2={520} y2={118} style={hi(supply)} />
        {K ? <line x1={520} y1={118} x2={520} y2={150} style={hi(motor)} /> : <line x1={520} y1={118} x2={536} y2={146} style={hi(false)} />}
        <text x={540} y={138} style={T}>K main</text>
      </g>
      <line x1={520} y1={150} x2={520} y2={178} style={hi(motor)} />
      <circle cx={520} cy={200} r={22} style={{ fill: motor ? 'var(--accent-weak)' : 'var(--surface)', stroke: motor ? 'var(--accent)' : 'var(--ink)', strokeWidth: 2 }} />
      <text x={520} y={205} text-anchor="middle" style={Tb}>M</text>
      <text x={550} y={204} style={{ ...Tb, fill: motor ? 'var(--accent)' : 'var(--muted)' }}>{motor ? 'running' : 'stopped'}</text>
      <text x={20} y={256} style={Tm}>Thick coloured lines carry current. Push buttons spring back when released.</text>
      <text x={20} y={272} style={Tm}>Designations follow common IEC practice (contactor K, buttons S, overload relay F); check the legend of real drawings.</text>
      <text x={20} y={288} style={Tm}>Simplified, single line for the power circuit; real motor circuits usually switch three phases.</text>
    </Svg>
  );
}
