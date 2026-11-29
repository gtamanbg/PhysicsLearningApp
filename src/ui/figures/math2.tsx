/* Figures for quadratics, exponentials/logarithms and differential equations. */
import { Plot, sample } from './Plot';
import { euler, exact, quadraticRoots, vertexX, type Ode } from '../../models/mathfn';

const f2 = (x: number) => Number(x.toFixed(2)).toString();

/** Parabola y = ax² + bx + c with its roots and vertex. */
export function Parabola({ a = 1, b = -5, c = 6, xmin, xmax }: { a?: number; b?: number; c?: number; xmin?: number; xmax?: number }) {
  const { roots, D } = quadraticRoots(a, b, c);
  const xv = vertexX(a, b), yv = a * xv * xv + b * xv + c;
  const lo = xmin ?? Math.floor(Math.min(xv - 3, ...roots) - 1), hi = xmax ?? Math.ceil(Math.max(xv + 3, ...roots) + 1);
  const f = (x: number) => a * x * x + b * x + c;
  const ys = sample(f, lo, hi, 200).map((p) => p[1]);
  const ymin = Math.min(0, ...ys), ymax = Math.max(0, ...ys);
  const pad = (ymax - ymin) * 0.08 || 1;
  return (
    <Plot title={`y = ${a}x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}: discriminant ${f2(D)}; ${roots.length === 2 ? `roots x = ${f2(roots[0])} and x = ${f2(roots[1])}` : roots.length === 1 ? `one (repeated) root x = ${f2(roots[0])}` : 'no real roots'}; vertex at (${f2(xv)}, ${f2(yv)}).`}
      x={{ min: lo, max: hi, label: 'x' }} y={{ min: ymin - pad, max: ymax + pad, label: 'y' }}
      series={[{ points: sample(f, lo, hi, 300) }]}
      markers={[...roots.map((r) => ({ x: r, y: 0, label: `x = ${f2(r)}`, color: 'var(--el)', dy: -10 })), { x: xv, y: yv, label: `vertex (${f2(xv)}, ${f2(yv)})`, color: 'var(--muted)', dy: a > 0 ? 18 : -10 }]} />
  );
}

/** Exponential decay with time constant τ and half-life marked. */
export function ExpDecayFig({ tau = 10, y0 = 100 }: { tau?: number; y0?: number }) {
  const half = tau * Math.LN2;
  return (
    <Plot title={`y = ${y0} e^(−t/${tau}): falls to 37 % after one time constant (${tau}) and to half after the half-life ${f2(half)} = τ ln 2; to a quarter after two half-lives.`}
      x={{ min: 0, max: 5 * tau, label: 't' }} y={{ min: 0, max: y0 * 1.08, label: 'y' }}
      series={[{ points: sample((t) => y0 * Math.exp(-t / tau), 0, 5 * tau, 300) }]}
      markers={[{ x: tau, y: y0 / Math.E, label: `τ: ${f2(y0 / Math.E)}`, color: 'var(--accent)' }, { x: half, y: y0 / 2, label: `half-life: ${y0 / 2}`, color: 'var(--el)', dy: -12 }, { x: 2 * half, y: y0 / 4, label: `2 half-lives: ${y0 / 4}`, color: 'var(--el)' }]}
      hlines={[{ y: y0 / 2, dash: '3 4' }]} />
  );
}

/** Exact solution against Euler’s method with step h. */
export function EulerFig({ kind = 'decay', h = 0.5, T = 5, y0 = 10, k = 0.5, Y = 10 }: { kind?: Ode; h?: number; T?: number; y0?: number; k?: number; Y?: number }) {
  const pts = euler(kind, h, T, { y0, k, Y });
  const ex = (t: number) => exact(kind, t, { y0, k, Y });
  const all = [...pts.map((p) => p[1]), ...sample(ex, 0, T, 100).map((p) => p[1])];
  const lo = Math.min(0, ...all), hi = Math.max(...all);
  const pad = (hi - lo) * 0.08 || 1;
  return (
    <Plot title={`Exact solution and Euler’s method with step h = ${h}: at t = ${T} exact ${f2(ex(T))}, Euler ${f2(pts[pts.length - 1][1])}.`}
      x={{ min: 0, max: T, label: 't' }} y={{ min: lo - pad, max: hi + pad, label: kind === 'oscillator' ? 'x' : 'y' }}
      series={[{ points: sample(ex, 0, T, 300), width: 2.5 }, { points: pts, color: 'var(--el)', dash: '6 4' }]}
      markers={pts.length <= 41 ? pts.map(([x, y]) => ({ x, y, r: 3, color: 'var(--el)' })) : []}
      legend={[{ label: 'exact solution', color: 'var(--accent)' }, { label: `Euler, h = ${h}`, color: 'var(--el)', dash: '6 4' }]} />
  );
}
