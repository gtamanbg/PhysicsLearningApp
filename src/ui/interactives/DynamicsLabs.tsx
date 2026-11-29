import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { inclinePulley, linearDrag, quadDrag, bankedCurve, doubleWell, turningPoints } from '../../models/col2';
import { Plot, sample } from '../figures/Plot';

/** Block on an incline tied to a hanging mass. */
export function InclinePulleyLab() {
  const [m1, setM1] = useState(4), [m2, setM2] = useState(3), [deg, setDeg] = useState(30), [mu, setMu] = useState(0.2);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setM1(4); setM2(3); setDeg(30); setMu(0.2); setRevealed(false); };
  const r = inclinePulley(m1, m2, deg, mu);
  return (
    <Lab title="Connected bodies: incline and pulley" onReset={reset}
      assumptions={['Light, inextensible string over a light, frictionless pulley: one tension T and one acceleration for both bodies.', 'Kinetic friction μN on the block; for simplicity the static coefficient is taken equal to μ when deciding whether it moves.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="ip-m1" label="Block on incline m₁" value={m1} min={1} max={10} step={0.5} unit="kg" onInput={setM1} format={(v) => v.toFixed(1)} />
          <Slider id="ip-m2" label="Hanging mass m₂" value={m2} min={0.5} max={10} step={0.5} unit="kg" onInput={setM2} format={(v) => v.toFixed(1)} />
          <Slider id="ip-th" label="Incline angle" value={deg} min={0} max={60} step={5} unit="°" onInput={setDeg} />
          <Slider id="ip-mu" label="Friction coefficient μ" value={mu} min={0} max={0.8} step={0.05} unit="" onInput={setMu} format={(v) => v.toFixed(2)} />
        </div>
        <div class="stack">
          <Predict id="ip-pred" question="the hanging mass accelerates downwards. Is the string tension greater than, equal to or less than its weight m₂g?" options={[{ value: 'more', label: 'Greater' }, { value: 'equal', label: 'Equal' }, { value: 'less', label: 'Less' }]} answer="less"
            explain="m₂g − T = m₂a with a > 0, so T = m₂(g − a) < m₂g. Only when the system is at rest (or moving steadily) is T = m₂g." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'acceleration', value: `${dnum(Math.abs(r.a), 3)} m/s²` }, { label: 'motion', value: r.direction }, { label: 'tension', value: `${dnum(r.T, 4)} N` }, { label: 'weight of m₂', value: `${dnum(m2 * 9.81, 4)} N` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Falling with linear or quadratic drag. */
export function DragLab() {
  const [model, setModel] = useState<'quad' | 'lin'>('quad');
  const [m, setM] = useState(80), [A, setA] = useState(0.7), [b, setB] = useState(15);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setModel('quad'); setM(80); setA(0.7); setB(15); setRevealed(false); };
  const q = quadDrag(m, 1.0, 1.2, A), l = linearDrag(m, b);
  const d = model === 'quad' ? q : l;
  const tmax = model === 'quad' ? Math.max(10, (3 * q.vt) / 9.81) : Math.max(10, 5 * l.tau);
  const t63 = model === 'quad' ? (q.vt / 9.81) * Math.atanh(0.632) : l.tau;
  return (
    <Lab title="Falling with air resistance" onReset={reset}
      assumptions={['Quadratic drag ½CρAv² with C = 1.0 and ρ = 1.2 kg/m³ (a body falling spread out), or linear drag bv (slow, small objects in viscous fluids).', 'Starting from rest; g = 9.81 m/s²; buoyancy neglected.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="dg-model" label="Drag model" value={model} options={[{ value: 'quad', label: 'quadratic: ½CρAv²' }, { value: 'lin', label: 'linear: bv' }]} onChange={setModel} />
          <Slider id="dg-m" label="Mass" value={m} min={10} max={150} step={5} unit="kg" onInput={setM} />
          {model === 'quad'
            ? <Slider id="dg-A" label="Frontal area A" value={A} min={0.1} max={30} step={0.1} unit="m²" onInput={setA} format={(v) => v.toFixed(1)} />
            : <Slider id="dg-b" label="Drag constant b" value={b} min={1} max={50} step={1} unit="kg/s" onInput={setB} />}
        </div>
        <div class="stack">
          <Predict id="dg-pred" question="with quadratic drag, doubling the mass (same size and shape) multiplies the terminal speed by about:" options={[{ value: '1', label: '1 (no change)' }, { value: '1.41', label: '1.41 (√2)' }, { value: '2', label: '2' }]} answer="1.41"
            explain="At terminal speed mg = ½CρAv², so v_t = √(2mg/(CρA)) ∝ √m. With linear drag it would double." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Speed against time; terminal speed ${dnum(d.vt, 3)} m/s`} x={{ min: 0, max: tmax, label: 'time (s)' }} y={{ min: 0, max: d.vt * 1.25, label: 'speed (m/s)' }}
            series={[{ points: sample(d.v, 0, tmax, 200), width: 2.5 }, { points: sample((t) => 9.81 * t, 0, Math.min(tmax, (d.vt * 1.25) / 9.81), 2), color: 'var(--muted)', dash: '5 4' }]}
            hlines={[{ y: d.vt, label: 'terminal', dash: '3 4' }]} />
          <Readout items={[{ label: 'terminal speed', value: `${dnum(d.vt, 3)} m/s` }, { label: 'time to 63 % of terminal', value: `${dnum(t63, 3)} s` }, { label: 'drag force at terminal', value: `${dnum(m * 9.81, 4)} N` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Banked curve: ideal speed and range of safe speeds. */
export function BankedCurveLab() {
  const [R, setR] = useState(100), [deg, setDeg] = useState(15), [mu, setMu] = useState(0.5);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setR(100); setDeg(15); setMu(0.5); setRevealed(false); };
  const b = bankedCurve(R, deg, mu);
  const kmh = (v: number) => (Number.isFinite(v) ? `${dnum(v, 3)} m/s (${dnum(v * 3.6, 3)} km/h)` : 'no upper limit');
  return (
    <Lab title="Banked curves" onReset={reset}
      assumptions={['Car treated as a particle on a circular path of radius R; static friction up to μN along the road surface, either way.', 'Above the maximum the car slides outwards; below the minimum (steep banks, low friction) it slides inwards.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="bk-R" label="Radius" value={R} min={20} max={500} step={10} unit="m" onInput={setR} />
          <Slider id="bk-th" label="Bank angle" value={deg} min={0} max={45} step={1} unit="°" onInput={setDeg} />
          <Slider id="bk-mu" label="Static friction μ" value={mu} min={0} max={1} step={0.05} unit="" onInput={setMu} format={(v) => v.toFixed(2)} />
        </div>
        <div class="stack">
          <Predict id="bk-pred" question="on a banked curve with NO friction (ice), is there any speed at which a car can go round safely?" options={[{ value: 'none', label: 'No: without friction it always slides' }, { value: 'one', label: 'Yes, exactly one speed' }, { value: 'any', label: 'Any speed' }]} answer="one"
            explain="At the ideal speed √(gR tan θ) the horizontal part of the normal force alone provides the centripetal force. Set μ to 0 and see the range collapse to that single speed." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'ideal speed (no friction needed)', value: kmh(b.ideal) }, { label: 'minimum speed', value: b.vmin > 0 ? kmh(b.vmin) : '0 (can stop safely)' }, { label: 'maximum speed', value: kmh(b.vmax) }]} />
        </div>
      </div>
    </Lab>
  );
}

/** A particle in the double-well potential U = x⁴ − 4x²: turning points and kinetic energy. */
export function EnergyDiagramLab() {
  const [E, setE] = useState(-2), [x, setX] = useState(-1.4);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setE(-2); setX(-1.4); setRevealed(false); };
  const w = doubleWell(1, 4);
  const tps = turningPoints(w.U, E, -2.6, 2.6);
  const K = E - w.U(x);
  return (
    <Lab title="Potential-energy diagram" onReset={reset}
      assumptions={['One-dimensional conservative force F = −dU/dx with U(x) = x⁴ − 4x² (J, x in m).', 'Total energy E = K + U is constant; the particle can only be where E ≥ U(x).']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="ed-E" label="Total energy E" value={E} min={-3.9} max={4} step={0.1} unit="J" onInput={setE} format={(v) => v.toFixed(1)} />
          <Slider id="ed-x" label="Position x" value={x} min={-2.4} max={2.4} step={0.1} unit="m" onInput={setX} format={(v) => v.toFixed(1)} />
        </div>
        <div class="stack">
          <Predict id="ed-pred" question="at the turning points of the motion, which is zero?" options={[{ value: 'K', label: 'The kinetic energy' }, { value: 'U', label: 'The potential energy' }, { value: 'F', label: 'The force' }]} answer="K"
            explain="At a turning point E = U, so K = 0 and the particle momentarily stops; the force there is not zero (otherwise it would not turn back)." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`U(x) with E = ${E.toFixed(1)} J; turning points at ${tps.map((t) => t.toFixed(2)).join(', ') || 'none'}`} x={{ min: -2.4, max: 2.4, label: 'x (m)' }} y={{ min: -5, max: 6, label: 'energy (J)' }}
            series={[{ points: sample(w.U, -2.4, 2.4, 300), width: 2.5 }]}
            hlines={[{ y: E, label: 'E', dash: '4 3', color: 'var(--el)' }]}
            markers={[{ x, y: w.U(x), label: K >= 0 ? `K = ${K.toFixed(2)} J` : 'forbidden', dy: -10 }]} />
          <Readout items={[{ label: 'U(x)', value: `${dnum(w.U(x), 3)} J` }, { label: 'kinetic energy', value: K >= 0 ? `${dnum(K, 3)} J` : 'region not allowed (E < U)' }, { label: 'force F = −dU/dx', value: `${dnum(w.F(x), 3)} N` }, { label: 'turning points', value: tps.length ? tps.map((t) => `${dnum(t, 3)} m`).join(', ') : 'none' }]} />
        </div>
      </div>
    </Lab>
  );
}
