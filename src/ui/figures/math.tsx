/* Mathematics figures. Geometry is computed from parameters; labels name values the drawing shows. */
import { Plot, sample } from './Plot';

const T = { fill: 'var(--ink)', fontSize: '13px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const S = { stroke: 'var(--ink)', strokeWidth: 2, fill: 'none' } as const;

function Arrow({ x1, y1, x2, y2, color = 'var(--accent)', w = 2.5 }: { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 10;
  const p1 = [x2 - L * Math.cos(a - 0.4), y2 - L * Math.sin(a - 0.4)], p2 = [x2 - L * Math.cos(a + 0.4), y2 - L * Math.sin(a + 0.4)];
  return <g><line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: color, strokeWidth: w }} /><path d={`M${x2},${y2} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]} Z`} style={{ fill: color }} /></g>;
}
export { Arrow };

/** Number line with a jump: start + step = end. */
export function NumberLine({ start = 3, step = -7, min = -6, max = 6 }: { start?: number; step?: number; min?: number; max?: number }) {
  const W = 560, H = 110, l = 30, r = 30;
  const sx = (v: number) => l + ((v - min) / (max - min)) * (W - l - r);
  const end = start + step;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`Number line from ${min} to ${max}: starting at ${start}, a step of ${step} lands on ${end}`}>
      <line x1={l - 10} x2={W - r + 10} y1={70} y2={70} style={S} />
      {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((v) => (
        <g key={v}><line x1={sx(v)} x2={sx(v)} y1={64} y2={76} style={{ ...S, strokeWidth: v === 0 ? 2.5 : 1.2 }} /><text x={sx(v)} y={94} text-anchor="middle" style={{ ...T, fontWeight: v === 0 ? 700 : 400 }}>{v < 0 ? `−${-v}` : v}</text></g>
      ))}
      <path d={`M${sx(start)},62 Q${(sx(start) + sx(end)) / 2},${10} ${sx(end)},62`} style={{ stroke: 'var(--accent)', strokeWidth: 2.5, fill: 'none' }} />
      <circle cx={sx(start)} cy={70} r={5} style={{ fill: 'var(--ink)' }} /><circle cx={sx(end)} cy={70} r={6} style={{ fill: 'var(--accent)' }} />
      <text x={(sx(start) + sx(end)) / 2} y={24} text-anchor="middle" style={{ ...T, fill: 'var(--accent)' }}>{step < 0 ? `−${-step}: ${-step} steps left` : `+${step}: ${step} steps right`}</text>
      <text x={W - r} y={52} text-anchor="end" style={Tm}>positive →</text><text x={l} y={52} style={Tm}>← negative</text>
    </svg>
  );
}

/** Fraction bars comparing a/b and c/d. */
export function FractionBars({ fractions = [[1, 2], [3, 4], [3, 8]] as [number, number][] }: { fractions?: [number, number][] }) {
  const W = 520, rowH = 44, l = 70, bw = 400, H = fractions.length * rowH + 30;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`Bars showing the fractions ${fractions.map(([a, b]) => `${a}/${b}`).join(', ')} of the same whole`}>
      {fractions.map(([a, b], i) => (
        <g key={i}>
          <text x={l - 12} y={i * rowH + 30} text-anchor="end" style={{ ...T, fontWeight: 700 }}>{a}/{b}</text>
          {Array.from({ length: b }, (_, k) => <rect key={k} x={l + (k * bw) / b} y={i * rowH + 12} width={bw / b} height={26} style={{ fill: k < a ? 'var(--accent)' : 'var(--surface-2)', fillOpacity: k < a ? 0.55 : 1, stroke: 'var(--ink)', strokeWidth: 1 }} />)}
          <text x={l + bw + 8} y={i * rowH + 30} style={Tm}>= {(a / b).toString().slice(0, 5)}</text>
        </g>
      ))}
      <text x={l + bw / 2} y={H - 4} text-anchor="middle" style={Tm}>each bar is the same whole; shaded part = the fraction</text>
    </svg>
  );
}

