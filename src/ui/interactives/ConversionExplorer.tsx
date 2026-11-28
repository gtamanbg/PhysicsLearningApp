import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, fmtNum, texNum } from './common';
import { parseNumberOnly } from '../../grading/numbers';
import { parseUnit } from '../../grading/units';
import { TeX } from '../../lib/tex';

const QUANTITIES: Record<string, { label: string; units: string[]; tex: Record<string, string>; start: [number, string, string] }> = {
  length: { label: 'Length', units: ['mm', 'cm', 'm', 'km'], tex: { mm: 'mm', cm: 'cm', m: 'm', km: 'km' }, start: [2.5, 'km', 'm'] },
  area: { label: 'Area', units: ['mm^2', 'cm^2', 'm^2'], tex: { 'mm^2': 'mm^2', 'cm^2': 'cm^2', 'm^2': 'm^2' }, start: [2.5, 'mm^2', 'm^2'] },
  speed: { label: 'Speed', units: ['m/s', 'km/h'], tex: { 'm/s': 'm/s', 'km/h': 'km/h' }, start: [90, 'km/h', 'm/s'] },
  time: { label: 'Time', units: ['s', 'min', 'h'], tex: { s: 's', min: 'min', h: 'h' }, start: [1.5, 'h', 's'] },
  energy: { label: 'Energy', units: ['J', 'kJ', 'MJ', 'Wh', 'kWh'], tex: { J: 'J', kJ: 'kJ', MJ: 'MJ', Wh: 'Wh', kWh: 'kWh' }, start: [2, 'kWh', 'MJ'] },
  current: { label: 'Current', units: ['µA', 'mA', 'A'], tex: { 'µA': '\\mu A', mA: 'mA', A: 'A' }, start: [250, 'mA', 'A'] },
  power: { label: 'Power', units: ['mW', 'W', 'kW', 'MW'], tex: { mW: 'mW', W: 'W', kW: 'kW', MW: 'MW' }, start: [2500, 'W', 'kW'] },
  resistance: { label: 'Resistance', units: ['Ω', 'kΩ', 'MΩ'], tex: { 'Ω': '\\Omega', 'kΩ': 'k\\Omega', 'MΩ': 'M\\Omega' }, start: [4.7, 'kΩ', 'Ω'] },
};

const factor = (u: string) => { const p = parseUnit(u); return p.ok ? p.unit.factor : NaN; };

export function ConversionExplorer() {
  const [q, setQ] = useState('speed');
  const Q = QUANTITIES[q];
  const [raw, setRaw] = useState(String(Q.start[0]));
  const [from, setFrom] = useState(Q.start[1]);
  const [to, setTo] = useState(Q.start[2]);
  const [revealed, setRevealed] = useState(false);
  const [round, setRound] = useState(0);

  const pickQ = (k: string) => { const S = QUANTITIES[k]; setQ(k); setRaw(String(S.start[0])); setFrom(S.start[1]); setTo(S.start[2]); setRevealed(false); setRound((r) => r + 1); };
  const reset = () => pickQ('speed');
  const parsed = parseNumberOnly(raw);
  const ratio = factor(from) / factor(to); // multiply the number by this
  const result = parsed.ok ? parsed.num.value * ratio : NaN;
  const answer = Math.abs(ratio - 1) < 1e-12 ? 'same' : ratio > 1 ? 'larger' : 'smaller';
  const ufrom = Q.tex[from], uto = Q.tex[to];
  const sizeText = answer === 'same' ? 'The units are the same size.' : `One ${from} is ${fmtNum(ratio > 1 ? ratio : 1 / ratio, 4)} times ${ratio > 1 ? 'larger' : 'smaller'} than one ${to}, so the number becomes ${fmtNum(ratio > 1 ? ratio : 1 / ratio, 4)} times ${answer}.`;

  return (
    <Lab title="Unit conversion explorer" onReset={reset} assumptions={['Conversion factors are exact definitions (1 h = 3600 s, 1 kWh = 3.6 MJ, 1 mm² = 10⁻⁶ m²).', 'Decimal comma or point accepted for the value; one separator only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="cx-q" label="Quantity" value={q} options={Object.entries(QUANTITIES).map(([k, v]) => ({ value: k, label: v.label }))} onChange={pickQ} />
          <div class="control">
            <label for="cx-v"><span>Value</span></label>
            <input id="cx-v" type="text" inputMode="decimal" value={raw} onInput={(e) => { setRaw((e.target as HTMLInputElement).value); setRevealed(false); setRound((r) => r + 1); }} style={{ padding: '6px 8px', border: '1px solid var(--line)', borderRadius: '6px', background: 'var(--bg)', fontFamily: 'var(--font-mono)' }} aria-describedby="cx-v-help" />
            <span id="cx-v-help" class="small muted">{parsed.ok ? parsed.num.interpretation : parsed.error}</span>
          </div>
          <Select id="cx-from" label="From unit" value={from} options={Q.units.map((u) => ({ value: u, label: u.replace('^2', '²') }))} onChange={(v) => { setFrom(v); setRevealed(false); setRound((r) => r + 1); }} />
          <Select id="cx-to" label="To unit" value={to} options={Q.units.map((u) => ({ value: u, label: u.replace('^2', '²') }))} onChange={(v) => { setTo(v); setRevealed(false); setRound((r) => r + 1); }} />
        </div>
        <div class="stack">
          <Predict key={round} id={`cx-pred-${round}`} question={`when ${raw || '…'} ${from.replace('^2', '²')} is written in ${to.replace('^2', '²')}, will the number be larger, smaller or the same?`}
            options={[{ value: 'larger', label: 'Larger' }, { value: 'smaller', label: 'Smaller' }, { value: 'same', label: 'The same' }]} answer={answer} explain={sizeText} revealed={revealed} onReveal={() => setRevealed(true)} />
          {revealed && parsed.ok && (
            <>
              <div class="eq" aria-live="polite">
                <span class="eq-kind">Factor chain</span>
                <TeX display tex={`${texNum(parsed.num.value, 6)}\\ \\mathrm{${ufrom}} \\times \\frac{${texNum(factor(from), 6)}\\ \\mathrm{${siTex(q)}}}{1\\ \\mathrm{${ufrom}}} \\times \\frac{1\\ \\mathrm{${uto}}}{${texNum(factor(to), 6)}\\ \\mathrm{${siTex(q)}}} = ${texNum(result, 5)}\\ \\mathrm{${uto}}`} />
              </div>
              <Readout items={[{ label: 'Result', value: `${fmtNum(result, 5)} ${to.replace('^2', '²')}` }, { label: 'Multiply by', value: fmtNum(ratio, 5) }, { label: 'Value in SI', value: `${fmtNum(parsed.num.value * factor(from), 5)} ${siName(q)}` }]} />
            </>
          )}
        </div>
      </div>
    </Lab>
  );
}

function siName(q: string) {
  return ({ length: 'm', area: 'm²', speed: 'm/s', time: 's', energy: 'J', current: 'A', power: 'W', resistance: 'Ω' } as Record<string, string>)[q];
}

function siTex(q: string) {
  return ({ length: 'm', area: 'm^2', speed: 'm/s', time: 's', energy: 'J', current: 'A', power: 'W', resistance: '\\Omega' } as Record<string, string>)[q];
}
