import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { gasProcess, type Process, vrms, vmostProbable, vmean, maxwell, mixEntropy } from '../../models/col4';
import { Plot, sample } from '../figures/Plot';

/** Ideal-gas processes on a p–V diagram: work, heat and internal energy. */
export function PVProcessLab() {
  const [kind, setKind] = useState<Process>('isothermal');
  const [V2, setV2] = useState(50);
  const [T2, setT2] = useState(450);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setKind('isothermal'); setV2(50); setT2(450); setRevealed(false); };
  const n = 1, V1 = 0.025, T1 = 300;
  const g = gasProcess(kind, n, V1, T1, V2 / 1000, 1.5, T2);
  const Vend = kind === 'isochoric' ? V1 : V2 / 1000;
  const lo = Math.min(V1, Vend) * 1000, hi = Math.max(V1, Vend) * 1000;
  const pathPts = kind === 'isochoric' ? [[25, g.p1 / 1000], [25, g.p2 / 1000]] as [number, number][] : sample((V) => g.path(V / 1000) / 1000, lo, hi, 120);
  const area: [number, number][] = kind === 'isochoric' ? [] : [[lo, 0], ...pathPts, [hi, 0]];
  return (
    <Lab title="Ideal-gas processes: work, heat and internal energy" onReset={reset} wide
      assumptions={['1 mol of monatomic ideal gas (C_V = 3R/2, γ = 5/3), starting at 25 L and 300 K (99.8 kPa); quasi-static (reversible) processes.', 'Sign convention: W is work done BY the gas; Q is heat added TO the gas; ΔU = Q − W.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="pv-kind" label="Process" value={kind} options={[{ value: 'isothermal', label: 'isothermal (constant T)' }, { value: 'isobaric', label: 'isobaric (constant p)' }, { value: 'isochoric', label: 'isochoric (constant V)' }, { value: 'adiabatic', label: 'adiabatic (Q = 0)' }]} onChange={setKind} />
          {kind === 'isochoric'
            ? <Slider id="pv-T2" label="Final temperature" value={T2} min={150} max={600} step={10} unit="K" onInput={setT2} />
            : <Slider id="pv-V2" label="Final volume" value={V2} min={10} max={50} step={1} unit="L" onInput={setV2} />}
        </div>
        <div class="stack">
          <Predict id="pv-pred" question="the gas doubles its volume (25 → 50 L) either isothermally or adiabatically. Which does more work?" options={[{ value: 'iso', label: 'Isothermal' }, { value: 'adi', label: 'Adiabatic' }, { value: 'same', label: 'The same: same volume change' }]} answer="iso"
            explain="Work is the area under the p–V curve. With no heat supplied, the adiabatic gas cools and its pressure falls faster, so the area is smaller (1.38 kJ vs 1.73 kJ)." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`${kind} process: shaded area = work done by the gas`} x={{ min: 0, max: 55, label: 'volume (L)' }} y={{ min: 0, max: 260, label: 'pressure (kPa)' }}
            series={[{ points: pathPts, width: 2.5 }]} areas={area.length ? [{ points: area, opacity: 0.2 }] : []}
            markers={[{ x: 25, y: g.p1 / 1000, label: '1', dy: -8 }, { x: Vend * 1000, y: g.p2 / 1000, label: '2', dy: -8 }]} />
          <Readout items={[{ label: 'work by gas W', value: `${dnum(g.W, 4)} J` }, { label: 'heat in Q', value: `${dnum(g.Q, 4)} J` }, { label: 'ΔU', value: `${dnum(g.dU, 4)} J` }, { label: 'final T', value: `${dnum(g.T2, 4)} K` }, { label: 'final p', value: `${dnum(g.p2 / 1000, 4)} kPa` }]} />
        </div>
      </div>
    </Lab>
  );
}

const GASES: Record<string, { name: string; M: number }> = {
  h2: { name: 'hydrogen H₂', M: 0.002016 },
  he: { name: 'helium He', M: 0.004003 },
  n2: { name: 'nitrogen N₂', M: 0.028014 },
  o2: { name: 'oxygen O₂', M: 0.031998 },
  co2: { name: 'carbon dioxide CO₂', M: 0.04401 },
};

