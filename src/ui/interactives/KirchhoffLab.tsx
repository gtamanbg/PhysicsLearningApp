import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Slider, dnum } from './common';
import { twoSourceNetwork } from '../../models/circuits';
import { Cell, Dot, Resistor, Svg, Wire } from '../figures/circuits';
import { Arrow } from '../figures/math';
import { TeX } from '../../lib/tex';

export function KirchhoffLab() {
  const [E1, setE1] = useState(12), [E2, setE2] = useState(6);
  const [R1, setR1] = useState(2), [R2, setR2] = useState(3), [R3, setR3] = useState(6);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setE1(12); setE2(6); setR1(2); setR2(3); setR3(6); setRevealed(false); };
  const raw = twoSourceNetwork(E1, R1, E2, R2, R3);
  // clean floating-point residue (e.g. 1e-16 A) so a zero current displays as 0
  const z = (x: number) => (Math.abs(x) < 1e-9 ? 0 : x);
  const n = { ...raw, I1: z(raw.I1), I2: z(raw.I2), I3: z(raw.I3), P1: z(raw.P1), P2: z(raw.P2) };
  const arrow = (x: number, I: number, upIsPositive: boolean) => {
    const up = (I >= 0) === upIsPositive;
    return Math.abs(I) < 1e-9 ? null : <Arrow x1={x - 18} y1={up ? 150 : 110} x2={x - 18} y2={up ? 110 : 150} color="var(--accent)" w={2.5} />;
  };
  const role = (P: number) => (Math.abs(P) < 1e-9 ? 'neither' : P > 0 ? 'delivers' : 'absorbs (is charged)');
  return (
    <Lab title="Kirchhoff lab: two sources, three branches" onReset={reset}
      assumptions={['Ideal sources (no internal resistance), ohmic resistors, ideal wires.', 'Assumed directions: I₁ and I₂ upward through their sources into node A; I₃ downward through R₃. A negative result means the current flows the other way; the arrows show the actual direction.', 'Solved exactly from Kirchhoff’s laws (node-voltage method). Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="kl-e1" label="E₁" value={E1} min={0} max={24} step={1} unit="V" onInput={setE1} />
          <Slider id="kl-r1" label="R₁" value={R1} min={1} max={20} step={1} unit="Ω" onInput={setR1} />
          <Slider id="kl-e2" label="E₂" value={E2} min={0} max={24} step={1} unit="V" onInput={setE2} />
          <Slider id="kl-r2" label="R₂" value={R2} min={1} max={20} step={1} unit="Ω" onInput={setR2} />
          <Slider id="kl-r3" label="R₃" value={R3} min={1} max={20} step={1} unit="Ω" onInput={setR3} />
        </div>
        <div class="stack">
          <Predict id="kl-pred" question="with E₁ = 12 V, R₁ = 2 Ω, E₂ = 6 V, R₂ = 3 Ω and R₃ = 6 Ω, does source 2 deliver energy or absorb it?" options={[{ value: 'deliver', label: 'It delivers energy, like any source' }, { value: 'absorb', label: 'It absorbs energy: current is pushed backwards through it' }, { value: 'none', label: 'No current flows through it' }]} answer="absorb"
            explain="Node A settles at 8 V, above E₂ = 6 V, so current flows from A down through R₂ into source 2’s + terminal: I₂ = (6 − 8)/3 ≈ −0.67 A. Source 2 is being charged. Raising E₂ also raises node A, so I₂ only reaches zero at E₂ = 9 V — try it." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={460} h={260} label={`Network: E1 ${E1} V with R1 ${R1} ohm, E2 ${E2} V with R2 ${R2} ohm, R3 ${R3} ohm, all between node A at ${dnum(n.VA)} V and node B at 0 V. Currents: I1 ${dnum(n.I1)} A, I2 ${dnum(n.I2)} A, I3 ${dnum(n.I3)} A.`}>
            <Wire pts={[[60, 40], [400, 40]]} /><Wire pts={[[60, 230], [400, 230]]} />
            <Wire pts={[[60, 40], [60, 55]]} /><Resistor x={60} y={85} o="v" label="R₁" value={`${R1} Ω`} /><Wire pts={[[60, 115], [60, 150]]} /><Cell x={60} y={180} label={`${E1} V`} /><Wire pts={[[60, 210], [60, 230]]} />
            <Wire pts={[[230, 40], [230, 55]]} /><Resistor x={230} y={85} o="v" label="R₂" value={`${R2} Ω`} /><Wire pts={[[230, 115], [230, 150]]} /><Cell x={230} y={180} label={`${E2} V`} /><Wire pts={[[230, 210], [230, 230]]} />
            <Wire pts={[[400, 40], [400, 105]]} /><Resistor x={400} y={135} o="v" label="R₃" value={`${R3} Ω`} /><Wire pts={[[400, 165], [400, 230]]} />
            <Dot x={230} y={40} /><Dot x={230} y={230} />
            <text x={236} y={30} style={{ fill: 'var(--accent)', fontWeight: 700, fontSize: '13px' }}>A: {dnum(n.VA)} V</text><text x={236} y={250} style={{ fill: 'var(--accent)', fontWeight: 700, fontSize: '13px' }}>B: 0 V</text>
            {arrow(60, n.I1, true)}{arrow(230, n.I2, true)}{arrow(400, n.I3, false)}
            <text x={34} y={134} text-anchor="end" style={{ fill: 'var(--accent)', fontSize: '12px' }}>{dnum(Math.abs(n.I1))} A</text>
            <text x={204} y={134} text-anchor="end" style={{ fill: 'var(--accent)', fontSize: '12px' }}>{dnum(Math.abs(n.I2))} A</text>
            <text x={420} y={200} style={{ fill: 'var(--accent)', fontSize: '12px' }}>{dnum(Math.abs(n.I3))} A</text>
          </Svg>
          <Readout items={[{ label: 'I₁ (assumed ↑)', value: `${dnum(n.I1)} A` }, { label: 'I₂ (assumed ↑)', value: `${dnum(n.I2)} A` }, { label: 'I₃ (assumed ↓)', value: `${dnum(n.I3)} A` }, { label: 'source 1', value: role(n.P1) }, { label: 'source 2', value: role(n.P2) }]} />
          <div class="eq small">
            <span class="eq-kind">Checks</span>
            <span>Current law at A: <TeX tex={`I_1 + I_2 = ${dnum(n.I1)} + (${dnum(n.I2)}) = ${dnum(n.I1 + n.I2)}\\ \\mathrm{A} = I_3`} /></span>
            <span>Voltage law, loop E₁–R₁–R₃: <TeX tex={`${E1} - ${dnum(n.I1 * R1)} - ${dnum(n.I3 * R3)} = ${dnum(E1 - n.I1 * R1 - n.I3 * R3)}\\ \\mathrm{V}`} /></span>
            <span>Power: sources {dnum(n.P1 + n.P2)} W = resistors {dnum(n.I1 ** 2 * R1 + n.I2 ** 2 * R2 + n.I3 ** 2 * R3)} W</span>
          </div>
        </div>
      </div>
    </Lab>
  );
}
