import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { springPeriod, pendulumPeriod, shm, coulombForce } from '../../models/hs4';
import { Plot, sample } from '../figures/Plot';

/** Pendulum or mass on a spring: period and displacement–time graph. */
export function OscillationLab() {
  const [kind, setKind] = useState<'pendulum' | 'spring'>('pendulum');
  const [L, setL] = useState(1);
  const [m, setM] = useState(0.5);
  const [k, setK] = useState(20);
  const [A, setA] = useState(5);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setKind('pendulum'); setL(1); setM(0.5); setK(20); setA(5); setRevealed(false); };
  const Tp = kind === 'pendulum' ? pendulumPeriod(L) : springPeriod(m, k);
  const x = shm(A, Tp);
  return (
    <Lab title="Oscillations: pendulum and spring" onReset={reset}
      assumptions={['Simple harmonic motion: no friction or air resistance, so the amplitude stays constant.', 'Pendulum: small swings (below about 15°), light string, g = 9.81 m/s². Spring: light spring obeying Hooke’s law.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="os-kind" label="Oscillator" value={kind} options={[{ value: 'pendulum', label: 'simple pendulum' }, { value: 'spring', label: 'mass on a spring' }]} onChange={setKind} />
          {kind === 'pendulum'
            ? <Slider id="os-L" label="Length L" value={L} min={0.1} max={4} step={0.1} unit="m" onInput={setL} format={(v) => v.toFixed(1)} />
            : <>
              <Slider id="os-m" label="Mass m" value={m} min={0.1} max={2} step={0.1} unit="kg" onInput={setM} format={(v) => v.toFixed(1)} />
              <Slider id="os-k" label="Spring constant k" value={k} min={5} max={100} step={5} unit="N/m" onInput={setK} />
            </>}
          <Slider id="os-A" label="Amplitude" value={A} min={1} max={10} step={1} unit="cm" onInput={setA} />
        </div>
        <div class="stack">
          <Predict id="os-pred" question="a pendulum’s length is made four times longer. Its period:" options={[{ value: '4', label: 'becomes 4 times longer' }, { value: '2', label: 'doubles' }, { value: '1', label: 'stays the same' }]} answer="2"
            explain="T = 2π√(L/g): four times the length gives √4 = 2 times the period. The amplitude and the bob’s mass do not matter (for small swings)." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Displacement against time: period ${dnum(Tp, 3)} s, amplitude ${A} cm`} x={{ min: 0, max: 3 * Tp, label: 'time (s)' }} y={{ min: -11, max: 11, label: 'displacement (cm)' }}
            series={[{ points: sample(x, 0, 3 * Tp, 300), width: 2.5 }]} hlines={[{ y: 0, dash: '3 4' }]}
            vlines={[{ x: Tp, label: 'T', dash: '2 4' }]} />
          <Readout items={[{ label: 'period T', value: `${dnum(Tp, 3)} s` }, { label: 'frequency f = 1/T', value: `${dnum(1 / Tp, 3)} Hz` }, { label: 'oscillations per minute', value: `${dnum(60 / Tp, 3)}` }]} />
        </div>
      </div>
    </Lab>
  );
}

const MEDIA: Record<string, { name: string; v: number }> = {
  air: { name: 'air (20 °C)', v: 343 },
  water: { name: 'water', v: 1480 },
  steel: { name: 'steel', v: 5960 },
};

/** A travelling wave: v = fλ on a rope (choose v) or for sound in a medium (v fixed by the medium). */
export function WaveLab({ mode = 'rope' }: { mode?: 'rope' | 'sound' }) {
  const [f, setF] = useState(mode === 'rope' ? 2 : 440);
  const [v, setV] = useState(4);
  const [medium, setMedium] = useState('air');
  const [A, setA] = useState(1);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setF(mode === 'rope' ? 2 : 440); setV(4); setMedium('air'); setA(1); setRevealed(false); };
  const speed = mode === 'rope' ? v : MEDIA[medium].v;
  const lambda = speed / f;
  const xmax = mode === 'rope' ? 10 : Math.max(lambda * 3, 0.1);
  return (
    <Lab title={mode === 'rope' ? 'Waves on a rope: v = fλ' : 'Sound waves: v = fλ'} onReset={reset}
      assumptions={mode === 'rope' ? ['A sinusoidal wave on a long, uniform rope; the wave speed is set by the rope’s tension and mass, independently of the frequency.', 'Snapshot at one instant; the shape moves along at speed v.'] : ['Sound speed set by the medium: about 343 m/s in air at 20 °C, 1480 m/s in water, 5960 m/s in steel (longitudinal waves).', 'The graph shows pressure variation along the wave at one instant.']}>
      <div class="lab-body">
        <div class="controls">
          {mode === 'rope'
            ? <>
              <Slider id="wv-f" label="Frequency" value={f} min={0.5} max={5} step={0.5} unit="Hz" onInput={setF} format={(x) => x.toFixed(1)} />
              <Slider id="wv-v" label="Wave speed" value={v} min={1} max={10} step={0.5} unit="m/s" onInput={setV} format={(x) => x.toFixed(1)} />
              <Slider id="wv-A" label="Amplitude" value={A} min={0.2} max={2} step={0.2} unit="m" onInput={setA} format={(x) => x.toFixed(1)} />
            </>
            : <>
              <Slider id="wv-f" label="Frequency" value={f} min={20} max={2000} step={20} unit="Hz" onInput={setF} />
              <Select id="wv-medium" label="Medium" value={medium} options={Object.entries(MEDIA).map(([key, mm]) => ({ value: key, label: `${mm.name}, ${mm.v} m/s` }))} onChange={setMedium} />
            </>}
        </div>
        <div class="stack">
          <Predict id="wv-pred" question={mode === 'rope' ? 'on the same rope you double the frequency. What happens to the wavelength?' : 'a 440 Hz note passes from air into water, where sound travels about 4.3 times faster. What happens?'}
            options={mode === 'rope' ? [{ value: 'half', label: 'It halves' }, { value: 'same', label: 'It stays the same' }, { value: 'double', label: 'It doubles' }] : [{ value: 'f', label: 'The frequency rises 4.3 times' }, { value: 'lambda', label: 'The frequency stays 440 Hz; the wavelength becomes 4.3 times longer' }, { value: 'none', label: 'Nothing changes' }]}
            answer={mode === 'rope' ? 'half' : 'lambda'}
            explain={mode === 'rope' ? 'The speed is fixed by the rope, so λ = v/f halves when f doubles.' : 'The source sets the frequency; the medium sets the speed; the wavelength adjusts: λ = v/f.'} revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Snapshot of the wave: λ = ${dnum(lambda, 3)} m`} x={{ min: 0, max: xmax, label: 'distance (m)' }} y={{ min: -2.2, max: 2.2, label: mode === 'rope' ? 'displacement (m)' : 'pressure variation (relative)' }}
            series={[{ points: sample((x) => (mode === 'rope' ? A : 1) * Math.sin((2 * Math.PI * x) / lambda), 0, xmax, 400), width: 2.5 }]} hlines={[{ y: 0, dash: '3 4' }]} />
          <Readout items={[{ label: 'wave speed v', value: `${dnum(speed, 4)} m/s` }, { label: 'frequency f', value: `${dnum(f, 4)} Hz` }, { label: 'wavelength λ = v/f', value: `${dnum(lambda, 3)} m` }, { label: 'period T = 1/f', value: `${dnum(1 / f, 3)} s` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Coulomb’s law between two point charges. */
export function CoulombLab() {
  const [q1, setQ1] = useState(2);
  const [q2, setQ2] = useState(-3);
  const [rcm, setR] = useState(10);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setQ1(2); setQ2(-3); setR(10); setRevealed(false); };
  const F = coulombForce(q1 * 1e-6, q2 * 1e-6, rcm / 100);
  const attract = F < 0;
  return (
    <Lab title="Force between two charges (Coulomb’s law)" onReset={reset}
      assumptions={['Two point charges in air (vacuum value of k = 8.99 × 10⁹ N·m²/C²).', 'Charges in microcoulombs (µC); r between centres.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="cl-q1" label="Charge q₁" value={q1} min={-5} max={5} step={0.5} unit="µC" onInput={setQ1} format={(v) => v.toFixed(1)} />
          <Slider id="cl-q2" label="Charge q₂" value={q2} min={-5} max={5} step={0.5} unit="µC" onInput={setQ2} format={(v) => v.toFixed(1)} />
          <Slider id="cl-r" label="Separation r" value={rcm} min={2} max={50} step={1} unit="cm" onInput={setR} />
        </div>
        <div class="stack">
          <Predict id="cl-pred" question="the separation between two charges is halved. The force between them:" options={[{ value: '2', label: 'doubles' }, { value: '4', label: 'becomes four times larger' }, { value: '0.5', label: 'halves' }]} answer="4"
            explain="F ∝ 1/r²: half the distance gives four times the force — the same inverse-square law as gravity." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Size of the force against separation for these charges; now ${dnum(Math.abs(F), 3)} N at ${rcm} cm`} x={{ min: 0, max: 50, label: 'separation r (cm)' }} y={{ min: 0, max: Math.max(1, Math.abs(coulombForce(q1 * 1e-6, q2 * 1e-6, 0.02)) * 1.05), label: '|F| (N)' }}
            series={[{ points: sample((r) => Math.abs(coulombForce(q1 * 1e-6, q2 * 1e-6, r / 100)), 2, 50, 200), width: 2.5 }]}
            markers={[{ x: rcm, y: Math.abs(F), label: `${dnum(Math.abs(F), 3)} N`, anchor: 'start', dy: -8 }]} />
          <Readout items={[{ label: 'size of the force', value: `${dnum(Math.abs(F), 3)} N` }, { label: 'direction', value: F === 0 ? 'no force' : attract ? 'attraction (unlike charges)' : 'repulsion (like charges)' }, { label: 'force at half the distance', value: `${dnum(Math.abs(F) * 4, 3)} N` }]} />
        </div>
      </div>
    </Lab>
  );
}