/** Balance picture of an equation: doing the same to both sides keeps balance. */
export function BalanceFig({ left = '3x + 2', right = '14', step = 'subtract 2 from both sides' }: { left?: string; right?: string; step?: string }) {
  return (
    <svg viewBox="0 0 520 190" width={520} height={190} role="img" aria-label={`A balanced scale with ${left} on the left pan and ${right} on the right pan; the operation "${step}" is applied to both pans`}>
      <path d="M260,170 L240,190 L280,190 Z" style={{ fill: 'var(--muted)' }} />
      <line x1={260} y1={170} x2={260} y2={70} style={{ ...S, strokeWidth: 3 }} />
      <line x1={90} y1={70} x2={430} y2={70} style={{ ...S, strokeWidth: 3 }} />
      <line x1={110} y1={70} x2={110} y2={110} style={S} /><line x1={410} y1={70} x2={410} y2={110} style={S} />
      <path d="M50,110 h120 l-15,22 h-90 z" style={{ fill: 'var(--accent-weak)', stroke: 'var(--accent)', strokeWidth: 2 }} />
      <path d="M350,110 h120 l-15,22 h-90 z" style={{ fill: 'var(--accent-weak)', stroke: 'var(--accent)', strokeWidth: 2 }} />
      <text x={110} y={127} text-anchor="middle" style={{ ...T, fontSize: '15px', fontFamily: 'var(--font-mono)' }}>{left}</text>
      <text x={410} y={127} text-anchor="middle" style={{ ...T, fontSize: '15px', fontFamily: 'var(--font-mono)' }}>{right}</text>
      <text x={260} y={30} text-anchor="middle" style={T}>{step}</text>
      <text x={260} y={50} text-anchor="middle" style={Tm}>whatever you do to one pan, do to the other</text>
    </svg>
  );
}

/** Line through two points with its rise/run triangle. */
export function SlopeTriangle({ x1 = 1, y1 = 2, x2 = 5, y2 = 10, xLabel = 'x', yLabel = 'y' }: { x1?: number; y1?: number; x2?: number; y2?: number; xLabel?: string; yLabel?: string }) {
  const m = (y2 - y1) / (x2 - x1), c = y1 - m * x1;
  const xmax = Math.max(6, x2 + 1), ymax = Math.max(12, m * xmax + c + 1);
  return (
    <Plot title={`Straight line through (${x1}, ${y1}) and (${x2}, ${y2}); rise ${y2 - y1}, run ${x2 - x1}, slope ${m}`} x={{ min: 0, max: xmax, label: xLabel }} y={{ min: 0, max: ymax, label: yLabel }}
      series={[{ points: sample((x) => m * x + c, 0, xmax, 2) }]}
      markers={[{ x: x1, y: y1, label: `(${x1}, ${y1})`, anchor: 'end', dy: 16 }, { x: x2, y: y2, label: `(${x2}, ${y2})`, anchor: 'end', dy: -8 }]}>
      {(sx, sy) => (
        <g>
          <line x1={sx(x1)} y1={sy(y1)} x2={sx(x2)} y2={sy(y1)} style={{ stroke: 'var(--hs)', strokeWidth: 2, strokeDasharray: '5 4' }} />
          <line x1={sx(x2)} y1={sy(y1)} x2={sx(x2)} y2={sy(y2)} style={{ stroke: 'var(--el)', strokeWidth: 2, strokeDasharray: '5 4' }} />
          <text x={(sx(x1) + sx(x2)) / 2} y={sy(y1) + 16} text-anchor="middle" style={{ ...T, fill: 'var(--hs)' }}>run Δx = {x2 - x1}</text>
          <text x={sx(x2) + 6} y={(sy(y1) + sy(y2)) / 2} style={{ ...T, fill: 'var(--el)' }}>rise Δy = {y2 - y1}</text>
          <text x={sx(x1) + 4} y={sy(y2) - 4} style={{ ...T, fontWeight: 700 }}>slope = {y2 - y1}/{x2 - x1} = {m}</text>
        </g>
      )}
    </Plot>
  );
}

