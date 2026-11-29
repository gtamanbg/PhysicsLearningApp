/* Machines and earthing-system figures. */
import { Svg } from './circuits';
import { rotatingField } from '../../models/machines';
import type { EarthFault, EarthingSystem } from '../../models/earthing';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;
const PH = ['var(--el)', 'var(--ink)', 'var(--muted)'] as const;

const head = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 9;
  return <path d={`M${x2},${y2} L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)} L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)} Z`} style={{ fill: c }} />;
};

/** Three stator windings 120° apart and the resultant rotating field at electrical angle θ. */
export function RotatingFieldFig({ theta = 30, reverse = false }: { theta?: number; reverse?: boolean }) {
  const f = rotatingField(theta, reverse);
  const cx = 160, cy = 150, k = 70;
  const toSvg = (x: number, y: number) => [cx + x * k, cy - y * k] as [number, number];
  const [rx, ry] = toSvg(f.x, f.y);
  return (
    <Svg w={620} h={300} label={`Stator of a three-phase machine with windings for L1, L2 and L3 at 0°, 120° and 240°. At electrical angle ${theta}° their fields add to a resultant of constant size pointing at ${Math.round((f.angleDeg + 360) % 360)}°; as time passes it rotates ${reverse ? 'clockwise (phase sequence reversed)' : 'anticlockwise'} at synchronous speed.`}>
      <circle cx={cx} cy={cy} r={125} style={{ fill: 'none', stroke: 'var(--line)', strokeWidth: 14 }} />
      {f.parts.map((p, i) => {
        const a = (p.axisDeg * Math.PI) / 180;
        const [ox, oy] = toSvg(1.65 * Math.cos(a), 1.65 * Math.sin(a));
        const [px, py] = toSvg(p.x, p.y);
        return (
          <g key={i}>
            <rect x={ox - 14} y={oy - 9} width={28} height={18} rx={4} transform={`rotate(${-p.axisDeg} ${ox} ${oy})`} style={{ fill: 'var(--surface)', stroke: PH[i], strokeWidth: 2.5 }} />
            <text x={ox} y={oy + 4} text-anchor="middle" style={{ ...Tb, fontSize: '11px' }}>L{i + 1}</text>
            {Math.abs(p.current) > 0.02 && <><line x1={cx} y1={cy} x2={px} y2={py} style={{ stroke: PH[i], strokeWidth: 2.5, strokeDasharray: '5 3' }} />{head(cx, cy, px, py, PH[i])}</>}
          </g>
        );
      })}
      <line x1={cx} y1={cy} x2={rx} y2={ry} style={{ stroke: 'var(--accent)', strokeWidth: 5 }} />{head(cx, cy, rx, ry, 'var(--accent)')}
      <circle cx={cx} cy={cy} r={1.5 * k} style={{ fill: 'none', stroke: 'var(--accent)', strokeDasharray: '3 5', strokeWidth: 1 }} />
      <text x={330} y={60} style={Tb}>θ = {theta}° of the supply cycle</text>
      {f.parts.map((p, i) => <text key={i} x={330} y={88 + i * 20} style={T}>i(L{i + 1}) = {p.current.toFixed(2)} × peak</text>)}
      <text x={330} y={160} style={{ ...Tb, fill: 'var(--accent)' }}>resultant: 1.5 × one winding’s peak</text>
      <text x={330} y={178} style={{ ...T, fill: 'var(--accent)' }}>pointing at {Math.round((f.angleDeg + 360) % 360)}°</text>
      <text x={330} y={210} style={Tm}>Dashed: each winding’s field, along its own</text>
      <text x={330} y={225} style={Tm}>axis, proportional to its present current.</text>
      <text x={330} y={250} style={Tm}>The resultant keeps its size and turns with θ:</text>
      <text x={330} y={265} style={Tm}>one revolution per cycle for one pole pair.</text>
    </Svg>
  );
}

/** An invented, brand-free three-phase motor rating plate. */
export function MotorNameplate() {
  const row = (y: number, cells: string[]) => cells.map((c, i) => <text key={i} x={40 + i * 130} y={y} style={T}>{c}</text>);
  return (
    <Svg w={560} h={210} label="Example rating plate of a three-phase induction motor: 3-phase motor; 400 V delta / 690 V star; 8.2 A / 4.7 A; 4.0 kW; cos φ 0.82; 1440 per minute; 50 Hz; efficiency 86 %; IP55; duty S1; insulation class F. Invented example, not a real product.">
      <rect x={20} y={10} width={520} height={190} rx={10} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <text x={40} y={40} style={{ ...Tb, fontSize: '14px' }}>3~ Mot.   (example — not a real product)</text>
      <line x1={30} y1={52} x2={530} y2={52} style={{ stroke: 'var(--line)' }} />
      {row(80, ['400 V Δ', '690 V Y', '50 Hz', 'IP55'])}
      {row(110, ['8.2 A', '4.7 A', 'S1', 'Isol. Kl. F'])}
      {row(140, ['4.0 kW', 'cos φ 0.82', '1440 min⁻¹', 'η 86 %'])}
      <text x={40} y={180} style={Tm}>Column 1: delta on 400 V · column 2: star on 690 V · kW = shaft output</text>
    </Svg>
  );
}

