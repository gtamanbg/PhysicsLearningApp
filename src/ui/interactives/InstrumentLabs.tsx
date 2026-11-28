import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { ammeterReading, dividerReading } from '../../models/instruments';
import { Cell, Meter, Resistor, Svg, Wire, Dot } from '../figures/circuits';

const fmtR = (r: number) => (r === Infinity ? '∞' : r >= 1e6 ? `${dnum(r / 1e6)} MΩ` : r >= 1e3 ? `${dnum(r / 1e3)} kΩ` : `${dnum(r)} Ω`);

const VMETERS: Record<string, { label: string; R: number }> = {
  ideal: { label: 'Ideal voltmeter (∞ Ω)', R: Infinity },
  dmm: { label: 'Digital multimeter, 10 MΩ input', R: 10e6 },
  a20k: { label: 'Analogue 20 kΩ/V on its 10 V range (200 kΩ)', R: 200e3 },
  a1k: { label: 'Analogue 1 kΩ/V on its 10 V range (10 kΩ)', R: 10e3 },
};
const AMETERS: Record<string, { label: string; R: number }> = {
  ideal: { label: 'Ideal ammeter (0 Ω)', R: 0 },
  a10: { label: 'Multimeter 10 A range (≈0.01 Ω shunt)', R: 0.01 },
  ma: { label: 'Multimeter mA range (≈1 Ω shunt)', R: 1 },
  ua: { label: 'Multimeter µA range (≈100 Ω shunt)', R: 100 },
};

