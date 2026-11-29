import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { CHARGERS, IP_SOLIDS, IP_WATER, chargeTimeH, chargerCurrent, pvHouseholdDay, shortCircuitCurrent } from '../../models/evpv';
import { PvDayChart } from '../figures/ratings';

/** IP-code decoder and breaking capacity vs prospective short-circuit current. */
export function RatingLab() {
  const [mode, setMode] = useState<'ip' | 'fault'>('fault');
  const [d1, setD1] = useState('4'), [d2, setD2] = useState('4');
  const [S, setS] = useState('630'), [uk, setUk] = useState(6), [Zc, setZc] = useState(0), [Icn, setIcn] = useState('6');
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMode('fault'); setD1('4'); setD2('4'); setS('630'); setUk(6); setZc(0); setIcn('6'); setRevealed(false); };
  const sc = shortCircuitCurrent(Number(S) * 1000, uk, 400, Zc / 1000);
  const ok = Number(Icn) * 1000 >= sc.Isc;
  return (
    <Lab title="Reading ratings: IP codes and breaking capacity" onReset={reset} wide
      assumptions={mode === 'ip'
        ? ['IP digit meanings as widely published for IEC 60529 (standard not consulted). Which IP code a location requires comes from the rules in your course.']
        : ['ILLUSTRATIVE: three-phase fault at 400 V; the upstream network is assumed infinitely strong (an over-estimate of I_sc), the transformer impedance is u_k × V²/S per phase, and a cable impedance (per phase) is simply added in magnitude. Real fault levels are calculated or measured by methods your course teaches.', 'A protective device must be able to interrupt the largest current that can flow where it is installed (its breaking capacity). Device coordination and other requirements are not modelled. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="rl-mode" label="Tool" value={mode} options={[{ value: 'fault', label: 'Breaking capacity vs fault current' }, { value: 'ip', label: 'IP code decoder' }]} onChange={setMode} />
          {mode === 'ip' ? <>
            <Select id="rl-d1" label="First digit (solids)" value={d1} options={Object.keys(IP_SOLIDS).map((k) => ({ value: k, label: k }))} onChange={setD1} />
            <Select id="rl-d2" label="Second digit (water)" value={d2} options={Object.keys(IP_WATER).map((k) => ({ value: k, label: k }))} onChange={setD2} />
          </> : <>
            <Select id="rl-s" label="Transformer rating" value={S} options={['160', '250', '400', '630', '1000'].map((v) => ({ value: v, label: `${v} kVA` }))} onChange={setS} />
            <Slider id="rl-uk" label="Short-circuit voltage u_k" value={uk} min={4} max={6} step={0.5} unit="%" onInput={setUk} format={(v) => dnum(v, 2)} />
            <Slider id="rl-zc" label="Cable impedance to the board (per phase)" value={Zc} min={0} max={100} step={1} unit="mΩ" onInput={setZc} />
            <Select id="rl-icn" label="Breaker breaking capacity" value={Icn} options={['4.5', '6', '10', '25', '36'].map((v) => ({ value: v, label: `${v.replace('.', ',')} kA` }))} onChange={setIcn} />
          </>}
        </div>
        <div class="stack">
          {mode === 'fault'
            ? <Predict key="f" id="rl-pred" question="a breaker marked 6000 (6 kA breaking capacity) is installed right next to a 630 kVA transformer (u_k = 6 %). Is it adequate there?" options={[{ value: 'yes', label: 'Yes: 6 kA is far more than any normal current' }, { value: 'no', label: 'No: the fault current there can be about 15 kA' }, { value: 'irrelevant', label: 'Breaking capacity does not matter for breakers' }]} answer="no"
                explain="The rated current is about 910 A, and with u_k = 6 % the prospective short-circuit current is about 100/6 ≈ 17 times that: roughly 15 kA. A breaker that cannot break that current may fail explosively. Further from the transformer, cable impedance lowers the fault current — try adding some." revealed={revealed} onReveal={() => setRevealed(true)} />
            : <Predict key="i" id="rl-pred-ip" question="an outdoor luminaire is marked IP44. What does the second digit 4 mean?" options={[{ value: 'immersion', label: 'It can be submerged' }, { value: 'splash', label: 'Protected against splashing water from any direction' }, { value: 'none', label: 'No protection against water' }]} answer="splash"
                explain="Second digit 4 = splashing water from any direction. The first digit 4 = solid objects larger than 1 mm. Immersion would be 7 or 8." revealed={revealed} onReveal={() => setRevealed(true)} />}
          {mode === 'ip'
            ? <Readout items={[{ label: `IP${d1}${d2}: solids`, value: IP_SOLIDS[Number(d1)] }, { label: 'water', value: IP_WATER[Number(d2)] }]} />
            : <>
              <Readout items={[
                { label: 'transformer rated current', value: `${dnum(sc.Irated, 3)} A` },
                { label: 'transformer impedance per phase', value: `${dnum(sc.ZT * 1000, 3)} mΩ` },
                { label: 'prospective short-circuit current', value: `${dnum(sc.Isc / 1000, 3)} kA` },
                { label: 'breaker breaking capacity', value: `${Icn.replace('.', ',')} kA` },
              ]} />
              <div class="feedback" data-status={ok ? 'correct' : 'incorrect'}><span>{ok ? 'The breaking capacity exceeds the prospective fault current at this point (in this simplified model).' : 'Insufficient: the prospective fault current exceeds the breaking capacity. A fault here could destroy the device.'}</span></div>
            </>}
        </div>
      </div>
    </Lab>
  );
}

/** EV charging time and current; household PV with battery over one day. */
export function EvPvLab() {
  const [mode, setMode] = useState<'ev' | 'pv'>('ev');
  const [E, setE] = useState(60), [s1, setS1] = useState(20), [s2, setS2] = useState(80), [ch, setCh] = useState('w11'), [eta, setEta] = useState(90), [price, setPrice] = useState(0.15);
  const [kWp, setKWp] = useState(5), [season, setSeason] = useState<'summer' | 'winter'>('summer'), [bat, setBat] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMode('ev'); setE(60); setS1(20); setS2(80); setCh('w11'); setEta(90); setPrice(0.15); setKWp(5); setSeason('summer'); setBat(0); setRevealed(false); };
  const c = CHARGERS.find((x) => x.id === ch)!;
  const r = chargeTimeH(E, s1 / 100, s2 / 100, c.P, eta / 100);
  const h = Math.floor(r.hours), m = Math.round((r.hours - h) * 60);
  const day = pvHouseholdDay(kWp, season, bat);
  return (
    <Lab title={mode === 'ev' ? 'Charging an electric car' : 'A household day with PV (and a battery)'} onReset={reset} wide
      assumptions={mode === 'ev'
        ? ['Constant charging power at the charger’s rating (real chargers slow down near full charge and are limited by the car’s on-board charger); charging efficiency adjustable; balanced three-phase load for three-phase chargers; 230 V per phase.', 'Charger powers are common nominal values. Connection, protection (including RCD type for DC fault currents) and load management follow the manufacturer and the rules in your course. Example price only. Simulation only.']
        : ['Illustrative clear day: PV peaks at 0.75 × kWp in summer (06–20 h) and 0.45 × kWp in winter (08–16 h); household 0.3 kW base, 1 kW 07–08 h, 1.5 kW 18–22 h. Battery up to 3 kW, 90 % efficiency, charged only from surplus PV.', 'Real output depends on weather, orientation, shading and temperature. Grid connection of PV and batteries follows the operator’s conditions and national rules. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="ev-mode" label="Scenario" value={mode} options={[{ value: 'ev', label: 'EV charging' }, { value: 'pv', label: 'PV household day' }]} onChange={setMode} />
          {mode === 'ev' ? <>
            <Slider id="ev-e" label="Battery capacity" value={E} min={20} max={100} step={5} unit="kWh" onInput={setE} />
            <Slider id="ev-s1" label="Charge from" value={s1} min={0} max={95} step={5} unit="%" onInput={(v) => { setS1(v); if (v >= s2) setS2(Math.min(100, v + 5)); }} />
            <Slider id="ev-s2" label="Charge to" value={s2} min={5} max={100} step={5} unit="%" onInput={(v) => { setS2(v); if (v <= s1) setS1(Math.max(0, v - 5)); }} />
            <Select id="ev-ch" label="Charger" value={ch} options={CHARGERS.map((x) => ({ value: x.id, label: `${x.label} (${String(x.P).replace('.', ',')} kW)` }))} onChange={setCh} />
            <Slider id="ev-eta" label="Charging efficiency" value={eta} min={75} max={98} step={1} unit="%" onInput={setEta} />
            <Slider id="ev-price" label="Price (example)" value={price} min={0.05} max={0.5} step={0.01} unit="€/kWh" onInput={setPrice} format={(v) => dnum(v, 2)} />
          </> : <>
            <Slider id="pv-kwp" label="PV size" value={kWp} min={1} max={15} step={0.5} unit="kWp" onInput={setKWp} format={(v) => dnum(v, 3)} />
            <Select id="pv-season" label="Season" value={season} options={[{ value: 'summer', label: 'Summer (clear day)' }, { value: 'winter', label: 'Winter (clear day)' }]} onChange={setSeason} />
            <Slider id="pv-bat" label="Battery" value={bat} min={0} max={20} step={1} unit="kWh" onInput={setBat} />
          </>}
        </div>
        <div class="stack">
          {mode === 'ev'
            ? <Predict key="e" id="ev-pred" question="a car adds 36 kWh to its battery. Roughly how long does that take from a 10 A socket cable (2.3 kW) compared with an 11 kW wallbox?" options={[{ value: 'same', label: 'About the same: energy is energy' }, { value: 'x5', label: 'About 17 h versus about 3.6 h' }, { value: 'x2', label: 'About twice as long' }]} answer="x5"
                explain="Time = energy ÷ power: 36 kWh / 0.9 ≈ 40 kWh from the grid; 40/2.3 ≈ 17 h and 40/11 ≈ 3.6 h. The 11 kW wallbox draws 16 A on each of three phases for hours — a large continuous load for the installation." revealed={revealed} onReveal={() => setRevealed(true)} />
            : <Predict key="p" id="pv-pred" question="a 5 kWp PV system on a summer day produces far more than the house uses at noon. What happens to most of that midday surplus without a battery?" options={[{ value: 'lost', label: 'It is wasted as heat in the inverter' }, { value: 'export', label: 'It is exported to the grid' }, { value: 'stored', label: 'It is stored in the cables' }]} answer="export"
                explain="With no battery, surplus PV flows back into the distribution network (where connection rules allow), and the house later imports in the evening. Add a battery and watch self-consumption rise." revealed={revealed} onReveal={() => setRevealed(true)} />}
          {mode === 'ev'
            ? <Readout items={[
              { label: 'energy into the battery', value: `${dnum(r.stored, 3)} kWh` },
              { label: 'energy from the grid', value: `${dnum(r.fromGrid, 3)} kWh` },
              { label: 'charging time', value: `${h} h ${m} min` },
              { label: c.id === 'dc50' ? 'AC input current (approx., per phase)' : `current${c.phases === 3 ? ' per phase' : ''}`, value: `${dnum(chargerCurrent(c.P * 1000, c.phases), 3)} A` },
              { label: 'cost (example price)', value: `€${(r.fromGrid * price).toFixed(2)}` },
            ]} />
            : <>
              <PvDayChart pv={day.pv} load={day.load} />
              <Readout items={[
                { label: 'PV energy', value: `${dnum(day.pvTotal, 3)} kWh` },
                { label: 'household use', value: `${dnum(day.loadTotal, 3)} kWh` },
                { label: 'exported', value: `${dnum(day.exported, 3)} kWh` },
                { label: 'imported', value: `${dnum(day.imported, 3)} kWh` },
                { label: 'self-consumption (PV used on site)', value: `${dnum(100 * day.selfConsumption, 3)} %` },
                { label: 'self-sufficiency (load met by PV)', value: `${dnum(100 * day.selfSufficiency, 3)} %` },
              ]} />
            </>}
        </div>
      </div>
    </Lab>
  );
}
