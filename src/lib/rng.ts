/** Deterministic PRNG (mulberry32) so parameterised exercises are reproducible from a seed. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

import type { ParamSpec } from '../content/types';

/** Draw parameter values on their step grid from a seed. */
export function drawParams(params: Record<string, ParamSpec>, seed: number): Record<string, number> {
  const r = mulberry32(seed);
  const out: Record<string, number> = {};
  for (const k of Object.keys(params).sort()) {
    const { min, max, step } = params[k];
    const n = Math.floor((max - min) / step + 1e-9) + 1;
    const i = Math.min(n - 1, Math.floor(r() * n));
    out[k] = roundTo(min + i * step, step);
  }
  return out;
}

export function roundTo(x: number, step: number): number {
  const dp = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  return Number((Math.round(x / step) * step).toFixed(Math.min(dp + 2, 12)));
}

export function newSeed(): number {
  return Math.floor(Math.random() * 2 ** 31);
}
