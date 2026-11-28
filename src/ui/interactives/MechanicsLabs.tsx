import { useEffect, useRef, useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum, useReducedMotion } from './common';
import { Plot, sample } from '../figures/Plot';
import { Arrow } from '../figures/math';
import { blockOnSurface, kinematics } from '../../models/physics';
import { useData } from '../../app/state';

// ================================================================ Motion lab
export function MotionLab({ mode = 'acceleration' }: { mode?: 'velocity' | 'acceleration' | 'calculus' }) {
  const prefs = useData().prefs;
  const reduce = useReducedMotion(prefs.reducedMotion);
  const D = { x0: 0, v0: mode === 'velocity' ? 2 : 0, a: mode === 'velocity' ? 0 : 1 };
  const [x0, setX0] = useState(D.x0);
  const [v0, setV0] = useState(D.v0);
  const [a, setA] = useState(D.a);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const raf = useRef<number | null>(null);
  const TMAX = 10;

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const step = (now: number) => {
      const dt = (now - last) / 1000; last = now;
      setT((prev) => { const n = Math.min(TMAX, prev + dt); if (n >= TMAX) setPlaying(false); return n; });
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [playing]);

  const reset = () => { setX0(D.x0); setV0(D.v0); setA(D.a); setT(0); setPlaying(false); setRevealed(false); };
  const s = kinematics(x0, v0, a, t);
  const xs = sample((tt) => kinematics(x0, v0, a, tt).x, 0, TMAX, 120);
  const xmin = Math.min(-5, ...xs.map((p) => p[1])), xmax = Math.max(5, ...xs.map((p) => p[1]));
  const vmax = Math.max(2, Math.abs(v0), Math.abs(v0 + a * TMAX)) * 1.1;
  const trackW = 520, sxT = (x: number) => 20 + ((x - xmin) / (xmax - xmin)) * (trackW - 40);

  const predict = mode === 'velocity'
    ? { q: 'if you double the velocity, what happens to the slope of the position–time line?', opts: [{ value: 'double', label: 'The slope doubles' }, { value: 'half', label: 'The slope halves' }, { value: 'same', label: 'It stays the same; only the position changes' }], ans: 'double', ex: 'Slope of the x–t graph = velocity. Try it: set v₀ to 2 m/s, then to 4 m/s, and compare how much x rises per second.' }
    : mode === 'acceleration'
      ? { q: 'starting from rest with constant acceleration, how far does the object travel in the first 4 s compared with the first 2 s?', opts: [{ value: '2', label: 'Twice as far' }, { value: '4', label: 'Four times as far' }, { value: '8', label: 'Eight times as far' }], ans: '4', ex: 'From rest, x = ½at², so doubling t multiplies the distance by 2² = 4. Check: drag the time slider to 2 s and to 4 s with a = 1 m/s² (2 m and 8 m).' }
      : { q: 'where is the velocity–time graph equal to zero, compared with the position–time graph?', opts: [{ value: 'peak', label: 'Where x(t) has a peak or trough (horizontal tangent)' }, { value: 'zero', label: 'Where x(t) crosses zero' }, { value: 'never', label: 'Never, if a is not zero' }], ans: 'peak', ex: 'v = dx/dt is the slope of x(t). It is zero exactly where the x–t curve has a horizontal tangent. Try v₀ = 4 m/s and a = −1 m/s²: x peaks at t = 4 s, where v crosses zero.' };

  return (
    <Lab title={mode === 'velocity' ? 'Motion lab: position and velocity' : mode === 'acceleration' ? 'Motion lab: constant acceleration' : 'Motion lab: x(t), v(t) and a(t)'} onReset={reset}
      assumptions={['Motion along a straight line; positive x to the right.', mode === 'velocity' ? 'Constant velocity (acceleration fixed at zero).' : 'Constant acceleration $a$ for the whole 10 s.', '$x(t) = x_0 + v_0 t + \\tfrac12 a t^2$, $v(t) = v_0 + a t$.', reduce ? 'Reduced motion is on: use the time slider instead of Play.' : 'Play runs in real time; pause or drag the time slider at any point.']}
      extraHead={!reduce ? <button type="button" class="btn secondary" onClick={() => { if (t >= TMAX) setT(0); setPlaying(!playing); }} aria-pressed={playing}>{playing ? 'Pause' : 'Play'}</button> : undefined}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="ml-x0" label="Start position x₀" value={x0} min={-20} max={20} step={1} unit="m" onInput={(v) => { setX0(v); }} />
          <Slider id="ml-v0" label="Initial velocity v₀" value={v0} min={-5} max={5} step={0.5} unit="m/s" onInput={setV0} />
          {mode !== 'velocity' && <Slider id="ml-a" label="Acceleration a" value={a} min={-2} max={2} step={0.25} unit="m/s²" onInput={setA} />}
          <Slider id="ml-t" label="Time t" value={Number(t.toFixed(2))} min={0} max={TMAX} step={0.1} unit="s" onInput={(v) => { setPlaying(false); setT(v); }} />
          <Readout items={[{ label: 'position x', value: `${dnum(s.x)} m` }, { label: 'velocity v', value: `${dnum(s.v)} m/s` }, ...(mode !== 'velocity' ? [{ label: 'acceleration', value: `${dnum(a)} m/s²` }] : []), { label: 'displacement', value: `${dnum(s.x - x0)} m` }]} />
        </div>
        <div class="stack">
          <Predict id={`ml-${mode}`} question={predict.q} options={predict.opts} answer={predict.ans} explain={predict.ex} revealed={revealed} onReveal={() => setRevealed(true)} />
          <svg viewBox={`0 0 ${trackW} 60`} width={trackW} height={60} role="img" aria-label={`Track: object at x = ${dnum(s.x)} m`} style={{ maxWidth: '100%' }}>
            <line x1={20} x2={trackW - 20} y1={40} y2={40} style={{ stroke: 'var(--ink)', strokeWidth: 2 }} />
            {xmin <= 0 && xmax >= 0 && <><line x1={sxT(0)} x2={sxT(0)} y1={34} y2={46} style={{ stroke: 'var(--ink)' }} /><text x={sxT(0)} y={58} text-anchor="middle" class="svg-fill-ink" style={{ fontSize: '11px' }}>0 m</text></>}
            <circle cx={sxT(s.x)} cy={28} r={10} style={{ fill: 'var(--accent)' }} />
            {Math.abs(s.v) > 0.05 && <Arrow x1={sxT(s.x)} y1={12} x2={sxT(s.x) + Math.sign(s.v) * Math.min(80, 10 + Math.abs(s.v) * 10)} y2={12} color="var(--hs)" w={2} />}
          </svg>
          <Plot height={200} title={`Position–time graph; current time ${t.toFixed(1)} s`} x={{ min: 0, max: TMAX, label: 't (s)' }} y={{ min: xmin, max: xmax, label: 'x (m)' }} series={[{ points: xs }]} vlines={[{ x: t }]} markers={[{ x: t, y: s.x }]} />
          <Plot height={180} title={`Velocity–time graph; area under it from 0 to t is the displacement`} x={{ min: 0, max: TMAX, label: 't (s)' }} y={{ min: -vmax, max: vmax, label: 'v (m/s)' }}
            areas={[{ points: [[0, 0], ...sample((tt) => v0 + a * tt, 0, t, 30), [t, 0]], opacity: 0.25 }]} series={[{ points: sample((tt) => v0 + a * tt, 0, TMAX, 2), color: 'var(--hs)' }]} vlines={[{ x: t }]} markers={[{ x: t, y: s.v, color: 'var(--hs)' }]} />
          {mode === 'calculus' && <Plot height={150} title="Acceleration–time graph" x={{ min: 0, max: TMAX, label: 't (s)' }} y={{ min: -2.5, max: 2.5, label: 'a (m/s²)' }} series={[{ points: [[0, a], [TMAX, a]], color: 'var(--el)' }]} vlines={[{ x: t }]} />}
        </div>
      </div>
    </Lab>
  );
}

