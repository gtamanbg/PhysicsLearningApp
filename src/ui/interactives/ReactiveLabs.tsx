import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { abs, argDeg, capEnergy, capReactivePower, cplx, div, inv, pfCorrection, rcCharge, rcDischarge, seriesRLC, timeToDischarge, ZC, ZL, add } from '../../models/reactive';
import { Plot, sample } from '../figures/Plot';
import { RightTriangle2, VIWaves } from '../figures/reactive';

/** Charging and discharging a capacitor through a resistor. */
export function RCLab() {
  const [mode, setMode] = useState<'charge' | 'discharge'>('discharge');
  const [V0, setV0] = useState(400), [Cu, setCu] = useState(470), [Rk, setRk] = useState(10), [Vt, setVt] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMode('discharge'); setV0(400); setCu(470); setRk(10); setVt(50); setRevealed(false); };
  const C = Cu * 1e-6, R = Rk * 1e3, tau = R * C;
  const v = (t: number) => (mode === 'charge' ? rcCharge(V0, R, C, t) : rcDischarge(V0, R, C, t));
  const tTarget = mode === 'discharge' && Vt < V0 ? timeToDischarge(V0, Vt, R, C) : NaN;
  return (
    <Lab title="Charging and discharging a capacitor" onReset={reset} wide
      assumptions={['Ideal capacitor and resistor; the source (charging) or discharge resistor is connected at t = 0.', 'The “chosen low voltage” is only a reference for the calculation, not a safety limit: proving a capacitor discharged is done with an approved tester, following your training. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="rc-mode" label="What happens" value={mode} options={[{ value: 'discharge', label: 'Discharge through R' }, { value: 'charge', label: 'Charge through R' }]} onChange={setMode} />
          <Slider id="rc-v" label="Voltage V₀" value={V0} min={10} max={600} step={10} unit="V" onInput={setV0} />
          <Slider id="rc-c" label="Capacitance" value={Cu} min={1} max={2000} step={1} unit="µF" onInput={setCu} />
          <Slider id="rc-r" label="Resistance" value={Rk} min={1} max={200} step={1} unit="kΩ" onInput={setRk} />
          {mode === 'discharge' && <Slider id="rc-vt" label="Chosen low voltage" value={Vt} min={1} max={100} step={1} unit="V" onInput={setVt} />}
        </div>
        <div class="stack">
          <Predict id="rc-pred" question="a charged capacitor discharges through a resistor. After one time constant τ = RC, what fraction of its starting voltage is left?" options={[{ value: '0', label: 'None: it is fully discharged' }, { value: '50', label: 'Half' }, { value: '37', label: 'About 37 %' }]} answer="37"
            explain="In each time constant the voltage falls by the same factor e ≈ 2.72, to about 37 % (and the stored energy, ∝ V², to about 14 %). After 5τ less than 1 % is left — but never exactly zero, and a capacitor with no discharge path can stay charged for a long time." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Capacitor voltage, ${mode === 'charge' ? 'charging towards' : 'discharging from'} ${V0} V with τ = ${dnum(tau, 3)} s`} x={{ min: 0, max: 6 * tau, label: 'time (s)' }} y={{ min: 0, max: V0 * 1.1, label: 'voltage (V)' }}
            series={[{ points: sample(v, 0, 6 * tau, 300) }]}
            vlines={[{ x: tau, label: 'τ' }, { x: 5 * tau, label: '5τ' }]}
            hlines={mode === 'discharge' ? [{ y: Vt, label: `${Vt} V` }] : [{ y: 0.632 * V0, label: '63 %' }]} />
          <Readout items={[
            { label: 'time constant τ = RC', value: `${dnum(tau, 3)} s` },
            { label: 'charge Q = CV₀', value: `${dnum(C * V0 * 1000, 3)} mC` },
            { label: 'energy at V₀', value: `${dnum(capEnergy(C, V0), 3)} J` },
            ...(mode === 'discharge' ? [{ label: `time to fall to ${Vt} V`, value: Number.isFinite(tTarget) ? `${dnum(tTarget, 3)} s` : '—' }] : [{ label: 'after 5τ', value: `${dnum(rcCharge(V0, R, C, 5 * tau), 3)} V` }]),
          ]} />
        </div>
      </div>
    </Lab>
  );
}

const fmtC = (re: number, im: number, unit: string) => `${dnum(re, 3)} ${im < 0 ? '−' : '+'} j${dnum(Math.abs(im), 3)} ${unit}`;

/** Series (and, with complex numbers, parallel) R, L, C on a 230 V AC supply. */
export function ImpedanceLab({ complex = false }: { complex?: boolean }) {
  const [conn, setConn] = useState<'series' | 'parallel'>('series');
  const [R, setR] = useState(10), [Lm, setLm] = useState(100), [Cu, setCu] = useState(0), [f, setF] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setConn('series'); setR(10); setLm(100); setCu(0); setF(50); setRevealed(false); };
  const V = 230, L = Lm / 1000, C = Cu * 1e-6;
  const s = seriesRLC(V, f, R, L, C);
  // parallel: admittances of the components present
  let Zp = cplx(Infinity);
  if (conn === 'parallel') {
    const branches = [R > 0 ? cplx(R) : null, L > 0 ? ZL(f, L) : null, C > 0 ? ZC(f, C) : null].filter(Boolean) as { re: number; im: number }[];
    const Y = branches.reduce((a, z) => add(a, inv(z)), cplx(0));
    Zp = abs(Y) > 0 ? inv(Y) : cplx(Infinity);
  }
  const Zc = conn === 'series' ? s.Zc : Zp;
  const Zmag = abs(Zc), phi = argDeg(Zc);
  // guard the degenerate cases: nothing connected (open) or a short circuit
  const I = !Number.isFinite(Zmag) ? 0 : Zmag === 0 ? Infinity : abs(div(cplx(V), Zc));
  return (
    <Lab title={complex ? 'Impedance with complex numbers' : 'Reactance and impedance on 230 V AC'} onReset={reset} wide
      assumptions={['Ideal resistor, inductor and capacitor; sinusoidal 230 V RMS supply at the chosen frequency; RMS values.', 'A value of 0 means that component is absent (in series it is replaced by a wire; in parallel its branch is removed). Phase angle φ: positive when the current lags the voltage (inductive), negative when it leads (capacitive). Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          {complex && <Select id="im-conn" label="Connection" value={conn} options={[{ value: 'series', label: 'Series' }, { value: 'parallel', label: 'Parallel' }]} onChange={setConn} />}
          <Slider id="im-r" label="R" value={R} min={0} max={200} step={1} unit="Ω" onInput={setR} />
          <Slider id="im-l" label="L" value={Lm} min={0} max={1000} step={10} unit="mH" onInput={setLm} />
          <Slider id="im-c" label="C" value={Cu} min={0} max={500} step={5} unit="µF" onInput={setCu} />
          <Slider id="im-f" label="Frequency" value={f} min={10} max={200} step={5} unit="Hz" onInput={setF} />
        </div>
        <div class="stack">
          {complex
            ? <Predict key="c" id="im-pred-c" question="an inductor’s impedance is written jX_L. Multiplying a current phasor by j does what?" options={[{ value: 'double', label: 'Doubles its length' }, { value: 'rotate', label: 'Turns it 90° anticlockwise, length unchanged' }, { value: 'neg', label: 'Reverses it' }]} answer="rotate"
                explain="j = 1∠90°: multiplying by j adds 90° to the angle. So V_L = jX_L·I leads the current by 90° — the inductor result, obtained by plain algebra." revealed={revealed} onReveal={() => setRevealed(true)} />
            : <Predict key="s" id="im-pred" question="a 10 Ω resistor and a coil of reactance 31.4 Ω are in series on 230 V. Do the voltages across them add up to 230 V?" options={[{ value: 'yes', label: 'Yes, as in DC circuits' }, { value: 'more', label: 'No: their sum is more than 230 V' }, { value: 'less', label: 'No: their sum is less than 230 V' }]} answer="more"
                explain="V_R ≈ 70 V and V_L ≈ 219 V add up to about 289 V. They peak at different times (90° apart), so they add like the sides of a right triangle: √(70² + 219²) ≈ 230 V. Check it in the readouts." revealed={revealed} onReveal={() => setRevealed(true)} />}
          {Number.isFinite(Zmag) && Zmag > 0 && <VIWaves phi={Math.round(phi)} Vp={325} Ip={Number((I * Math.SQRT2).toFixed(2))} />}
          {conn === 'series' && Zmag > 0 && <RightTriangle2 a={R} b={s.X} kind="impedance" />}
          <Readout items={[
            ...(complex ? [{ label: 'Z (rectangular)', value: Number.isFinite(Zc.re) ? fmtC(Zc.re, Zc.im, 'Ω') : '∞' }, { label: 'Z (polar)', value: Number.isFinite(Zmag) ? `${dnum(Zmag, 4)} ∠ ${dnum(phi, 3)}° Ω` : '∞' }, { label: 'I (polar)', value: `${dnum(I, 4)} ∠ ${dnum(-phi, 3)}° A` }] : [{ label: 'impedance Z', value: `${dnum(Zmag, 4)} Ω` }, { label: 'phase φ', value: `${dnum(phi, 3)}° (${phi > 0.5 ? 'current lags' : phi < -0.5 ? 'current leads' : 'in phase'})` }, { label: 'current', value: `${dnum(I, 4)} A` }]),
            ...(conn === 'series' ? [{ label: 'V_R', value: `${dnum(s.VR, 4)} V` }, { label: 'V_L', value: `${dnum(s.VL, 4)} V` }, { label: 'V_C', value: `${dnum(s.VC, 4)} V` }, { label: 'V_R + V_L + V_C (arithmetic)', value: `${dnum(s.VR + s.VL + s.VC, 4)} V` }] : []),
            { label: 'X_L = 2πfL', value: `${dnum(2 * Math.PI * f * L, 4)} Ω` },
            { label: 'X_C = 1/(2πfC)', value: C > 0 ? `${dnum(1 / (2 * Math.PI * f * C), 4)} Ω` : '—' },
          ]} />
        </div>
      </div>
    </Lab>
  );
}

/** Power triangle and power-factor correction of a single-phase load. */
export function PowerFactorLab() {
  const [P, setP] = useState(2), [pf, setPf] = useState(0.7), [Cu, setCu] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setP(2); setPf(0.7); setCu(0); setRevealed(false); };
  const Pw = P * 1000, V = 230;
  const Qload = Pw * Math.tan(Math.acos(pf));
  const Qc = capReactivePower(Cu * 1e-6, V);
  const Qnet = Qload - Qc;
  const S = Math.hypot(Pw, Qnet), pfNew = Pw / S;
  const need = pfCorrection(Pw, pf, 0.95, V);
  return (
    <Lab title="Power factor and its correction" onReset={reset} wide
      assumptions={['Single-phase 230 V, 50 Hz; the load draws real power P at power factor cos φ (inductive, current lagging). A capacitor in parallel supplies reactive power Q_C = V² · 2πfC.', 'Sinusoidal voltages and currents (no harmonics). Real correction equipment, its sizing and its protection follow manufacturers’ data and the rules in your course. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="pf-p" label="Real power P" value={P} min={0.5} max={10} step={0.1} unit="kW" onInput={setP} format={(v) => dnum(v, 3)} />
          <Slider id="pf-pf" label="Load power factor cos φ" value={pf} min={0.4} max={1} step={0.01} unit="" onInput={setPf} format={(v) => v.toFixed(2)} />
          <Slider id="pf-c" label="Correction capacitor" value={Cu} min={0} max={300} step={1} unit="µF" onInput={setCu} />
        </div>
        <div class="stack">
          <Predict id="pf-pred" question="a capacitor is connected in parallel with an inductive load to raise its power factor. What happens to the real power taken by the load?" options={[{ value: 'up', label: 'It increases' }, { value: 'same', label: 'It stays the same; the supply current falls' }, { value: 'down', label: 'It falls, because the capacitor takes power' }]} answer="same"
            explain="The load still does the same work, so P is unchanged. The capacitor supplies the reactive power the load needs locally, so less reactive power — and less current — flows through the supply cables. An ideal capacitor dissipates no power." revealed={revealed} onReveal={() => setRevealed(true)} />
          <RightTriangle2 a={Pw} b={Qnet} kind="power" />
          <Readout items={[
            { label: 'current without capacitor', value: `${dnum(Pw / (V * pf), 4)} A` },
            { label: 'current now', value: `${dnum(S / V, 4)} A` },
            { label: 'power factor now', value: `${pfNew.toFixed(3)} ${Qnet < -1 ? '(leading — over-corrected)' : ''}` },
            { label: 'reactive power of load', value: `${dnum(Qload, 4)} var` },
            { label: 'capacitor supplies', value: `${dnum(Qc, 4)} var` },
            { label: 'capacitor for cos φ = 0.95', value: pf >= 0.95 ? 'none needed' : `${dnum(need.C * 1e6, 3)} µF` },
          ]} />
        </div>
      </div>
    </Lab>
  );
}
