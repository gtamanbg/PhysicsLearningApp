import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { MATERIALS, resistanceAt, twoWireDrop } from '../../models/conductors';
import { Plot, sample } from '../figures/Plot';
import { AcSource, Resistor, Svg, Wire } from '../figures/circuits';

const LINE_COLOURS: Record<string, string> = { cu: 'var(--accent)', w: 'var(--el)', nicr: 'var(--col)', cn: 'var(--ink)' };

/** R(T)/R20 for several materials under the linear model, with a chosen material highlighted. */
export function ResistanceTemperatureLab() {
  const [mat, setMat] = useState<'cu' | 'w' | 'nicr' | 'cn'>('cu');
  const [t, setT] = useState(70);
  const [R20, setR20] = useState(10);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMat('cu'); setT(70); setR20(10); setRevealed(false); };
  const m = MATERIALS[mat];
  const R = resistanceAt(R20, m.alpha, t);
  const ids = ['cu', 'w', 'nicr', 'cn'] as const;
  return (
    <Lab title="Resistance and temperature" onReset={reset}
      assumptions={['Linear model R = R₂₀(1 + αΔT) with textbook α values near 20 °C (OpenStax College Physics 2e, section 20.3).', 'Reasonable for metals over roughly −20 °C to +150 °C; at filament temperatures α itself changes and the line is only a rough guide.', 'Semiconductors and NTC thermistors are not shown: their resistance falls with temperature and is not linear.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="rt-mat" label="Material" value={mat} options={ids.map((k) => ({ value: k, label: `${MATERIALS[k].name} (α = ${dnum(MATERIALS[k].alpha * 1000, 2)} × 10⁻³ /K)` }))} onChange={setMat} />
          <Slider id="rt-r20" label="R at 20 °C" value={R20} min={1} max={100} step={1} unit="Ω" onInput={setR20} />
          <Slider id="rt-t" label="Temperature" value={t} min={-20} max={150} step={5} unit="°C" onInput={setT} />
        </div>
        <div class="stack">
          <Predict id="rt-pred" question="a copper winding measures 10 Ω at 20 °C. Roughly what will it measure at 70 °C?" options={[{ value: '10', label: 'still 10 Ω — resistance is fixed' }, { value: '12', label: 'about 12 Ω' }, { value: '35', label: 'about 35 Ω' }]} answer="12"
            explain="R = 10 × (1 + 0.0039 × 50) ≈ 11.95 Ω: about 20 % more. This is why motor and transformer windings have higher resistance when hot, and why the cold resistance measured with an ohmmeter is lower than the running value." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`R/R20 against temperature; ${m.name} at ${t} °C gives ${dnum(R)} Ω`} x={{ min: -20, max: 150, label: 'temperature (°C)' }} y={{ min: 0.8, max: 1.65, label: 'R / R₂₀' }}
            series={ids.map((k) => ({ points: sample((x) => 1 + MATERIALS[k].alpha * (x - 20), -20, 150, 2), color: LINE_COLOURS[k], width: k === mat ? 4 : 1.5, dash: k === mat ? undefined : '6 4' }))}
            markers={[{ x: t, y: R / R20, label: `${dnum(R / R20, 3)}`, color: LINE_COLOURS[mat], dy: -10 }]}
            vlines={[{ x: 20, label: '20 °C', dash: '3 3' }]}
            legend={ids.map((k) => ({ label: MATERIALS[k].name, color: LINE_COLOURS[k], dash: k === mat ? undefined : '6 4' }))} />
          <Readout items={[{ label: `R at ${t} °C`, value: `${dnum(R, 4)} Ω` }, { label: 'change', value: `${dnum(100 * (R / R20 - 1), 3)} %` }, { label: 'resistivity at 20 °C', value: `${dnum(m.rho * 1e6, 3)} Ω·mm²/m` }]} />
          {m.note && <p class="small muted">{m.note}</p>}
        </div>
      </div>
    </Lab>
  );
}

const AREAS = ['1.5', '2.5', '4', '6', '10', '16'] as const;