/** Rectangle, triangle, circle and cylinder (wire) with their measurements. */
export function GeometryShapes() {
  return (
    <svg viewBox="0 0 620 200" width={620} height={200} role="img" aria-label="Four shapes: a rectangle of length l and width w with area l times w; a triangle of base b and height h with area one half b h; a circle of radius r with area pi r squared; and a wire as a cylinder of length L with circular cross-section of diameter d, volume equal to cross-section area times L.">
      <rect x={30} y={50} width={100} height={70} style={{ ...S, fill: 'var(--accent-weak)' }} />
      <text x={80} y={140} text-anchor="middle" style={T}>l</text><text x={22} y={90} text-anchor="end" style={T}>w</text>
      <text x={80} y={175} text-anchor="middle" style={{ ...T, fontFamily: 'var(--font-mono)' }}>A = l·w</text>
      <path d="M160,120 L270,120 L230,50 Z" style={{ ...S, fill: 'var(--accent-weak)' }} />
      <line x1={230} y1={50} x2={230} y2={120} style={{ ...S, strokeDasharray: '4 3', strokeWidth: 1.5 }} />
      <text x={215} y={140} text-anchor="middle" style={T}>b</text><text x={236} y={92} style={T}>h</text>
      <text x={215} y={175} text-anchor="middle" style={{ ...T, fontFamily: 'var(--font-mono)' }}>A = ½·b·h</text>
      <circle cx={345} cy={85} r={38} style={{ ...S, fill: 'var(--accent-weak)' }} />
      <line x1={345} y1={85} x2={383} y2={85} style={S} /><text x={362} y={80} style={T}>r</text>
      <text x={345} y={175} text-anchor="middle" style={{ ...T, fontFamily: 'var(--font-mono)' }}>A = π·r²</text>
      <ellipse cx={440} cy={85} rx={10} ry={22} style={{ ...S, fill: 'var(--accent-weak)' }} />
      <line x1={440} y1={63} x2={590} y2={63} style={S} /><line x1={440} y1={107} x2={590} y2={107} style={S} />
      <path d="M590,63 a10,22 0 0,1 0,44" style={S} />
      <text x={424} y={90} text-anchor="end" style={T}>d</text><text x={515} y={56} text-anchor="middle" style={T}>L</text>
      <text x={515} y={160} text-anchor="middle" style={{ ...T, fontFamily: 'var(--font-mono)' }}>A = π d²/4</text>
      <text x={515} y={178} text-anchor="middle" style={{ ...T, fontFamily: 'var(--font-mono)' }}>V = A·L</text>
    </svg>
  );
}

/** Right triangle with angle θ, sides labelled relative to θ. */
export function RightTriangle({ angle = 35, hyp = 10, showValues = true }: { angle?: number; hyp?: number; showValues?: boolean }) {
  const th = (angle * Math.PI) / 180, adj = hyp * Math.cos(th), opp = hyp * Math.sin(th);
  const k = 300 / hyp, ox = 60, oy = 200;
  const A = [ox, oy], B = [ox + adj * k, oy], C = [ox + adj * k, oy - opp * k];
  return (
    <svg viewBox="0 0 440 240" width={440} height={240} role="img" aria-label={`Right triangle with angle ${angle} degrees at the left corner. Hypotenuse ${hyp}, adjacent side ${adj.toFixed(2)}, opposite side ${opp.toFixed(2)}.`}>
      <path d={`M${A} L${B} L${C} Z`} style={{ ...S, fill: 'var(--accent-weak)' }} />
      <path d={`M${B[0] - 14},${B[1]} v-14 h14`} style={{ ...S, strokeWidth: 1.5 }} />
      <path d={`M${ox + 40},${oy} A40,40 0 0,0 ${ox + 40 * Math.cos(th)},${oy - 40 * Math.sin(th)}`} style={{ ...S, stroke: 'var(--accent)' }} />
      <text x={ox + 48} y={oy - 10} style={{ ...T, fill: 'var(--accent)', fontWeight: 700 }}>θ = {angle}°</text>
      <text x={(A[0] + B[0]) / 2} y={oy + 20} text-anchor="middle" style={T}>adjacent{showValues ? ` = ${adj.toFixed(2)}` : ''}</text>
      <text x={B[0] + 8} y={(B[1] + C[1]) / 2} style={T}>opposite{showValues ? ` = ${opp.toFixed(2)}` : ''}</text>
      <text x={(A[0] + C[0]) / 2 - 12} y={(A[1] + C[1]) / 2 - 10} text-anchor="end" style={T}>hypotenuse{showValues ? ` = ${hyp}` : ''}</text>
    </svg>
  );
}

