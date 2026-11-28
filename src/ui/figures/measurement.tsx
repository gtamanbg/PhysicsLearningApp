/* Diagrams for measurement and numbers. All geometry is computed, not drawn by hand. */

const ink = { stroke: 'var(--ink)' };
const fillInk = { fill: 'var(--ink)' };
const muted = { fill: 'var(--muted)' };

export function PrefixLadder({ highlight = [] as string[] }: { highlight?: string[] }) {
  const rungs = [
    { p: 'T', name: 'tera', e: 12, ex: '1 TWh ≈ a 1 GW power station running ~6 weeks' },
    { p: 'G', name: 'giga', e: 9, ex: '1 GW ≈ one large power-station unit' },
    { p: 'M', name: 'mega', e: 6, ex: '1 MJ = 1 000 000 J' },
    { p: 'k', name: 'kilo', e: 3, ex: '1 kW = 1000 W' },
    { p: '', name: '(unit)', e: 0, ex: '1 W, 1 A, 1 m' },
    { p: 'm', name: 'milli', e: -3, ex: '1 mA = 0.001 A' },
    { p: 'µ', name: 'micro', e: -6, ex: '1 µm = 0.000 001 m' },
    { p: 'n', name: 'nano', e: -9, ex: '1 ns = 10⁻⁹ s' },
    { p: 'p', name: 'pico', e: -12, ex: '1 pF = 10⁻¹² F' },
  ];
  const W = 560, rowH = 38, top = 40, H = top + rungs.length * rowH;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Prefix ladder from tera to pico">
      <line x1={70} x2={70} y1={top} y2={top + (rungs.length - 1) * rowH} style={{ ...ink, strokeWidth: 2 }} />
      <path d={`M70,${top - 12} l-6,12 h12 z`} style={fillInk} />
      <text x={84} y={14} style={{ ...muted, fontSize: '11px' }}>↑ larger unit → smaller number in front</text>
      {rungs.map((r, i) => {
        const y = top + i * rowH;
        const hl = highlight.includes(r.p);
        return (
          <g key={r.name}>
            <line x1={60} x2={80} y1={y} y2={y} style={{ ...ink, strokeWidth: 2 }} />
            <text x={50} y={y + 5} text-anchor="end" style={{ ...fillInk, fontSize: '13px', fontFamily: 'var(--font-mono)' }}>10{sup(r.e)}</text>
            <rect x={92} y={y - 13} width={150} height={26} rx={4} style={{ fill: hl ? 'var(--accent-weak)' : 'var(--surface-2)', stroke: hl ? 'var(--accent)' : 'var(--line)' }} />
            <text x={104} y={y + 5} style={{ ...fillInk, fontSize: '14px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{r.p || '—'}</text>
            <text x={134} y={y + 5} style={{ ...fillInk, fontSize: '13px' }}>{r.name}</text>
            <text x={256} y={y + 5} style={{ ...muted, fontSize: '12px' }}>{r.ex}</text>
            {i < rungs.length - 1 && <text x={66} y={y + rowH / 2 + 4} text-anchor="end" style={{ ...muted, fontSize: '10px' }}>×1000</text>}
          </g>
        );
      })}
    </svg>
  );
}

function sup(e: number): string {
  const m: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(e).split('').map((c) => m[c] ?? c).join('');
}

/** Ruler scale from floor(value) to floor(value)+1 cm with mm ticks, strip ending at `value`. */
export function RulerReading({ value = 7.35 }: { value?: number }) {
  const start = Math.floor(value), W = 560, H = 120, l = 30, r = 30;
  const sx = (cm: number) => l + ((cm - start) / 1) * (W - l - r);
  const ticks = Array.from({ length: 11 }, (_, i) => start + i / 10);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`Ruler from ${start} to ${start + 1} cm with a strip ending near ${value} cm`}>
      <rect x={l - 10} y={50} width={W - l - r + 20} height={56} rx={4} style={{ fill: 'var(--surface-2)', stroke: 'var(--line)' }} />
      <rect x={0} y={20} width={sx(value)} height={22} style={{ fill: 'var(--accent)', opacity: 0.55 }} />
      <line x1={sx(value)} x2={sx(value)} y1={16} y2={50} style={{ stroke: 'var(--accent)', strokeWidth: 2 }} />
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={sx(t)} x2={sx(t)} y1={50} y2={i % 10 === 0 ? 80 : i % 5 === 0 ? 72 : 64} style={{ ...ink, strokeWidth: i % 5 === 0 ? 1.6 : 1 }} />
          {i % 10 === 0 && <text x={sx(t)} y={96} text-anchor="middle" style={{ ...fillInk, fontSize: '13px', fontFamily: 'var(--font-mono)' }}>{t.toFixed(0)} cm</text>}
          {i % 10 !== 0 && <text x={sx(t)} y={96} text-anchor="middle" style={{ ...muted, fontSize: '10px', fontFamily: 'var(--font-mono)' }}>{t.toFixed(1)}</text>}
        </g>
      ))}
      <text x={W - r} y={14} text-anchor="end" style={{ ...muted, fontSize: '11px' }}>1 small division = 1 mm</text>
    </svg>
  );
}

