import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { brokenNeutral, neutralCurrent, socketReadings, type SocketCondition } from '../../models/threephase';
import { PhasorDiagram } from '../figures/supply';

const CONDITIONS: { value: SocketCondition; label: string; meaning: string; hazard: string }[] = [
  { value: 'healthy', label: 'Healthy socket', meaning: 'L at 230 V; N close to earth potential (a few volts of neutral rise from load current); PE at earth potential.', hazard: 'Normal. The neutral is still not assumed safe to touch.' },
  { value: 'reversed', label: 'L and N swapped (reversed polarity)', meaning: 'The terminal marked N reads 230 V to PE; the terminal marked L reads only the neutral rise.', hazard: 'Single-pole switches and fuses in the “L” side now interrupt the neutral: an appliance switched off can still be live inside.' },
  { value: 'open-neutral', label: 'Neutral broken upstream (another load switched on)', meaning: 'N is connected to L through the other load, so N reads 230 V to PE and L–N reads about 0 V. Appliances do not work.', hazard: 'Dangerous: the neutral terminal and anything connected to it is at full voltage. A meter reading 0 V between L and N proves nothing.' },
  { value: 'open-pe', label: 'Protective conductor broken', meaning: 'L–N is normal; readings to PE are undefined because the PE terminal is not connected to anything.', hazard: 'Dangerous but invisible: everything works, but an insulation fault would leave the metal case live with no disconnection. Only a test to PE reveals it.' },
  { value: 'open-line', label: 'Line conductor broken (or protective device off)', meaning: 'No voltage anywhere at the socket.', hazard: 'The socket is dead — but only proving dead with an approved tester, following the procedure, shows that safely.' },
];

/** Readings at a single-phase socket under single faults. */
export function SocketTesterLab() {
  const [cond, setCond] = useState<SocketCondition>('healthy');
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setCond('healthy'); setRevealed(false); };
  const r = socketReadings(cond);
  const c = CONDITIONS.find((x) => x.value === cond)!;
  const show = (v: number | null) => (v === null ? 'undefined (floating)' : `${dnum(v, 3)} V`);
  return (
    <Lab title="What a voltmeter reads at a single-phase socket" onReset={reset}
      assumptions={['Idealised readings on a 230 V supply with one fault at a time. The healthy neutral-to-earth voltage is shown as 2 V to illustrate the neutral rise caused by load current; real values vary.', 'For the broken-neutral case another load on the same circuit is switched on; without one, the neutral terminal floats and readings are unpredictable.', 'A simulation for understanding readings only. Measuring at real sockets is supervised work with approved instruments of a suitable measurement category. Simulation only.']}>
      <div class="stack">
        <Predict id="st-pred" question="the neutral conductor breaks upstream of a socket while a lamp elsewhere on the circuit is switched on. What does a voltmeter read between the socket’s N and PE terminals?" options={[{ value: '0', label: 'About 0 V: the neutral is earthed' }, { value: '230', label: 'About 230 V' }, { value: '115', label: 'About 115 V' }]} answer="230"
          explain="The socket’s neutral is no longer connected to the transformer’s star point — but it is connected to the line conductor through the lamp’s filament. With no current flowing there is no voltage across the lamp, so the neutral sits at line potential: 230 V to earth. This is why the neutral must never be treated as safe." revealed={revealed} onReveal={() => setRevealed(true)} />
        <Select id="st-cond" label="Condition" value={cond} options={CONDITIONS.map((x) => ({ value: x.value, label: x.label }))} onChange={setCond} />
        <Readout items={[{ label: 'L – N', value: show(r.LN) }, { label: 'L – PE', value: show(r.LPE) }, { label: 'N – PE', value: show(r.NPE) }]} />
        <p><strong>What the readings mean:</strong> {c.meaning}</p>
        <p class={cond === 'healthy' ? '' : 'warn-text'}><strong>Why it matters:</strong> {c.hazard}</p>
        <table class="data small" aria-label="All conditions compared">
          <thead><tr><th scope="col">condition</th><th scope="col">L–N</th><th scope="col">L–PE</th><th scope="col">N–PE</th></tr></thead>
          <tbody>{CONDITIONS.map((x) => { const q = socketReadings(x.value); return <tr key={x.value} aria-current={x.value === cond ? 'true' : undefined} style={x.value === cond ? { fontWeight: 700 } : undefined}><td>{x.label}</td><td>{show(q.LN)}</td><td>{show(q.LPE)}</td><td>{show(q.NPE)}</td></tr>; })}</tbody>
        </table>
      </div>
    </Lab>
  );
}

