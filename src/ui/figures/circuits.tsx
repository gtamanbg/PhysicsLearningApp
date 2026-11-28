/**
 * IEC-style (European) circuit symbols drawn as SVG primitives, and the
 * circuit diagrams used in lessons. Conventions (IEC 60617 style):
 *  resistor = rectangle; lamp = circle with a cross; cell = long (+) and
 *  short (−) plates; meters = circle with A or V; switch = angled blade;
 *  fuse = rectangle with a line through it. The US zig-zag resistor is shown
 *  only in the legend, as the alternative notation.
 */
import type { ComponentChildren } from 'preact';

const W = { stroke: 'var(--ink)', strokeWidth: 2, fill: 'none' } as const;
const T = { fill: 'var(--ink)', fontSize: '13px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;

type Orient = 'h' | 'v';

/** wire polyline */
export function Wire({ pts, highlight }: { pts: [number, number][]; highlight?: boolean }) {
  return <polyline points={pts.map((p) => p.join(',')).join(' ')} style={{ ...W, stroke: highlight ? 'var(--accent)' : 'var(--ink)', strokeWidth: highlight ? 3 : 2 }} />;
}

export function Dot({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={3.5} style={{ fill: 'var(--ink)' }} />;
}

/** Resistor centred at (x,y), 44 long; leads extend to ±30. */
export function Resistor({ x, y, o = 'h', label, value, state }: { x: number; y: number; o?: Orient; label?: string; value?: string; state?: 'ok' | 'open' | 'short' }) {
  const h = o === 'h';
  const body = h ? <rect x={x - 22} y={y - 8} width={44} height={16} style={{ ...W, fill: 'var(--surface)' }} /> : <rect x={x - 8} y={y - 22} width={16} height={44} style={{ ...W, fill: 'var(--surface)' }} />;
  const leads = h ? <><line x1={x - 30} y1={y} x2={x - 22} y2={y} style={W} /><line x1={x + 22} y1={y} x2={x + 30} y2={y} style={W} /></> : <><line x1={x} y1={y - 30} x2={x} y2={y - 22} style={W} /><line x1={x} y1={y + 22} x2={x} y2={y + 30} style={W} /></>;
  const lx = h ? x : x + 14, ly = h ? y - 14 : y - 2;
  return (
    <g>
      {leads}{body}
      {state === 'open' && (h ? <line x1={x - 6} y1={y - 12} x2={x + 6} y2={y + 12} style={{ ...W, stroke: 'var(--bad)', strokeWidth: 3 }} /> : <line x1={x - 12} y1={y - 6} x2={x + 12} y2={y + 6} style={{ ...W, stroke: 'var(--bad)', strokeWidth: 3 }} />)}
      {state === 'short' && (h ? <path d={`M${x - 26},${y} q26,-26 52,0`} style={{ ...W, stroke: 'var(--bad)', strokeWidth: 3 }} /> : <path d={`M${x},${y - 26} q26,26 0,52`} style={{ ...W, stroke: 'var(--bad)', strokeWidth: 3 }} />)}
      {label && <text x={lx} y={ly} text-anchor={h ? 'middle' : 'start'} style={T}>{label}</text>}
      {value && <text x={h ? x : x + 14} y={h ? y + 24 : y + 14} text-anchor={h ? 'middle' : 'start'} style={Tm}>{value}</text>}
    </g>
  );
}

/** Lamp: circle with a cross. */
export function Lamp({ x, y, o = 'h', label }: { x: number; y: number; o?: Orient; label?: string }) {
  const r = 12, d = r * 0.707;
  return (
    <g>
      {o === 'h' ? <><line x1={x - 30} y1={y} x2={x - r} y2={y} style={W} /><line x1={x + r} y1={y} x2={x + 30} y2={y} style={W} /></> : <><line x1={x} y1={y - 30} x2={x} y2={y - r} style={W} /><line x1={x} y1={y + r} x2={x} y2={y + 30} style={W} /></>}
      <circle cx={x} cy={y} r={r} style={{ ...W, fill: 'var(--surface)' }} />
      <line x1={x - d} y1={y - d} x2={x + d} y2={y + d} style={W} /><line x1={x - d} y1={y + d} x2={x + d} y2={y - d} style={W} />
      {label && <text x={o === 'h' ? x : x + 18} y={o === 'h' ? y - 18 : y + 4} text-anchor={o === 'h' ? 'middle' : 'start'} style={T}>{label}</text>}
    </g>
  );
}

/** DC source (cell/battery): long plate = +, short plate = −. Leads ±30. */
export function Cell({ x, y, o = 'v', label, plusFirst = true }: { x: number; y: number; o?: Orient; label?: string; plusFirst?: boolean }) {
  if (o === 'v') {
    const a = plusFirst ? -5 : 5;
    return (
      <g>
        <line x1={x} y1={y - 30} x2={x} y2={y - 5} style={W} /><line x1={x} y1={y + 5} x2={x} y2={y + 30} style={W} />
        <line x1={x - 16} y1={y + a} x2={x + 16} y2={y + a} style={{ ...W, strokeWidth: 2.5 }} />
        <line x1={x - 8} y1={y - a} x2={x + 8} y2={y - a} style={{ ...W, strokeWidth: 4 }} />
        <text x={x - 22} y={y + a + 4} text-anchor="end" style={Tm}>+</text>
        {label && <text x={x - 24} y={y + 22} text-anchor="end" style={T}>{label}</text>}
      </g>
    );
  }
  return (
    <g>
      <line x1={x - 30} y1={y} x2={x - 5} y2={y} style={W} /><line x1={x + 5} y1={y} x2={x + 30} y2={y} style={W} />
      <line x1={x - 5} y1={y - 16} x2={x - 5} y2={y + 16} style={{ ...W, strokeWidth: 2.5 }} />
      <line x1={x + 5} y1={y - 8} x2={x + 5} y2={y + 8} style={{ ...W, strokeWidth: 4 }} />
      <text x={x - 9} y={y - 18} text-anchor="middle" style={Tm}>+</text>
      {label && <text x={x} y={y + 30} text-anchor="middle" style={T}>{label}</text>}
    </g>
  );
}

/** AC source: circle with a sine. */
export function AcSource({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <line x1={x} y1={y - 30} x2={x} y2={y - 14} style={W} /><line x1={x} y1={y + 14} x2={x} y2={y + 30} style={W} />
      <circle cx={x} cy={y} r={14} style={{ ...W, fill: 'var(--surface)' }} />
      <path d={`M${x - 8},${y} q4,-9 8,0 t8,0`} style={W} />
      {label && <text x={x - 20} y={y + 4} text-anchor="end" style={T}>{label}</text>}
    </g>
  );
}

/** Meter: circle with a letter; `reading` shown beside it. */
export function Meter({ x, y, kind, o = 'h', reading, highlight }: { x: number; y: number; kind: 'A' | 'V'; o?: Orient; reading?: string; highlight?: boolean }) {
  return (
    <g>
      {o === 'h' ? <><line x1={x - 30} y1={y} x2={x - 13} y2={y} style={W} /><line x1={x + 13} y1={y} x2={x + 30} y2={y} style={W} /></> : <><line x1={x} y1={y - 30} x2={x} y2={y - 13} style={W} /><line x1={x} y1={y + 13} x2={x} y2={y + 30} style={W} /></>}
      <circle cx={x} cy={y} r={13} style={{ ...W, fill: highlight ? 'var(--accent-weak)' : 'var(--surface)', stroke: highlight ? 'var(--accent)' : 'var(--ink)' }} />
      <text x={x} y={y + 5} text-anchor="middle" style={{ ...T, fontWeight: 700 }}>{kind}</text>
      {reading && <text x={o === 'h' ? x : x + 18} y={o === 'h' ? y - 18 : y + 4} text-anchor={o === 'h' ? 'middle' : 'start'} style={{ ...T, fontFamily: 'var(--font-mono)', fill: 'var(--accent)', fontWeight: 600 }}>{reading}</text>}
    </g>
  );
}

export function Switch({ x, y, closed }: { x: number; y: number; closed: boolean }) {
  return (
    <g>
      <line x1={x - 30} y1={y} x2={x - 14} y2={y} style={W} /><line x1={x + 14} y1={y} x2={x + 30} y2={y} style={W} />
      <circle cx={x - 14} cy={y} r={2.5} style={{ fill: 'var(--ink)' }} />
      <line x1={x - 14} y1={y} x2={x + 14} y2={closed ? y : y - 14} style={W} />
    </g>
  );
}

export function Fuse({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <line x1={x - 30} y1={y} x2={x + 30} y2={y} style={W} />
      <rect x={x - 18} y={y - 7} width={36} height={14} style={{ ...W, fill: 'var(--surface)' }} />
      <line x1={x - 18} y1={y} x2={x + 18} y2={y} style={W} />
      {label && <text x={x} y={y - 12} text-anchor="middle" style={T}>{label}</text>}
    </g>
  );
}

export function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ComponentChildren }) {
  return <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label={label}>{children}</svg>;
}

