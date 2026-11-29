import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { frictionBlock, moments, collide, rampEnergy, G } from '../../models/hs2';
import { Plot } from '../figures/Plot';
import { Svg } from '../figures/circuits';
import { Arrow } from '../figures/hs2';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Push a block on a level floor: static friction up to μsN, then kinetic friction. */
export function FrictionLab() {
  const [F, setF] = useState(40);
  const [m, setM] = useState(10);
  const [muS, setMuS] = useState(0.6);
  const [muK, setMuK] = useState(0.45);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setF(40); setM(10); setMuS(0.6); setMuK(0.45); setRevealed(false); };
  const mk = Math.min(muK, muS);
  const r = frictionBlock(F, m, muS, mk);
  const Fmax = 200;
  return (
    <Lab title="Friction on a level floor" onReset={reset}
      assumptions={['Simple friction model: static friction up to μsN, kinetic friction μkN (μk ≤ μs), both independent of speed and contact area.', 'Horizontal push on a level floor; N = mg. Real surfaces deviate from this model, especially when wet, lubricated or very smooth.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="fr-F" label="Applied push F" value={F} min={0} max={Fmax} step={1} unit="N" onInput={setF} />
          <Slider id="fr-m" label="Mass" value={m} min={1} max={30} step={1} unit="kg" onInput={setM} />
          <Slider id="fr-mus" label="μs (static)" value={muS} min={0.05} max={1} step={0.05} unit="" onInput={setMuS} format={(v) => v.toFixed(2)} />
          <Slider id="fr-muk" label="μk (kinetic, ≤ μs)" value={mk} min={0.05} max={1} step={0.05} unit="" onInput={setMuK} format={(v) => v.toFixed(2)} />
        </div>
        <div class="stack">
          <Predict id="fr-pred" question="a 10 kg block needs 59 N to start moving. You push with 40 N and it does not move. How large is the friction force on it?" options={[{ value: '59', label: '59 N, the maximum' }, { value: '40', label: '40 N, equal to the push' }, { value: '0', label: 'Zero, because nothing is moving' }]} answer="40"
            explain="Static friction is only as large as it needs to be to stop sliding: it matches the push (40 N) up to its maximum μsN. 59 N is the limit, not the actual value." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Friction against push for this block: limit ${dnum(r.fsMax, 3)} N, kinetic ${dnum(r.fk, 3)} N; current push ${F} N`} x={{ min: 0, max: Fmax, label: 'applied push (N)' }} y={{ min: 0, max: Math.max(20, r.fsMax * 1.3), label: 'friction (N)' }}
            series={[{ points: [[0, 0], [r.fsMax, r.fsMax]], width: 2.5 }, { points: [[r.fsMax, r.fk], [Fmax, r.fk]], width: 2.5, color: 'var(--el)' }]}
            markers={[{ x: F, y: r.friction, label: r.sliding ? 'sliding' : 'at rest', r: 6 }]} />
          <Readout items={[{ label: 'normal force N', value: `${dnum(r.N, 3)} N` }, { label: 'maximum static friction', value: `${dnum(r.fsMax, 3)} N` }, { label: 'friction now', value: `${dnum(r.friction, 3)} N` }, { label: 'net force', value: `${dnum(r.net, 3)} N` }, { label: 'acceleration', value: `${dnum(r.a, 3)} m/s²` }, { label: 'state', value: r.sliding ? 'sliding' : 'at rest' }]} />
        </div>
      </div>
    </Lab>
  );
}

/** A beam on a central pivot with two loads. */
export function MomentLab() {
  const [m1, setM1] = useState(30);
  const [d1, setD1] = useState(2);
  const [m2, setM2] = useState(40);
  const [d2, setD2] = useState(1);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setM1(30); setD1(2); setM2(40); setD2(1); setRevealed(false); };
  const r = moments([[m1 * G, -d1], [m2 * G, d2]]);
  const balanced = Math.abs(r.net) < 1e-6 * Math.max(1, r.acw + r.cw);
  const tilt = balanced ? 0 : r.net > 0 ? 8 : -8;
  const k = 90, cx = 290, by = 130;
  return (
    <Lab title="Balancing a beam: the principle of moments" onReset={reset}
      assumptions={['Light, rigid beam on a central pivot; loads treated as point masses; g = 9.81 N/kg.', 'Moment = force × perpendicular distance from the pivot. Balanced when clockwise moments equal anticlockwise moments.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="mo-m1" label="Left mass" value={m1} min={0} max={80} step={5} unit="kg" onInput={setM1} />
          <Slider id="mo-d1" label="Left distance" value={d1} min={0} max={3} step={0.25} unit="m" onInput={setD1} />
          <Slider id="mo-m2" label="Right mass" value={m2} min={0} max={80} step={5} unit="kg" onInput={setM2} />
          <Slider id="mo-d2" label="Right distance" value={d2} min={0} max={3} step={0.25} unit="m" onInput={setD2} />
        </div>
        <div class="stack">
          <Predict id="mo-pred" question="a 30 kg child sits 2 m to the left of the pivot. Where must a 40 kg child sit on the right to balance?" options={[{ value: '1', label: '1.0 m' }, { value: '1.5', label: '1.5 m' }, { value: '2', label: '2.0 m' }, { value: '2.67', label: '2.67 m' }]} answer="1.5"
            explain="30 × 2 = 40 × d gives d = 1.5 m: the heavier child sits closer to the pivot." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={580} h={230} label={`Beam with ${m1} kg at ${d1} m left and ${m2} kg at ${d2} m right of the pivot. ${balanced ? 'It balances.' : r.net > 0 ? 'It tips clockwise (right side down).' : 'It tips anticlockwise (left side down).'}`}>
            <g transform={`rotate(${tilt} ${cx} ${by})`}>
              <rect x={cx - 280} y={by - 5} width={560} height={10} rx={3} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)', strokeWidth: 1.2 }} />
              {m1 > 0 && <g><rect x={cx - d1 * k - 20} y={by - 5 - 36} width={40} height={36} rx={4} style={{ fill: 'var(--el)', opacity: 0.85 }} /><text x={cx - d1 * k} y={by - 18} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>{m1}</text></g>}
              {m2 > 0 && <g><rect x={cx + d2 * k - 20} y={by - 5 - 36} width={40} height={36} rx={4} style={{ fill: 'var(--accent)', opacity: 0.85 }} /><text x={cx + d2 * k} y={by - 18} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>{m2}</text></g>}
              {[-3, -2, -1, 1, 2, 3].map((t) => <text key={t} x={cx + t * k} y={by + 22} text-anchor="middle" style={{ ...T, fill: 'var(--muted)' }}>{Math.abs(t)} m</text>)}
            </g>
            <path d={`M${cx},${by + 5} L${cx - 22},${by + 50} L${cx + 22},${by + 50} Z`} style={{ fill: 'var(--muted)' }} />
            <text x={cx} y={by + 80} text-anchor="middle" style={Tb}>{balanced ? 'balanced' : r.net > 0 ? 'tips clockwise (right side down)' : 'tips anticlockwise (left side down)'}</text>
          </Svg>
          <Readout items={[{ label: 'anticlockwise moment', value: `${dnum(r.acw, 4)} N·m` }, { label: 'clockwise moment', value: `${dnum(r.cw, 4)} N·m` }, { label: 'net moment', value: `${dnum(Math.abs(r.net), 4)} N·m` }, { label: 'pivot force (up)', value: `${dnum((m1 + m2) * G, 4)} N` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** One-dimensional collision of two carts. */
export function CollisionLab() {
  const [m1, setM1] = useState(2);
  const [v1, setV1] = useState(3);
  const [m2, setM2] = useState(1);
  const [v2, setV2] = useState(0);
  const [kind, setKind] = useState<'stick' | 'elastic'>('stick');
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setM1(2); setV1(3); setM2(1); setV2(0); setKind('stick'); setRevealed(false); };
  const c = collide(m1, v1, m2, v2, kind === 'elastic' ? 1 : 0);
  const closing = v1 > v2;
  const sc = 14, x1 = 100, x2 = 270;
  return (
    <Lab title="Collisions on a straight track" onReset={reset}
      assumptions={['Two carts on a frictionless straight track (right is positive). No external horizontal force during the collision.', '“Stick together” is perfectly inelastic; “elastic” keeps kinetic energy (an ideal limit — real bounces lose some).']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="co-m1" label="Cart 1 mass" value={m1} min={0.5} max={5} step={0.5} unit="kg" onInput={setM1} />
          <Slider id="co-v1" label="Cart 1 velocity" value={v1} min={-5} max={5} step={0.5} unit="m/s" onInput={setV1} />
          <Slider id="co-m2" label="Cart 2 mass" value={m2} min={0.5} max={5} step={0.5} unit="kg" onInput={setM2} />
          <Slider id="co-v2" label="Cart 2 velocity" value={v2} min={-5} max={5} step={0.5} unit="m/s" onInput={setV2} />
          <Select id="co-kind" label="Type of collision" value={kind} options={[{ value: 'stick', label: 'stick together (inelastic)' }, { value: 'elastic', label: 'bounce (elastic)' }]} onChange={setKind} />
        </div>
        <div class="stack">
          <Predict id="co-pred" question="a 2 kg cart at 3 m/s hits a stationary 1 kg cart and they stick. How fast do they move off together?" options={[{ value: '3', label: '3 m/s' }, { value: '2', label: '2 m/s' }, { value: '1.5', label: '1.5 m/s' }, { value: '1', label: '1 m/s' }]} answer="2"
            explain="Momentum before = 2 × 3 = 6 kg·m/s; after, 3 kg share it: 6/3 = 2 m/s. Kinetic energy falls from 9 J to 6 J — the rest becomes heat, sound and deformation." revealed={revealed} onReveal={() => setRevealed(true)} />
          {!closing && <p class="note">The carts are not approaching each other, so they never collide. Make cart 1 faster than cart 2 (to the right).</p>}
          <Svg w={400} h={175} label={`Before: ${m1} kg at ${v1} m/s and ${m2} kg at ${v2} m/s. After: ${dnum(c.u1, 3)} m/s and ${dnum(c.u2, 3)} m/s.`}>
            <text x={10} y={20} style={Tb}>before</text>
            <rect x={x1 - 30} y={30} width={60} height={28} rx={4} style={{ fill: 'var(--el)', opacity: 0.85 }} /><text x={x1} y={49} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>{m1} kg</text>
            {v1 !== 0 && <Arrow x1={x1} y1={70} x2={x1 + v1 * sc} y2={70} c="var(--ink)" />}
            <rect x={x2 - 30} y={30} width={60} height={28} rx={4} style={{ fill: 'var(--accent)', opacity: 0.85 }} /><text x={x2} y={49} text-anchor="middle" style={{ ...Tb, fill: 'var(--surface)' }}>{m2} kg</text>
            {v2 !== 0 && <Arrow x1={x2} y1={70} x2={x2 + v2 * sc} y2={70} c="var(--ink)" />}
            <text x={10} y={110} style={Tb}>after</text>
            {closing && <g>
              <rect x={x1 - 30} y={120} width={60} height={28} rx={4} style={{ fill: 'var(--el)', opacity: 0.85 }} />
              {Math.abs(c.u1) > 1e-9 && <Arrow x1={x1} y1={160} x2={x1 + c.u1 * sc} y2={160} c="var(--ink)" />}
              <rect x={(kind === 'stick' ? x1 + 32 : x2 - 30)} y={120} width={60} height={28} rx={4} style={{ fill: 'var(--accent)', opacity: 0.85 }} />
              {kind === 'elastic' && Math.abs(c.u2) > 1e-9 && <Arrow x1={x2} y1={160} x2={x2 + c.u2 * sc} y2={160} c="var(--ink)" />}
            </g>}
          </Svg>
          <Readout items={closing ? [{ label: 'cart 1 after', value: `${dnum(c.u1, 3)} m/s` }, { label: 'cart 2 after', value: `${dnum(c.u2, 3)} m/s` }, { label: 'momentum before', value: `${dnum(c.pBefore, 3)} kg·m/s` }, { label: 'momentum after', value: `${dnum(c.pAfter, 3)} kg·m/s` }, { label: 'kinetic energy before', value: `${dnum(c.keBefore, 3)} J` }, { label: 'kinetic energy after', value: `${dnum(c.keAfter, 3)} J` }] : [{ label: 'momentum', value: `${dnum(c.pBefore, 3)} kg·m/s` }, { label: 'collision', value: 'none' }]} />
        </div>
      </div>
    </Lab>
  );
}

/** A cart released from a height: energy at the top, at the bottom, and dissipated. */
export function RampEnergyLab() {
  const [h, setH] = useState(20);
  const [m, setM] = useState(500);
  const [loss, setLoss] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setH(20); setM(500); setLoss(0); setRevealed(false); };
  const r = rampEnergy(m, h, loss / 100);
  const W = 210, x0 = 118;
  const bar = (y: number, label: string, v: number, c: string) => <g><text x={x0 - 8} y={y + 15} text-anchor="end" style={T}>{label}</text><rect x={x0} y={y} width={Math.max(1, (W * v) / Math.max(1, r.Ep))} height={22} style={{ fill: c }} /><text x={x0 + (W * v) / Math.max(1, r.Ep) + 6} y={y + 15} style={T}>{dnum(v / 1000, 3)} kJ</text></g>;
  return (
    <Lab title="Energy on a track: from height to speed" onReset={reset}
      assumptions={['The cart starts at rest and descends a height h; g = 9.81 m/s².', 'A chosen percentage of the energy is dissipated by friction and air resistance (heating the track, the air and the cart). The rest becomes kinetic energy.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="re-h" label="Height of the drop" value={h} min={1} max={60} step={1} unit="m" onInput={setH} />
          <Slider id="re-m" label="Mass of the cart" value={m} min={100} max={2000} step={100} unit="kg" onInput={setM} />
          <Slider id="re-loss" label="Energy dissipated" value={loss} min={0} max={60} step={5} unit="%" onInput={setLoss} />
        </div>
        <div class="stack">
          <Predict id="re-pred" question="with no friction, a 500 kg cart reaches 19.8 m/s after a 20 m drop. What speed would a 1000 kg cart reach after the same drop?" options={[{ value: 'half', label: 'About 9.9 m/s' }, { value: 'same', label: '19.8 m/s, the same' }, { value: 'double', label: 'About 39.6 m/s' }]} answer="same"
            explain="mgh = ½mv²: the mass cancels, so v = √(2gh) for any mass. Change the mass slider and watch the speed stay put while the energies scale." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={400} h={125} label={`Energy bars: potential energy at the top ${dnum(r.Ep / 1000, 3)} kJ; kinetic energy at the bottom ${dnum(r.Ek / 1000, 3)} kJ; dissipated ${dnum(r.dissipated / 1000, 3)} kJ.`}>
            {bar(10, 'Ep at the top', r.Ep, 'var(--el)')}
            {bar(50, 'Ek at the bottom', r.Ek, 'var(--accent)')}
            {bar(90, 'dissipated', r.dissipated, 'var(--warn)')}
          </Svg>
          <Readout items={[{ label: 'speed at the bottom', value: `${dnum(r.v, 3)} m/s` }, { label: 'potential energy at the top', value: `${dnum(r.Ep / 1000, 3)} kJ` }, { label: 'kinetic energy at the bottom', value: `${dnum(r.Ek / 1000, 3)} kJ` }, { label: 'efficiency', value: `${dnum(100 * r.efficiency, 3)} %` }]} />
        </div>
      </div>
    </Lab>
  );
}
