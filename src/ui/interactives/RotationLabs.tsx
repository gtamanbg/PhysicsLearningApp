import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Slider, dnum } from './common';
import { SHAPES, rollDown, skater, orbitFrom, orbitPath, shmMotion, stringWaveSpeed, harmonic, R_E, G_N, M_E } from '../../models/col3';
import { Plot, sample } from '../figures/Plot';
import { Svg } from '../figures/circuits';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;

/** A race down an incline: hoop, disc, spheres and a frictionless sliding block. */
export function RollingLab() {
  const [deg, setDeg] = useState(20), [L, setL] = useState(2);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setDeg(20); setL(2); setRevealed(false); };
  const rows = [...Object.entries(SHAPES).map(([key, s]) => ({ key, name: s.name, ...rollDown(s.k, deg, L) })), { key: 'block', name: 'sliding block (no friction)', ...rollDown(0, deg, L) }].sort((a, b) => a.t - b.t);
  const tmax = Math.max(...rows.map((r) => r.t));
  return (
    <Lab title="Rolling race down an incline" onReset={reset}
      assumptions={['Rolling without slipping from rest; a = g sin θ/(1 + I/MR²). Rolling friction and air resistance neglected.', 'The sliding block slides with no friction at all, for comparison: a = g sin θ.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="rl-th" label="Incline angle" value={deg} min={5} max={45} step={1} unit="°" onInput={setDeg} />
          <Slider id="rl-L" label="Length of slope" value={L} min={0.5} max={5} step={0.5} unit="m" onInput={setL} format={(v) => v.toFixed(1)} />
        </div>
        <div class="stack">
          <Predict id="rl-pred" question="a solid sphere and a hoop of the same mass and radius are released together on a slope. Which reaches the bottom first?" options={[{ value: 'sphere', label: 'The solid sphere' }, { value: 'hoop', label: 'The hoop' }, { value: 'same', label: 'They tie' }]} answer="sphere"
            explain="The hoop’s mass is all at the rim, so more of its energy goes into rotation (I = MR² vs ⅖MR²). Mass and radius cancel: any solid sphere beats any hoop." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={420} h={30 + rows.length * 34} label={`Finishing times: ${rows.map((r) => `${r.name} ${r.t.toFixed(2)} s`).join('; ')}.`}>
            {rows.map((r, i) => <g key={r.key}>
              <rect x={150} y={14 + i * 34} width={Math.max(2, (250 * r.t) / tmax)} height={20} style={{ fill: r.key === 'block' ? 'var(--muted)' : 'var(--accent)', opacity: 0.85 }} />
              <text x={144} y={29 + i * 34} text-anchor="end" style={T}>{r.name}</text>
              <text x={156} y={29 + i * 34} style={{ ...T, fill: 'var(--surface)' }}>{r.t.toFixed(2)} s</text>
            </g>)}
          </Svg>
          <Readout items={rows.map((r) => ({ label: r.name, value: `${dnum(r.a, 3)} m/s², ${dnum(r.v, 3)} m/s at bottom` }))} />
        </div>
      </div>
    </Lab>
  );
}

/** A spinning skater pulls in her arms. */
export function SkaterLab() {
  const [I1, setI1] = useState(4.0), [I2, setI2] = useState(1.6), [rps, setRps] = useState(1);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setI1(4.0); setI2(1.6); setRps(1); setRevealed(false); };
  const s = skater(I1, 2 * Math.PI * rps, I2);
  return (
    <Lab title="Conservation of angular momentum: the spinning skater" onReset={reset}
      assumptions={['No external torque about the vertical axis (ice friction neglected), so L = Iω is constant.', 'Moments of inertia are typical values for an adult with arms out and arms in.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="sk-I1" label="I with arms out" value={I1} min={2} max={6} step={0.2} unit="kg·m²" onInput={setI1} format={(v) => v.toFixed(1)} />
          <Slider id="sk-I2" label="I with arms in" value={I2} min={0.8} max={3} step={0.1} unit="kg·m²" onInput={setI2} format={(v) => v.toFixed(1)} />
          <Slider id="sk-w" label="Initial spin" value={rps} min={0.5} max={3} step={0.5} unit="rev/s" onInput={setRps} format={(v) => v.toFixed(1)} />
        </div>
        <div class="stack">
          <Predict id="sk-pred" question="when the skater pulls her arms in and spins faster, what happens to her rotational kinetic energy?" options={[{ value: 'same', label: 'It stays the same: energy is conserved' }, { value: 'up', label: 'It increases' }, { value: 'down', label: 'It decreases' }]} answer="up"
            explain="L = Iω is conserved, so K = L²/(2I) rises as I falls. The extra energy is the work her muscles do pulling her arms inwards." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'final spin', value: `${dnum(s.w2 / (2 * Math.PI), 3)} rev/s` }, { label: 'angular momentum (both)', value: `${dnum(I1 * 2 * Math.PI * rps, 3)} kg·m²/s` }, { label: 'kinetic energy before', value: `${dnum(s.K1, 3)} J` }, { label: 'kinetic energy after', value: `${dnum(s.K2, 3)} J` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Launch a satellite horizontally at a chosen altitude and speed. */
export function OrbitLab() {
  const [alt, setAlt] = useState(400), [frac, setFrac] = useState(1.0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setAlt(400); setFrac(1.0); setRevealed(false); };
  const r0 = R_E + alt * 1000, vc = Math.sqrt((G_N * M_E) / r0), v0 = frac * vc;
  const o = orbitFrom(r0, v0);
  const tMax = o.bound ? Math.min(o.T, 2e5) : 6e4;
  const pts = orbitPath(r0, v0, tMax);
  const crashes = Math.min(...pts.map(([x, y]) => Math.hypot(x, y))) < R_E;
  const extent = o.bound ? Math.min(Math.max(o.rApo, r0), 12 * r0) : 4 * r0;
  const S = Math.max(extent, 1.6 * R_E) * 1.1, sc = 165 / S;
  const d = 'M' + pts.filter((_, i) => i % 3 === 0).map(([x, y]) => `${(200 + x * sc).toFixed(1)},${(180 - y * sc).toFixed(1)}`).join(' L');
  return (
    <Lab title="Orbits: launch speed and orbit shape" onReset={reset}
      assumptions={['Two-body Newtonian gravity around the Earth (M = 5.97 × 10²⁴ kg, R = 6371 km); no atmosphere; launched horizontally.', 'The path is integrated numerically; energies and eccentricity come from the exact two-body formulas.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="or-alt" label="Launch altitude" value={alt} min={200} max={36000} step={100} unit="km" onInput={setAlt} />
          <Slider id="or-v" label="Speed / circular speed" value={frac} min={0.7} max={1.5} step={0.02} unit="" onInput={setFrac} format={(v) => v.toFixed(2)} />
        </div>
        <div class="stack">
          <Predict id="or-pred" question="from low orbit, by what factor must the horizontal speed exceed the circular-orbit speed to escape the Earth completely?" options={[{ value: '2', label: '2' }, { value: '1.41', label: '√2 ≈ 1.41' }, { value: '1.1', label: 'Just over 1' }]} answer="1.41"
            explain="Escape needs ½v² ≥ GM/r, circular orbit needs v² = GM/r: the ratio is √2. Between 1 and 1.41 the orbit is an ellipse." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={400} h={360} label={`Orbit from ${alt} km at ${dnum(v0 / 1000, 3)} km/s: ${crashes ? 'it hits the Earth' : o.bound ? `an ellipse of eccentricity ${o.e.toFixed(2)}` : 'it escapes'}.`}>
            <circle cx={200} cy={180} r={R_E * sc} style={{ fill: 'var(--accent-weak)', stroke: 'var(--accent)' }} />
            <path d={d} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 2 }} />
            <circle cx={200 + r0 * sc} cy={180} r={4} style={{ fill: 'var(--warn)' }} />
            <text x={10} y={20} style={T}>{crashes ? 'hits the Earth' : o.bound ? (o.e < 0.01 ? 'circular orbit' : `ellipse, e = ${o.e.toFixed(2)}`) : 'escapes (unbound)'}</text>
          </Svg>
          <Readout items={[{ label: 'launch speed', value: `${dnum(v0 / 1000, 4)} km/s` }, { label: 'circular speed here', value: `${dnum(vc / 1000, 4)} km/s` }, { label: 'escape speed here', value: `${dnum((Math.SQRT2 * vc) / 1000, 4)} km/s` }, { label: 'period', value: o.bound ? `${dnum(o.T / 60, 4)} min` : '—' }, { label: 'farthest distance from centre', value: o.bound ? `${dnum(o.rApo / 1000, 4)} km` : '∞' }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Mass on a spring: x(t), energies, optional damping. */
export function ShmEnergyLab() {
  const [m, setM] = useState(0.5), [k, setK] = useState(20), [b, setB] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setM(0.5); setK(20); setB(0); setRevealed(false); };
  const s = shmMotion(m, k, 0.1, b);
  const tmax = 4 * s.T;
  const E0 = 0.5 * k * 0.01;
  return (
    <Lab title="Simple harmonic motion: displacement and energy" onReset={reset} wide
      assumptions={['Mass on an ideal spring released from x = 10 cm at rest; optional linear damping force −bv.', 'Kinetic energy ½mv², elastic energy ½kx²; with b = 0 their sum is constant.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="sh-m" label="Mass m" value={m} min={0.1} max={2} step={0.1} unit="kg" onInput={setM} format={(v) => v.toFixed(1)} />
          <Slider id="sh-k" label="Spring constant k" value={k} min={5} max={100} step={5} unit="N/m" onInput={setK} />
          <Slider id="sh-b" label="Damping b" value={b} min={0} max={2} step={0.1} unit="kg/s" onInput={setB} format={(v) => v.toFixed(1)} />
        </div>
        <div class="stack">
          <Predict id="sh-pred" question="where in the oscillation is the kinetic energy largest?" options={[{ value: 'eq', label: 'Passing through equilibrium (x = 0)' }, { value: 'end', label: 'At the extremes (x = ±A)' }, { value: 'same', label: 'It is the same everywhere' }]} answer="eq"
            explain="At x = 0 all the energy is kinetic; at the extremes the mass stops and all the energy is stored in the spring." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Energies against time; period ${dnum(s.T, 3)} s`} x={{ min: 0, max: tmax, label: 'time (s)' }} y={{ min: 0, max: E0 * 1.15, label: 'energy (J)' }}
            series={[{ points: sample(s.K, 0, tmax, 400), color: 'var(--accent)', width: 2 }, { points: sample(s.U, 0, tmax, 400), color: 'var(--el)', width: 2 }, { points: sample((t) => s.K(t) + s.U(t), 0, tmax, 400), color: 'var(--ink)', dash: '5 4' }]}
            legend={[{ label: 'kinetic', color: 'var(--accent)' }, { label: 'elastic', color: 'var(--el)' }, { label: 'total', color: 'var(--ink)', dash: '5 4' }]} />
          <Readout items={[{ label: 'ω₀ = √(k/m)', value: `${dnum(s.w0, 3)} rad/s` }, { label: 'period', value: `${dnum(s.T, 3)} s` }, { label: 'maximum speed', value: `${dnum(0.1 * s.w0, 3)} m/s` }, { label: 'energy after 4 periods', value: `${dnum((100 * (s.K(tmax) + s.U(tmax))) / E0, 3)} % of start` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Standing waves on a string fixed at both ends. */
export function StandingWaveLab() {
  const [L, setL] = useState(0.65), [F, setF] = useState(70), [mu, setMu] = useState(1.0), [n, setN] = useState(1);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setL(0.65); setF(70); setMu(1.0); setN(1); setRevealed(false); };
  const v = stringWaveSpeed(F, mu / 1000);
  const h = harmonic(n, L, v);
  return (
    <Lab title="Standing waves on a string" onReset={reset}
      assumptions={['Ideal flexible string fixed at both ends; wave speed v = √(F/μ); harmonics fₙ = nv/(2L).', 'Typical guitar-string values: length 0.65 m, tension tens of newtons, μ around 1 g/m.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="sw-L" label="Length L" value={L} min={0.3} max={1.2} step={0.05} unit="m" onInput={setL} format={(x) => x.toFixed(2)} />
          <Slider id="sw-F" label="Tension F" value={F} min={10} max={200} step={5} unit="N" onInput={setF} />
          <Slider id="sw-mu" label="Mass per length μ" value={mu} min={0.2} max={10} step={0.2} unit="g/m" onInput={setMu} format={(x) => x.toFixed(1)} />
          <Slider id="sw-n" label="Harmonic n" value={n} min={1} max={6} step={1} unit="" onInput={setN} />
        </div>
        <div class="stack">
          <Predict id="sw-pred" question="a guitarist tightens a string so the tension rises by a factor of 4. The fundamental frequency:" options={[{ value: '4', label: 'rises 4 times' }, { value: '2', label: 'doubles (up an octave)' }, { value: '1', label: 'stays the same' }]} answer="2"
            explain="f₁ = v/(2L) and v = √(F/μ), so f ∝ √F: four times the tension, twice the frequency." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Harmonic ${n}: ${n + 1} nodes, ${n} antinode${n > 1 ? 's' : ''}; f = ${dnum(h.f, 4)} Hz`} x={{ min: 0, max: L, label: 'position along the string (m)' }} y={{ min: -1.3, max: 1.3, label: 'displacement' }}
            series={[{ points: sample((x) => Math.sin((n * Math.PI * x) / L), 0, L, 300), width: 2.5 }, { points: sample((x) => -Math.sin((n * Math.PI * x) / L), 0, L, 300), dash: '5 4', color: 'var(--el)' }]}
            hlines={[{ y: 0, dash: '3 4' }]} />
          <Readout items={[{ label: 'wave speed', value: `${dnum(v, 4)} m/s` }, { label: 'wavelength', value: `${dnum(h.lambda, 3)} m` }, { label: 'frequency', value: `${dnum(h.f, 4)} Hz` }, { label: 'fundamental f₁', value: `${dnum(v / (2 * L), 4)} Hz` }]} />
        </div>
      </div>
    </Lab>
  );
}
