import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { Plot, sample } from '../figures/Plot';
import { riemann } from '../../models/physics';

const FUNCS = {
  square: { label: 'x(t) = t² (position, m)', f: (x: number) => x * x, df: (x: number) => 2 * x, dom: [0, 4] as [number, number], x: 't (s)', y: 'x (m)' },
  cubic: { label: 'y = x³ / 3', f: (x: number) => (x ** 3) / 3, df: (x: number) => x * x, dom: [-2, 2.5] as [number, number], x: 'x', y: 'y' },
  sine: { label: 'y = sin x (x in radians)', f: Math.sin, df: Math.cos, dom: [0, 2 * Math.PI] as [number, number], x: 'x (rad)', y: 'y' },
  braking: { label: 'x(t) = 20t − 2t² (braking car, m)', f: (t: number) => 20 * t - 2 * t * t, df: (t: number) => 20 - 4 * t, dom: [0, 5] as [number, number], x: 't (s)', y: 'x (m)' },
};
type FK = keyof typeof FUNCS;

export function TangentLab({ fn = 'square' as FK }: { fn?: FK }) {
  const [k, setK] = useState<FK>(fn);
  const F = FUNCS[k];
  const [x0, setX0] = useState(1);
  const [hExp, setHExp] = useState(0); // h = 10^hExp, from 1 down to 0.001
  const [revealed, setRevealed] = useState(false);
  const h = Math.pow(10, hExp);
  const reset = () => { setK(fn); setX0(1); setHExp(0); setRevealed(false); };
  const clampX = Math.min(F.dom[1] - 0.05, Math.max(F.dom[0], x0));
  const ms = (F.f(clampX + h) - F.f(clampX)) / h;
  const ys = sample(F.f, F.dom[0], F.dom[1], 200).map((p) => p[1]);
  const ymin = Math.min(...ys), ymax = Math.max(...ys), pad = (ymax - ymin) * 0.15 + 0.1;
  const rows = [1, 0.1, 0.01, 0.001].map((hh) => [hh, (F.f(clampX + hh) - F.f(clampX)) / hh]);
  return (
    <Lab title="From average rate to instantaneous rate (secant → tangent)" onReset={reset}
      assumptions={['Secant slope over a step h: $\\dfrac{f(x+h) - f(x)}{h}$, an average rate of change.', 'As h shrinks, the secant slope approaches the tangent slope: the derivative $f\'(x)$.', 'The exact derivative is shown for comparison; the lesson explains where it comes from.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="tl-f" label="Function" value={k} options={Object.entries(FUNCS).map(([key, v]) => ({ value: key as FK, label: v.label }))} onChange={(v) => { setK(v); setX0(FUNCS[v].dom[0] + 1); setRevealed(false); }} />
          <Slider id="tl-x" label="Point" value={Number(clampX.toFixed(2))} min={F.dom[0]} max={F.dom[1] - 0.1} step={0.05} unit="" onInput={setX0} />
          <Slider id="tl-h" label="Step h" value={hExp} min={-3} max={0} step={0.25} unit="" onInput={setHExp} format={(e) => dnum(Math.pow(10, e), 3)} />
          <Readout items={[{ label: 'secant slope', value: dnum(ms, 5) }, { label: 'tangent slope f′', value: dnum(F.df(clampX), 5) }, { label: 'difference', value: dnum(ms - F.df(clampX), 3) }]} />
          <table class="data"><thead><tr><th>h</th><th>secant slope</th></tr></thead><tbody>{rows.map(([hh, s]) => <tr key={hh}><td class="num">{hh}</td><td class="num">{dnum(s, 5)}</td></tr>)}</tbody></table>
        </div>
        <div class="stack">
          <Predict id="tl-pred" question="for x(t) = t² at t = 1 s, as the step h gets smaller, the secant slope approaches…" options={[{ value: '1', label: '1 m/s' }, { value: '2', label: '2 m/s' }, { value: '0', label: '0 m/s' }, { value: 'inf', label: 'it grows without limit' }]} answer="2"
            explain="$\\frac{(1+h)^2 - 1}{h} = 2 + h$, which approaches 2 as h → 0. The derivative of $t^2$ is $2t$, so at t = 1 s the instantaneous velocity is 2 m/s. Watch the table." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`${F.label}; secant from ${dnum(clampX)} to ${dnum(clampX + h)} and tangent at ${dnum(clampX)}`} x={{ min: F.dom[0], max: F.dom[1], label: F.x }} y={{ min: ymin - pad, max: ymax + pad, label: F.y }}
            series={[{ points: sample(F.f, F.dom[0], F.dom[1], 200) }, { points: sample((x) => F.f(clampX) + ms * (x - clampX), F.dom[0], F.dom[1], 2), color: 'var(--el)', dash: '6 4' }, { points: sample((x) => F.f(clampX) + F.df(clampX) * (x - clampX), F.dom[0], F.dom[1], 2), color: 'var(--hs)' }]}
            markers={[{ x: clampX, y: F.f(clampX), label: 'P' }, { x: clampX + h, y: F.f(clampX + h), color: 'var(--el)' }]}
            legend={[{ label: 'function', color: 'var(--accent)' }, { label: 'secant (average rate)', color: 'var(--el)', dash: '6 4' }, { label: 'tangent (instantaneous rate)', color: 'var(--hs)' }]} />
        </div>
      </div>
    </Lab>
  );
}

const ACC = {
  vconst: { label: 'v(t) = 3 m/s (constant)', f: () => 3, F: (t: number) => 3 * t, a: 0, b: 5, x: 'time t (s)', y: 'velocity v (m/s)', area: 'displacement (m)' },
  vlin: { label: 'v(t) = 2t m/s (from rest, a = 2 m/s²)', f: (t: number) => 2 * t, F: (t: number) => t * t, a: 0, b: 3, x: 'time t (s)', y: 'velocity v (m/s)', area: 'displacement (m)' },
  spring: { label: 'F(x) = 200x N (spring, k = 200 N/m)', f: (x: number) => 200 * x, F: (x: number) => 100 * x * x, a: 0, b: 0.1, x: 'extension x (m)', y: 'force F (N)', area: 'work (J)' },
  power: { label: 'P(t) = 2000 W for a kettle heating 0–180 s', f: () => 2000, F: (t: number) => 2000 * t, a: 0, b: 180, x: 'time t (s)', y: 'power P (W)', area: 'energy (J)' },
  varforce: { label: 'F(x) = 60 − 20x N (weakening push, 0–2 m)', f: (x: number) => 60 - 20 * x, F: (x: number) => 60 * x - 10 * x * x, a: 0, b: 2, x: 'position x (m)', y: 'force F (N)', area: 'work (J)' },
};
type AK = keyof typeof ACC;

export function AccumulationLab({ fn = 'vlin' as AK }: { fn?: AK }) {
  const [k, setK] = useState<AK>(fn);
  const [n, setN] = useState(4);
  const [rule, setRule] = useState<'left' | 'mid' | 'right'>('left');
  const [revealed, setRevealed] = useState(false);
  const A = ACC[k];
  const reset = () => { setK(fn); setN(4); setRule('left'); setRevealed(false); };
  const sum = riemann(A.f, A.a, A.b, n, rule);
  const exact = A.F(A.b) - A.F(A.a);
  const hw = (A.b - A.a) / n;
  const rects: [number, number][][] = Array.from({ length: Math.min(n, 120) }, (_, i) => {
    const x = A.a + i * hw, xs = rule === 'left' ? x : rule === 'right' ? x + hw : x + hw / 2, y = A.f(xs);
    return [[x, 0], [x, y], [x + hw, y], [x + hw, 0]];
  });
  const ymax = Math.max(...sample(A.f, A.a, A.b, 50).map((p) => p[1])) * 1.25 || 1;
  return (
    <Lab title="Accumulation: adding up thin strips" onReset={reset}
      assumptions={['Each strip’s area = height × width approximates the quantity accumulated in that small interval.', 'The exact value is the definite integral $\\int_a^b f\\,dx$, computed here from an antiderivative.', 'Units: (units of the vertical axis) × (units of the horizontal axis).']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="al-f" label="Rate graph" value={k} options={Object.entries(ACC).map(([key, v]) => ({ value: key as AK, label: v.label }))} onChange={(v) => { setK(v); setRevealed(false); }} />
          <Slider id="al-n" label="Number of strips n" value={n} min={1} max={100} step={1} unit="" onInput={setN} />
          <Select id="al-r" label="Strip height taken at" value={rule} options={[{ value: 'left', label: 'left edge' }, { value: 'mid', label: 'midpoint' }, { value: 'right', label: 'right edge' }]} onChange={setRule} />
          <Readout items={[{ label: `sum of strips`, value: dnum(sum, 5) }, { label: 'exact integral', value: dnum(exact, 5) }, { label: 'error', value: dnum(sum - exact, 3) }, { label: 'meaning', value: A.area }]} />
        </div>
        <div class="stack">
          <Predict id="al-pred" question="for v(t) = 2t with heights taken at the LEFT edge of each strip, is the sum too small or too large, and what happens as n grows?" options={[{ value: 'small', label: 'Too small; the error shrinks as n grows' }, { value: 'large', label: 'Too large; the error shrinks as n grows' }, { value: 'exact', label: 'Exact for any n' }]} answer="small"
            explain="For an increasing function the left edge is the lowest point of each strip, so every strip underestimates. More, thinner strips leave less uncovered area; the sum approaches the integral, here $\\int_0^3 2t\\,dt = 9$ m." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`${A.label}: ${n} strips (${rule} rule) give ${dnum(sum, 4)}; exact ${dnum(exact, 4)}`} x={{ min: A.a, max: A.b + (A.b - A.a) * 0.08, label: A.x }} y={{ min: 0, max: ymax, label: A.y }}
            areas={rects.map((r) => ({ points: r, opacity: 0.28 }))} series={[{ points: sample(A.f, A.a, A.b + (A.b - A.a) * 0.08, 100) }, ...(n <= 40 ? rects.map((r) => ({ points: r, color: 'var(--ink)', width: 0.8 })) : [])]} />
        </div>
      </div>
    </Lab>
  );
}