export function PowersScale() {
  const items = [
    { e: -9, t: 'small molecule' }, { e: -6, t: 'bacterium' }, { e: -4, t: 'hair thickness' }, { e: -3, t: '1 mm' },
    { e: 0, t: 'a stride' }, { e: 3, t: '1 km' }, { e: 6, t: '1000 km' },
  ];
  const W = 600, H = 130, l = 30, r = 30, min = -9, max = 6;
  const sx = (e: number) => l + ((e - min) / (max - min)) * (W - l - r);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Logarithmic scale of lengths from 10^-9 m to 10^6 m">
      <line x1={l} x2={W - r} y1={60} y2={60} style={{ ...ink, strokeWidth: 2 }} />
      {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((e) => (
        <g key={e}>
          <line x1={sx(e)} x2={sx(e)} y1={55} y2={65} style={ink} />
          {e % 3 === 0 && <text x={sx(e)} y={82} text-anchor="middle" style={{ ...fillInk, fontSize: '12px', fontFamily: 'var(--font-mono)' }}>10{sup(e)} m</text>}
        </g>
      ))}
      {items.map((it, i) => (
        <g key={it.t}>
          <circle cx={sx(it.e)} cy={60} r={4} style={{ fill: 'var(--accent)' }} />
          <text x={sx(it.e)} y={i % 2 ? 44 : 30} text-anchor={i === 0 ? 'start' : i === items.length - 1 ? 'end' : 'middle'} style={{ ...fillInk, fontSize: '11px' }}>{it.t}</text>
        </g>
      ))}
      <text x={W / 2} y={112} text-anchor="middle" style={{ ...muted, fontSize: '11px' }}>each tick is ×10 — equal steps are equal ratios</text>
    </svg>
  );
}

export function AreaScale() {
  const S = 220, o = 40, n = 10, c = S / n;
  return (
    <svg viewBox={`0 0 ${S + 2 * o + 160} ${S + 2 * o}`} width={S + 2 * o + 160} height={S + 2 * o} role="img" aria-label="One square centimetre divided into 100 square millimetres">
      {Array.from({ length: n + 1 }, (_, i) => (
        <g key={i}>
          <line x1={o + i * c} x2={o + i * c} y1={o} y2={o + S} style={{ stroke: 'var(--muted)', strokeWidth: i % n === 0 ? 2 : 0.7 }} />
          <line y1={o + i * c} y2={o + i * c} x1={o} x2={o + S} style={{ stroke: 'var(--muted)', strokeWidth: i % n === 0 ? 2 : 0.7 }} />
        </g>
      ))}
      <rect x={o} y={o} width={c} height={c} style={{ fill: 'var(--accent)', opacity: 0.5 }} />
      <text x={o + S / 2} y={o - 10} text-anchor="middle" style={{ ...fillInk, fontSize: '13px' }}>1 cm = 10 mm</text>
      <text x={o - 10} y={o + S / 2} text-anchor="middle" transform={`rotate(-90 ${o - 10} ${o + S / 2})`} style={{ ...fillInk, fontSize: '13px' }}>1 cm = 10 mm</text>
      <text x={o + S + 16} y={o + 20} style={{ ...fillInk, fontSize: '13px' }}>shaded: 1 mm²</text>
      <text x={o + S + 16} y={o + 44} style={{ ...fillInk, fontSize: '13px' }}>whole: 1 cm²</text>
      <text x={o + S + 16} y={o + 68} style={{ ...fillInk, fontSize: '13px', fontWeight: 700 }}>= 10 × 10 = 100 mm²</text>
      <text x={o + S + 16} y={o + 110} style={{ ...muted, fontSize: '12px' }}>so 1 mm² = 10⁻² cm²</text>
      <text x={o + S + 16} y={o + 130} style={{ ...muted, fontSize: '12px' }}>and 1 mm² = 10⁻⁶ m²</text>
    </svg>
  );
}
