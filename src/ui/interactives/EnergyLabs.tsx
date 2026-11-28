import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { energyChain, energyCost, loadProfile, type Appliance } from '../../models/energy';
import { DEFAULT_APPLIANCES, LoadProfileChart, Sankey } from '../figures/energy';

const PRESETS = {
  pump: { label: 'Motor → gearbox → pump', names: ['motor', 'gearbox', 'pump'], etas: [90, 95, 70], Pin: 2000, output: 'water lifted' },
  charger: { label: 'Charger → battery → inverter', names: ['charger', 'battery', 'inverter'], etas: [92, 95, 94], Pin: 1000, output: 'AC output' },
  lamp: { label: 'Driver → LED lamp (light)', names: ['driver', 'LED'], etas: [90, 40], Pin: 10, output: 'light (illustrative)' },
} as const;
type PresetId = keyof typeof PRESETS;

/** Energy chain: stage efficiencies multiply; losses, running energy and cost. */
export function EnergyChainLab() {
  const [preset, setPreset] = useState<PresetId>('pump');
  const [Pin, setPin] = useState<number>(PRESETS.pump.Pin);
  const [etas, setEtas] = useState<number[]>([...PRESETS.pump.etas]);
  const [hours, setHours] = useState(4);
  const [price, setPrice] = useState(0.15);
  const [revealed, setRevealed] = useState(false);
  const choose = (id: PresetId) => { setPreset(id); setPin(PRESETS[id].Pin); setEtas([...PRESETS[id].etas]); };
  const reset = () => { choose('pump'); setHours(4); setPrice(0.15); setRevealed(false); };
  const P = PRESETS[preset];
  const ch = energyChain(Pin, etas.map((e) => e / 100));
  const day = energyCost(Pin, hours, price);
  const lossDay = energyCost(ch.totalLoss, hours, price);
  return (
    <Lab title="Energy chain: where the input power goes" onReset={reset} wide
      assumptions={['Steady operation at constant input power; each stage has a fixed efficiency (real efficiencies change with load).', 'Running cost = input energy × price per kWh. The price is an adjustable example — use the price on your own bill.', 'Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="ec-preset" label="System" value={preset} options={(Object.keys(PRESETS) as PresetId[]).map((k) => ({ value: k, label: PRESETS[k].label }))} onChange={choose} />
          <Slider id="ec-pin" label="Input power" value={Pin} min={preset === 'lamp' ? 2 : 100} max={preset === 'lamp' ? 100 : 5000} step={preset === 'lamp' ? 1 : 100} unit="W" onInput={setPin} />
          {P.names.map((n, i) => <Slider key={`${preset}-${i}`} id={`ec-eta${i}`} label={`η ${n}`} value={etas[i]} min={20} max={100} step={1} unit="%" onInput={(v) => setEtas((e) => e.map((x, j) => (j === i ? v : x)))} />)}
          <Slider id="ec-h" label="Running time per day" value={hours} min={0} max={24} step={0.5} unit="h" onInput={setHours} format={(v) => dnum(v, 3)} />
          <Slider id="ec-price" label="Price (example)" value={price} min={0.05} max={0.4} step={0.01} unit="€/kWh" onInput={setPrice} format={(v) => dnum(v, 2)} />
        </div>
        <div class="stack">
          <Predict id="ec-pred" question="three stages in a row, each 90 % efficient. What is the overall efficiency?" options={[{ value: '90', label: '90 %' }, { value: '73', label: 'about 73 %' }, { value: '70', label: '70 %' }, { value: '27', label: 'about 27 %' }]} answer="73"
            explain="Efficiencies multiply: 0.9 × 0.9 × 0.9 = 0.729. Each stage takes its percentage of what is left, so losses do not simply add up percentage points. Set all three sliders of the pump system to 90 % to check." revealed={revealed} onReveal={() => setRevealed(true)} />
          <div style={{ overflowX: 'auto' }}><div style={{ minWidth: '520px' }}><Sankey Pin={Pin} stages={P.names.map((n, i) => ({ name: n, eta: etas[i] / 100 }))} output={P.output} /></div></div>
          <Readout items={[
            { label: 'useful output', value: `${dnum(ch.Pout, 3)} W` },
            { label: 'overall efficiency', value: `${dnum(ch.eta * 100, 3)} %` },
            { label: 'total losses', value: `${dnum(ch.totalLoss, 3)} W` },
            { label: 'energy per day', value: `${dnum(day.kWh, 3)} kWh` },
            { label: 'cost per day', value: `€${day.cost.toFixed(2)}` },
            { label: 'cost of losses per year', value: `€${(lossDay.cost * 365).toFixed(0)}` },
          ]} />
        </div>
      </div>
    </Lab>
  );
}

const HOURS = Array.from({ length: 24 }, (_, h) => ({ value: String(h), label: `${String(h).padStart(2, '0')}:00` }));

/** Daily load profile: switch appliances on/off and move their start times. */
export function LoadProfileLab() {
  const fresh = () => DEFAULT_APPLIANCES.map((a) => ({ ...a, on: true }));
  const [apps, setApps] = useState<(Appliance & { on: boolean })[]>(fresh);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setApps(fresh()); setRevealed(false); };
  const active = apps.filter((a) => a.on);
  const pr = loadProfile(active);
  const peakIdx = pr.total.indexOf(pr.peak);
  const peakAt = peakIdx >= 0 ? peakIdx * pr.stepH : 0;
  const hh = (t: number) => `${String(Math.floor(t)).padStart(2, '0')}:${String(Math.round((t % 1) * 60)).padStart(2, '0')}`;
  const upd = (id: string, patch: Partial<Appliance & { on: boolean }>) => setApps((xs) => xs.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  return (
    <Lab title="Daily load profile of a household (illustrative)" onReset={reset} wide
      assumptions={['Each appliance draws its listed power for its whole running period (thermostat cycling of the fridge and washing machine is replaced by an average).', 'Resistive-load arithmetic at 230 V (current = power ÷ 230 V); motors and electronics also draw reactive current, which this model ignores.', 'Appliance powers and times are examples. Real maximum-demand estimates for a design use the factors and tables in the applicable normative documents. Simulation only.']}>
      <div class="stack">
        <Predict id="lp-pred" question="the water heater (2 kW, 2 h) is moved from 17:00 to 23:00. What happens?" options={[{ value: 'both', label: 'Peak and daily energy both fall' }, { value: 'peak', label: 'The peak falls; daily energy stays the same' }, { value: 'energy', label: 'Daily energy falls; the peak stays the same' }, { value: 'none', label: 'Nothing changes' }]} answer="peak"
          explain="Energy is power × time, which does not depend on when the heater runs: still 4 kWh. But at 18:00 it no longer coincides with the oven, so the peak drops from about 5.0 kW to about 3.0 kW. Lower peaks are what lets a supply, a cable or a night tariff work in your favour." revealed={revealed} onReveal={() => setRevealed(true)} />
        <LoadProfileChart apps={active.length ? active : []} />
        <table class="data small" aria-label="Appliances">
          <thead><tr><th scope="col">on</th><th scope="col">appliance</th><th scope="col">power</th><th scope="col">starts</th><th scope="col">runs</th></tr></thead>
          <tbody>{apps.map((a) => (
            <tr key={a.id}>
              <td><input type="checkbox" id={`lp-on-${a.id}`} checked={a.on} onChange={(e) => upd(a.id, { on: (e.target as HTMLInputElement).checked })} aria-label={`${a.name} included`} /></td>
              <td><label for={`lp-on-${a.id}`}>{a.name}</label> <span class="muted">({a.bg})</span></td>
              <td>{a.power} W</td>
              <td>{a.hours >= 24 ? 'all day' : <select id={`lp-start-${a.id}`} value={String(a.start)} onChange={(e) => upd(a.id, { start: Number((e.target as HTMLSelectElement).value) })} aria-label={`${a.name} start time`}>{HOURS.map((h) => <option key={h.value} value={h.value}>{h.label}</option>)}</select>}</td>
              <td>{a.hours >= 24 ? '24 h' : `${dnum(a.hours, 3)} h`}</td>
            </tr>
          ))}</tbody>
        </table>
        <Readout items={[
          { label: 'connected load', value: `${dnum(pr.connected / 1000, 3)} kW` },
          { label: `peak demand (${hh(peakAt)})`, value: `${dnum(pr.peak / 1000, 3)} kW` },
          { label: 'peak current at 230 V', value: `${dnum(pr.peakCurrent230, 3)} A` },
          { label: 'energy per day', value: `${dnum(pr.kWh, 3)} kWh` },
          { label: 'average power', value: `${dnum(pr.average, 3)} W` },
          { label: 'load factor (average ÷ peak)', value: pr.loadFactor.toFixed(2) },
          { label: 'coincidence (peak ÷ connected)', value: pr.coincidence.toFixed(2) },
        ]} />
      </div>
    </Lab>
  );
}
