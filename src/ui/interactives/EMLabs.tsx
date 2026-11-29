import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { fieldAt, cyclotron, slidingRod, seriesRLC, resonance, qFactor, E_CH, M_P, M_E } from '../../models/col5';
import { Plot, sample } from '../figures/Plot';
import { Svg } from '../figures/circuits';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;

/** Field and potential of two point charges at a probe point. */
export function FieldMapLab({ mode = 'field' }: { mode?: 'field' | 'potential' }) {
  const [q1, setQ1] = useState(2), [q2, setQ2] = useState(-2), [px, setPx] = useState(5), [py, setPy] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setQ1(2); setQ2(-2); setPx(5); setPy(0); setRevealed(false); };
  const charges = [{ q: q1 * 1e-6, x: 0, y: 0 }, { q: q2 * 1e-6, x: 0.1, y: 0 }];
  const f = fieldAt(charges, px / 100, py / 100);
  const sc = 2200, ox = 80, oy = 150;
  const ang = Math.atan2(f.Ey, f.Ex);
  const axis = (x: number) => fieldAt(charges, x, 0).V / 1e6;
  return (
    <Lab title={mode === 'field' ? 'Electric field of two charges' : 'Electric potential of two charges'} onReset={reset} wide
      assumptions={['Point charges q₁ at x = 0 and q₂ at x = 10 cm, in vacuum (air is very close); k = 8.99 × 10⁹ N·m²/C².', 'The field is a vector sum; the potential is a scalar sum. The probe is a test point, not a charge.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="fm-q1" label="q₁ (at x = 0)" value={q1} min={-5} max={5} step={0.5} unit="µC" onInput={setQ1} format={(v) => v.toFixed(1)} />
          <Slider id="fm-q2" label="q₂ (at x = 10 cm)" value={q2} min={-5} max={5} step={0.5} unit="µC" onInput={setQ2} format={(v) => v.toFixed(1)} />
          <Slider id="fm-px" label="Probe x" value={px} min={-5} max={15} step={0.5} unit="cm" onInput={setPx} format={(v) => v.toFixed(1)} />
          <Slider id="fm-py" label="Probe y" value={py} min={-5} max={5} step={0.5} unit="cm" onInput={setPy} format={(v) => v.toFixed(1)} />
        </div>
        <div class="stack">
          {mode === 'field'
            ? <Predict id="fm-pred" question="at the midpoint between +2 µC and −2 µC, the electric field:" options={[{ value: '0', label: 'is zero: the charges cancel' }, { value: 'neg', label: 'points from + towards −, and is twice one charge’s field' }, { value: 'pos', label: 'points towards the + charge' }]} answer="neg"
              explain="Both fields point the same way there (away from +, towards −), so they add: 2 × kq/r² = 1.44 × 10⁷ N/C." revealed={revealed} onReveal={() => setRevealed(true)} />
            : <Predict id="fm-pred" question="at the midpoint between +2 µC and −2 µC, the electric potential is:" options={[{ value: '0', label: 'zero' }, { value: 'pos', label: 'positive' }, { value: 'neg', label: 'negative' }]} answer="0"
              explain="Potentials add as signed scalars: +kq/r − kq/r = 0. The field there is not zero — V is zero but changing fastest." revealed={revealed} onReveal={() => setRevealed(true)} />}
          {mode === 'field'
            ? <Svg w={460} h={300} label={`Probe at (${px} cm, ${py} cm): field ${dnum(f.E, 3)} N/C at ${dnum((ang * 180) / Math.PI, 3)}°.`}>
                <line x1={0} y1={oy} x2={460} y2={oy} style={{ stroke: 'var(--line)' }} />
                <circle cx={ox} cy={oy} r={12} style={{ fill: q1 >= 0 ? 'var(--warn)' : 'var(--accent)' }} /><text x={ox} y={oy + 30} text-anchor="middle" style={T}>q₁</text>
                <circle cx={ox + 0.1 * sc} cy={oy} r={12} style={{ fill: q2 >= 0 ? 'var(--warn)' : 'var(--accent)' }} /><text x={ox + 0.1 * sc} y={oy + 30} text-anchor="middle" style={T}>q₂</text>
                <circle cx={ox + (px / 100) * sc} cy={oy - (py / 100) * sc} r={5} style={{ fill: 'var(--ink)' }} />
                {f.E > 0 && <line x1={ox + (px / 100) * sc} y1={oy - (py / 100) * sc} x2={ox + (px / 100) * sc + 60 * Math.cos(ang)} y2={oy - (py / 100) * sc - 60 * Math.sin(ang)} style={{ stroke: 'var(--el)', strokeWidth: 3 }} />}
                <text x={10} y={20} style={T}>arrow: direction of E at the probe</text>
              </Svg>
            : <Plot title="Potential along the x-axis (MV)" x={{ min: -0.05, max: 0.15, label: 'x (m)' }} y={{ min: -3, max: 3, label: 'V (MV)' }}
                series={[{ points: sample(axis, -0.05, -0.004, 80), width: 2.5 }, { points: sample(axis, 0.004, 0.096, 150), width: 2.5 }, { points: sample(axis, 0.104, 0.15, 80), width: 2.5 }]}
                hlines={[{ y: 0, dash: '3 4' }]} markers={py === 0 ? [{ x: px / 100, y: f.V / 1e6, label: 'probe', dy: -8 }] : []} />}
          <Readout items={[{ label: '|E|', value: `${dnum(f.E, 3)} N/C` }, { label: 'Eₓ, E_y', value: `${dnum(f.Ex, 3)}, ${dnum(f.Ey, 3)} N/C` }, { label: 'potential V', value: `${dnum(f.V, 3)} V` }, { label: 'force on a +1 nC test charge', value: `${dnum(f.E * 1e-9, 3)} N` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** A charged particle circling in a uniform magnetic field. */
export function CyclotronLab() {
  const [p, setP] = useState<'proton' | 'electron'>('proton');
  const [vk, setVk] = useState(1000), [B, setB] = useState(0.5);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setP('proton'); setVk(1000); setB(0.5); setRevealed(false); };
  const m = p === 'proton' ? M_P : M_E;
  const c = cyclotron(E_CH, m, vk * 1000, B);
  return (
    <Lab title="Charged particle in a magnetic field" onReset={reset}
      assumptions={['Uniform B perpendicular to the velocity; non-relativistic speeds (v ≪ c); no electric field.', 'The magnetic force qv × B is perpendicular to v, so the speed is constant and the path is a circle.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="cy-p" label="Particle" value={p} options={[{ value: 'proton', label: 'proton' }, { value: 'electron', label: 'electron' }]} onChange={setP} />
          <Slider id="cy-v" label="Speed" value={vk} min={100} max={10000} step={100} unit="km/s" onInput={setVk} />
          <Slider id="cy-B" label="Field B" value={B} min={0.01} max={2} step={0.01} unit="T" onInput={setB} format={(v) => v.toFixed(2)} />
        </div>
        <div class="stack">
          <Predict id="cy-pred" question="if a proton’s speed is doubled in the same field, its time to complete one circle:" options={[{ value: 'half', label: 'halves' }, { value: 'same', label: 'stays the same' }, { value: 'double', label: 'doubles' }]} answer="same"
            explain="r = mv/(qB) doubles, but so does the speed: T = 2πm/(qB) does not depend on v. This is what makes the cyclotron work." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'radius r = mv/(qB)', value: c.r >= 1 ? `${dnum(c.r, 3)} m` : c.r >= 1e-3 ? `${dnum(c.r * 1000, 3)} mm` : `${dnum(c.r * 1e6, 3)} µm` }, { label: 'period', value: `${dnum(c.T * 1e9, 3)} ns` }, { label: 'cyclotron frequency', value: `${dnum(c.f / 1e6, 4)} MHz` }, { label: 'magnetic force', value: `${dnum(E_CH * vk * 1000 * B, 3)} N` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** A rod sliding on rails: motional emf, current, braking force. */
export function MotionalEmfLab() {
  const [B, setB] = useState(0.5), [L, setL] = useState(0.2), [v, setV] = useState(4), [R, setR] = useState(2);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setB(0.5); setL(0.2); setV(4); setR(2); setRevealed(false); };
  const s = slidingRod(B, L, v, R);
  return (
    <Lab title="Motional emf: a rod sliding on rails" onReset={reset}
      assumptions={['Uniform B perpendicular to the plane of the rails; rod and rails have negligible resistance compared with R.', 'The rod is pushed at constant speed v; the pushing force must balance the magnetic braking force BIL.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="me-B" label="Field B" value={B} min={0.1} max={2} step={0.1} unit="T" onInput={setB} format={(x) => x.toFixed(1)} />
          <Slider id="me-L" label="Rod length L" value={L} min={0.05} max={1} step={0.05} unit="m" onInput={setL} format={(x) => x.toFixed(2)} />
          <Slider id="me-v" label="Speed v" value={v} min={0.5} max={20} step={0.5} unit="m/s" onInput={setV} format={(x) => x.toFixed(1)} />
          <Slider id="me-R" label="Resistance R" value={R} min={0.5} max={20} step={0.5} unit="Ω" onInput={setR} format={(x) => x.toFixed(1)} />
        </div>
        <div class="stack">
          <Predict id="me-pred" question="you double the rod’s speed. The mechanical power you must supply to keep it moving:" options={[{ value: '2', label: 'doubles' }, { value: '4', label: 'quadruples' }, { value: '1', label: 'stays the same' }]} answer="4"
            explain="emf ∝ v, so I ∝ v and the braking force BIL ∝ v; power = force × speed ∝ v². All of it appears as heat in R." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'emf BLv', value: `${dnum(s.emf, 3)} V` }, { label: 'current', value: `${dnum(s.I, 3)} A` }, { label: 'braking force BIL', value: `${dnum(s.F, 3)} N` }, { label: 'mechanical power Fv', value: `${dnum(s.P, 3)} W` }, { label: 'electrical power I²R', value: `${dnum(s.Pelec, 3)} W` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Series RLC resonance. */
export function RlcResonanceLab() {
  const [R, setR] = useState(10), [Lm, setLm] = useState(100), [Cu, setCu] = useState(100), [f, setF] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setR(10); setLm(100); setCu(100); setF(50); setRevealed(false); };
  const L = Lm / 1000, C = Cu * 1e-6;
  const s = seriesRLC(R, L, C, f);
  const f0 = resonance(L, C), Q = qFactor(R, L, C);
  const fmax = Math.max(100, f0 * 2.2);
  return (
    <Lab title="Series RLC circuit and resonance" onReset={reset} wide
      assumptions={['Ideal R, L and C in series across a 230 V rms sinusoidal source of variable frequency.', 'Simulation only: at resonance the voltages across L and C individually can far exceed the supply voltage.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="rl-R" label="R" value={R} min={1} max={50} step={1} unit="Ω" onInput={setR} />
          <Slider id="rl-L" label="L" value={Lm} min={10} max={500} step={10} unit="mH" onInput={setLm} />
          <Slider id="rl-C" label="C" value={Cu} min={10} max={500} step={10} unit="µF" onInput={setCu} />
          <Slider id="rl-f" label="Frequency" value={f} min={5} max={Math.round(fmax)} step={1} unit="Hz" onInput={setF} />
        </div>
        <div class="stack">
          <Predict id="rl-pred" question="at the resonant frequency of a series RLC circuit, the current is limited by:" options={[{ value: 'R', label: 'R alone: X_L and X_C cancel' }, { value: 'L', label: 'L alone' }, { value: 'all', label: 'R, L and C added together' }]} answer="R"
            explain="At f₀ = 1/(2π√(LC)), X_L = X_C, the reactances cancel and Z = R. The current peaks at V/R and is in phase with the voltage." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Current against frequency; f₀ = ${dnum(f0, 4)} Hz, Q = ${dnum(Q, 3)}`} x={{ min: 0, max: fmax, label: 'frequency (Hz)' }} y={{ min: 0, max: (230 / R) * 1.1, label: 'current (A)' }}
            series={[{ points: sample((x) => seriesRLC(R, L, C, Math.max(x, 0.5)).I, 0.5, fmax, 400), width: 2.5 }]}
            vlines={[{ x: f0, label: 'f₀', dash: '3 4' }]} markers={[{ x: f, y: s.I, label: `${dnum(s.I, 3)} A`, anchor: f > fmax * 0.5 ? 'end' : 'start', dy: 16 }]} />
          <Readout items={[{ label: 'X_L', value: `${dnum(s.XL, 4)} Ω` }, { label: 'X_C', value: `${dnum(s.XC, 4)} Ω` }, { label: '|Z|', value: `${dnum(s.Z, 4)} Ω` }, { label: 'current', value: `${dnum(s.I, 4)} A` }, { label: 'phase of V ahead of I', value: `${dnum(s.phase, 3)}°` }, { label: 'power', value: `${dnum(s.P, 4)} W` }]} />
        </div>
      </div>
    </Lab>
  );
}
