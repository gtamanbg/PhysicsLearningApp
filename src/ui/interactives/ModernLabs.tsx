import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { doubleSlit, singleSlit, grating, gratingAngle, gamma, relKE, planck, wienPeak, stefan } from '../../models/col6';
import { Plot, sample } from '../figures/Plot';

type Mode = 'double' | 'single' | 'grating';

/** Interference and diffraction patterns. */
export function InterferenceLab({ mode: m0 = 'double' }: { mode?: Mode }) {
  const [mode, setMode] = useState<Mode>(m0);
  const [nm, setNm] = useState(600), [dmm, setD] = useState(0.2), [amm, setA] = useState(0.05), [lpm, setLpm] = useState(600), [L, setL] = useState(2);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMode(m0); setNm(600); setD(0.2); setA(0.05); setLpm(600); setL(2); setRevealed(false); };
  const lam = nm * 1e-9, d = dmm * 1e-3, a = amm * 1e-3, dg = 1e-3 / lpm;
  const deg = (x: number) => (x * 180) / Math.PI, rad = (x: number) => (x * Math.PI) / 180;
  const span = mode === 'grating' ? 89 : deg(Math.asin(Math.min(1, (mode === 'double' ? 4.5 * lam / d : 3.5 * lam / a))));
  const I = (th: number) => mode === 'double' ? doubleSlit(d, lam, rad(th)) : mode === 'single' ? singleSlit(a, lam, rad(th)) : grating(8, dg, lam, rad(th));
  const orders = [1, 2, 3].map((m) => gratingAngle(dg, m, lam));
  const items = mode === 'double'
    ? [{ label: 'fringe spacing λL/d', value: `${dnum((lam * L) / d * 1000, 3)} mm` }, { label: 'first bright fringe', value: `${dnum(deg(Math.asin(lam / d)), 3)}°` }, { label: 'path difference there', value: `${nm} nm = 1λ` }]
    : mode === 'single'
      ? [{ label: 'first minimum (a sin θ = λ)', value: `${dnum(deg(Math.asin(Math.min(1, lam / a))), 3)}°` }, { label: 'central maximum width 2λL/a', value: `${dnum((2 * lam * L) / a * 1000, 3)} mm` }]
      : [{ label: 'slit spacing d', value: `${dnum(dg * 1e6, 4)} µm` }, ...orders.map((o, i) => ({ label: `order ${i + 1}`, value: o === null ? 'none (sin θ > 1)' : `${dnum(o, 4)}°` }))];
  return (
    <Lab title="Interference and diffraction of light" onReset={reset} wide
      assumptions={['Monochromatic light, normal incidence, screen far away (Fraunhofer conditions).', 'Double slits treated as very narrow (no single-slit envelope); the grating has 8 illuminated slits so its peaks are visibly finite — real gratings have thousands and much sharper lines.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="if-mode" label="Aperture" value={mode} options={[{ value: 'double', label: 'double slit' }, { value: 'single', label: 'single slit' }, { value: 'grating', label: 'diffraction grating' }]} onChange={setMode} />
          <Slider id="if-l" label="Wavelength" value={nm} min={400} max={700} step={10} unit="nm" onInput={setNm} />
          {mode === 'double' && <Slider id="if-d" label="Slit separation d" value={dmm} min={0.05} max={1} step={0.05} unit="mm" onInput={setD} format={(v) => v.toFixed(2)} />}
          {mode === 'single' && <Slider id="if-a" label="Slit width a" value={amm} min={0.01} max={0.2} step={0.01} unit="mm" onInput={setA} format={(v) => v.toFixed(2)} />}
          {mode === 'grating' && <Slider id="if-g" label="Lines per mm" value={lpm} min={100} max={1200} step={50} unit="/mm" onInput={setLpm} />}
          {mode !== 'grating' && <Slider id="if-L" label="Screen distance L" value={L} min={0.5} max={4} step={0.5} unit="m" onInput={setL} format={(v) => v.toFixed(1)} />}
        </div>
        <div class="stack">
          <Predict id="if-pred" question="in a double-slit experiment the slits are moved closer together. The bright fringes on the screen:" options={[{ value: 'apart', label: 'spread further apart' }, { value: 'closer', label: 'crowd closer together' }, { value: 'same', label: 'stay where they are' }]} answer="apart"
            explain="Fringe spacing λL/d grows as d shrinks: a smaller aperture spreads light more. Use the double-slit setting to check." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Intensity against angle (${mode === 'double' ? 'double slit' : mode === 'single' ? 'single slit' : 'grating'}, ${nm} nm)`} x={{ min: -span, max: span, label: 'angle θ (°)' }} y={{ min: 0, max: 1.1, label: 'relative intensity' }}
            series={[{ points: sample(I, -span, span, mode === 'grating' ? 3000 : 800), width: 2 }]} />
          <Readout items={items} />
        </div>
      </div>
    </Lab>
  );
}

/** Time dilation, length contraction and relativistic energy. */
export function RelativityLab() {
  const [beta, setBeta] = useState(0.995), [tau0, setTau0] = useState(2.2), [L0, setL0] = useState(100);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setBeta(0.995); setTau0(2.2); setL0(100); setRevealed(false); };
  const g = gamma(beta), ke = relKE(beta), c = 2.998e8;
  return (
    <Lab title="Special relativity: moving clocks and rulers" onReset={reset} wide
      assumptions={['Inertial frames; the object moves at constant speed v relative to the lab.', 'Default: a muon (proper lifetime 2.2 µs) produced high in the atmosphere at 0.995c.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="sr-b" label="Speed v/c" value={beta} min={0} max={0.999} step={0.001} unit="c" onInput={setBeta} format={(v) => v.toFixed(3)} />
          <Slider id="sr-t" label="Proper time interval" value={tau0} min={0.5} max={10} step={0.1} unit="µs" onInput={setTau0} format={(v) => v.toFixed(1)} />
          <Slider id="sr-L" label="Proper length" value={L0} min={10} max={1000} step={10} unit="m" onInput={setL0} />
        </div>
        <div class="stack">
          <Predict id="sr-pred" question="a muon lives 2.2 µs in its own frame and travels at 0.995c. Without relativity it would cover about 660 m. In the lab frame it actually covers about:" options={[{ value: '660', label: '660 m' }, { value: '6600', label: '6.6 km' }, { value: '66', label: '66 m' }]} answer="6600"
            explain="γ ≈ 10 at 0.995c, so its lifetime in the lab is about 22 µs and it travels about 6.6 km — which is why muons made 10–15 km up reach the ground in large numbers." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Lorentz factor; at v = ${beta.toFixed(3)}c, γ = ${dnum(g, 4)}`} x={{ min: 0, max: 1, label: 'v/c' }} y={{ min: 0, max: 25, label: 'γ' }}
            series={[{ points: sample(gamma, 0, 0.9991, 400), width: 2.5 }]} markers={[{ x: beta, y: Math.min(g, 25), label: `γ = ${dnum(g, 3)}`, anchor: beta > 0.7 ? 'end' : 'start', dy: -8 }]} />
          <Readout items={[{ label: 'γ', value: dnum(g, 4) }, { label: 'dilated time γΔt₀', value: `${dnum(g * tau0, 4)} µs` }, { label: 'distance in that time', value: `${dnum((beta * c * g * tau0 * 1e-6) / 1000, 3)} km` }, { label: 'without relativity', value: `${dnum((beta * c * tau0 * 1e-6) / 1000, 3)} km` }, { label: 'contracted length L₀/γ', value: `${dnum(L0 / g, 4)} m` }, { label: 'KE / mc²: relativistic vs ½mv²', value: `${dnum(ke.rel, 3)} vs ${dnum(ke.classical, 3)}` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Blackbody spectrum at a chosen temperature. */
export function BlackbodyLab() {
  const [T, setT] = useState(5800);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setT(5800); setRevealed(false); };
  const lp = wienPeak(T), peak = planck(lp, T) * 1e-9 / 1000; // kW/(m²·sr·nm)
  const xmax = Math.min(5000, Math.max(1500, lp * 1e9 * 4));
  const band = lp < 380e-9 ? 'ultraviolet' : lp > 750e-9 ? 'infrared' : 'visible';
  return (
    <Lab title="Blackbody radiation" onReset={reset} wide
      assumptions={['An ideal blackbody (emissivity 1); Planck’s law for the spectrum.', 'Wien’s constant b = 2.898 × 10⁻³ m·K; Stefan–Boltzmann σ = 5.670 × 10⁻⁸ W/(m²·K⁴).']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="bb-T" label="Temperature" value={T} min={1000} max={12000} step={100} unit="K" onInput={setT} />
        </div>
        <div class="stack">
          <Predict id="bb-pred" question="the absolute temperature of a blackbody is doubled. The total power it radiates per square metre:" options={[{ value: '2', label: 'doubles' }, { value: '4', label: 'increases 4 times' }, { value: '16', label: 'increases 16 times' }]} answer="16"
            explain="Stefan–Boltzmann: P/A = σT⁴, and 2⁴ = 16. The peak wavelength halves (Wien)." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Planck spectrum at ${T} K; peak at ${dnum(lp * 1e9, 4)} nm`} x={{ min: 100, max: xmax, label: 'wavelength (nm)' }} y={{ min: 0, max: peak * 1.15, label: 'kW/(m²·sr·nm)' }}
            series={[{ points: sample((nm) => planck(nm * 1e-9, T) * 1e-9 / 1000, 100, xmax, 400), width: 2.5 }]}
            vlines={[{ x: 380, dash: '3 4', label: '380' }, { x: 750, dash: '3 4', label: '750 nm' }]} />
          <Readout items={[{ label: 'peak wavelength b/T', value: `${dnum(lp * 1e9, 4)} nm (${band})` }, { label: 'power per m² σT⁴', value: `${dnum(stefan(T) / 1e6, 4)} MW/m²` }, { label: 'compared with 5800 K', value: `× ${dnum((T / 5800) ** 4, 3)}` }]} />
        </div>
      </div>
    </Lab>
  );
}
