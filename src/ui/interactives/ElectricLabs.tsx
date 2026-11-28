import { useMemo, useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { Plot, sample } from '../figures/Plot';
import { lampCurrent, numericRms, sineValue } from '../../models/physics';
import { CONFIGS, solve, type ResistorState } from '../../models/circuits';
import { simulateProtection, type FaultKind } from '../../models/protection';
import { Cell, Dot, Meter, Resistor, Svg, Wire, CircuitLegend } from '../figures/circuits';
import { ProtectionDiagram } from '../figures/physics';
import { Inline } from '../components/Markup';

// ================================================================ Ohm's-law lab
export function OhmLab() {
  const [V, setV] = useState(12);
  const [R, setR] = useState(6);
  const [device, setDevice] = useState<'resistor' | 'lamp'>('resistor');
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setV(12); setR(6); setDevice('resistor'); setRevealed(false); };
  const I = device === 'resistor' ? V / R : lampCurrent(V);
  const Rnow = I > 0 ? V / I : NaN;
  const Imax = device === 'resistor' ? 24 / R : lampCurrent(24);
  return (
    <Lab title="Ohm’s-law explorer" onReset={reset}
      assumptions={['Ideal source and wires (no internal resistance). Resistor: ohmic, constant temperature.', 'Lamp: an ILLUSTRATIVE filament model whose resistance rises as it heats ($R = R_0(1 + kI^2)$, $R_0 = 40\\ \\Omega$). Real lamps differ.', 'Low-voltage simulation only. Do not experiment on mains.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="ol-d" label="Component" value={device} options={[{ value: 'resistor', label: 'Resistor (ohmic)' }, { value: 'lamp', label: 'Filament lamp (illustrative)' }]} onChange={(v) => setDevice(v)} />
          <Slider id="ol-v" label="Voltage V" value={V} min={0} max={24} step={0.5} unit="V" onInput={setV} />
          {device === 'resistor' && <Slider id="ol-r" label="Resistance R" value={R} min={1} max={100} step={1} unit="Ω" onInput={setR} />}
          <Readout items={[{ label: 'current I', value: `${dnum(I)} A` }, { label: 'power P = VI', value: `${dnum(V * I)} W` }, { label: 'V / I', value: Number.isFinite(Rnow) ? `${dnum(Rnow)} Ω` : '—' }]} />
        </div>
        <div class="stack">
          <Predict id="ol-pred" question="with the resistor fixed, you double the voltage. What happens to the current and to the power?" options={[{ value: 'a', label: 'Current doubles, power doubles' }, { value: 'b', label: 'Current doubles, power becomes four times larger' }, { value: 'c', label: 'Current halves, power stays the same' }]} answer="b"
            explain="$I = V/R$ doubles, and $P = VI$ has both factors doubled: $P = V^2/R$ grows four-fold. Try 6 V and 12 V with 6 Ω: 1 A, 6 W then 2 A, 24 W." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Current–voltage graph for the ${device}; operating point at ${V} V`} x={{ min: 0, max: 24, label: 'voltage V (V)' }} y={{ min: 0, max: Math.max(0.1, Imax * 1.1), label: 'current I (A)' }}
            series={[{ points: sample((v) => (device === 'resistor' ? v / R : lampCurrent(v)), 0, 24, device === 'resistor' ? 2 : 80) }]} markers={[{ x: V, y: I, label: `${dnum(I)} A`, anchor: V > 18 ? 'end' : 'start' }]} />
          <p class="small muted">{device === 'resistor' ? 'A straight line through the origin: current is proportional to voltage, the signature of an ohmic conductor.' : 'The curve bends over: as the filament heats, its resistance (V/I) rises, so Ohm’s law with a constant R does not describe it.'}</p>
        </div>
      </div>
    </Lab>
  );
}

// ================================================================ Series/parallel lab
type Fault = ResistorState['fault'];
const MISUSE = [{ value: 'none', label: 'Meters connected correctly' }, { value: 'v-series', label: 'Mistake: voltmeter in series (instead of R1)' }, { value: 'a-parallel', label: 'Mistake: ammeter across R1 (in parallel)' }];

export function CircuitLab({ config: initial = 'series2' }: { config?: string }) {
  const [cfg, setCfg] = useState(initial);
  const [Vs, setVs] = useState(12);
  const [Rv, setRv] = useState<Record<string, number>>({ R1: 6, R2: 3, R3: 6 });
  const [faults, setFaults] = useState<Record<string, Fault>>({ R1: 'ok', R2: 'ok', R3: 'ok' });
  const [misuse, setMisuse] = useState('none');
  const [revealed, setRevealed] = useState(false);
  const C = CONFIGS[cfg];
  const reset = () => { setCfg(initial); setVs(12); setRv({ R1: 6, R2: 3, R3: 6 }); setFaults({ R1: 'ok', R2: 'ok', R3: 'ok' }); setMisuse('none'); setRevealed(false); };
  const rs: Record<string, ResistorState> = Object.fromEntries(C.ids.map((id) => [id, { id, R: Rv[id], fault: faults[id] }]));
  // meter misuse demonstrations, modelled as the circuit they actually create
  const effective: Record<string, ResistorState> = { ...rs };
  if (misuse === 'v-series') effective.R1 = { id: 'R1', R: 1e7, fault: 'ok' }; // a voltmeter is ~10 MΩ
  if (misuse === 'a-parallel') effective.R1 = { id: 'R1', R: Rv.R1, fault: 'short' }; // an ammeter is ~0 Ω
  const sol = solve(C.net, Vs, effective);
  const sumV = C.ids.length ? sol.parts : {};
  const fmtI = (i: number) => (Number.isFinite(i) ? `${dnum(i)} A` : '—');
  const fmtV = (v: number) => (Number.isFinite(v) ? `${dnum(v)} V` : '—');
  const predictQ = cfg === 'parallel2' || cfg === 'parallel3'
    ? { q: 'in the parallel circuit, R2 breaks open. What happens to the current through R1?', ans: 'same', opts: [{ value: 'up', label: 'It increases' }, { value: 'same', label: 'It stays the same' }, { value: 'zero', label: 'It drops to zero' }], ex: 'R1 still has the full source voltage across it, so $I_1 = V/R_1$ is unchanged. Only the total current falls. Set R2 to “open” and compare.' }
    : { q: 'in the series circuit, R2 breaks open. What does a voltmeter across R2 read?', ans: 'full', opts: [{ value: 'zero', label: '0 V, because no current flows' }, { value: 'full', label: 'The full source voltage' }, { value: 'half', label: 'Half the source voltage' }], ex: 'No current flows, so R1 drops no voltage ($V = IR = 0$). The whole source voltage appears across the gap at R2. This is why an open fault can show a “surprising” full voltage. Set R2 to “open” and look.' };
  return (
    <Lab wide title="Series and parallel circuit lab (simulated meters)" onReset={reset}
      assumptions={['Supports ONLY these fixed configurations: one, two or three resistors in series, in parallel, and R1 + (R2 ∥ R3). It is not a general circuit simulator.', 'Ideal DC source and wires; ideal meters (ammeter 0 Ω, voltmeter ∞) unless a meter mistake is chosen.', 'Faults: “open” = broken (∞ Ω), “short” = bypassed (0 Ω). A short across the ideal source makes the model fail (infinite current); real circuits are limited by the source and protective devices.', 'Simulation only — never test for faults on energised installations.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="cl-cfg" label="Configuration" value={cfg} options={Object.entries(CONFIGS).map(([k, v]) => ({ value: k, label: v.label }))} onChange={(v) => { setCfg(v); setRevealed(false); }} />
          <Slider id="cl-v" label="Source voltage" value={Vs} min={1.5} max={24} step={0.5} unit="V" onInput={setVs} />
          {C.ids.map((id) => (
            <div key={id} class="stack" style={{ gap: '4px' }}>
              <Slider id={`cl-${id}`} label={id} value={Rv[id]} min={1} max={100} step={1} unit="Ω" onInput={(v) => setRv({ ...Rv, [id]: v })} />
              <Select id={`cl-f-${id}`} label={`${id} condition`} value={faults[id]} options={[{ value: 'ok', label: 'normal' }, { value: 'open', label: 'open (broken)' }, { value: 'short', label: 'short (bypassed)' }]} onChange={(v) => setFaults({ ...faults, [id]: v as Fault })} />
            </div>
          ))}
          <Select id="cl-mis" label="Meter connection" value={misuse} options={MISUSE} onChange={setMisuse} />
        </div>
        <div class="stack">
          <Predict key={cfg} id={`cl-${cfg}`} question={predictQ.q} options={predictQ.opts} answer={predictQ.ans} explain={predictQ.ex} revealed={revealed} onReveal={() => setRevealed(true)} />
          <CircuitDrawing cfg={cfg} parts={sol.parts} total={sol.total.I} Vs={Vs} faults={faults} />
          {sol.shortedSource && <div class="notice bad"><strong>Short circuit across the source.</strong><span class="small">The ideal model predicts an unlimited current. In a real circuit the current would be limited only by the source and the wiring, causing heating until a fuse or circuit-breaker opens. This is why protective devices exist.</span></div>}
          {misuse === 'v-series' && <div class="notice warn small">A voltmeter has a very high resistance (here 10 MΩ). Put in series instead of R1, it lets almost no current through, so the circuit stops working and the voltmeter reads almost the full source voltage: <strong>{fmtV(sol.parts.R1?.V)}</strong>.</div>}
          {misuse === 'a-parallel' && <div class="notice warn small">An ammeter has almost zero resistance. Connected across R1 it short-circuits R1, so the current rises. With real instruments this can blow the meter’s internal fuse or damage it. Ammeters go in series.</div>}
          <div class="table-wrap">
            <table class="data">
              <thead><tr><th>Component</th><th>R</th><th>Voltmeter across it</th><th>Ammeter in series with it</th><th>Power</th></tr></thead>
              <tbody>
                {C.ids.map((id) => { const p = sumV[id]; return <tr key={id}><td>{id}{faults[id] !== 'ok' ? ` (${faults[id]})` : ''}</td><td class="num">{p ? (p.R === Infinity ? '∞' : `${dnum(p.R)} Ω`) : ''}</td><td class="num">{p ? fmtV(p.V) : ''}</td><td class="num">{p ? fmtI(p.I) : ''}</td><td class="num">{p && Number.isFinite(p.P) ? `${dnum(p.P)} W` : '—'}</td></tr>; })}
                <tr><td><strong>Source</strong></td><td class="num">R_eq {sol.total.Req === Infinity ? '∞' : `${dnum(sol.total.Req)} Ω`}</td><td class="num">{fmtV(Vs)}</td><td class="num">{fmtI(sol.total.I)}</td><td class="num">{Number.isFinite(sol.total.I) ? `${dnum(Vs * sol.total.I)} W` : '—'}</td></tr>
              </tbody>
            </table>
          </div>
          <KirchhoffCheck cfg={cfg} parts={sol.parts} total={sol.total.I} Vs={Vs} />
        </div>
      </div>
    </Lab>
  );
}

function KirchhoffCheck({ cfg, parts, total, Vs }: { cfg: string; parts: Record<string, { V: number; I: number }>; total: number; Vs: number }) {
  if (!Number.isFinite(total)) return null;
  const ids = CONFIGS[cfg].ids;
  let txt = '';
  if (cfg.startsWith('series')) txt = `Voltage law: ${ids.map((i) => dnum(parts[i].V)).join(' V + ')} V = ${dnum(ids.reduce((s, i) => s + parts[i].V, 0))} V (source ${dnum(Vs)} V).`;
  else if (cfg.startsWith('parallel')) txt = `Current law at the junction: ${ids.map((i) => dnum(parts[i].I)).join(' A + ')} A = ${dnum(ids.reduce((s, i) => s + parts[i].I, 0))} A (source current ${dnum(total)} A).`;
  else if (cfg === 'mixed') txt = `Junction: I2 + I3 = ${dnum(parts.R2.I + parts.R3.I)} A = I1 = ${dnum(parts.R1.I)} A. Loop: V1 + V2 = ${dnum(parts.R1.V + parts.R2.V)} V = source ${dnum(Vs)} V.`;
  else txt = `Single loop: V across R = ${dnum(parts.R1.V)} V = source ${dnum(Vs)} V.`;
  return <p class="small"><strong>Kirchhoff check:</strong> {txt}</p>;
}

function CircuitDrawing({ cfg, parts, total, Vs, faults }: { cfg: string; parts: Record<string, { V: number; I: number }>; total: number; Vs: number; faults: Record<string, Fault> }) {
  const lab = (id: string) => (parts[id] ? `${Number.isFinite(parts[id].V) ? dnum(parts[id].V) + ' V' : '—'}, ${Number.isFinite(parts[id].I) ? dnum(parts[id].I) + ' A' : '—'}` : '');
  const A = <Meter x={60} y={200} o="v" kind="A" reading={Number.isFinite(total) ? `${dnum(total)} A` : '—'} />;
  const src = <Cell x={60} y={110} label={`${dnum(Vs)} V`} />;
  const st = (id: string) => faults[id];
  let body: preact.JSX.Element;
  if (cfg === 'single') body = <><Wire pts={[[60, 80], [60, 40], [230, 40]]} /><Resistor x={260} y={40} label="R1" value={lab('R1')} state={st('R1')} /><Wire pts={[[290, 40], [420, 40], [420, 260], [60, 260], [60, 230]]} /></>;
  else if (cfg === 'series2' || cfg === 'series3') {
    const ids = CONFIGS[cfg].ids, xs = ids.length === 2 ? [170, 320] : [150, 260, 370];
    body = <><Wire pts={[[60, 80], [60, 40], [xs[0] - 30, 40]]} />{ids.map((id, i) => <g key={id}><Resistor x={xs[i]} y={40} label={id} value={lab(id)} state={st(id)} />{i < ids.length - 1 && <Wire pts={[[xs[i] + 30, 40], [xs[i + 1] - 30, 40]]} />}</g>)}<Wire pts={[[xs[xs.length - 1] + 30, 40], [440, 40], [440, 260], [60, 260], [60, 230]]} /></>;
  } else if (cfg === 'parallel2' || cfg === 'parallel3') {
    const ids = CONFIGS[cfg].ids, xs = ids.length === 2 ? [220, 360] : [190, 300, 410];
    body = <><Wire pts={[[60, 80], [60, 40], [xs[xs.length - 1], 40]]} /><Wire pts={[[60, 230], [60, 260], [xs[xs.length - 1], 260]]} />{ids.map((id, i) => <g key={id}><Wire pts={[[xs[i], 40], [xs[i], 120]]} /><Resistor x={xs[i]} y={150} o="v" label={id} value={lab(id)} state={st(id)} /><Wire pts={[[xs[i], 180], [xs[i], 260]]} />{i < ids.length - 1 && <><Dot x={xs[i]} y={40} /><Dot x={xs[i]} y={260} /></>}</g>)}</>;
  } else {
    body = <><Wire pts={[[60, 80], [60, 40], [130, 40]]} /><Resistor x={160} y={40} label="R1" value={lab('R1')} state={st('R1')} /><Wire pts={[[190, 40], [400, 40]]} /><Dot x={270} y={40} /><Dot x={270} y={260} />
      <Wire pts={[[270, 40], [270, 120]]} /><Resistor x={270} y={150} o="v" label="R2" value={lab('R2')} state={st('R2')} /><Wire pts={[[270, 180], [270, 260]]} />
      <Wire pts={[[400, 40], [400, 120]]} /><Resistor x={400} y={150} o="v" label="R3" value={lab('R3')} state={st('R3')} /><Wire pts={[[400, 180], [400, 260], [60, 260], [60, 230]]} /></>;
  }
  return (
    <div class="figure-body" style={{ padding: '6px' }}>
      <Svg w={540} h={290} label={`Circuit diagram: ${CONFIGS[cfg].description} Readings shown as voltage across, current through each resistor.`}>{src}{A}{body}</Svg>
      <details class="small"><summary>Symbol legend (IEC / European)</summary><CircuitLegend items={['cell', 'resistor', 'resistor-us', 'ammeter', 'voltmeter', 'junction']} /></details>
    </div>
  );
}

// ================================================================ Sine / RMS lab
export function SineRmsLab() {
  const [amp, setAmp] = useState(325);
  const [f, setF] = useState(50);
  const [phase, setPhase] = useState(90);
  const [second, setSecond] = useState(false);
  const [showSq, setShowSq] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setAmp(325); setF(50); setPhase(90); setSecond(false); setShowSq(true); setRevealed(false); };
  const T = 1 / f, tmax = 2 * T * 1000;
  const v = (tms: number) => sineValue(amp, f, 0, tms / 1000);
  const rmsNumeric = useMemo(() => numericRms((t) => sineValue(amp, f, 0, t), T), [amp, f]);
  const rmsFormula = amp / Math.SQRT2;
  const shiftMs = (phase / 360) * T * 1000;
  return (
    <Lab title="Sine wave and RMS visualiser" onReset={reset}
      assumptions={['Ideal sinusoid $v(t) = V_p \\sin(2\\pi f t)$. Real mains voltage is close to, but not exactly, sinusoidal.', 'The RMS value is computed two independent ways: the formula $V_p/\\sqrt2$, and numerically, as the square root of the average of $v^2$ over 2000 samples of one period.', 'Default values: Bulgarian mains nominal 230 V RMS, 50 Hz, so the peak is about 325 V.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="sr-a" label="Peak (amplitude)" value={amp} min={0} max={400} step={5} unit="V" onInput={setAmp} />
          <Slider id="sr-f" label="Frequency" value={f} min={10} max={100} step={5} unit="Hz" onInput={setF} />
          <label class="small" style={{ display: 'flex', gap: '8px' }}><input type="checkbox" checked={showSq} onChange={() => setShowSq(!showSq)} /> Show v² and its average</label>
          <label class="small" style={{ display: 'flex', gap: '8px' }}><input type="checkbox" checked={second} onChange={() => setSecond(!second)} /> Show a second wave (phase shift)</label>
          {second && <Slider id="sr-p" label="Phase shift φ" value={phase} min={-180} max={180} step={15} unit="°" onInput={setPhase} />}
          <Readout items={[{ label: 'period T = 1/f', value: `${dnum(T * 1000)} ms` }, { label: 'RMS (formula)', value: `${dnum(rmsFormula)} V` }, { label: 'RMS (numerical)', value: `${dnum(rmsNumeric)} V` }, { label: 'peak-to-peak', value: `${dnum(2 * amp)} V` }, ...(second ? [{ label: 'time shift', value: `${dnum(shiftMs)} ms` }] : [])]} />
        </div>
        <div class="stack">
          <Predict id="sr-pred" question="for a sine wave with a peak of 325 V, which value is closest to the RMS voltage?" options={[{ value: '0', label: '0 V (the average over a cycle)' }, { value: '162', label: '162 V (half the peak)' }, { value: '230', label: '230 V' }, { value: '325', label: '325 V (the peak)' }]} answer="230"
            explain="RMS = peak/√2 ≈ 325/1.414 ≈ 230 V. The plain average of a sine over a cycle is zero, which says nothing about heating; squaring first makes every part count positively. Look at the v² curve: its average is half its peak, and RMS is the square root of that average." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Voltage against time, peak ${amp} V, ${f} Hz${second ? `, second wave shifted by ${phase} degrees` : ''}`} x={{ min: 0, max: tmax, label: 'time t (ms)' }} y={{ min: -420, max: 420, label: 'v (V)' }}
            series={[{ points: sample(v, 0, tmax, 300) }, ...(second ? [{ points: sample((t) => sineValue(amp, f, phase, t / 1000), 0, tmax, 300), color: 'var(--el)', dash: '6 4' }] : [])]}
            hlines={[{ y: rmsFormula, label: `RMS ${dnum(rmsFormula)} V`, color: 'var(--hs)' }, { y: -rmsFormula, color: 'var(--hs)' }]}
            legend={[{ label: 'v(t)', color: 'var(--accent)' }, ...(second ? [{ label: `shifted by ${phase}°`, color: 'var(--el)', dash: '6 4' }] : [])]} />
          {showSq && <Plot height={220} title="v squared against time, with its average" x={{ min: 0, max: tmax, label: 'time t (ms)' }} y={{ min: 0, max: Math.max(1, amp * amp * 1.1), label: 'v² (V²)', tickFormat: (x) => (x === 0 ? '0' : `${(x / 1000).toFixed(0)}k`) }}
            series={[{ points: sample((t) => v(t) ** 2, 0, tmax, 300), color: 'var(--col)' }]} hlines={[{ y: (amp * amp) / 2, label: `average of v² = ${dnum((amp * amp) / 2)} V²  →  √ = ${dnum(rmsFormula)} V`, color: 'var(--hs)' }]} />}
        </div>
      </div>
    </Lab>
  );
}

// ================================================================ Protection lab
const SCENARIOS: { value: FaultKind; label: string }[] = [
  { value: 'none', label: 'Normal operation' }, { value: 'overload', label: 'Overload (too many appliances)' }, { value: 'ln-short', label: 'Short circuit: line to neutral' },
  { value: 'l-case', label: 'Insulation fault: line touches the metal case' }, { value: 'direct-contact', label: 'Person touches a live conductor (to earth)' },
  { value: 'l-n-body', label: 'Person between line and neutral (insulated from earth)' }, { value: 'leakage', label: 'Small insulation leakage (5 mA)' },
];

export function ProtectionLab() {
  const [fault, setFault] = useState<FaultKind>('l-case');
  const [rcd, setRcd] = useState(true);
  const [pe, setPe] = useState(true);
  const [person, setPerson] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setFault('l-case'); setRcd(true); setPe(true); setPerson(false); setRevealed(false); };
  const r = simulateProtection({ fault, rcdInstalled: rcd, peIntact: pe, personTouching: person });
  const pick = (v: FaultKind) => { setFault(v); setRevealed(false); };
  const rcdAns = r.rcd === 'trip' ? 'yes' : 'no';
  const mA = (i: number) => (i < 1 ? `${(i * 1000).toFixed(0)} mA` : `${dnum(i)} A`);
  return (
    <Lab wide title="Protective devices: simulated fault scenarios" onReset={reset}
      assumptions={['ONE single-phase final circuit (230 V, 50 Hz) in a TN-type system with a separate protective conductor, feeding one Class I appliance. Values are illustrative round numbers.', 'MCB: type B, 16 A (thermal trip above about 1.45 × In, instantaneous at 5 × In and above). RCD: 30 mA general type (must trip at 30 mA; must not trip below 15 mA; the model treats the band between as “no trip”).', 'Body + contact resistance assumed 1500 Ω. Real values vary widely with path, moisture and contact area. The numbers are for comparison only.', 'This is a conceptual model, not a design or verification tool, and not instruction for real work. Never create faults or touch conductors on real installations.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="pl-s" label="Scenario" value={fault} options={SCENARIOS} onChange={pick} />
          <label class="small" style={{ display: 'flex', gap: '8px' }}><input type="checkbox" checked={rcd} onChange={() => { setRcd(!rcd); setRevealed(false); }} /> RCD (30 mA) installed</label>
          <label class="small" style={{ display: 'flex', gap: '8px' }}><input type="checkbox" checked={pe} onChange={() => { setPe(!pe); setRevealed(false); }} /> Protective conductor (PE) intact</label>
          {fault === 'l-case' && <label class="small" style={{ display: 'flex', gap: '8px' }}><input type="checkbox" checked={person} onChange={() => { setPerson(!person); setRevealed(false); }} /> A person is touching the case</label>}
        </div>
        <div class="stack">
          <Predict key={`${fault}-${rcd}-${pe}-${person}`} id={`pl-${fault}`} question={`in this scenario (${SCENARIOS.find((s) => s.value === fault)!.label.toLowerCase()}${rcd ? '' : ', no RCD'}${pe ? '' : ', PE broken'}), will the RCD trip?`}
            options={[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]} answer={rcd ? rcdAns : 'no'} explain={rcd ? `${r.rcd === 'trip' ? 'Yes' : 'No'}: the residual current is ${mA(r.residual)}${r.rcd === 'trip' ? ', at or above 30 mA' : ', below the RCD’s operating level'}.` : 'No RCD is installed, so nothing can respond to residual current.'} revealed={revealed} onReveal={() => setRevealed(true)} />
          <div class="figure-body"><ProtectionDiagram fault={fault === 'l-case' ? 'l-case' : 'none'} peBroken={!pe} /></div>
          {revealed && <Readout items={[{ label: 'line current', value: mA(r.iLine) }, { label: 'neutral current', value: mA(r.iNeutral) }, { label: 'PE current', value: mA(r.iPE) }, { label: 'residual (L − N)', value: mA(r.residual) }, { label: 'through a person', value: r.iBody ? mA(r.iBody) : '0' }, { label: 'case voltage', value: r.touchVoltage ? `≈${dnum(r.touchVoltage)} V` : '0 V' }]} />}
          {revealed && (
            <div class={`notice ${r.hazard === 'none' ? 'ok' : r.hazard === 'fire' ? 'warn' : 'bad'}`} role="status">
              <strong>{r.outcome}</strong>
              <span class="small">MCB: {({ 'no-trip': 'does not trip', 'thermal-slow': 'trips after a delay (thermal element)', 'magnetic-fast': 'trips almost instantly (magnetic element)' } as const)[r.mcb]}. RCD: {({ 'not-installed': 'not installed', 'no-trip': 'does not trip', trip: 'trips' } as const)[r.rcd]}.</span>
              <ul class="small" style={{ margin: 0, paddingLeft: '1.1em' }}>{r.explanation.map((e, i) => <li key={i}><Inline text={e} /></li>)}</ul>
            </div>
          )}
          {!revealed && <p class="small muted">Make your prediction to see which device responds and why.</p>}
        </div>
      </div>
    </Lab>
  );
}