// ---------------------------------------------------------------- legend
export function CircuitLegend({ items = ['cell', 'resistor', 'lamp', 'ammeter', 'voltmeter', 'switch'] as string[] }: { items?: string[] }) {
  const all: Record<string, [string, (x: number, y: number) => preact.JSX.Element]> = {
    cell: ['DC cell / battery (long plate +)', (x, y) => <Cell x={x} y={y} o="h" />],
    ac: ['AC source', (x, y) => <g transform={`rotate(90 ${x} ${y})`}><AcSource x={x} y={y} /></g>],
    resistor: ['Resistor (IEC)', (x, y) => <Resistor x={x} y={y} />],
    'resistor-us': ['Resistor, US/ANSI notation', (x, y) => <path d={`M${x - 30},${y} h8 l4,-8 l8,16 l8,-16 l8,16 l8,-16 l4,8 h8`} style={W} />],
    lamp: ['Lamp', (x, y) => <Lamp x={x} y={y} />],
    ammeter: ['Ammeter (in series)', (x, y) => <Meter x={x} y={y} kind="A" />],
    voltmeter: ['Voltmeter (in parallel)', (x, y) => <Meter x={x} y={y} kind="V" />],
    switch: ['Switch (open)', (x, y) => <Switch x={x} y={y} closed={false} />],
    fuse: ['Fuse', (x, y) => <Fuse x={x} y={y} />],
    junction: ['Junction (connected)', (x, y) => <><line x1={x - 30} y1={y} x2={x + 30} y2={y} style={W} /><line x1={x} y1={y} x2={x} y2={y + 14} style={W} /><Dot x={x} y={y} /></>],
  };
  const list = items.filter((i) => all[i]);
  const rowH = 36, H = list.length * rowH + 10;
  return (
    <Svg w={300} h={H} label="Legend of circuit symbols">
      {list.map((k, i) => <g key={k}>{all[k][1](40, 22 + i * rowH)}<text x={84} y={26 + i * rowH} style={T}>{all[k][0]}</text></g>)}
    </Svg>
  );
}