/** Meter loading: a voltmeter across part of a divider, or an ammeter inserted in series. */
export function MeterLoadingLab() {
  const [mode, setMode] = useState<'volt' | 'amp'>('volt');
  const [V, setV] = useState(12);
  const [e1, setE1] = useState(6); // R1 = 10^e1
  const [e2, setE2] = useState(6);
  const [vm, setVm] = useState('dmm');
  const [eR, setER] = useState(2); // R = 10^eR for ammeter mode
  const [am, setAm] = useState('ma');
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMode('volt'); setV(12); setE1(6); setE2(6); setVm('dmm'); setER(2); setAm('ma'); setRevealed(false); };
  const R1 = Math.pow(10, e1), R2 = Math.pow(10, e2), R = Math.pow(10, eR);
  const dv = dividerReading(V, R1, R2, VMETERS[vm].R);
  const da = ammeterReading(V, R, AMETERS[am].R);
  const fmtE = (e: number) => fmtR(Math.pow(10, e));
  return (
    <Lab title="Meter loading: does measuring change the circuit?" onReset={reset}
      assumptions={['Ideal DC source; ohmic resistors. A voltmeter is modelled as a resistance in parallel with what it measures; an ammeter as a resistance in series.', 'Meter resistances are typical illustrative values; real instruments state theirs in the manual (input impedance, shunt or “burden” voltage).', 'Low-voltage simulation only. Measurements on installations are supervised practical work with instruments rated for the location (measurement category).']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="ml2-mode" label="What are you measuring?" value={mode} options={[{ value: 'volt', label: 'Voltage across R2 (voltmeter)' }, { value: 'amp', label: 'Current through R (ammeter)' }]} onChange={(v) => { setMode(v); setRevealed(false); }} />
          <Slider id="ml2-v" label="Source voltage" value={V} min={1} max={24} step={1} unit="V" onInput={setV} />
          {mode === 'volt' ? <>
            <Slider id="ml2-r1" label="R1" value={e1} min={2} max={7} step={0.5} unit="" format={fmtE} onInput={setE1} />
            <Slider id="ml2-r2" label="R2" value={e2} min={2} max={7} step={0.5} unit="" format={fmtE} onInput={setE2} />
            <Select id="ml2-vm" label="Voltmeter" value={vm} options={Object.entries(VMETERS).map(([k, x]) => ({ value: k, label: x.label }))} onChange={setVm} />
          </> : <>
            <Slider id="ml2-r" label="Load R" value={eR} min={-1} max={4} step={0.5} unit="" format={fmtE} onInput={setER} />
            <Select id="ml2-am" label="Ammeter" value={am} options={Object.entries(AMETERS).map(([k, x]) => ({ value: k, label: x.label }))} onChange={setAm} />
          </>}
        </div>
        <div class="stack">
          {mode === 'volt'
            ? <Predict key="v" id="ml2-pv" question="with R1 = R2 = 1 MΩ on 12 V, a 10 MΩ digital multimeter is connected across R2. Its reading will be…" options={[{ value: 'high', label: 'a little above 6 V' }, { value: 'exact', label: 'exactly 6 V' }, { value: 'low', label: 'a little below 6 V' }]} answer="low" explain="The meter’s 10 MΩ in parallel with R2 lowers the resistance of that part of the divider to about 0.91 MΩ, so it takes a smaller share of the 12 V: about 5.71 V. Then try the 20 kΩ/V analogue meter: the reading collapses to about 1.7 V." revealed={revealed} onReveal={() => setRevealed(true)} />
            : <Predict key="a" id="ml2-pa" question="a 1 Ω-shunt ammeter is inserted in series with a 10 Ω load on 12 V. The reading compared with the current without the meter is…" options={[{ value: 'low', label: 'about 9 % lower' }, { value: 'same', label: 'the same' }, { value: 'high', label: 'higher' }]} answer="low" explain="The meter adds 1 Ω to a 10 Ω circuit: I = 12/11 ≈ 1.09 A instead of 1.2 A, about 9 % less. An ammeter’s resistance must be small compared with the circuit it is in." revealed={revealed} onReveal={() => setRevealed(true)} />}
          {mode === 'volt' ? (
            <Svg w={420} h={220} label={`Divider: R1 ${fmtR(R1)} in series with R2 ${fmtR(R2)} across ${V} V; voltmeter across R2.`}>
              <Wire pts={[[50, 80], [50, 30], [200, 30], [200, 50]]} /><Resistor x={200} y={80} o="v" label="R1" value={fmtR(R1)} />
              <Wire pts={[[200, 110], [200, 130]]} /><Resistor x={200} y={160} o="v" label="R2" value={fmtR(R2)} /><Wire pts={[[200, 190], [200, 205], [50, 205], [50, 140]]} />
              <Cell x={50} y={110} label={`${V} V`} />
              <Dot x={200} y={120} /><Dot x={200} y={200} /><Wire pts={[[200, 120], [320, 120], [320, 130]]} /><Meter x={320} y={160} o="v" kind="V" reading={`${dnum(dv.measured, 4)} V`} /><Wire pts={[[320, 190], [320, 200], [200, 200]]} />
            </Svg>
          ) : (
            <Svg w={420} h={190} label={`Load ${fmtR(R)} with an ammeter of ${fmtR(AMETERS[am].R)} in series on ${V} V.`}>
              <Wire pts={[[50, 80], [50, 30], [170, 30]]} /><Meter x={200} y={30} kind="A" reading={`${dnum(da.measured, 4)} A`} /><Wire pts={[[230, 30], [330, 30], [330, 70]]} />
              <Resistor x={330} y={100} o="v" label="R" value={fmtR(R)} /><Wire pts={[[330, 130], [330, 170], [50, 170], [50, 140]]} /><Cell x={50} y={110} label={`${V} V`} />
            </Svg>
          )}
          {mode === 'volt'
            ? <Readout items={[{ label: 'true V across R2', value: `${dnum(dv.trueV, 4)} V` }, { label: 'meter reads', value: `${dnum(dv.measured, 4)} V` }, { label: 'error', value: `${dnum(dv.errorPct, 3)} %` }, { label: 'meter resistance', value: fmtR(VMETERS[vm].R) }]} />
            : <Readout items={[{ label: 'current without meter', value: `${dnum(da.trueI, 4)} A` }, { label: 'meter reads', value: `${dnum(da.measured, 4)} A` }, { label: 'error', value: `${dnum(da.errorPct, 3)} %` }, { label: 'voltage lost in meter', value: `${dnum(da.burdenV, 3)} V` }]} />}
          <p class="small muted">{mode === 'volt' ? 'Rule of thumb: for an error of about 1 % or less, the voltmeter’s resistance should be at least about 100 times the resistance “seen” between its terminals — here R1 ∥ R2.' : 'Rule of thumb: the ammeter’s resistance should be much smaller (about 1/100 or less) than the rest of the circuit.'}</p>
        </div>
      </div>
    </Lab>
  );
}