// ================================================================ Force lab
export function ForceLab() {
  const [m, setM] = useState(20);
  const [F, setF] = useState(100);
  const [ang, setAng] = useState(0);
  const [muS, setMuS] = useState(0.5);
  const [muK, setMuK] = useState(0.4);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setM(20); setF(100); setAng(0); setMuS(0.5); setMuK(0.4); setRevealed(false); };
  const r = blockOnSurface(m, F, ang, muS, Math.min(muK, muS));
  const maxF = Math.max(r.weight, F, r.normal, Math.abs(r.friction), 1);
  const k = 110 / maxF, cx = 200, cy = 130, th = (ang * Math.PI) / 180;
  return (
    <Lab title="Free-body diagram lab: crate on a level floor" onReset={reset}
      assumptions={['The crate starts at rest. Friction: static up to $\\mu_s N$, then kinetic $\\mu_k N$ (an empirical approximation).', '$g = 9.81\\ \\mathrm{m/s^2}$. Rope pull acts through the centre; no tipping or rotation.', 'Arrow lengths are drawn to one common scale, so they can be compared directly.', 'If the vertical pull reaches the weight the crate would lift off; this model then stops applying.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="fl-m" label="Mass m" value={m} min={1} max={50} step={1} unit="kg" onInput={setM} />
          <Slider id="fl-F" label="Rope pull F" value={F} min={0} max={300} step={5} unit="N" onInput={setF} />
          <Slider id="fl-a" label="Rope angle θ" value={ang} min={0} max={60} step={5} unit="°" onInput={setAng} />
          <Slider id="fl-ms" label="Static friction μs" value={muS} min={0} max={1} step={0.05} unit="" onInput={(v) => { setMuS(v); if (muK > v) setMuK(v); }} />
          <Slider id="fl-mk" label="Kinetic friction μk" value={Math.min(muK, muS)} min={0} max={muS} step={0.05} unit="" onInput={setMuK} />
        </div>
        <div class="stack">
          <Predict id="fl-pred" question="you raise the rope angle from 0° to 30° while keeping the pull F the same. What happens to the normal force from the floor?" options={[{ value: 'up', label: 'It increases' }, { value: 'down', label: 'It decreases' }, { value: 'same', label: 'It stays equal to the weight' }]} answer="down"
            explain="Part of the pull now acts upwards ($F\\sin\\theta$), so the floor needs to push up less: $N = mg - F\\sin\\theta$. Less normal force also means less maximum friction. Try it with the sliders." revealed={revealed} onReveal={() => setRevealed(true)} />
          <svg viewBox="0 0 420 270" width={420} height={270} role="img" aria-label={`Free-body diagram. Weight ${dnum(r.weight)} N down, normal ${dnum(r.normal)} N up, pull ${F} N at ${ang} degrees, friction ${dnum(Math.abs(r.friction))} N opposing. Net force ${dnum(r.net)} N.`} style={{ maxWidth: '100%' }}>
            <line x1={30} x2={390} y1={180} y2={180} style={{ stroke: 'var(--muted)', strokeWidth: 2 }} />
            <rect x={cx - 45} y={cy - 45} width={90} height={90} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)' }} />
            {F > 0 && <Arrow x1={cx} y1={cy} x2={cx + F * k * Math.cos(th)} y2={cy - F * k * Math.sin(th)} color="var(--accent)" w={3} />}
            <Arrow x1={cx} y1={cy} x2={cx} y2={cy + r.weight * k} color="var(--hs)" w={3} />
            {r.normal > 0 && <Arrow x1={cx} y1={cy} x2={cx} y2={cy - r.normal * k} color="var(--col)" w={3} />}
            {Math.abs(r.friction) > 0.01 && <Arrow x1={cx} y1={cy} x2={cx + r.friction * k} y2={cy} color="var(--el)" w={3} />}
            <text x={cx + 8} y={cy + r.weight * k} class="svg-fill-ink" style={{ fontSize: '12px' }}>W {dnum(r.weight)} N</text>
            {r.normal > 0 && <text x={cx + 8} y={Math.max(14, cy - r.normal * k + 4)} class="svg-fill-ink" style={{ fontSize: '12px' }}>N {dnum(r.normal)} N</text>}
            {F > 0 && <text x={Math.min(360, cx + F * k * Math.cos(th) + 4)} y={Math.max(14, cy - F * k * Math.sin(th) - 4)} class="svg-fill-ink" style={{ fontSize: '12px' }}>F {F} N</text>}
            {Math.abs(r.friction) > 0.01 && <text x={cx + r.friction * k - 4} y={cy - 8} text-anchor="end" class="svg-fill-ink" style={{ fontSize: '12px' }}>f {dnum(Math.abs(r.friction))} N</text>}
          </svg>
          <Readout items={[
            { label: 'weight mg', value: `${dnum(r.weight)} N` }, { label: 'normal N', value: `${dnum(r.normal)} N` },
            { label: 'pull, horizontal', value: `${dnum(r.appliedX)} N` }, { label: 'pull, vertical', value: `${dnum(r.appliedY)} N` },
            { label: 'friction', value: `${dnum(Math.abs(r.friction))} N` }, { label: 'net force (x)', value: `${dnum(r.net)} N` },
            { label: 'acceleration', value: `${dnum(r.accel)} m/s²` }, { label: 'state', value: r.regime === 'static' ? 'stays at rest' : r.regime === 'sliding' ? 'slides' : 'lifts off (out of model)' },
          ]} />
          <p class="small muted">{r.regime === 'static' ? `Static friction matches the horizontal pull (up to μs·N = ${dnum(muS * r.normal)} N), so the net force is zero.` : r.regime === 'sliding' ? `The horizontal pull exceeds the maximum static friction, so the crate slides; kinetic friction μk·N opposes it and a = F_net / m.` : 'The vertical part of the pull is at least the weight; the floor no longer pushes, and this model stops applying.'}</p>
        </div>
      </div>
    </Lab>
  );
}

