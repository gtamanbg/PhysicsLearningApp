/* The simulated 12 V fault-finding board, drawn with labelled test points. */
import { Cell, Dot, Fuse, Lamp, Svg, Switch, Wire } from './circuits';
import type { NodeId } from '../../models/faultboard';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;

export const NODE_XY: Record<NodeId, [number, number]> = {
  P: [60, 50], A: [170, 50], B: [280, 50], "B'": [360, 50], C: [480, 50], D: [480, 220], N: [60, 220],
};

type Look = 'off' | 'dim' | 'normal' | 'bright';
const GLOW: Record<Look, number> = { off: 0, dim: 0.25, normal: 0.55, bright: 0.95 };

export function FaultBoard({ looks, probes, showLooks = false }: { looks?: { L1: Look; L2: Look; L3: Look }; probes?: { red: NodeId; black: NodeId }; showLooks?: boolean }) {
  const glow = (x: number, y: number, k: 'L1' | 'L2' | 'L3') => looks && <circle cx={x} cy={y} r={22} style={{ fill: 'var(--warn)', opacity: GLOW[looks[k]] }} />;
  const lookText = (x: number, y: number, k: 'L1' | 'L2' | 'L3', anchor: 'middle' | 'start' = 'middle') => looks && showLooks && <text x={x} y={y} text-anchor={anchor} style={{ ...Tm, fontStyle: 'italic' }}>{looks[k]}</text>;
  const probe = (n: NodeId, which: 'red' | 'black') => {
    const [x, y] = NODE_XY[n];
    const dy = y < 100 ? -30 : 30;
    const off = probes && probes.red === probes.black && which === 'black' ? 14 : 0;
    return <g key={which}><line x1={x + off} y1={y} x2={x + off} y2={y + dy} style={{ stroke: which === 'red' ? 'var(--bad)' : 'var(--ink)', strokeWidth: 3 }} /><circle cx={x + off} cy={y + dy} r={8} style={{ fill: which === 'red' ? 'var(--bad)' : 'var(--ink)' }} /><text x={x + off} y={y + dy + 4} text-anchor="middle" style={{ fill: 'var(--surface)', fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-ui)' }}>{which === 'red' ? '+' : '−'}</text></g>;
  };
  const lbl = probes ? ` Voltmeter red probe on ${probes.red}, black probe on ${probes.black}.` : '';
  const lk = looks ? ` Lamps: L1 ${looks.L1}, L2 ${looks.L2}, L3 ${looks.L3}.` : '';
  return (
    <Svg w={660} h={270} label={`Training board: 12 V battery, + terminal at P. From P the current path runs through fuse F to point A, switch S to point B, a screw-terminal joint J to point B′, lamp L1 to point C, then lamps L2 and L3 in parallel to point D, and back along the return conductor W to point N at the battery − terminal.${lk}${lbl}`}>
      <Wire pts={[[60, 105], [60, 50], [90, 50]]} /><Fuse x={120} y={50} label="F" /><Wire pts={[[150, 50], [200, 50]]} />
      <Switch x={230} y={50} closed /><text x={230} y={36} text-anchor="middle" style={T}>S</text>
      <Wire pts={[[260, 50], [314, 50]]} /><rect x={314} y={44} width={12} height={12} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 1.5 }} /><line x1={316} y1={52} x2={324} y2={48} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} /><text x={320} y={36} text-anchor="middle" style={T}>J</text>
      <Wire pts={[[326, 50], [390, 50]]} />
      {glow(420, 50, 'L1')}<Lamp x={420} y={50} label="L1" />{lookText(420, 84, 'L1')}
      <Wire pts={[[450, 50], [600, 50], [600, 105]]} /><Wire pts={[[520, 50], [520, 105]]} />
      {glow(520, 135, 'L2')}<Lamp x={520} y={135} o="v" label="L2" />{lookText(538, 156, 'L2', 'start')}
      {glow(600, 135, 'L3')}<Lamp x={600} y={135} o="v" label="L3" />{lookText(618, 156, 'L3', 'start')}
      <Wire pts={[[520, 165], [520, 220]]} /><Wire pts={[[600, 165], [600, 220], [480, 220]]} />
      <Wire pts={[[480, 220], [60, 220], [60, 165]]} /><text x={270} y={240} text-anchor="middle" style={Tm}>W — return conductor</text>
      <Cell x={60} y={135} label="12 V" />
      {(Object.entries(NODE_XY) as [NodeId, [number, number]][]).map(([n, [x, y]]) => (
        <g key={n}><Dot x={x} y={y} /><text x={x + (n === 'P' || n === 'N' ? -10 : 6)} y={y < 100 ? y + 20 : y - 8} text-anchor={n === 'P' || n === 'N' ? 'end' : 'start'} style={{ fill: 'var(--accent)', fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-ui)' }}>{n}</text></g>
      ))}
      <Dot x={520} y={50} /><Dot x={520} y={220} />
      {probes && [probe(probes.red, 'red'), probe(probes.black, 'black')]}
    </Svg>
  );
}
