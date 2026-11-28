import type { ComponentChildren } from 'preact';

/**
 * Programmatic SVG plot: one linear scale per axis, ticks at "nice" values,
 * axis labels with units, optional grid. Every mark is placed with the same
 * scale, so labels always name values the chart actually reaches.
 */

export interface Axis { min: number; max: number; label: string; ticks?: number[]; tickFormat?: (v: number) => string }
export interface Series { points: [number, number][]; color?: string; width?: number; dash?: string; label?: string }
export interface Area { points: [number, number][]; color?: string; opacity?: number; pattern?: boolean }
export interface Marker { x: number; y: number; label?: string; color?: string; r?: number; anchor?: 'start' | 'middle' | 'end'; dy?: number }

export interface PlotProps {
  width?: number;
  height?: number;
  x: Axis;
  y: Axis;
  series?: Series[];
  areas?: Area[];
  markers?: Marker[];
  vlines?: { x: number; label?: string; dash?: string; color?: string }[];
  hlines?: { y: number; label?: string; dash?: string; color?: string }[];
  title: string;
  desc?: string;
  children?: (sx: (v: number) => number, sy: (v: number) => number) => ComponentChildren;
  legend?: { label: string; color: string; dash?: string }[];
}

export function niceTicks(min: number, max: number, count = 5): number[] {
  const span = max - min;
  if (span <= 0 || !Number.isFinite(span)) return [min];
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  const out: number[] = [];
  for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-6; v += step) out.push(Number(v.toFixed(10)));
  return out;
}

const fmt = (v: number) => {
  if (Math.abs(v) < 1e-12) return '0';
  const a = Math.abs(v);
  if (a >= 1e4 || a < 1e-2) return v.toExponential(0).replace('e+', 'e');
  return String(Number(v.toPrecision(4)));
};