/** Unit circle with angle θ, sin and cos as coordinates. */
export function UnitCircle({ angle = 50 }: { angle?: number }) {
  const th = (angle * Math.PI) / 180, R = 100, cx = 150, cy = 130;
  const px = cx + R * Math.cos(th), py = cy - R * Math.sin(th);
  return (
    <svg viewBox="0 0 330 260" width={330} height={260} role="img" aria-label={`Unit circle with a radius at ${angle} degrees; the point on the circle has x-coordinate cos θ = ${Math.cos(th).toFixed(2)} and y-coordinate sin θ = ${Math.sin(th).toFixed(2)}.`}>
      <line x1={30} x2={270} y1={cy} y2={cy} style={{ ...S, strokeWidth: 1 }} /><line x1={cx} x2={cx} y1={15} y2={245} style={{ ...S, strokeWidth: 1 }} />
      <circle cx={cx} cy={cy} r={R} style={{ ...S, strokeWidth: 1.5, stroke: 'var(--muted)' }} />
      <line x1={cx} y1={cy} x2={px} y2={py} style={{ ...S, stroke: 'var(--accent)', strokeWidth: 2.5 }} />
      <line x1={px} y1={py} x2={px} y2={cy} style={{ stroke: 'var(--el)', strokeWidth: 2.5 }} />
      <line x1={cx} y1={cy + 2} x2={px} y2={cy + 2} style={{ stroke: 'var(--hs)', strokeWidth: 2.5 }} />
      <circle cx={px} cy={py} r={5} style={{ fill: 'var(--ink)' }} />
      <path d={`M${cx + 28},${cy} A28,28 0 0,0 ${cx + 28 * Math.cos(th)},${cy - 28 * Math.sin(th)}`} style={{ ...S, stroke: 'var(--accent)' }} />
      <text x={cx + 32} y={cy - 8} style={{ ...T, fontSize: '12px' }}>θ</text>
      <text x={px + 10} y={(py + cy) / 2} style={{ ...T, fill: 'var(--el)' }}>sin θ = {Math.sin(th).toFixed(2)}</text>
      <text x={(cx + px) / 2} y={cy + 18} text-anchor="middle" style={{ ...T, fill: 'var(--hs)' }}>cos θ = {Math.cos(th).toFixed(2)}</text>
      <text x={cx + R + 4} y={cy - 4} style={Tm}>1</text>
    </svg>
  );
}