// ================================================================ Vector lab
export function VectorLab() {
  const [mag, setMag] = useState(10);
  const [ang, setAng] = useState(30);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMag(10); setAng(30); setRevealed(false); };
  const th = (ang * Math.PI) / 180, vx = mag * Math.cos(th), vy = mag * Math.sin(th);
  const k = 9, c = 130;
  return (
    <Lab title="Vector components" onReset={reset} assumptions={['Angle measured anticlockwise from the positive x-axis.', '$v_x = v\\cos\\theta$, $v_y = v\\sin\\theta$; signs show direction.', 'Magnitude recovered with Pythagoras: $v = \\sqrt{v_x^2 + v_y^2}$.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="vl-m" label="Magnitude" value={mag} min={0} max={14} step={0.5} unit="" onInput={setMag} />
          <Slider id="vl-a" label="Angle θ" value={ang} min={0} max={360} step={5} unit="°" onInput={setAng} />
          <Readout items={[{ label: 'x-component', value: dnum(vx) }, { label: 'y-component', value: dnum(vy) }, { label: '√(x²+y²)', value: dnum(Math.hypot(vx, vy)) }, { label: 'quadrant', value: vx >= 0 ? (vy >= 0 ? 'I' : 'IV') : (vy >= 0 ? 'II' : 'III') }]} />
        </div>
        <div class="stack">
          <Predict id="vl-pred" question="at θ = 120°, what are the signs of the components?" options={[{ value: 'pp', label: 'x positive, y positive' }, { value: 'np', label: 'x negative, y positive' }, { value: 'nn', label: 'x negative, y negative' }]} answer="np" explain="120° points up and to the left: cos 120° = −0.5 and sin 120° ≈ 0.87. Set θ to 120° and check." revealed={revealed} onReveal={() => setRevealed(true)} />
          <svg viewBox="0 0 260 260" width={260} height={260} role="img" aria-label={`Vector of magnitude ${mag} at ${ang} degrees; x-component ${dnum(vx)}, y-component ${dnum(vy)}.`}>
            <line x1={0} x2={260} y1={c} y2={c} style={{ stroke: 'var(--muted)' }} /><line x1={c} x2={c} y1={0} y2={260} style={{ stroke: 'var(--muted)' }} />
            <circle cx={c} cy={c} r={mag * k} style={{ fill: 'none', stroke: 'var(--line)', strokeDasharray: '3 3' }} />
            <line x1={c + vx * k} y1={c - vy * k} x2={c + vx * k} y2={c} style={{ stroke: 'var(--muted)', strokeDasharray: '4 3' }} />
            {Math.abs(vx) > 0.05 && <Arrow x1={c} y1={c} x2={c + vx * k} y2={c} color="var(--hs)" />}
            {Math.abs(vy) > 0.05 && <Arrow x1={c} y1={c} x2={c} y2={c - vy * k} color="var(--el)" />}
            {mag > 0 && <Arrow x1={c} y1={c} x2={c + vx * k} y2={c - vy * k} color="var(--accent)" w={3} />}
            <text x={250} y={c - 6} text-anchor="end" class="svg-fill-ink" style={{ fontSize: '11px' }}>x</text><text x={c + 6} y={12} class="svg-fill-ink" style={{ fontSize: '11px' }}>y</text>
          </svg>
          <p class="small muted">Blue: x-component. Copper: y-component. Teal: the vector itself.</p>
        </div>
      </div>
    </Lab>
  );
}

// ================================================================ Proportion lab
export function ProportionLab() {
  const [kind, setKind] = useState<'direct' | 'inverse'>('direct');
  const [k, setK] = useState(2);
  const [x, setX] = useState(3);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setKind('direct'); setK(2); setX(3); setRevealed(false); };
  const f = (xx: number) => (kind === 'direct' ? k * xx : k / xx);
  return (
    <Lab title="Proportionality explorer" onReset={reset} assumptions={['Direct: $y = kx$ (straight line through the origin).', 'Inverse: $y = k/x$, defined for $x \\neq 0$; shown for $x > 0$.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="pl-kind" label="Relationship" value={kind} options={[{ value: 'direct', label: 'Direct: y = k·x' }, { value: 'inverse', label: 'Inverse: y = k/x' }]} onChange={(v) => { setKind(v); setRevealed(false); }} />
          <Slider id="pl-k" label="Constant k" value={k} min={0.5} max={10} step={0.5} unit="" onInput={setK} />
          <Slider id="pl-x" label="x" value={x} min={0.5} max={10} step={0.5} unit="" onInput={setX} />
          <div class="table-wrap"><table class="data"><thead><tr><th>x</th><th>y</th></tr></thead><tbody>{[x, 2 * x, 3 * x].map((v, i) => <tr key={i}><td class="num">{dnum(v)}{i ? ` (×${i + 1})` : ''}</td><td class="num">{dnum(f(v))}</td></tr>)}</tbody></table></div>
        </div>
        <div class="stack">
          <Predict key={kind} id={`pl-${kind}`} question={`for ${kind === 'direct' ? 'y = kx' : 'y = k/x'}, what happens to y when x is tripled?`} options={[{ value: '3', label: 'y triples' }, { value: '1/3', label: 'y becomes one third' }, { value: '+3', label: 'y increases by 3' }]} answer={kind === 'direct' ? '3' : '1/3'} explain={kind === 'direct' ? 'Direct proportion: multiplying x by a factor multiplies y by the same factor. See the table.' : 'Inverse proportion: multiplying x by 3 divides y by 3, because x·y stays equal to k.'} revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`${kind} proportion with k = ${k}`} x={{ min: 0, max: 10, label: 'x' }} y={{ min: 0, max: kind === 'direct' ? 10 * k : Math.max(4, k / 0.5), label: 'y' }} series={[{ points: sample(f, kind === 'direct' ? 0 : 0.4, 10, 200) }]} markers={[{ x, y: f(x), label: `(${dnum(x)}, ${dnum(f(x))})` }]} />
        </div>
      </div>
    </Lab>
  );
}

// ================================================================ Energy meter lab
const APPLIANCES = [
  { id: 'kettle', label: 'Kettle', W: 2000, h: 0.25 }, { id: 'led', label: 'LED lamp', W: 8, h: 5 }, { id: 'heater', label: 'Fan heater', W: 2000, h: 3 },
  { id: 'tv', label: 'Television', W: 90, h: 4 }, { id: 'laptop', label: 'Laptop', W: 45, h: 6 }, { id: 'oven', label: 'Electric oven', W: 2500, h: 1 },
];
export function EnergyMeterLab() {
  const [app, setApp] = useState('kettle');
  const A = APPLIANCES.find((a) => a.id === app)!;
  const [P, setP] = useState(A.W);
  const [h, setH] = useState(A.h);
  const [price, setPrice] = useState(0.15);
  const [revealed, setRevealed] = useState(false);
  const choose = (id: string) => { const a = APPLIANCES.find((x) => x.id === id)!; setApp(id); setP(a.W); setH(a.h); };
  const reset = () => { choose('kettle'); setPrice(0.15); setRevealed(false); };
  const kWh = (P / 1000) * h;
  return (
    <Lab title="Energy meter: power × time" onReset={reset} assumptions={['Appliance draws its rated power the whole time it is on (real thermostats switch on and off).', 'Price per kWh is ILLUSTRATIVE — set it to your own tariff.', '$E = P\\,t$; $1\\ \\mathrm{kWh} = 3.6\\ \\mathrm{MJ}$.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="em-app" label="Appliance" value={app} options={APPLIANCES.map((a) => ({ value: a.id, label: `${a.label} (${a.W} W)` }))} onChange={choose} />
          <Slider id="em-p" label="Power P" value={P} min={1} max={3000} step={1} unit="W" onInput={setP} />
          <Slider id="em-h" label="Hours per day" value={h} min={0.05} max={24} step={0.05} unit="h" onInput={setH} />
          <Slider id="em-c" label="Price (illustrative)" value={price} min={0.05} max={0.5} step={0.01} unit="€/kWh" onInput={setPrice} />
        </div>
        <div class="stack">
          <Predict id="em-pred" question="which uses more energy in a day: a 2000 W kettle on for 15 minutes, or an 8 W LED lamp on for 5 hours?" options={[{ value: 'kettle', label: 'The kettle' }, { value: 'led', label: 'The LED lamp' }, { value: 'same', label: 'About the same' }]} answer="kettle" explain="Kettle: 2 kW × 0.25 h = 0.5 kWh. LED: 0.008 kW × 5 h = 0.04 kWh. Power is a rate; energy is rate × time. Compare them using the appliance list." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'energy per day', value: `${dnum(kWh)} kWh` }, { label: 'in joules', value: `${dnum(kWh * 3.6e6)} J` }, { label: 'per 30 days', value: `${dnum(kWh * 30)} kWh` }, { label: 'cost per 30 days', value: `€${(kWh * 30 * price).toFixed(2)}` }]} />
          <Plot height={200} title={`Energy used over one day by a ${P} W appliance running ${h} h`} x={{ min: 0, max: Math.max(1, h * 1.2), label: 'time on (h)' }} y={{ min: 0, max: Math.max(0.1, kWh * 1.3), label: 'energy (kWh)' }} series={[{ points: [[0, 0], [h, kWh]] }]} markers={[{ x: h, y: kWh, label: `${dnum(kWh)} kWh`, anchor: 'end' }]} />
        </div>
      </div>
    </Lab>
  );
}
