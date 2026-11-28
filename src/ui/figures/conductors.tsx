/* Figures for the conductor lessons: a logarithmic resistivity scale and the geometry of R = ρL/A. */
import { Svg } from './circuits';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Resistivity of materials on a log scale (Ω·m), textbook orders of magnitude. */
export function ResistivityScale() {
  const x0 = 40, x1 = 600, lo = -9, hi = 17;
  const sx = (e: number) => x0 + ((e - lo) / (hi - lo)) * (x1 - x0);
  // exponent (log10 of ρ in Ω·m) from OpenStax College Physics 2e §20.3 tables; ranges for insulators
  const items: [string, number, number, number][] = [
    ['silver', Math.log10(1.59e-8), 0, 0], ['copper', Math.log10(1.72e-8), 0, 1], ['aluminium', Math.log10(2.65e-8), 0, 2],
    ['nichrome', Math.log10(1e-6), 0, 3],
    ['pure silicon', Math.log10(2.3e3), 1, 0],
    ['glass', 9, 2, 0], ['rubber', 13, 2, 1],
  ];
  const bands: [string, number, number, string][] = [['conductors', -9, -5.5, 'var(--accent)'], ['semiconductors', -5.5, 6, 'var(--el)'], ['insulators', 6, 17, 'var(--col)']];
  return (
    <Svg w={640} h={210} label="Logarithmic resistivity scale from 10 to the minus 9 to 10 to the 17 ohm metres. Conductors (silver, copper, aluminium about 10 to the minus 8; nichrome 10 to the minus 6) at the left; semiconductors such as pure silicon (about 10 to the 3) in the middle; insulators such as glass (10 to the 9 and above), and rubber (10 to the 13 and above) at the right. The range covers more than 20 powers of ten.">
      {bands.map(([n, a, b, c]) => <g key={n}><rect x={sx(a)} y={92} width={sx(b) - sx(a)} height={18} style={{ fill: c, opacity: 0.25 }} /><text x={(sx(a) + sx(b)) / 2} y={128} text-anchor="middle" style={Tb}>{n}</text></g>)}
      <line x1={x0} y1={110} x2={x1} y2={110} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      {Array.from({ length: (hi - lo) / 2 + 1 }, (_, i) => lo + 2 * i).map((e) => <g key={e}><line x1={sx(e)} y1={110} x2={sx(e)} y2={116} style={{ stroke: 'var(--ink)' }} /><text x={sx(e)} y={146} text-anchor="middle" style={Tm}>10{e < 0 ? '⁻' : ''}{String(Math.abs(e)).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('')}</text></g>)}
      {items.map(([n, e, , row]) => {
        const y = 80 - row * 22;
        return <g key={n}><line x1={sx(e)} y1={y + 4} x2={sx(e)} y2={92} style={{ stroke: 'var(--muted)', strokeDasharray: '2 2' }} /><circle cx={sx(e)} cy={92} r={3.5} style={{ fill: 'var(--ink)' }} /><text x={sx(e)} y={y} text-anchor="middle" style={T}>{n}</text></g>;
      })}
      <text x={x0} y={170} style={Tm}>resistivity ρ in Ω·m (logarithmic: each tick is a factor of 100)</text>
      <text x={x0} y={190} style={Tm}>Insulator values vary widely with grade, temperature and moisture; typical orders of magnitude only.</text>
    </Svg>
  );
}

/** A conductor of length L and cross-section A; strips in parallel and segments in series. */
export function WireGeometry() {
  return (
    <Svg w={560} h={200} label="A cylindrical conductor of length L and circular cross-section A with diameter d. Below: doubling the length puts two equal pieces in series, doubling the resistance; doubling the area puts two equal pieces in parallel, halving it.">
      <ellipse cx={80} cy={60} rx={14} ry={28} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <line x1={80} y1={32} x2={420} y2={32} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} /><line x1={80} y1={88} x2={420} y2={88} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <path d="M420,32 A14,28 0 0 1 420,88" style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <text x={70} y={64} style={Tb}>A</text>
      <line x1={80} y1={104} x2={420} y2={104} style={{ stroke: 'var(--accent)', strokeWidth: 1.5 }} /><text x={240} y={120} text-anchor="middle" style={{ ...Tb, fill: 'var(--accent)' }}>L</text>
      <line x1={40} y1={32} x2={40} y2={88} style={{ stroke: 'var(--accent)', strokeWidth: 1.5 }} /><text x={20} y={64} style={{ ...Tb, fill: 'var(--accent)' }}>d</text>
      <text x={440} y={50} style={T}>R = ρL / A</text><text x={440} y={70} style={Tm}>A = πd² / 4</text>
      <text x={20} y={150} style={T}>2 × L → two equal pieces in series → 2 × R</text>
      <text x={20} y={172} style={T}>2 × A → two equal pieces side by side (parallel) → R / 2</text>
      <text x={20} y={192} style={Tm}>ρ is the material’s property; L and A are the shape.</text>
    </Svg>
  );
}
