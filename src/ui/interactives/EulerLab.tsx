import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { euler, exact, type Ode } from '../../models/mathfn';
import { EulerFig } from '../figures/math2';

const SETUPS: Record<Ode, { label: string; y0: number; k: number; Y?: number; T: number; eq: string }> = {
  decay: { label: 'Decay: dy/dt = −0.5 y (capacitor discharge, cooling)', y0: 10, k: 0.5, T: 6, eq: 'y = 10 e^(−0.5t)' },
  approach: { label: 'Approach: dy/dt = 0.5 (10 − y) (capacitor charging)', y0: 0, k: 0.5, Y: 10, T: 6, eq: 'y = 10 (1 − e^(−0.5t))' },
  oscillator: { label: 'Oscillator: d²x/dt² = −4x (spring, LC circuit)', y0: 1, k: 2, T: 10, eq: 'x = cos 2t' },
};

/** Euler’s method against the exact solution for three model equations. */
export function EulerLab() {
  const [kind, setKind] = useState<Ode>('decay');
  const [hIdx, setHIdx] = useState(3);
  const [revealed, setRevealed] = useState(false);
  const steps = [0.01, 0.05, 0.1, 0.5, 1];
  const h = steps[hIdx];
  const s = SETUPS[kind];
  const pts = euler(kind, h, s.T, s);
  const end = pts[pts.length - 1][1], ex = exact(kind, s.T, s);
  const reset = () => { setKind('decay'); setHIdx(3); setRevealed(false); };
  return (
    <Lab title="Euler’s method: solving a differential equation step by step" onReset={reset} wide
      assumptions={['Euler’s method: from the current value, step forward by h × (rate of change at the start of the step). For the oscillator, position and velocity are both stepped (explicit Euler).', 'Exact solutions are shown for comparison. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="eu-kind" label="Equation" value={kind} options={(Object.keys(SETUPS) as Ode[]).map((k) => ({ value: k, label: SETUPS[k].label }))} onChange={setKind} />
          <Slider id="eu-h" label="Step size h" value={hIdx} min={0} max={4} step={1} unit="" onInput={setHIdx} format={(i) => String(steps[i])} />
        </div>
        <div class="stack">
          <Predict id="eu-pred" question="for the decay equation, the step h is made ten times smaller. What happens to the Euler result?" options={[{ value: 'same', label: 'Nothing changes' }, { value: 'closer', label: 'It gets much closer to the exact solution' }, { value: 'worse', label: 'It gets worse' }]} answer="closer"
            explain="Euler’s method assumes the rate stays constant through each step. Smaller steps make that assumption better: the error shrinks roughly in proportion to h. For the oscillator, large steps even make the amplitude grow — a warning that numerical methods need checking." revealed={revealed} onReveal={() => setRevealed(true)} />
          <EulerFig kind={kind} h={h} T={s.T} y0={s.y0} k={s.k} Y={s.Y} />
          <Readout items={[{ label: 'exact solution', value: s.eq }, { label: `exact at t = ${s.T}`, value: dnum(ex, 4) }, { label: `Euler at t = ${s.T}`, value: dnum(end, 4) }, { label: 'error', value: dnum(Math.abs(end - ex), 3) }, { label: 'steps', value: String(pts.length - 1) }]} />
        </div>
      </div>
    </Lab>
  );
}
