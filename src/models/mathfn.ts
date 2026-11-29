/** Quadratics, exponentials/logarithms and simple differential equations (with Euler’s method). */

export function quadraticRoots(a: number, b: number, c: number) {
  if (a === 0) throw new RangeError('not a quadratic (a = 0)');
  const D = b * b - 4 * a * c;
  if (D < 0) return { D, roots: [] as number[] };
  if (D === 0) return { D, roots: [-b / (2 * a)] };
  const s = Math.sqrt(D);
  const r = [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((x, y) => x - y);
  return { D, roots: r };
}
export const vertexX = (a: number, b: number) => -b / (2 * a);

export const expDecay = (y0: number, k: number, t: number) => y0 * Math.exp(-k * t);
export const halfLifeFromK = (k: number) => Math.LN2 / k;
export const kFromHalfLife = (T: number) => Math.LN2 / T;
/** Time for y0 e^(−kt) to fall to y. */
export const timeToReach = (y0: number, y: number, k: number) => Math.log(y0 / y) / k;
/** Decibels for a power ratio. */
export const decibels = (ratio: number) => 10 * Math.log10(ratio);

export type Ode = 'decay' | 'approach' | 'oscillator';

/** Exact solutions: decay y' = −ky; approach y' = (Y − y)/τ; oscillator x'' = −ω²x with x(0)=A, v(0)=0. */
export function exact(kind: Ode, t: number, p: { y0: number; k: number; Y?: number }) {
  if (kind === 'decay') return p.y0 * Math.exp(-p.k * t);
  if (kind === 'approach') { const Y = p.Y ?? 0; return Y + (p.y0 - Y) * Math.exp(-p.k * t); }
  return p.y0 * Math.cos(p.k * t);
}

/** Euler’s method with step h up to time T; for the oscillator, explicit Euler on (x, v). */
export function euler(kind: Ode, h: number, T: number, p: { y0: number; k: number; Y?: number }) {
  const n = Math.round(T / h);
  const pts: [number, number][] = [[0, p.y0]];
  let y = p.y0, v = 0;
  for (let i = 1; i <= n; i++) {
    if (kind === 'decay') y = y + h * (-p.k * y);
    else if (kind === 'approach') y = y + h * (((p.Y ?? 0) - y) * p.k);
    else { const a = -p.k * p.k * y; const yn = y + h * v; v = v + h * a; y = yn; }
    pts.push([i * h, y]);
  }
  return pts;
}