/** Illustrative two-wire voltage drop. Explicitly not a cable-selection tool. */
export function VoltageDropLab() {
  const [mat, setMat] = useState<'cu' | 'al'>('cu');
  const [L, setL] = useState(25);
  const [A, setA] = useState<(typeof AREAS)[number]>('2.5');
  const [I, setI] = useState(16);
  const [t, setT] = useState(20);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMat('cu'); setL(25); setA('2.5'); setI(16); setT(20); setRevealed(false); };
  const d = twoWireDrop({ material: MATERIALS[mat], lengthM: L, areaMm2: Number(A), current: I, tempC: t });
  const barW = 360, frac = Math.min(1, d.percent / 10);
  return (
    <Lab title="Illustrative voltage drop on a two-wire circuit" onReset={reset}
      assumptions={['Single-phase circuit, 230 V supply, resistive load drawing a fixed current; the current flows out on L and back on N, so the conductor length is 2 × the cable length.', 'Resistance only (no reactance), uniform conductor temperature, textbook resistivity values.', 'NOT a cable-selection tool: real selection uses current-carrying capacity for the installation method, protective-device coordination, fault-loop impedance and the permitted voltage drop from the normative documents that apply. Simulation only.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="vd-mat" label="Conductor" value={mat} options={[{ value: 'cu', label: 'copper' }, { value: 'al', label: 'aluminium' }]} onChange={setMat} />
          <Slider id="vd-l" label="Cable length (one way)" value={L} min={5} max={100} step={1} unit="m" onInput={setL} />
          <Select id="vd-a" label="Cross-section" value={A} options={AREAS.map((a) => ({ value: a, label: `${a.replace('.', ',')} mm²` }))} onChange={setA} />
          <Slider id="vd-i" label="Load current" value={I} min={1} max={32} step={1} unit="A" onInput={setI} />
          <Slider id="vd-t" label="Conductor temperature" value={t} min={20} max={70} step={5} unit="°C" onInput={setT} />
        </div>
        <div class="stack">
          <Predict id="vd-pred" question="the cable length is doubled from 25 m to 50 m, with the same current. What happens to the voltage drop?" options={[{ value: 'same', label: 'It stays the same' }, { value: 'double', label: 'It doubles' }, { value: 'four', label: 'It becomes four times larger' }]} answer="double"
            explain="R = ρL/A is proportional to length, and ΔV = IR, so doubling the length doubles the drop. Try it: 25 m → 50 m. Doubling the cross-section instead halves it." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={460} h={170} label={`Supply 230 V feeding a load through ${L} m of ${A} mm² ${MATERIALS[mat].name} cable. Loop resistance ${dnum(d.Rloop)} ohm, voltage drop ${dnum(d.dV)} V, load voltage ${dnum(d.Vload)} V.`}>
            <AcSource x={80} y={75} label="230 V" />
            <Wire pts={[[80, 45], [80, 25], [180, 25]]} /><Resistor x={210} y={25} label={`L: ${dnum(d.Rloop / 2)} Ω`} /><Wire pts={[[240, 25], [400, 25], [400, 45]]} />
            <Wire pts={[[80, 105], [80, 125], [180, 125]]} /><Resistor x={210} y={125} label={`N: ${dnum(d.Rloop / 2)} Ω`} /><Wire pts={[[240, 125], [400, 125], [400, 105]]} />
            <Resistor x={400} y={75} o="v" label="load" />
            <text x={300} y={80} style={{ fill: 'var(--accent)', fontSize: '13px', fontWeight: 700 }}>{dnum(d.Vload)} V</text>
            <text x={150} y={160} style={{ fill: 'var(--muted)', fontSize: '11px' }}>cable conductors drawn as resistors · {L} m each way</text>
          </Svg>
          <div class="small" aria-hidden="true">
            <svg viewBox={`0 0 ${barW + 70} 34`} width="100%" style={{ maxWidth: '430px' }}>
              <rect x={0} y={6} width={barW} height={16} rx={3} style={{ fill: 'var(--surface-2, #eee)', stroke: 'var(--muted)' }} />
              <rect x={0} y={6} width={barW * frac} height={16} rx={3} style={{ fill: 'var(--accent)' }} />
              <text x={barW + 6} y={19} style={{ fill: 'var(--ink)', fontSize: '12px' }}>{dnum(d.percent, 3)} %</text>
              <text x={0} y={33} style={{ fill: 'var(--muted)', fontSize: '10px' }}>drop as % of 230 V (bar full at 10 %)</text>
            </svg>
          </div>
          <Readout items={[{ label: 'loop resistance', value: `${dnum(d.Rloop)} Ω` }, { label: 'voltage drop', value: `${dnum(d.dV)} V` }, { label: 'drop', value: `${dnum(d.percent, 3)} %` }, { label: 'at the load', value: `${dnum(d.Vload)} V` }, { label: 'heat in cable', value: `${dnum(d.Ploss)} W` }]} />
        </div>
      </div>
    </Lab>
  );
}
