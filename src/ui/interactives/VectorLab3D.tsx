import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Slider, dnum } from './common';
import { dot, cross, mag, angleBetween, type V3 } from '../../models/col1';
import { Svg } from '../figures/circuits';
import { Arrow } from '../figures/hs2';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;

/** Dot and cross products of two vectors given by components. */
export function DotCrossLab() {
  const [ax, setAx] = useState(3), [ay, setAy] = useState(1), [az, setAz] = useState(0);
  const [bx, setBx] = useState(1), [by, setBy] = useState(2), [bz, setBz] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setAx(3); setAy(1); setAz(0); setBx(1); setBy(2); setBz(0); setRevealed(false); };
  const A: V3 = [ax, ay, az], B: V3 = [bx, by, bz];
  const d = dot(A, B), c = cross(A, B);
  const ok = mag(A) > 0 && mag(B) > 0;
  const k = 28, ox = 170, oy = 140;
  return (
    <Lab title="Dot and cross products" onReset={reset}
      assumptions={['Vectors in a right-handed Cartesian frame; components are dimensionless numbers here.', 'The drawing shows the x–y projections; z components enter the products but are not drawn.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="dc-ax" label="Aₓ" value={ax} min={-4} max={4} step={1} unit="" onInput={setAx} />
          <Slider id="dc-ay" label="A_y" value={ay} min={-4} max={4} step={1} unit="" onInput={setAy} />
          <Slider id="dc-az" label="A_z" value={az} min={-4} max={4} step={1} unit="" onInput={setAz} />
          <Slider id="dc-bx" label="Bₓ" value={bx} min={-4} max={4} step={1} unit="" onInput={setBx} />
          <Slider id="dc-by" label="B_y" value={by} min={-4} max={4} step={1} unit="" onInput={setBy} />
          <Slider id="dc-bz" label="B_z" value={bz} min={-4} max={4} step={1} unit="" onInput={setBz} />
        </div>
        <div class="stack">
          <Predict id="dc-pred" question="A = 2î + 1ĵ and B = −1î + 2ĵ. What is A · B, and what does it tell you?" options={[{ value: '0', label: '0: the vectors are perpendicular' }, { value: '4', label: '4: they point the same way' }, { value: 'neg', label: 'Negative: they point apart' }]} answer="0"
            explain="A · B = 2(−1) + 1(2) = 0. A zero dot product between non-zero vectors means they are at 90°." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={340} h={280} label={`x–y projections of A = (${ax}, ${ay}, ${az}) and B = (${bx}, ${by}, ${bz}).`}>
            <line x1={10} y1={oy} x2={330} y2={oy} style={{ stroke: 'var(--line)' }} /><line x1={ox} y1={10} x2={ox} y2={270} style={{ stroke: 'var(--line)' }} />
            {(ax || ay) ? <Arrow x1={ox} y1={oy} x2={ox + ax * k} y2={oy - ay * k} c="var(--el)" w={3} /> : null}
            {(bx || by) ? <Arrow x1={ox} y1={oy} x2={ox + bx * k} y2={oy - by * k} c="var(--accent)" w={3} /> : null}
            <text x={ox + ax * k + 6} y={oy - ay * k} style={T}>A</text><text x={ox + bx * k + 6} y={oy - by * k} style={T}>B</text>
          </Svg>
          <Readout items={[{ label: 'A · B', value: dnum(d, 4) }, { label: 'angle between', value: ok ? `${dnum(angleBetween(A, B), 4)}°` : '—' }, { label: 'A × B', value: `(${c.map((x) => dnum(x, 3)).join(', ')})` }, { label: '|A × B|', value: dnum(mag(c), 4) }]} />
        </div>
      </div>
    </Lab>
  );
}