/** Vector with its x and y components. */
export function VectorComponentsFig({ mag = 50, angle = 30, unit = 'N', name = 'F' }: { mag?: number; angle?: number; unit?: string; name?: string }) {
  const th = (angle * Math.PI) / 180, k = 4, ox = 80, oy = 210;
  const ex = ox + mag * Math.cos(th) * k, ey = oy - mag * Math.sin(th) * k;
  return (
    <svg viewBox="0 0 350 240" width={350} height={240} role="img" aria-label={`Vector ${name} of ${mag} ${unit} at ${angle} degrees above the x-axis, with x-component ${(mag * Math.cos(th)).toFixed(1)} ${unit} and y-component ${(mag * Math.sin(th)).toFixed(1)} ${unit}.`}>
      <line x1={50} x2={340} y1={oy} y2={oy} style={{ ...S, strokeWidth: 1 }} /><line x1={ox} x2={ox} y1={10} y2={230} style={{ ...S, strokeWidth: 1 }} />
      <text x={335} y={oy - 6} text-anchor="end" style={Tm}>x</text><text x={ox + 6} y={20} style={Tm}>y</text>
      <line x1={ex} y1={ey} x2={ex} y2={oy} style={{ stroke: 'var(--muted)', strokeDasharray: '4 3' }} />
      <Arrow x1={ox} y1={oy} x2={ex} y2={oy} color="var(--hs)" />
      <Arrow x1={ox} y1={oy} x2={ox} y2={ey} color="var(--el)" />
      <Arrow x1={ox} y1={oy} x2={ex} y2={ey} color="var(--accent)" w={3} />
      <text x={(ox + ex) / 2} y={oy + 18} text-anchor="middle" style={{ ...T, fill: 'var(--hs)' }}>{name}x = {name} cos θ = {(mag * Math.cos(th)).toFixed(1)} {unit}</text>
      <text x={ox - 6} y={(oy + ey) / 2} text-anchor="end" style={{ ...T, fill: 'var(--el)' }} transform={`rotate(-90 ${ox - 6} ${(oy + ey) / 2})`}>{name}y = {(mag * Math.sin(th)).toFixed(1)} {unit}</text>
      <text x={(ox + ex) / 2 - 6} y={(oy + ey) / 2 - 8} text-anchor="end" style={{ ...T, fill: 'var(--accent)', fontWeight: 700 }}>{name} = {mag} {unit}</text>
      <text x={ox + 36} y={oy - 6} style={T}>θ = {angle}°</text>
    </svg>
  );
}

/** Annotated sine wave: amplitude, period, phase. */
export function SineAnnotated({ amp = 325, f = 50, unit = 'V', showRms = false }: { amp?: number; f?: number; unit?: string; showRms?: boolean }) {
  const T0 = 1 / f, tms = T0 * 1000;
  const rms = amp / Math.SQRT2;
  return (
    <Plot title={`Sine wave of amplitude ${amp} ${unit} and frequency ${f} Hz (period ${tms} ms)${showRms ? `; RMS value ${rms.toFixed(0)} ${unit} marked` : ''}`}
      x={{ min: 0, max: 2 * tms, label: 'time t (ms)' }} y={{ min: -amp * 1.25, max: amp * 1.25, label: `voltage (${unit})` }}
      series={[{ points: sample((t) => amp * Math.sin(2 * Math.PI * f * t / 1000), 0, 2 * tms, 300) }]}
      hlines={[{ y: amp, label: `peak +${amp} ${unit}` }, { y: -amp, label: `−${amp} ${unit}` }, ...(showRms ? [{ y: rms, label: `RMS ${rms.toFixed(0)} ${unit}`, color: 'var(--el)', dash: '8 4' }] : [])]}
      vlines={[{ x: tms, label: `one period T = 1/f = ${tms} ms` }]} />
  );
}

/** Curve with secant and tangent at a point. */
export function SecantTangent({ x0 = 1, h = 1.5 }: { x0?: number; h?: number }) {
  const f = (x: number) => 0.5 * x * x, df = (x: number) => x;
  const ms = (f(x0 + h) - f(x0)) / h;
  return (
    <Plot title={`Curve y = x²/2 with a secant from x=${x0} to x=${x0 + h} (slope ${ms.toFixed(2)}) and the tangent at x=${x0} (slope ${df(x0)})`} x={{ min: 0, max: 4, label: 'x' }} y={{ min: 0, max: 8, label: 'y' }}
      series={[{ points: sample(f, 0, 4) }, { points: sample((x) => f(x0) + ms * (x - x0), 0, 4, 2), color: 'var(--el)', dash: '6 4' }, { points: sample((x) => f(x0) + df(x0) * (x - x0), 0, 4, 2), color: 'var(--hs)' }]}
      markers={[{ x: x0, y: f(x0), label: 'P' }, { x: x0 + h, y: f(x0 + h), label: 'Q', color: 'var(--el)' }]}
      legend={[{ label: 'y = x²/2', color: 'var(--accent)' }, { label: `secant PQ, slope ${ms.toFixed(2)}`, color: 'var(--el)', dash: '6 4' }, { label: `tangent at P, slope ${df(x0)}`, color: 'var(--hs)' }]} />
  );
}