/** Three-phase load currents, neutral current, and what happens if the neutral breaks. */
export function ThreePhaseLab() {
  const [Ia, setIa] = useState(10), [Ib, setIb] = useState(10), [Ic, setIc] = useState(10);
  const [broken, setBroken] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setIa(10); setIb(10); setIc(10); setBroken(false); setRevealed(false); };
  const n = neutralCurrent(Ia, Ib, Ic);
  const bn = brokenNeutral(Ia, Ib, Ic);
  const loads = [Ia, Ib, Ic];
  const over = bn.loadV.map((v, i) => loads[i] > 0 && v > 253);
  return (
    <Lab title="Three-phase loads and the neutral" onReset={reset} wide
      assumptions={['230/400 V supply; each load is resistive and is described by the current it draws at 230 V. Phase sequence L1–L2–L3.', 'With the neutral intact, each load gets 230 V and the neutral carries the phasor sum of the three currents.', 'With the neutral broken, the loads’ star point floats; the voltages shown are calculated for resistive loads (real appliances change their resistance and may fail). 253 V is used as a mark for “more than 10 % above 230 V”. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="tp-ia" label="Load on L1" value={Ia} min={0} max={32} step={1} unit="A" onInput={setIa} />
          <Slider id="tp-ib" label="Load on L2" value={Ib} min={0} max={32} step={1} unit="A" onInput={setIb} />
          <Slider id="tp-ic" label="Load on L3" value={Ic} min={0} max={32} step={1} unit="A" onInput={setIc} />
          <label class="small"><input type="checkbox" id="tp-broken" checked={broken} onChange={(e) => setBroken((e.target as HTMLInputElement).checked)} /> Neutral broken</label>
        </div>
        <div class="stack">
          <Predict id="tp-pred" question="three equal resistive loads of 10 A each are connected L1–N, L2–N and L3–N. What current flows in the neutral?" options={[{ value: '30', label: '30 A, the sum' }, { value: '10', label: '10 A' }, { value: '0', label: '0 A' }]} answer="0"
            explain="The three currents are equal and 120° apart, so at every instant they add up to zero (draw them tip to tail: they close into a triangle). Make the loads unequal and a neutral current appears." revealed={revealed} onReveal={() => setRevealed(true)} />
          <PhasorDiagram currents={[Ia, Ib, Ic]} />
          {!broken
            ? <Readout items={[{ label: 'neutral current', value: `${dnum(n.magnitude, 3)} A` }, { label: 'total power (230 V × ΣI)', value: `${dnum((230 * (Ia + Ib + Ic)) / 1000, 3)} kW` }, { label: 'voltage at each load', value: '230 V' }]} />
            : <>
              <Readout items={[
                { label: 'load on L1', value: Ia > 0 ? `${dnum(bn.loadV[0], 3)} V` : 'none' },
                { label: 'load on L2', value: Ib > 0 ? `${dnum(bn.loadV[1], 3)} V` : 'none' },
                { label: 'load on L3', value: Ic > 0 ? `${dnum(bn.loadV[2], 3)} V` : 'none' },
                { label: 'star-point shift', value: `${dnum(bn.shiftMag, 3)} V` },
              ]} />
              {over.some(Boolean) && <div class="feedback" data-status="incorrect"><span>Overvoltage: {over.map((o, i) => (o ? `L${i + 1}` : null)).filter(Boolean).join(', ')} {over.filter(Boolean).length > 1 ? 'receive' : 'receives'} more than 10 % above 230 V. The most lightly loaded phase gets the highest voltage — appliances on it can be destroyed, and the floating neutral is live.</span></div>}
            </>}
        </div>
      </div>
    </Lab>
  );
}