export function Plot(p: PlotProps) {
  const W = p.width ?? 520, H = p.height ?? 300;
  const m = { l: 56, r: 18, t: 14, b: 44 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const sx = (v: number) => m.l + ((v - p.x.min) / (p.x.max - p.x.min)) * iw;
  const sy = (v: number) => m.t + ih - ((v - p.y.min) / (p.y.max - p.y.min)) * ih;
  const xt = p.x.ticks ?? niceTicks(p.x.min, p.x.max, 6);
  const yt = p.y.ticks ?? niceTicks(p.y.min, p.y.max, 5);
  const xf = p.x.tickFormat ?? fmt, yf = p.y.tickFormat ?? fmt;
  const clampY = (v: number) => Math.max(p.y.min - (p.y.max - p.y.min) * 0.02, Math.min(p.y.max + (p.y.max - p.y.min) * 0.02, v));
  const path = (pts: [number, number][]) => pts.filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b)).map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(1)},${sy(clampY(b)).toFixed(1)}`).join('');
  const x0 = p.y.min <= 0 && p.y.max >= 0 ? sy(0) : sy(p.y.min);
  const y0 = p.x.min <= 0 && p.x.max >= 0 ? sx(0) : sx(p.x.min);
  const id = `clip-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg class="plot" viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={p.title}>
      <title>{p.title}</title>
      {p.desc && <desc>{p.desc}</desc>}
      <defs>
        <clipPath id={id}><rect x={m.l} y={m.t} width={iw} height={ih} /></clipPath>
        <pattern id={`${id}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" style={{ stroke: 'var(--accent)', strokeWidth: 2, opacity: 0.6 }} /></pattern>
      </defs>
      <g class="grid">
        {xt.map((t) => <line key={`gx${t}`} x1={sx(t)} x2={sx(t)} y1={m.t} y2={m.t + ih} />)}
        {yt.map((t) => <line key={`gy${t}`} y1={sy(t)} y2={sy(t)} x1={m.l} x2={m.l + iw} />)}
      </g>
      <g clip-path={`url(#${id})`}>
        {(p.areas ?? []).map((a, i) => (
          <path key={`a${i}`} d={path(a.points) + 'Z'} style={{ fill: a.pattern ? `url(#${id}-hatch)` : (a.color ?? 'var(--accent)'), fillOpacity: a.pattern ? 1 : (a.opacity ?? 0.25), stroke: 'none' }} />
        ))}
        {(p.vlines ?? []).map((v, i) => <line key={`v${i}`} x1={sx(v.x)} x2={sx(v.x)} y1={m.t} y2={m.t + ih} style={{ stroke: v.color ?? 'var(--muted)', strokeDasharray: v.dash ?? '4 4' }} />)}
        {(p.hlines ?? []).map((v, i) => <line key={`h${i}`} y1={sy(v.y)} y2={sy(v.y)} x1={m.l} x2={m.l + iw} style={{ stroke: v.color ?? 'var(--muted)', strokeDasharray: v.dash ?? '4 4' }} />)}
        {(p.series ?? []).map((s, i) => <path key={`s${i}`} d={path(s.points)} style={{ fill: 'none', stroke: s.color ?? 'var(--accent)', strokeWidth: s.width ?? 2.2, strokeDasharray: s.dash }} />)}
        {p.children?.(sx, sy)}
      </g>
      <line class="axis" x1={m.l} x2={m.l + iw} y1={x0} y2={x0} />
      <line class="axis" x1={y0} x2={y0} y1={m.t} y2={m.t + ih} />
      {xt.map((t) => <g key={`tx${t}`}><line class="axis" x1={sx(t)} x2={sx(t)} y1={m.t + ih} y2={m.t + ih + 4} /><text x={sx(t)} y={m.t + ih + 16} text-anchor="middle">{xf(t)}</text></g>)}
      {yt.map((t) => <g key={`ty${t}`}><line class="axis" x1={m.l - 4} x2={m.l} y1={sy(t)} y2={sy(t)} /><text x={m.l - 7} y={sy(t) + 4} text-anchor="end">{yf(t)}</text></g>)}
      <text x={m.l + iw / 2} y={H - 6} text-anchor="middle" style={{ fontWeight: 600 }}>{p.x.label}</text>
      <text x={14} y={m.t + ih / 2} text-anchor="middle" transform={`rotate(-90 14 ${m.t + ih / 2})`} style={{ fontWeight: 600 }}>{p.y.label}</text>
      {(p.vlines ?? []).filter((v) => v.label).map((v, i) => <text key={`vl${i}`} x={sx(v.x) + 4} y={m.t + 12} class="muted-text">{v.label}</text>)}
      {(p.hlines ?? []).filter((v) => v.label).map((v, i) => <text key={`hl${i}`} x={m.l + iw - 4} y={sy(v.y) - 5} text-anchor="end" class="muted-text">{v.label}</text>)}
      {(p.markers ?? []).map((mk, i) => (
        <g key={`m${i}`}>
          <circle cx={sx(mk.x)} cy={sy(mk.y)} r={mk.r ?? 4.5} style={{ fill: mk.color ?? 'var(--ink)', stroke: 'var(--surface)', strokeWidth: 1.5 }} />
          {mk.label && <text x={sx(mk.x) + (mk.anchor === 'end' ? -8 : 8)} y={sy(mk.y) + (mk.dy ?? -8)} text-anchor={mk.anchor ?? 'start'}>{mk.label}</text>}
        </g>
      ))}
      {p.legend && (
        <g transform={`translate(${m.l + 8}, ${m.t + 8})`}>
          {p.legend.map((l, i) => (
            <g key={l.label} transform={`translate(0, ${i * 16})`}>
              <line x1={0} x2={22} y1={6} y2={6} style={{ stroke: l.color, strokeWidth: 2.5, strokeDasharray: l.dash }} />
              <text x={28} y={10}>{l.label}</text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export function sample(f: (x: number) => number, a: number, b: number, n = 200): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; pts.push([x, f(x)]); }
  return pts;
}
