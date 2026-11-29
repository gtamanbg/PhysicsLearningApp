import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { faradayEmf, pairField, wireField } from '../../models/magnetism';
import { nextK } from '../../models/control';
import { Plot, sample } from '../figures/Plot';
import { LatchingCircuit } from '../figures/magnetism';

const PAIR_D = 0.006; // 6 mm between conductor centres (illustrative)

/** Field of a conductor (and of a go-and-return pair), and Faraday's law for a coil. */
export function FieldInductionLab({ mode: initialMode = 'wire' }: { mode?: 'wire' | 'induction' }) {
  const [mode, setMode] = useState<'wire' | 'induction'>(initialMode);
  const [I, setI] = useState(16), [rcm, setR] = useState(5), [pair, setPair] = useState(false);
  const [N, setN] = useState(100), [Acm2, setA] = useState(10), [dB, setDB] = useState(0.5), [dt, setDt] = useState(0.1);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMode(initialMode); setI(16); setR(5); setPair(false); setN(100); setA(10); setDB(0.5); setDt(0.1); setRevealed(false); };
  const r = rcm / 100;
  const Bw = wireField(I, r) * 1e6, Bp = pairField(I, PAIR_D, r) * 1e6;
  const ymax = Math.max(80, wireField(I, 0.01) * 1e6 * 1.05);
  const dPhi = dB * Acm2 * 1e-4;
  const emf = faradayEmf(N, dPhi, dt);
  const t0 = 0.1, tEnd = Math.max(1.2, t0 + dt + 0.2);
  const phiAt = (t: number) => (t < t0 ? 0 : t > t0 + dt ? dPhi : (dPhi * (t - t0)) / dt) * 1e3; // mWb
  const emfAt = (t: number) => (t >= t0 && t <= t0 + dt ? emf : 0);
  return (
    <Lab title="Magnetic field and induction" onReset={reset} wide
      assumptions={mode === 'wire'
        ? ['Long straight conductors in air; B = μ₀I/(2πr). For the pair, the return current flows in a conductor 6 mm away (illustrative spacing), and the field is shown on the line through both conductors, where it is largest.', 'The Earth’s field (roughly 25–65 µT depending on location) is drawn as a band for comparison. Steady (DC) current or the RMS value of an AC current.']
        : ['Uniform field through a flat coil of N turns, changing at a steady rate from 0 to ΔB in time Δt; |ε| = NΔΦ/Δt.', 'Open-circuit emf (no current drawn, so no opposing field). Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="fi-mode" label="Experiment" value={mode} options={[{ value: 'wire', label: 'Field around a conductor' }, { value: 'induction', label: 'Induced emf in a coil' }]} onChange={setMode} />
          {mode === 'wire' ? <>
            <Slider id="fi-i" label="Current" value={I} min={0} max={100} step={1} unit="A" onInput={setI} />
            <Slider id="fi-r" label="Distance" value={rcm} min={1} max={50} step={1} unit="cm" onInput={setR} />
            <label class="small"><input type="checkbox" id="fi-pair" checked={pair} onChange={(e) => setPair((e.target as HTMLInputElement).checked)} /> Add the return conductor (as in a cable)</label>
          </> : <>
            <Slider id="fi-n" label="Turns N" value={N} min={10} max={500} step={10} unit="" onInput={setN} />
            <Slider id="fi-a" label="Coil area" value={Acm2} min={1} max={50} step={1} unit="cm²" onInput={setA} />
            <Slider id="fi-db" label="Field change ΔB" value={dB} min={0} max={1} step={0.05} unit="T" onInput={setDB} format={(v) => dnum(v, 3)} />
            <Slider id="fi-dt" label="Time taken Δt" value={dt} min={0.01} max={1} step={0.01} unit="s" onInput={setDt} format={(v) => dnum(v, 3)} />
          </>}
        </div>
        <div class="stack">
          {mode === 'wire'
            ? <Predict key="w" id="fi-pred-w" question="a clamp meter is closed round a whole two-core cable carrying 16 A to a heater. What does it read?" options={[{ value: '16', label: '16 A' }, { value: '32', label: '32 A' }, { value: '0', label: 'about 0 A' }]} answer="0"
                explain="The line and neutral carry equal currents in opposite directions, so their fields almost cancel. Tick “Add the return conductor” and compare the fields: at 5 cm the pair’s field is about 12 % of one conductor’s, and the clamp, which encloses both, responds to their sum: almost zero. A clamp meter must enclose only one conductor." revealed={revealed} onReveal={() => setRevealed(true)} />
            : <Predict key="i" id="fi-pred-i" question="the same field change happens twice as fast (Δt halved). What happens to the induced emf?" options={[{ value: 'same', label: 'It stays the same' }, { value: 'double', label: 'It doubles' }, { value: 'half', label: 'It halves' }]} answer="double"
                explain="The emf depends on the RATE of change of flux: the same ΔΦ in half the time gives twice the emf (for half as long). This is why fast switching of coil currents produces high voltages." revealed={revealed} onReveal={() => setRevealed(true)} />}
          {mode === 'wire' ? <>
            <Plot title={`Field against distance for ${I} A: ${dnum(Bw, 3)} µT at ${rcm} cm from one conductor${pair ? `, ${dnum(Bp, 3)} µT from the go-and-return pair` : ''}`} x={{ min: 0, max: 50, label: 'distance (cm)' }} y={{ min: 0, max: ymax, label: 'B (µT)' }}
              areas={[{ points: [[0, 25], [50, 25], [50, 65], [0, 65]], color: 'var(--muted)', opacity: 0.18 }]}
              series={[{ points: sample((x) => wireField(I, x / 100) * 1e6, 1, 50, 200) }, ...(pair ? [{ points: sample((x) => pairField(I, PAIR_D, x / 100) * 1e6, 1, 50, 200), color: 'var(--el)', dash: '7 4' }] : [])]}
              markers={[{ x: rcm, y: Bw, label: `${dnum(Bw, 3)} µT` }, ...(pair ? [{ x: rcm, y: Bp, label: `${dnum(Bp, 3)} µT`, color: 'var(--el)', dy: 14 }] : [])]}
              hlines={[{ y: 45, label: 'Earth’s field (25–65 µT)', dash: '2 3' }]}
              legend={[{ label: 'single conductor', color: 'var(--accent)' }, ...(pair ? [{ label: 'go-and-return pair', color: 'var(--el)', dash: '7 4' }] : [])]} />
            <Readout items={[{ label: `one conductor at ${rcm} cm`, value: `${dnum(Bw, 3)} µT` }, ...(pair ? [{ label: 'pair (6 mm apart)', value: `${dnum(Bp, 3)} µT` }, { label: 'pair ÷ single', value: `${dnum((100 * Bp) / Bw, 2)} %` }] : [])]} />
          </> : <>
            <Plot height={200} title={`Flux through each turn rises by ${dnum(dPhi * 1e3, 3)} mWb in ${dnum(dt, 3)} s`} x={{ min: 0, max: tEnd, label: 'time (s)' }} y={{ min: 0, max: Math.max(0.01, dPhi * 1e3 * 1.15), label: 'Φ (mWb)' }}
              series={[{ points: sample(phiAt, 0, tEnd, 400) }]} />
            <Plot height={200} title={`Induced emf ${dnum(emf, 3)} V while the flux changes, zero otherwise`} x={{ min: 0, max: tEnd, label: 'time (s)' }} y={{ min: 0, max: Math.max(0.1, emf * 1.2), label: 'emf (V)' }}
              series={[{ points: sample(emfAt, 0, tEnd, 800), color: 'var(--el)' }]} />
            <Readout items={[{ label: 'flux change per turn', value: `${dnum(dPhi * 1e3, 3)} mWb` }, { label: 'rate of change', value: `${dnum(dPhi / dt, 3)} Wb/s` }, { label: 'induced emf', value: `${dnum(emf, 3)} V` }]} />
          </>}
        </div>
      </div>
    </Lab>
  );
}

/** Start/stop circuit with self-holding contact: press buttons, cut the supply, trip the overload. */
export function LatchingLab() {
  const [K, setK] = useState(false);
  const [supply, setSupply] = useState(true);
  const [ol, setOl] = useState(false);
  const [hold, setHold] = useState(true);
  const [held, setHeld] = useState<'' | 'start' | 'stop'>('');
  const [log, setLog] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const note = (s: string, k: boolean) => setLog((l) => [...l, `${s} → contactor ${k ? 'ON (motor runs)' : 'OFF (motor stopped)'}`].slice(-10));
  const step = (k: boolean, inp: { supply: boolean; start: boolean; stop: boolean; overloadTripped: boolean }) => {
    const n = nextK(hold ? k : false, inp);
    return n;
  };
  const press = (b: 'start' | 'stop') => {
    // momentary press: pressed state, then released state
    const base = { supply, overloadTripped: ol };
    const pressed = step(K, { ...base, start: b === 'start', stop: b === 'stop' });
    const released = step(pressed, { ...base, start: false, stop: false });
    setHeld(''); setK(released);
    note(`${b === 'start' ? 'Start' : 'Stop'} pressed and released`, released);
  };
  const setSupplyTo = (v: boolean) => { const n = step(K, { supply: v, start: false, stop: false, overloadTripped: ol }); setSupply(v); setK(n); note(v ? 'Supply restored' : 'Supply lost', n); };
  const setOlTo = (v: boolean) => { const n = step(K, { supply, start: false, stop: false, overloadTripped: v }); setOl(v); setK(n); note(v ? 'Overload relay tripped' : 'Overload relay reset', n); };
  const setHoldTo = (v: boolean) => { setHold(v); setK(false); note(v ? 'Self-holding contact fitted' : 'Self-holding contact removed', false); };
  const reset = () => { setK(false); setSupply(true); setOl(false); setHold(true); setHeld(''); setLog([]); setRevealed(false); };
  return (
    <Lab title="Start/stop control with a self-holding contact" onReset={reset} wide
      assumptions={['Logic model of a contactor control circuit: the coil is energised when the supply is present, the overload contact and Stop are closed, and Start or the self-holding contact is closed.', 'Buttons are momentary: each click is a press followed by a release. Contactor delays, contact bounce and drop-out voltage are not modelled.', 'A simulated circuit for understanding only. Real control circuits, emergency stops and motor protection follow the standards and procedures taught in your course. Simulation only.']}>
      <div class="stack">
        <Predict id="ll-pred" question="the motor is running. The supply fails for a few seconds and then comes back. What does the motor do?" options={[{ value: 'restart', label: 'Starts again by itself when the supply returns' }, { value: 'stay', label: 'Stays stopped until Start is pressed again' }, { value: 'half', label: 'Runs at reduced speed' }]} answer="stay"
          explain="When the supply fails, the coil releases and the self-holding contact opens. When the supply returns, nothing closes the coil circuit until Start is pressed. This prevents machines from restarting unexpectedly after a power cut." revealed={revealed} onReveal={() => setRevealed(true)} />
        <div style={{ overflowX: 'auto' }}><div style={{ minWidth: '560px' }}><LatchingCircuit K={K} start={held === 'start'} stop={held === 'stop'} overloadTripped={ol} supply={supply} hold={hold} /></div></div>
        <div class="row" role="group" aria-label="Operator controls">
          <button type="button" class="btn" id="ll-start" onClick={() => press('start')}>Press Start (S2)</button>
          <button type="button" class="btn danger" id="ll-stop" onClick={() => press('stop')}>Press Stop (S1)</button>
        </div>
        <div class="row">
          <label class="small"><input type="checkbox" id="ll-supply" checked={supply} onChange={(e) => setSupplyTo((e.target as HTMLInputElement).checked)} /> Supply present</label>
          <label class="small"><input type="checkbox" id="ll-ol" checked={ol} onChange={(e) => setOlTo((e.target as HTMLInputElement).checked)} /> Overload relay tripped</label>
          <label class="small"><input type="checkbox" id="ll-hold" checked={hold} onChange={(e) => setHoldTo((e.target as HTMLInputElement).checked)} /> Self-holding contact fitted</label>
        </div>
        <Readout items={[{ label: 'contactor K', value: K ? 'energised' : 'released' }, { label: 'motor', value: K && supply ? 'running' : 'stopped' }]} />
        {log.length > 0 && <ol class="small" aria-label="Event log" aria-live="polite">{log.map((l, i) => <li key={i}>{l}</li>)}</ol>}
      </div>
    </Lab>
  );
}
