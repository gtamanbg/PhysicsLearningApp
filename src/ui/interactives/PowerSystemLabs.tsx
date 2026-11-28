import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { idealTransformer, inductorEnergy, rlDecay, rlRise, selfInducedEmf, timeConstant, transmissionLoss } from '../../models/inductance';
import { gridDay } from '../../models/grid';
import { Plot } from '../figures/Plot';
import { InductorSwitch, TransformerDiagram } from '../figures/transformers';

/** Coil switched on and off, with or without a freewheel diode. */
export function RLLab() {
  const [V, setV] = useState(24), [R, setR] = useState(100), [L, setL] = useState(0.5);
  const [diode, setDiode] = useState(true);
  const [openExp, setOpenExp] = useState(1); // contact opening time = 10^openExp µs
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setV(24); setR(100); setL(0.5); setDiode(true); setOpenExp(1); setRevealed(false); };
  const tau = timeConstant(L, R), If = V / R, tOff = 5 * tau, tEnd = 10 * tau;
  const dtOpen = 10 ** openExp * 1e-6;
  const spike = selfInducedEmf(L, If, dtOpen);
  const cur = (t: number) => {
    if (t < tOff) return rlRise(V, R, L, t);
    const I0 = rlRise(V, R, L, tOff);
    if (diode) return rlDecay(I0, R, L, t - tOff);
    return Math.max(0, I0 * (1 - (t - tOff) / dtOpen));
  };
  const n = 400;
  const pts: [number, number][] = Array.from({ length: n + 1 }, (_, i) => { const t = (tEnd * i) / n; return [t * 1000, cur(t) * 1000]; });
  if (!diode) pts.splice(Math.round(n / 2) + 1, 0, [tOff * 1000, cur(tOff - 1e-12) * 1000], [(tOff + dtOpen) * 1000, 0]);
  pts.sort((a, b) => a[0] - b[0]);
  return (
    <Lab title="Switching a coil on and off" onReset={reset} wide
      assumptions={['Ideal DC source and switch; the coil is an inductance L in series with its winding resistance R, both constant (an iron-cored coil’s L changes with current).', 'Freewheel diode treated as ideal (its ≈ 0.7 V forward voltage is ignored in the decay curve).', 'Without a diode, the voltage shown is the estimate L·I/Δt for a contact that interrupts the current in the chosen time. In reality the voltage rises until an arc or a breakdown gives the current a path. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="rl-v" label="Supply V" value={V} min={1} max={48} step={1} unit="V" onInput={setV} />
          <Slider id="rl-r" label="Coil resistance R" value={R} min={10} max={500} step={10} unit="Ω" onInput={setR} />
          <Slider id="rl-l" label="Inductance L" value={L} min={0.05} max={2} step={0.05} unit="H" onInput={setL} format={(v) => dnum(v, 3)} />
          <label class="small"><input type="checkbox" id="rl-diode" checked={diode} onChange={(e) => setDiode((e.target as HTMLInputElement).checked)} /> Freewheel diode fitted</label>
          {!diode && <Slider id="rl-open" label="Contact opens in" value={openExp} min={0} max={3} step={0.5} unit="µs" onInput={setOpenExp} format={(v) => dnum(10 ** v, 2)} />}
        </div>
        <div class="stack">
          <Predict id="rl-pred" question="the inductance L is doubled (same V and R). What happens to the final current after switch-on?" options={[{ value: 'half', label: 'It halves' }, { value: 'same', label: 'It is the same; it just takes twice as long to get there' }, { value: 'double', label: 'It doubles' }]} answer="same"
            explain="The final current is V/R: once the current is steady there is no change, so the inductance plays no part. L only sets how fast the current rises: τ = L/R doubles." revealed={revealed} onReveal={() => setRevealed(true)} />
          <InductorSwitch diode={diode} />
          <Plot title={`Coil current: rises to ${dnum(If * 1000, 3)} mA with τ = ${dnum(tau * 1000, 3)} ms; switched off at ${dnum(tOff * 1000, 3)} ms ${diode ? 'and decays through the diode' : 'and is interrupted almost instantly'}`} x={{ min: 0, max: tEnd * 1000, label: 'time (ms)' }} y={{ min: 0, max: If * 1000 * 1.15, label: 'current (mA)' }}
            series={[{ points: pts }]}
            vlines={[{ x: tau * 1000, label: 'τ' }, { x: tOff * 1000, label: 'switch opens' }]}
            hlines={[{ y: If * 1000, label: `V/R = ${dnum(If * 1000, 3)} mA` }]} />
          <Readout items={[
            { label: 'final current V/R', value: `${dnum(If * 1000, 3)} mA` },
            { label: 'time constant τ = L/R', value: `${dnum(tau * 1000, 3)} ms` },
            { label: 'energy stored ½LI²', value: `${dnum(inductorEnergy(L, If) * 1000, 3)} mJ` },
            { label: 'voltage at switch-off', value: diode ? 'about 1 V (diode conducts)' : `≈ ${dnum(spike, 3)} V (estimate)` },
          ]} />
        </div>
      </div>
    </Lab>
  );
}

const LEVELS = [0.4, 20, 110, 220, 400];

/** Ideal transformer, and why power is transmitted at high voltage. */
export function TransformerLab() {
  const [mode, setMode] = useState<'transformer' | 'transmission'>('transformer');
  const [Np, setNp] = useState(1150), [Ns, setNs] = useState(60), [Rl, setRl] = useState(4.8);
  const [P, setP] = useState(10), [kV, setKV] = useState('20'), [R, setR] = useState(5);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMode('transformer'); setNp(1150); setNs(60); setRl(4.8); setP(10); setKV('20'); setR(5); setRevealed(false); };
  const tr = idealTransformer(230, Np, Ns, Rl);
  const tl = transmissionLoss(P * 1e6, Number(kV) * 1e3, R);
  const impossible = tl.fraction >= 1;
  return (
    <Lab title="Transformers and transmission" onReset={reset} wide
      assumptions={mode === 'transformer'
        ? ['Ideal transformer on 230 V AC (RMS): no losses, no magnetising current, perfect coupling; resistive load on the secondary.', 'Real transformers have copper and iron losses and a rated power (VA) that must not be exceeded. Simulation only.']
        : ['The power P is delivered through a path of total resistance R (single-phase equivalent, resistance only).', 'Real lines are three-phase and also have reactance; the point here is only how current and I²R loss depend on voltage. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="tr-mode" label="Experiment" value={mode} options={[{ value: 'transformer', label: 'Ideal transformer' }, { value: 'transmission', label: 'Transmission losses' }]} onChange={setMode} />
          {mode === 'transformer' ? <>
            <Slider id="tr-np" label="Primary turns N_p" value={Np} min={100} max={2000} step={10} unit="" onInput={setNp} />
            <Slider id="tr-ns" label="Secondary turns N_s" value={Ns} min={10} max={2000} step={10} unit="" onInput={setNs} />
            <Slider id="tr-rl" label="Load resistance" value={Rl} min={0.5} max={100} step={0.1} unit="Ω" onInput={setRl} format={(v) => dnum(v, 3)} />
          </> : <>
            <Slider id="tr-p" label="Power delivered" value={P} min={1} max={200} step={1} unit="MW" onInput={setP} />
            <Select id="tr-kv" label="Line voltage" value={kV} options={LEVELS.map((l) => ({ value: String(l), label: `${String(l).replace('.', ',')} kV` }))} onChange={setKV} />
            <Slider id="tr-r" label="Line resistance" value={R} min={0.1} max={20} step={0.1} unit="Ω" onInput={setR} format={(v) => dnum(v, 3)} />
          </>}
        </div>
        <div class="stack">
          {mode === 'transformer'
            ? <Predict key="t" id="tr-pred" question="a 230 V → 12 V transformer delivers 5 A to a lamp. Roughly what current flows in its primary?" options={[{ value: '5', label: '5 A, the same' }, { value: '96', label: 'about 96 A' }, { value: '026', label: 'about 0.26 A' }]} answer="026"
                explain="Power in ≈ power out: 12 V × 5 A = 60 W, so the primary takes 60 W / 230 V ≈ 0.26 A. Stepping voltage down steps current up by the same ratio, and vice versa." revealed={revealed} onReveal={() => setRevealed(true)} />
            : <Predict key="l" id="tl-pred" question="the same 10 MW is sent at 110 kV instead of 20 kV over the same line. By roughly what factor do the line losses fall?" options={[{ value: '5', label: 'about 5.5 times' }, { value: '30', label: 'about 30 times' }, { value: '0', label: 'they do not change' }]} answer="30"
                explain="I = P/V falls by 110/20 = 5.5, and the loss I²R by 5.5² ≈ 30. That is why power is transmitted at high voltage and transformed down near the consumers." revealed={revealed} onReveal={() => setRevealed(true)} />}
          {mode === 'transformer' ? <>
            <div style={{ overflowX: 'auto' }}><div style={{ minWidth: '520px' }}><TransformerDiagram Np={Np} Ns={Ns} Vp={230} /></div></div>
            <Readout items={[
              { label: 'turns ratio N_p : N_s', value: `${dnum(Np / Ns, 3)} : 1` },
              { label: 'secondary voltage', value: `${dnum(tr.Vs, 3)} V` },
              { label: 'secondary current', value: `${dnum(tr.Is, 3)} A` },
              { label: 'primary current', value: `${dnum(tr.Ip, 3)} A` },
              { label: 'power (ideal, in = out)', value: `${dnum(tr.S, 3)} W` },
            ]} />
          </> : <>
            <Plot title="Line loss as a percentage of the power sent, at each voltage level, for the chosen power and resistance" x={{ min: 0, max: 5, label: 'voltage level', ticks: [0.5, 1.5, 2.5, 3.5, 4.5], tickFormat: (v) => `${String(LEVELS[Math.floor(v)]).replace('.', ',')} kV` }} y={{ min: 0, max: 100, label: 'loss (% of P)' }}
              areas={LEVELS.map((l, i) => { const f = Math.min(100, 100 * transmissionLoss(P * 1e6, l * 1e3, R).fraction); return { points: [[i + 0.15, 0], [i + 0.15, f], [i + 0.85, f], [i + 0.85, 0]] as [number, number][], color: String(l) === kV ? 'var(--accent)' : 'var(--muted)', opacity: 0.7 }; })} />
            <Readout items={[
              { label: 'line current', value: `${dnum(tl.I, 3)} A` },
              { label: 'I²R loss', value: impossible ? 'more than the power sent' : `${dnum(tl.loss / 1e6, 3)} MW` },
              { label: 'loss', value: impossible ? 'impossible: this voltage cannot deliver it' : `${dnum(100 * tl.fraction, 3)} %` },
              { label: 'voltage drop IR', value: `${dnum(tl.drop / 1000, 3)} kV` },
            ]} />
          </>}
        </div>
      </div>
    </Lab>
  );
}

/** 24-hour supply–demand balance with nuclear, wind, solar, storage and dispatchable plants. */
export function GridBalanceLab() {
  const [nuc, setNuc] = useState(2), [wind, setWind] = useState(0.4), [solar, setSolar] = useState(1);
  const [storage, setStorage] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setNuc(2); setWind(0.4); setSolar(1); setStorage(false); setRevealed(false); };
  const g = gridDay({ nuclearGW: nuc, windGW: wind, solarGW: solar, storageGWh: storage ? 4 : 0, storagePowerGW: storage ? 1 : 0 });
  const n = g.t.length, dt = 24 / n;
  const step = (vals: number[], base: number[]): [number, number][] => {
    const top: [number, number][] = [], bot: [number, number][] = [];
    for (let i = 0; i < n; i++) { top.push([i * dt, vals[i]], [(i + 1) * dt, vals[i]]); bot.push([i * dt, base[i]], [(i + 1) * dt, base[i]]); }
    return [...top, ...bot.reverse()];
  };
  const zero = g.t.map(() => 0);
  const c1 = g.t.map(() => nuc), c2 = c1.map((v) => v + wind), c3 = c2.map((v, i) => v + g.solar[i]);
  const c4 = c3.map((v, i) => v + g.discharge[i]), c5 = c4.map((v, i) => v + g.dispatchable[i]);
  const ymax = Math.max(7, Math.ceil(Math.max(...c3, ...g.demand) + 0.5));
  return (
    <Lab title="Balancing a power system over one day (illustrative)" onReset={reset} wide
      assumptions={['Invented round numbers for a country-sized system — not Bulgarian data. Demand has a morning rise and an evening peak; solar follows a clear summer day; wind is a constant average; nuclear runs at constant output.', 'Whatever nuclear, wind and solar do not cover must come from dispatchable plants (gas, hydro, coal) or storage. Surplus must be stored, exported or curtailed. Network limits, reserves and imports are ignored.', 'Storage (when fitted): 4 GWh, 1 GW, 80 % round trip, charged from surplus and discharged at the highest residual demand. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="gb-nuc" label="Nuclear (constant)" value={nuc} min={0} max={4} step={0.1} unit="GW" onInput={setNuc} format={(v) => dnum(v, 2)} />
          <Slider id="gb-wind" label="Wind (average)" value={wind} min={0} max={2} step={0.1} unit="GW" onInput={setWind} format={(v) => dnum(v, 2)} />
          <Slider id="gb-solar" label="Solar installed" value={solar} min={0} max={6} step={0.25} unit="GW" onInput={setSolar} format={(v) => dnum(v, 3)} />
          <label class="small"><input type="checkbox" id="gb-storage" checked={storage} onChange={(e) => setStorage((e.target as HTMLInputElement).checked)} /> Add storage (4 GWh, 1 GW)</label>
        </div>
        <div class="stack">
          <Predict id="gb-pred" question="solar capacity is raised from 1 GW to 5 GW. What happens to the evening peak that dispatchable plants must cover?" options={[{ value: 'down', label: 'It falls a lot' }, { value: 'same', label: 'It stays about the same' }, { value: 'zero', label: 'It disappears' }]} answer="same"
            explain="The evening peak comes after sunset, when solar produces almost nothing. More solar deepens the midday trough (and creates surplus) but leaves the evening peak — so the dispatchable plants must ramp up faster in the evening. Storage that charges at midday and discharges in the evening addresses exactly this." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Supply and demand over one day: dispatchable peak ${dnum(g.peakDispatchable, 3)} GW, surplus ${dnum(g.surplusGWh, 3)} GWh`} x={{ min: 0, max: 24, label: 'time of day (h)', ticks: [0, 3, 6, 9, 12, 15, 18, 21, 24] }} y={{ min: 0, max: ymax, label: 'power (GW)' }}
            areas={[
              { points: step(c1, zero), color: 'var(--col)', opacity: 0.75 },
              { points: step(c2, c1), color: 'var(--hs)', opacity: 0.75 },
              { points: step(c3, c2), color: 'var(--warn)', opacity: 0.8 },
              { points: step(c4, c3), color: 'var(--ok)', opacity: 0.8 },
              { points: step(c5, c4), color: 'var(--muted)', opacity: 0.55 },
            ]}
            series={[{ points: g.t.map((t, i) => [t, g.demand[i]] as [number, number]), color: 'var(--ink)', width: 2.5 }]} />
          <ul class="legend-list small" aria-label="Legend">
            <li><span class="swatch" style={{ background: 'var(--col)' }} /> nuclear</li><li><span class="swatch" style={{ background: 'var(--hs)' }} /> wind</li><li><span class="swatch" style={{ background: 'var(--warn)' }} /> solar (above the black line = surplus)</li>
            <li><span class="swatch" style={{ background: 'var(--ok)' }} /> storage discharging</li><li><span class="swatch" style={{ background: 'var(--muted)' }} /> dispatchable plants</li><li><span class="swatch" style={{ background: 'var(--ink)', height: '3px' }} /> demand</li>
          </ul>
          <Readout items={[
            { label: 'peak from dispatchable plants', value: `${dnum(g.peakDispatchable, 3)} GW` },
            { label: 'fastest evening ramp', value: `${dnum(g.maxRampGWperH, 3)} GW/h` },
            { label: 'surplus to export or curtail', value: `${dnum(g.surplusGWh, 3)} GWh` },
            { label: 'solar share of demand', value: `${dnum(Math.min(100, (100 * (g.solarGWh - g.surplusGWh)) / g.demandGWh), 3)} %` },
            { label: 'daily demand', value: `${dnum(g.demandGWh, 3)} GWh` },
          ]} />
        </div>
      </div>
    </Lab>
  );
}