// ---------------------------------------------------------------- diagrams

/** Simple circuit: cell, switch, lamp, ammeter in series, voltmeter across the lamp. */
export function SimpleCircuit({ withMeters = true, element = 'lamp' as 'lamp' | 'resistor', reading }: { withMeters?: boolean; element?: 'lamp' | 'resistor'; reading?: { A?: string; V?: string } }) {
  // loop rectangle: left x=60, right x=360, top y=50, bottom y=190
  return (
    <Svg w={430} h={260} label={`Series circuit: cell, switch, ${element}${withMeters ? ', ammeter in series and voltmeter across the ' + element : ''}`}>
      <Wire pts={[[60, 90], [60, 50], [150, 50]]} />
      <Switch x={180} y={50} closed />
      <Wire pts={[[210, 50], [250, 50]]} />
      {element === 'lamp' ? <Lamp x={280} y={50} label="lamp" /> : <Resistor x={280} y={50} label="R" />}
      <Wire pts={[[310, 50], [360, 50], [360, 160]]} />
      {withMeters ? <Meter x={360} y={190} o="v" kind="A" reading={reading?.A} /> : <Wire pts={[[360, 160], [360, 220]]} />}
      <Wire pts={[[360, 220], [60, 220], [60, 150]]} />
      <Cell x={60} y={120} label="cell" />
      {withMeters && <>
        <Wire pts={[[250, 50], [250, 100], [262, 100]]} /><Wire pts={[[310, 50], [310, 100], [298, 100]]} />
        <Dot x={250} y={50} /><Dot x={310} y={50} />
        <g transform="translate(0,0)"><circle cx={280} cy={100} r={13} style={{ ...W, fill: 'var(--surface)' }} /><text x={280} y={105} text-anchor="middle" style={{ ...T, fontWeight: 700 }}>V</text>{reading?.V && <text x={280} y={130} text-anchor="middle" style={{ ...T, fontFamily: 'var(--font-mono)', fill: 'var(--accent)' }}>{reading.V}</text>}</g>
        <line x1={262} y1={100} x2={267} y2={100} style={W} /><line x1={293} y1={100} x2={298} y2={100} style={W} />
      </>}
      <text x={210} y={250} text-anchor="middle" style={Tm}>conventional current flows from + round the circuit to −</text>
    </Svg>
  );
}