/** Maxwell–Boltzmann speed distribution. */
export function MaxwellLab() {
  const [gas, setGas] = useState('n2'), [T, setT] = useState(300);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setGas('n2'); setT(300); setRevealed(false); };
  const M = GASES[gas].M, f = maxwell(T, M);
  const vmax = Math.max(1500, vrms(T, M) * 2.6);
  return (
    <Lab title="Molecular speeds: the Maxwell–Boltzmann distribution" onReset={reset}
      assumptions={['Ideal gas in equilibrium at temperature T; the distribution of molecular speeds is f(v) = 4π(M/2πRT)^{3/2} v² e^{−Mv²/2RT}.', 'Molar masses from standard atomic weights.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="mx-gas" label="Gas" value={gas} options={Object.entries(GASES).map(([k, v]) => ({ value: k, label: v.name }))} onChange={setGas} />
          <Slider id="mx-T" label="Temperature" value={T} min={50} max={1500} step={10} unit="K" onInput={setT} />
        </div>
        <div class="stack">
          <Predict id="mx-pred" question="at the same temperature, how does the rms speed of hydrogen molecules compare with oxygen molecules (16 times heavier)?" options={[{ value: '16', label: '16 times faster' }, { value: '4', label: '4 times faster' }, { value: '1', label: 'The same: same temperature' }]} answer="4"
            explain="Same temperature means the same average kinetic energy ½mv², so v ∝ 1/√m: √16 = 4." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`${GASES[gas].name} at ${T} K`} x={{ min: 0, max: vmax, label: 'speed (m/s)' }} y={{ min: 0, max: f(vmostProbable(T, M)) * 1.15 * 1000, label: 'fraction per 1000 m/s' }}
            series={[{ points: sample((v) => f(v) * 1000, 0, vmax, 300), width: 2.5 }]}
            vlines={[{ x: vmostProbable(T, M), label: 'v_p', dash: '2 4' }, { x: vrms(T, M), label: 'v_rms', dash: '4 3' }]} />
          <Readout items={[{ label: 'most probable speed', value: `${dnum(vmostProbable(T, M), 4)} m/s` }, { label: 'mean speed', value: `${dnum(vmean(T, M), 4)} m/s` }, { label: 'rms speed', value: `${dnum(vrms(T, M), 4)} m/s` }, { label: 'mean kinetic energy per molecule', value: `${dnum(1.5 * 1.381e-23 * T * 1e21, 4)} × 10⁻²¹ J` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Entropy changes when hot and cold water mix. */
export function EntropyMixLab() {
  const [m1, setM1] = useState(1), [t1, setT1] = useState(80), [m2, setM2] = useState(1), [t2, setT2] = useState(20);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setM1(1); setT1(80); setM2(1); setT2(20); setRevealed(false); };
  const r = mixEntropy(m1, t1 + 273.15, m2, t2 + 273.15);
  return (
    <Lab title="Entropy when hot and cold water mix" onReset={reset}
      assumptions={['Insulated container; c = 4186 J/(kg·K) constant; energy is conserved, so the final temperature is the mass-weighted mean.', 'ΔS = mc ln(T_f/T_i) for each part, temperatures in kelvin.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="en-m1" label="Hot water mass" value={m1} min={0.1} max={3} step={0.1} unit="kg" onInput={setM1} format={(v) => v.toFixed(1)} />
          <Slider id="en-t1" label="Hot water temperature" value={t1} min={30} max={95} step={1} unit="°C" onInput={setT1} />
          <Slider id="en-m2" label="Cold water mass" value={m2} min={0.1} max={3} step={0.1} unit="kg" onInput={setM2} format={(v) => v.toFixed(1)} />
          <Slider id="en-t2" label="Cold water temperature" value={t2} min={0} max={30} step={1} unit="°C" onInput={setT2} />
        </div>
        <div class="stack">
          <Predict id="en-pred" question="when hot and cold water mix, the hot water’s entropy falls and the cold water’s rises. The total entropy:" options={[{ value: 'up', label: 'increases' }, { value: 'same', label: 'stays the same' }, { value: 'down', label: 'decreases' }]} answer="up"
            explain="The cold water gains the same heat at a LOWER temperature, so its gain Q/T exceeds the hot water’s loss. The total rises — mixing is irreversible." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'final temperature', value: `${dnum(r.Tf - 273.15, 4)} °C` }, { label: 'ΔS hot water', value: `${dnum(r.s1, 4)} J/K` }, { label: 'ΔS cold water', value: `${dnum(r.s2, 4)} J/K` }, { label: 'total ΔS', value: `${dnum(r.total, 4)} J/K` }]} />
        </div>
      </div>
    </Lab>
  );
}
