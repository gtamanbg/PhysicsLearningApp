import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { snell, criticalAngle, thinLens, remaining, photon, photoKE } from '../../models/hs5';
import { Plot, sample } from '../figures/Plot';
import { Svg } from '../figures/circuits';
import { Arrow } from '../figures/hs2';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

const MEDIA: Record<string, { name: string; n: number }> = {
  air: { name: 'air', n: 1.0 },
  water: { name: 'water', n: 1.33 },
  glass: { name: 'glass', n: 1.5 },
  diamond: { name: 'diamond', n: 2.42 },
};

/** A ray crossing a boundary: refraction, or total internal reflection. */
export function RefractionLab() {
  const [m1, setM1] = useState('air');
  const [m2, setM2] = useState('glass');
  const [ang, setAng] = useState(40);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setM1('air'); setM2('glass'); setAng(40); setRevealed(false); };
  const n1 = MEDIA[m1].n, n2 = MEDIA[m2].n;
  const out = snell(n1, ang, n2);
  const crit = criticalAngle(n1, n2);
  const cx = 210, cy = 140, L = 120, a = (ang * Math.PI) / 180;
  const b = out === null ? 0 : (out * Math.PI) / 180;
  return (
    <Lab title="Refraction and total internal reflection" onReset={reset}
      assumptions={['Snell’s law n₁ sin θ₁ = n₂ sin θ₂ with typical refractive indices (air 1.00, water 1.33, glass 1.50, diamond 2.42); one colour of light.', 'Angles measured from the normal. A weak partial reflection always occurs as well; it is shown only when it becomes total.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="rf-m1" label="Light comes from" value={m1} options={Object.entries(MEDIA).map(([k, v]) => ({ value: k, label: `${v.name} (n = ${v.n})` }))} onChange={setM1} />
          <Select id="rf-m2" label="Into" value={m2} options={Object.entries(MEDIA).map(([k, v]) => ({ value: k, label: `${v.name} (n = ${v.n})` }))} onChange={setM2} />
          <Slider id="rf-a" label="Angle of incidence" value={ang} min={0} max={89} step={1} unit="°" onInput={setAng} />
        </div>
        <div class="stack">
          <Predict id="rf-pred" question="light goes from glass into air at 50° to the normal (the critical angle for glass is about 42°). What happens?" options={[{ value: 'bend', label: 'It bends away from the normal into the air' }, { value: 'tir', label: 'It is totally reflected back into the glass' }, { value: 'straight', label: 'It goes straight on' }]} answer="tir"
            explain="Above the critical angle there is no refracted ray: sin θ₂ would have to exceed 1. All the light reflects — total internal reflection, the principle of optical fibres." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={420} h={280} label={`Ray from ${MEDIA[m1].name} into ${MEDIA[m2].name} at ${ang}°: ${out === null ? 'total internal reflection' : `refracted at ${out.toFixed(1)}°`}.`}>
            <rect x={0} y={cy} width={420} height={140} style={{ fill: n2 > 1 ? 'var(--accent-weak)' : 'var(--surface)' }} />
            <rect x={0} y={0} width={420} height={cy} style={{ fill: n1 > 1 ? 'var(--accent-weak)' : 'var(--surface)' }} />
            <line x1={0} y1={cy} x2={420} y2={cy} style={{ stroke: 'var(--ink)', strokeWidth: 1.5 }} />
            <line x1={cx} y1={10} x2={cx} y2={270} style={{ stroke: 'var(--muted)', strokeDasharray: '5 4' }} />
            <Arrow x1={cx - L * Math.sin(a)} y1={cy - L * Math.cos(a)} x2={cx} y2={cy} c="var(--warn)" />
            {out === null
              ? <Arrow x1={cx} y1={cy} x2={cx + L * Math.sin(a)} y2={cy - L * Math.cos(a)} c="var(--warn)" />
              : <Arrow x1={cx} y1={cy} x2={cx + L * Math.sin(b)} y2={cy + L * Math.cos(b)} c="var(--warn)" />}
            <text x={10} y={20} style={Tb}>{MEDIA[m1].name} (n = {n1})</text>
            <text x={10} y={cy + 22} style={Tb}>{MEDIA[m2].name} (n = {n2})</text>
            <text x={410} y={cy + 22} text-anchor="end" style={Tb}>{out === null ? 'total internal reflection' : `θ₂ = ${out.toFixed(1)}°`}</text>
          </Svg>
          <Readout items={[{ label: 'angle of refraction', value: out === null ? 'none (TIR)' : `${dnum(out, 3)}°` }, { label: 'critical angle', value: crit === null ? 'none (n₁ ≤ n₂)' : `${dnum(crit, 3)}°` }, { label: 'speed in second medium', value: `${dnum(3e8 / n2 / 1e8, 3)} × 10⁸ m/s` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** A converging lens: image position and size. */
export function LensLab() {
  const [f, setF] = useState(10);
  const [d, setD] = useState(25);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setF(10); setD(25); setRevealed(false); };
  const r = thinLens(f, d);
  const k = 6, cx = 230, ay = 130, h = 40;
  const ox = cx - d * k;
  const finite = Number.isFinite(r.di);
  const ix = finite ? cx + r.di * k : 0, hi = finite ? h * r.m : 0;
  const show = finite && Math.abs(r.di) < 70 && Math.abs(hi) < 120;
  return (
    <Lab title="A converging lens" onReset={reset} wide
      assumptions={['Thin converging lens; 1/f = 1/d_o + 1/d_i with distances in cm; a negative image distance means a virtual image on the same side as the object.', 'Two principal rays are drawn: parallel-then-through-F, and straight through the centre.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="ln-f" label="Focal length f" value={f} min={5} max={20} step={1} unit="cm" onInput={setF} />
          <Slider id="ln-d" label="Object distance" value={d} min={2} max={35} step={1} unit="cm" onInput={setD} />
        </div>
        <div class="stack">
          <Predict id="ln-pred" question="an object is placed closer to a converging lens than its focal point (as with a magnifying glass). The image is:" options={[{ value: 'real', label: 'real, inverted, on the far side' }, { value: 'virtual', label: 'virtual, upright and magnified, on the same side' }, { value: 'none', label: 'not formed at all' }]} answer="virtual"
            explain="Inside f the rays still diverge after the lens; traced back, they appear to come from a larger upright image behind the object. That is a magnifying glass." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={460} h={260} label={`Object ${d} cm from a lens of focal length ${f} cm. ${finite ? `Image ${Math.abs(r.di).toFixed(1)} cm ${r.real ? 'behind the lens, real and inverted' : 'in front of the lens, virtual and upright'}, magnification ${Math.abs(r.m).toFixed(2)}.` : 'Object at the focal point: no image (parallel rays).'}`}>
            <line x1={0} y1={ay} x2={460} y2={ay} style={{ stroke: 'var(--muted)' }} />
            <path d={`M${cx},${ay - 110} Q${cx + 14},${ay} ${cx},${ay + 110} Q${cx - 14},${ay} ${cx},${ay - 110}`} style={{ fill: 'var(--accent-weak)', stroke: 'var(--accent)', strokeWidth: 2 }} />
            {[-1, 1].map((s) => <g key={s}><circle cx={cx + s * f * k} cy={ay} r={3} style={{ fill: 'var(--ink)' }} /><text x={cx + s * f * k} y={ay + 16} text-anchor="middle" style={T}>F</text></g>)}
            <Arrow x1={ox} y1={ay} x2={ox} y2={ay - h} c="var(--warn)" w={3} />
            <line x1={ox} y1={ay - h} x2={cx} y2={ay - h} style={{ stroke: 'var(--warn)', strokeWidth: 1.5 }} />
            <line x1={cx} y1={ay - h} x2={cx + 230} y2={ay - h + (230 * h) / (f * k)} style={{ stroke: 'var(--warn)', strokeWidth: 1.5 }} />
            <line x1={ox} y1={ay - h} x2={cx + 230} y2={ay - h + (h * (cx + 230 - ox)) / (cx - ox)} style={{ stroke: 'var(--warn)', strokeWidth: 1.5 }} />
            {show && <Arrow x1={ix} y1={ay} x2={ix} y2={ay - hi} c="var(--el)" w={3} />}
            {show && !r.real && <line x1={ix} y1={ay - hi} x2={cx} y2={ay - h} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />}
            <text x={10} y={20} style={Tb}>{!finite ? 'no image: rays leave parallel' : r.real ? 'real, inverted image' : 'virtual, upright image'}</text>
          </Svg>
          <Readout items={[{ label: 'image distance', value: finite ? `${dnum(r.di, 3)} cm` : '∞' }, { label: 'magnification', value: finite ? `${dnum(r.m, 3)}` : '—' }, { label: 'image', value: !finite ? 'none' : `${r.real ? 'real' : 'virtual'}, ${r.upright ? 'upright' : 'inverted'}, ${Math.abs(r.m) > 1 ? 'magnified' : 'diminished'}` }, { label: 'lens power', value: `${dnum(100 / f, 3)} D` }]} />
        </div>
      </div>
    </Lab>
  );
}

const ISOTOPES: Record<string, { name: string; T: number; unit: string }> = {
  i131: { name: 'iodine-131', T: 8.0, unit: 'days' },
  tc99m: { name: 'technetium-99m', T: 6.0, unit: 'hours' },
  co60: { name: 'cobalt-60', T: 5.27, unit: 'years' },
  c14: { name: 'carbon-14', T: 5730, unit: 'years' },
};

/** Exponential decay of a radioactive sample. */
export function DecayLab() {
  const [iso, setIso] = useState('i131');
  const [hl, setHl] = useState(3);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setIso('i131'); setHl(3); setRevealed(false); };
  const I = ISOTOPES[iso];
  const t = hl * I.T;
  const left = remaining(100, I.T, t);
  return (
    <Lab title="Radioactive decay and half-life" onReset={reset}
      assumptions={['Large number of nuclei: the fraction remaining follows N = N₀(½)^(t/T). Which nucleus decays next is random; only the average is predictable.', 'Half-lives are rounded textbook values. Conceptual simulation only — no practical work with radioactive sources.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="dc-iso" label="Isotope" value={iso} options={Object.entries(ISOTOPES).map(([k, v]) => ({ value: k, label: `${v.name} (T½ = ${v.T} ${v.unit})` }))} onChange={setIso} />
          <Slider id="dc-n" label="Time elapsed (in half-lives)" value={hl} min={0} max={8} step={0.5} unit="" onInput={setHl} format={(v) => v.toFixed(1)} />
        </div>
        <div class="stack">
          <Predict id="dc-pred" question="after two half-lives, what fraction of a radioactive sample is left undecayed?" options={[{ value: '0', label: 'None: two halves make a whole' }, { value: '25', label: 'A quarter' }, { value: '50', label: 'Half' }]} answer="25"
            explain="Each half-life halves what is LEFT: ½ × ½ = ¼. It never quite reaches zero." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`${I.name}: ${dnum(left, 3)} % left after ${dnum(t, 4)} ${I.unit}`} x={{ min: 0, max: 8 * I.T, label: `time (${I.unit})` }} y={{ min: 0, max: 105, label: 'undecayed nuclei (%)' }}
            series={[{ points: sample((x) => remaining(100, I.T, x), 0, 8 * I.T, 200), width: 2.5 }]}
            markers={[{ x: t, y: left, label: `${dnum(left, 3)} %`, anchor: hl > 6 ? 'end' : 'start', dy: -8 }]} />
          <Readout items={[{ label: 'time elapsed', value: `${dnum(t, 4)} ${I.unit}` }, { label: 'remaining', value: `${dnum(left, 3)} %` }, { label: 'decayed', value: `${dnum(100 - left, 3)} %` }]} />
        </div>
      </div>
    </Lab>
  );
}

const METALS: Record<string, { name: string; phi: number }> = {
  cs: { name: 'caesium', phi: 2.1 },
  na: { name: 'sodium', phi: 2.3 },
  zn: { name: 'zinc', phi: 4.3 },
  cu: { name: 'copper', phi: 4.7 },
};

/** Photons and the photoelectric effect. */
export function PhotoelectricLab() {
  const [nm, setNm] = useState(500);
  const [metal, setMetal] = useState('na');
  const [bright, setBright] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setNm(500); setMetal('na'); setBright(50); setRevealed(false); };
  const p = photon(nm * 1e-9);
  const ke = photoKE(nm * 1e-9, METALS[metal].phi);
  return (
    <Lab title="Photons and the photoelectric effect" onReset={reset}
      assumptions={['Photon energy E = hf = hc/λ; an electron is emitted only if E exceeds the metal’s work function φ; maximum kinetic energy hf − φ.', 'Work functions are typical values for clean surfaces. Brightness changes the NUMBER of photons per second, not the energy of each.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="pe-nm" label="Wavelength" value={nm} min={200} max={800} step={10} unit="nm" onInput={setNm} />
          <Select id="pe-metal" label="Metal" value={metal} options={Object.entries(METALS).map(([k, v]) => ({ value: k, label: `${v.name} (φ = ${v.phi} eV)` }))} onChange={setMetal} />
          <Slider id="pe-b" label="Brightness" value={bright} min={0} max={100} step={10} unit="%" onInput={setBright} />
        </div>
        <div class="stack">
          <Predict id="pe-pred" question="red light (700 nm) does not eject electrons from zinc. What happens if the red light is made ten times brighter?" options={[{ value: 'yes', label: 'Electrons are now ejected' }, { value: 'no', label: 'Still no electrons' }, { value: 'slow', label: 'Electrons are ejected after a delay' }]} answer="no"
            explain="Each 700 nm photon carries only 1.8 eV, less than zinc’s 4.3 eV. More photons of the same energy still cannot free an electron — the key evidence that light comes in quanta." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={420} h={120} label={`${nm} nm light on ${METALS[metal].name}: ${ke === null || bright === 0 ? 'no electrons emitted' : `electrons emitted with up to ${ke.toFixed(2)} eV`}.`}>
            <rect x={300} y={20} width={20} height={90} style={{ fill: 'var(--muted)' }} />
            {Array.from({ length: Math.round(bright / 20) }, (_, i) => <Arrow key={i} x1={40} y1={30 + i * 18} x2={292} y2={30 + i * 18} c="var(--warn)" w={1.5} />)}
            {ke !== null && bright > 0 && Array.from({ length: Math.round(bright / 20) }, (_, i) => <Arrow key={`e${i}`} x1={330} y1={30 + i * 18} x2={340 + Math.min(70, ke * 25)} y2={22 + i * 18} c="var(--accent)" w={1.5} />)}
            <text x={40} y={16} style={T}>photons</text>
            <text x={312} y={16} text-anchor="middle" style={T}>{METALS[metal].name}</text>
          </Svg>
          <Readout items={[{ label: 'photon energy', value: `${dnum(p.eV, 3)} eV` }, { label: 'frequency', value: `${dnum(p.f / 1e14, 3)} × 10¹⁴ Hz` }, { label: 'work function', value: `${METALS[metal].phi} eV` }, { label: 'max kinetic energy of electrons', value: ke === null || bright === 0 ? 'no emission' : `${dnum(ke, 3)} eV` }]} />
        </div>
      </div>
    </Lab>
  );
}
