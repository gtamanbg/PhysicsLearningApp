import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Slider, dnum } from './common';
import { projectile, vertical, G } from '../../models/hs1';
import { Plot, sample } from '../figures/Plot';

/** Free fall (vertical) or projectile motion, no air resistance. */
export function ProjectileLab({ mode = 'projectile' }: { mode?: 'drop' | 'projectile' }) {
  const [h0, setH0] = useState(mode === 'drop' ? 20 : 0);
  const [v0, setV0] = useState(mode === 'drop' ? 0 : 20);
  const [ang, setAng] = useState(45);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setH0(mode === 'drop' ? 20 : 0); setV0(mode === 'drop' ? 0 : 20); setAng(45); setRevealed(false); };
  if (mode === 'drop') {
    const v = vertical(h0, v0);
    const ymax = Math.max(1, v.yMax * 1.1);
    return (
      <Lab title="Free fall: height against time" onReset={reset}
        assumptions={['No air resistance; g = 9.81 m/s² downwards; up is positive.', 'Real light or large objects (feathers, parachutes) are slowed noticeably by air. Simulation only.']}>
        <div class="lab-body">
          <div class="controls">
            <Slider id="ff-h" label="Starting height" value={h0} min={0} max={100} step={1} unit="m" onInput={setH0} />
            <Slider id="ff-v" label="Initial velocity (up +)" value={v0} min={-20} max={30} step={1} unit="m/s" onInput={setV0} />
          </div>
          <div class="stack">
            <Predict id="ff-pred" question="a ball is thrown straight up. At the very top of its path, what are its velocity and acceleration?" options={[{ value: 'zero-zero', label: 'Both zero' }, { value: 'zero-g', label: 'Velocity zero, acceleration 9.81 m/s² downwards' }, { value: 'g-zero', label: 'Velocity 9.81 m/s, acceleration zero' }]} answer="zero-g"
              explain="At the top it stops for an instant, but gravity still acts, so its velocity is still changing at 9.81 m/s every second. If the acceleration were zero there, it would stay up." revealed={revealed} onReveal={() => setRevealed(true)} />
            <Plot title={`Height against time: lands after ${dnum(v.tGround, 3)} s at ${dnum(Math.abs(v.vImpact), 3)} m/s`} x={{ min: 0, max: Math.max(0.5, v.tGround * 1.05), label: 'time (s)' }} y={{ min: 0, max: ymax, label: 'height (m)' }}
              series={[{ points: sample(v.y, 0, v.tGround, 200) }]}
              markers={v0 > 0 ? [{ x: v.tTop, y: v.yMax, label: `top: ${dnum(v.yMax, 3)} m` }] : []} />
            <Readout items={[{ label: 'time to ground', value: `${dnum(v.tGround, 3)} s` }, { label: 'impact speed', value: `${dnum(Math.abs(v.vImpact), 3)} m/s` }, { label: 'highest point', value: `${dnum(v.yMax, 3)} m` }, { label: 'time to top', value: v0 > 0 ? `${dnum(v.tTop, 3)} s` : '—' }]} />
          </div>
        </div>
      </Lab>
    );
  }
  const p = projectile(v0, ang, h0);
  const maxX = Math.max(5, p.range * 1.18), maxY = Math.max(2, p.hMax * 1.15);
  return (
    <Lab title="Projectile motion" onReset={reset} wide
      assumptions={['No air resistance; g = 9.81 m/s²; launch from height h₀ above level ground.', 'With air resistance, ranges are shorter and the best angle is below 45°. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="pj-v" label="Launch speed" value={v0} min={1} max={40} step={1} unit="m/s" onInput={setV0} />
          <Slider id="pj-a" label="Launch angle" value={ang} min={0} max={90} step={1} unit="°" onInput={setAng} />
          <Slider id="pj-h" label="Launch height" value={h0} min={0} max={30} step={1} unit="m" onInput={setH0} />
        </div>
        <div class="stack">
          <Predict id="pj-pred" question="on level ground, which launch angle gives the greatest range at a fixed speed (no air resistance)?" options={[{ value: '30', label: '30°' }, { value: '45', label: '45°' }, { value: '60', label: '60°' }, { value: '90', label: '90°' }]} answer="45"
            explain="Range = v² sin 2θ / g is largest when sin 2θ = 1, i.e. θ = 45°. 30° and 60° give equal ranges. Raise the launch height and the best angle drops below 45°." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Trajectory: range ${dnum(p.range, 3)} m, flight time ${dnum(p.tFlight, 3)} s, highest point ${dnum(p.hMax, 3)} m`} x={{ min: 0, max: maxX, label: 'horizontal distance (m)' }} y={{ min: 0, max: maxY, label: 'height (m)' }}
            series={[{ points: sample((t) => t, 0, p.tFlight, 200).map(([t]) => p.path(t)), width: 2.5 }]}
            markers={[{ x: p.range, y: 0, label: `${dnum(p.range, 3)} m`, dy: -10 }]} />
          <Readout items={[{ label: 'horizontal velocity (constant)', value: `${dnum(p.vx, 3)} m/s` }, { label: 'initial vertical velocity', value: `${dnum(p.vy, 3)} m/s` }, { label: 'flight time', value: `${dnum(p.tFlight, 3)} s` }, { label: 'range', value: `${dnum(p.range, 3)} m` }, { label: 'highest point', value: `${dnum(p.hMax, 3)} m` }]} />
        </div>
      </div>
    </Lab>
  );
}