/** Two resistors in series or parallel with a source (static teaching diagram). */
export function TwoResistors({ mode = 'series', r1 = '6 Ω', r2 = '3 Ω', v = '12 V' }: { mode?: 'series' | 'parallel'; r1?: string; r2?: string; v?: string }) {
  if (mode === 'series') {
    return (
      <Svg w={420} h={210} label={`Two resistors R1 = ${r1} and R2 = ${r2} in series with a ${v} source`}>
        <Wire pts={[[60, 75], [60, 40], [130, 40]]} />
        <Resistor x={160} y={40} label="R1" value={r1} />
        <Wire pts={[[190, 40], [250, 40]]} />
        <Resistor x={280} y={40} label="R2" value={r2} />
        <Wire pts={[[310, 40], [360, 40], [360, 170], [60, 170], [60, 135]]} />
        <Cell x={60} y={105} label={v} />
        <text x={210} y={200} text-anchor="middle" style={Tm}>one path: the same current through R1 and R2</text>
      </Svg>
    );
  }
  return (
    <Svg w={420} h={250} label={`Two resistors R1 = ${r1} and R2 = ${r2} in parallel across a ${v} source`}>
      <Wire pts={[[60, 95], [60, 40], [300, 40]]} />
      <Wire pts={[[60, 155], [60, 210], [300, 210]]} />
      <Dot x={200} y={40} /><Dot x={200} y={210} />
      <Wire pts={[[200, 40], [200, 95]]} /><Resistor x={200} y={125} o="v" label="R1" value={r1} /><Wire pts={[[200, 155], [200, 210]]} />
      <Wire pts={[[300, 40], [300, 95]]} /><Resistor x={300} y={125} o="v" label="R2" value={r2} /><Wire pts={[[300, 155], [300, 210]]} />
      <Cell x={60} y={125} label={v} />
      <text x={210} y={240} text-anchor="middle" style={Tm}>two paths between the same two junctions: the same voltage across each</text>
    </Svg>
  );
}