// ------------------------------------------------------------ earthing systems

export function EarthingDiagram({ system = 'TN-S', fault, rcd = false }: { system?: EarthingSystem; fault?: EarthFault; rcd?: boolean }) {
  const yL = 60, yN = 115, yPE = 165, xO = 320, xA = 470;
  const ln = (x1: number, y1: number, x2: number, y2: number, c: string, w = 3, dash?: string) => <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: c, strokeWidth: w, strokeDasharray: dash }} />;
  const ground = (x: number, y: number, label: string) => <g>{ln(x, y, x, y + 18, 'var(--ink)', 2)}{[0, 1, 2].map((i) => ln(x - 14 + i * 5, y + 18 + i * 5, x + 14 - i * 5, y + 18 + i * 5, 'var(--ink)', 2))}<text x={x} y={y + 50} text-anchor="middle" style={Tm}>{label}</text></g>;
  const PEN = 'var(--ok)';
  const lineFault = fault === 'line-case';
  const red = { stroke: 'var(--bad)', strokeWidth: 6, fill: 'none', opacity: 0.55, strokeLinejoin: 'round' as const };
  // fault path polylines (drawn underneath)
  let faultPath = '';
  if (lineFault) {
    if (system === 'TT') faultPath = `M110,${yL} H${xA + 40} V${yPE} H${xO + 60} V230 Q240,262 75,230 V${yN} H110`;
    else if (system === 'TN-C') faultPath = `M110,${yL} H${xA + 40} V140 H110`;
    else if (system === 'TN-C-S') faultPath = `M110,${yL} H${xA + 40} V${yPE} H${xO} V140 H110`;
    else faultPath = `M110,${yL} H${xA + 40} V${yPE} H110`;
  }
  const breakX = 220;
  return (
    <Svg w={620} h={305} label={`${system} earthing system${fault ? `, with a ${fault === 'line-case' ? 'fault from the line conductor to the metal case of an appliance; the fault current path is highlighted' : 'break in the neutral or PEN conductor in the supply'}` : ''}. ${system === 'TN-S' ? 'Separate neutral N and protective conductor PE run from the transformer to the appliance.' : system === 'TN-C' ? 'A single combined PEN conductor serves as neutral and protective conductor; the metal case is connected to it.' : system === 'TN-C-S' ? 'A combined PEN conductor in the supply cable is split into N and PE at the origin of the installation.' : 'Line and neutral come from the supply; the metal case is connected through PE to the consumer’s own earth electrode, independent of the supply earth.'}${rcd ? ' An RCD is fitted.' : ''}`}>
      {faultPath && <path d={faultPath} style={red} />}
      {/* transformer */}
      <rect x={20} y={35} width={90} height={150} rx={8} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <text x={65} y={100} text-anchor="middle" style={Tb}>supply</text><text x={65} y={116} text-anchor="middle" style={Tm}>transformer</text>
      {ln(75, system === 'TN-C' || system === 'TN-C-S' ? 140 : yN, 75, 200, 'var(--ink)', 2)}{ground(75, 200, 'supply earth')}
      <text x={xO} y={22} text-anchor="middle" style={Tm}>origin of the installation</text>{ln(xO, 28, xO, 220, 'var(--muted)', 1.5, '5 4')}
      {/* line */}
      {ln(110, yL, xA, yL, 'var(--el)')}<text x={200} y={yL - 6} style={T}>L</text>
      {/* neutral / PEN / PE */}
      {system === 'TN-S' && <>{ln(110, yN, xA, yN, 'var(--accent)')}<text x={200} y={yN - 6} style={T}>N</text>{ln(75, yPE, xA + 40, yPE, 'var(--ok)')}<text x={200} y={yPE - 6} style={T}>PE</text></>}
      {system === 'TN-C' && <>{ln(110, 140, xA + 40, 140, PEN, 4)}{ln(110, 140, xA + 40, 140, 'var(--accent)', 2, '8 8')}<text x={200} y={134} style={T}>PEN</text>{ln(xA, 140, xA, yN, 'var(--accent)')}</>}
      {system === 'TN-C-S' && <>{ln(110, 140, xO, 140, PEN, 4)}{ln(110, 140, xO, 140, 'var(--accent)', 2, '8 8')}<text x={200} y={134} style={T}>PEN</text>
        {ln(xO, 140, xO, yN, 'var(--accent)')}{ln(xO, yN, xA, yN, 'var(--accent)')}{ln(xO, 140, xO, yPE, 'var(--ok)')}{ln(xO, yPE, xA + 40, yPE, 'var(--ok)')}
        <circle cx={xO} cy={140} r={5} style={{ fill: 'var(--ink)' }} /><text x={xO + 8} y={146} style={Tm}>split</text><text x={390} y={yN - 6} style={T}>N</text><text x={390} y={yPE - 6} style={T}>PE</text></>}
      {system === 'TT' && <>{ln(110, yN, xA, yN, 'var(--accent)')}<text x={200} y={yN - 6} style={T}>N</text>{ln(xO + 60, yPE, xA + 40, yPE, 'var(--ok)')}<text x={420} y={yPE - 6} style={T}>PE</text>{ln(xO + 60, yPE, xO + 60, 200, 'var(--ok)')}{ground(xO + 60, 200, 'consumer electrode R_A')}
        <path d="M75,232 Q240,262 380,232" style={{ fill: 'none', stroke: 'var(--muted)', strokeWidth: 1.5, strokeDasharray: '3 4' }} /><text x={230} y={272} text-anchor="middle" style={Tm}>soil</text></>}
      {/* appliance */}
      <rect x={xA - 10} y={35} width={110} height={150} rx={8} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <text x={xA + 45} y={200} text-anchor="middle" style={Tm}>metal case</text>
      <rect x={xA + 10} y={75} width={24} height={34} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 1.5 }} /><text x={xA + 22} y={128} text-anchor="middle" style={Tm}>load</text>
      {ln(xA, yL, xA + 22, yL, 'var(--el)', 2)}{ln(xA + 22, yL, xA + 22, 75, 'var(--el)', 2)}{ln(xA + 22, 109, xA + 22, yN, 'var(--accent)', 2)}{ln(xA, yN, xA + 22, yN, 'var(--accent)', 2)}
      <circle cx={xA + 40} cy={system === 'TN-C' ? 140 : yPE} r={4} style={{ fill: 'var(--ok)' }} />{ln(xA + 40, system === 'TN-C' ? 140 : yPE, xA + 40, 185, 'var(--ok)', 2)}
      {lineFault && <><path d={`M${xA + 22},${yL} l14,10 l-8,4 l14,12`} style={{ fill: 'none', stroke: 'var(--bad)', strokeWidth: 3 }} /><text x={xA + 60} y={yL + 8} style={{ ...Tb, fill: 'var(--bad)' }}>fault</text></>}
      {fault === 'neutral-break' && <g><line x1={breakX - 10} y1={(system === 'TN-C' || system === 'TN-C-S' ? 140 : yN) - 10} x2={breakX + 10} y2={(system === 'TN-C' || system === 'TN-C-S' ? 140 : yN) + 10} style={{ stroke: 'var(--bad)', strokeWidth: 4 }} /><line x1={breakX + 10} y1={(system === 'TN-C' || system === 'TN-C-S' ? 140 : yN) - 10} x2={breakX - 10} y2={(system === 'TN-C' || system === 'TN-C-S' ? 140 : yN) + 10} style={{ stroke: 'var(--bad)', strokeWidth: 4 }} /><text x={breakX} y={(system === 'TN-C' || system === 'TN-C-S' ? 140 : yN) + 26} text-anchor="middle" style={{ ...Tb, fill: 'var(--bad)' }}>break</text></g>}
      {rcd && system !== 'TN-C' && <g><rect x={xO + 20} y={yL - 14} width={40} height={(system === 'TN-C-S' || system === 'TN-S' || system === 'TT' ? yN : yN) - yL + 28} rx={4} style={{ fill: 'none', stroke: 'var(--accent)', strokeWidth: 2 }} /><text x={xO + 40} y={yN + 30} text-anchor="middle" style={{ ...Tb, fill: 'var(--accent)' }}>RCD</text></g>}
      <text x={20} y={286} style={Tm}>{system}: {system === 'TT' ? 'T = supply earthed; T = exposed metal on its own earth electrode' : 'T = supply earthed; N = exposed metal connected to the supply’s earthed point'}</text>
      {system !== 'TT' && <text x={20} y={300} style={Tm}>{system === 'TN-S' ? 'S = separate N and PE throughout' : system === 'TN-C' ? 'C = combined PEN conductor throughout' : 'C-S = combined (PEN) in the supply, separate N and PE in the installation'}</text>}
    </Svg>
  );
}