/** Riemann sum: rectangles under a curve. */
export function RiemannFig({ n = 6 }: { n?: number }) {
  const f = (x: number) => 1 + 0.5 * x, a = 0, b = 4, hw = (b - a) / n;
  const rects: [number, number][][] = Array.from({ length: n }, (_, i) => { const x = a + i * hw, y = f(x + hw / 2); return [[x, 0], [x, y], [x + hw, y], [x + hw, 0]]; });
  const sum = rects.reduce((s, r) => s + r[1][1] * hw, 0);
  return (
    <Plot title={`Area under v(t) = 1 + 0.5t from 0 to 4 approximated by ${n} rectangles: ${sum.toFixed(2)}`} x={{ min: 0, max: 4.5, label: 'time t (s)' }} y={{ min: 0, max: 3.5, label: 'velocity v (m/s)' }}
      areas={rects.map((r) => ({ points: r, opacity: 0.3 }))} series={[{ points: sample(f, 0, 4.5) }, ...rects.map((r) => ({ points: r, color: 'var(--ink)', width: 1 }))]}>
      {(sx, sy) => <text x={sx(0.1)} y={sy(3.25)} style={{ ...T, fontWeight: 700 }}>sum of {n} strip areas = {sum.toFixed(2)} m</text>}
    </Plot>
  );
}

/** y = kx and y = k/x side by side. */
export function ProportionGraphs() {
  return (
    <svg viewBox="0 0 620 300" width={620} height={300} role="img" aria-label="Left: a straight line through the origin, y = 2x, showing direct proportion. Right: a hyperbola y = 12/x, showing inverse proportion; doubling x halves y.">
      <g transform="translate(0,0)"><Plot width={310} height={300} title="Direct proportion y = 2x" x={{ min: 0, max: 6, label: 'x' }} y={{ min: 0, max: 12, label: 'y' }} series={[{ points: sample((x) => 2 * x, 0, 6, 2) }]} markers={[{ x: 2, y: 4, label: '(2, 4)' }, { x: 4, y: 8, label: '(4, 8)' }]} /></g>
      <g transform="translate(310,0)"><Plot width={310} height={300} title="Inverse proportion y = 12/x" x={{ min: 0, max: 12, label: 'x' }} y={{ min: 0, max: 12, label: 'y' }} series={[{ points: sample((x) => 12 / x, 1, 12) , color: 'var(--el)' }]} markers={[{ x: 2, y: 6, label: '(2, 6)' }, { x: 4, y: 3, label: '(4, 3)' }]} /></g>
    </svg>
  );
}

/** Two straight lines and their intersection: the solution of a 2×2 linear system. */
export function TwoLines({ a1 = 1, b1 = 1, c1 = 5, a2 = 2, b2 = -1, c2 = 1 }: { a1?: number; b1?: number; c1?: number; a2?: number; b2?: number; c2?: number }) {
  // lines a x + b y = c, drawn as y = (c − a x)/b
  const det = a1 * b2 - a2 * b1;
  const x = (c1 * b2 - c2 * b1) / det, y = (a1 * c2 - a2 * c1) / det;
  const f1 = (t: number) => (c1 - a1 * t) / b1, f2 = (t: number) => (c2 - a2 * t) / b2;
  const lab = (a: number, b: number, c: number) => `${a === 1 ? '' : a}x ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${c}`;
  return (
    <Plot title={`Lines ${lab(a1, b1, c1)} and ${lab(a2, b2, c2)} cross at (${x}, ${y})`} x={{ min: -1, max: 6, label: 'x' }} y={{ min: -2, max: 7, label: 'y' }}
      series={[{ points: sample(f1, -1, 6, 2) }, { points: sample(f2, -1, 6, 2), color: 'var(--el)', dash: '7 4' }]}
      markers={[{ x, y, label: `solution (${x}, ${y})`, color: 'var(--ink)', dy: -10 }]}
      legend={[{ label: lab(a1, b1, c1), color: 'var(--accent)' }, { label: lab(a2, b2, c2), color: 'var(--el)', dash: '7 4' }]} />
  );
}
