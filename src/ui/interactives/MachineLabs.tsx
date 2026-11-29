import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { rotorSpeed, synchronousSpeed } from '../../models/machines';
import { earthingFault, type EarthFault, type EarthingSystem } from '../../models/earthing';
import { EarthingDiagram, RotatingFieldFig } from '../figures/machines';

/** Rotating field of a three-phase stator, synchronous speed and slip. */
export function MotorLab() {
  const [theta, setTheta] = useState(30);
  const [reverse, setReverse] = useState(false);
  const [pairs, setPairs] = useState('2');
  const [f, setF] = useState('50');
  const [load, setLoad] = useState(100);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setTheta(30); setReverse(false); setPairs('2'); setF('50'); setLoad(100); setRevealed(false); };
  const ns = synchronousSpeed(Number(f), Number(pairs));
  const s = (0.04 * load) / 100; // illustrative: 4 % slip at rated load, roughly proportional to load
  const n = rotorSpeed(ns, s);
  return (
    <Lab title="Rotating field and motor speed" onReset={reset} wide
      assumptions={['Balanced three-phase currents in three windings 120° apart; each winding’s field is proportional to its instantaneous current (iron saturation and winding layout ignored).', 'Slip is taken as 4 % at rated load and roughly proportional to load below that — typical of small induction motors, not a design value. Real motors list their rated speed on the rating plate.', 'Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="ml-theta" label="Point in the supply cycle θ" value={theta} min={0} max={360} step={5} unit="°" onInput={setTheta} />
          <label class="small"><input type="checkbox" id="ml-reverse" checked={reverse} onChange={(e) => setReverse((e.target as HTMLInputElement).checked)} /> Swap two phases</label>
          <Select id="ml-pairs" label="Pole pairs p" value={pairs} options={['1', '2', '3', '4'].map((v) => ({ value: v, label: `${v} (${2 * Number(v)}-pole)` }))} onChange={setPairs} />
          <Select id="ml-f" label="Supply frequency" value={f} options={[{ value: '50', label: '50 Hz' }, { value: '60', label: '60 Hz' }]} onChange={setF} />
          <Slider id="ml-load" label="Mechanical load" value={load} min={0} max={120} step={5} unit="% of rated" onInput={setLoad} />
        </div>
        <div class="stack">
          <Predict id="ml-pred" question="you move θ from 0° to 360° — one full cycle of the supply. With one pole pair, what does the resultant field do?" options={[{ value: 'pulse', label: 'It grows and shrinks along a fixed line' }, { value: 'rotate', label: 'It keeps the same size and turns once round' }, { value: 'still', label: 'It stays still' }]} answer="rotate"
            explain="Three pulsating fields, 120° apart in space and in time, add to a field of constant size that rotates — once per cycle for one pole pair, i.e. 3000 rpm at 50 Hz. Tick “Swap two phases” and it turns the other way." revealed={revealed} onReveal={() => setRevealed(true)} />
          <RotatingFieldFig theta={theta} reverse={reverse} />
          <Readout items={[
            { label: 'synchronous speed n_s = 60f/p', value: `${dnum(ns, 4)} rpm` },
            { label: 'slip', value: `${dnum(100 * s, 3)} %` },
            { label: 'rotor speed', value: `${dnum(n, 4)} rpm` },
            { label: 'direction', value: reverse ? 'reversed' : 'forward' },
          ]} />
        </div>
      </div>
    </Lab>
  );
}

const SYSTEMS: EarthingSystem[] = ['TN-S', 'TN-C-S', 'TN-C', 'TT'];

/** Fault paths, fault currents and touch voltages in different earthing systems. */
export function EarthingLab() {
  const [sys, setSys] = useState<EarthingSystem>('TN-S');
  const [fault, setFault] = useState<EarthFault>('line-case');
  const [RA, setRA] = useState(50);
  const [rcd, setRcd] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setSys('TN-S'); setFault('line-case'); setRA(50); setRcd(false); setRevealed(false); };
  const r = earthingFault(sys, fault, { RA, rcd });
  const mcbText = { 'no-trip': 'does not trip', 'thermal-slow': 'trips slowly (thermal)', 'magnetic-fast': 'trips at once (magnetic)' }[r.mcb];
  const rcdText = { 'not-installed': 'none fitted', 'no-trip': 'does not trip', trip: 'trips (30 mA)', 'not-possible': 'cannot be used (no separate PE)' }[r.rcd];
  return (
    <Lab title="Earthing systems: where the fault current goes" onReset={reset} wide
      assumptions={['ILLUSTRATIVE impedances: supply 0.1 Ω, circuit line and protective conductors 0.35 Ω each, supply earth electrode 2 Ω, consumer electrode R_A adjustable (TT). Real values are measured and assessed under the rules your course teaches.', 'Circuit-breaker 16 A type B (magnetic trip guaranteed at 5 × 16 = 80 A; conventional thermal trip 1.45 × 16 A); RCD 30 mA. Touch voltage = voltage of the metal case to earth while the fault persists.', 'Neutral/PEN break: a load is switched on and the exposed metal is connected downstream of the break. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="el-sys" label="Earthing system" value={sys} options={SYSTEMS.map((s) => ({ value: s, label: s }))} onChange={setSys} />
          <Select id="el-fault" label="Fault" value={fault} options={[{ value: 'line-case', label: 'Line touches the metal case' }, { value: 'neutral-break', label: 'Neutral / PEN breaks in the supply' }]} onChange={setFault} />
          {sys === 'TT' && <Slider id="el-ra" label="Consumer electrode R_A" value={RA} min={1} max={200} step={1} unit="Ω" onInput={setRA} />}
          <label class="small"><input type="checkbox" id="el-rcd" checked={rcd} onChange={(e) => setRcd((e.target as HTMLInputElement).checked)} /> RCD (30 mA) fitted</label>
        </div>
        <div class="stack">
          <Predict id="el-pred" question="in a TT system (R_A = 50 Ω), the line touches a metal case. Does the 16 A circuit-breaker disconnect?" options={[{ value: 'fast', label: 'Yes, at once: it is a short circuit' }, { value: 'no', label: 'No: the current through the soil is only a few amperes' }, { value: 'slow', label: 'Yes, after a few seconds' }]} answer="no"
            explain="The fault current must pass through two earth electrodes and the soil: about 230 V / 52 Ω ≈ 4.4 A — far below what a 16 A breaker reacts to. Meanwhile the case sits at about 219 V. That is why TT installations depend on RCDs: 4.4 A of residual current is far above 30 mA." revealed={revealed} onReveal={() => setRevealed(true)} />
          <div style={{ overflowX: 'auto' }}><div style={{ minWidth: '560px' }}><EarthingDiagram system={sys} fault={fault} rcd={rcd} /></div></div>
          <Readout items={[
            { label: 'fault-loop impedance', value: r.Zs === null ? '—' : `${dnum(r.Zs, 3)} Ω` },
            { label: 'fault current', value: r.If === null ? 'no fault current' : `${dnum(r.If, 3)} A` },
            { label: 'touch voltage on metal', value: `${dnum(r.touch, 3)} V` },
            { label: 'circuit-breaker 16 A', value: mcbText },
            { label: 'RCD', value: rcdText },
          ]} />
          <p class="small"><strong>Path:</strong> {r.path}</p>
          <div class="feedback" data-status={r.danger === 'high' ? 'incorrect' : 'correct'}><span>{r.outcome}</span></div>
        </div>
      </div>
    </Lab>
  );
}
