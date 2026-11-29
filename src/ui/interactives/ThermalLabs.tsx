import { useState } from 'preact/hooks';
import { Lab, Predict, Readout, Select, Slider, dnum } from './common';
import { hydrostatic, buoyancy, mixTemperature, uLoss, idealGasP, carnotEfficiency, carnotCopHeating, R_GAS } from '../../models/hs3';
import { Plot, sample } from '../figures/Plot';
import { Svg } from '../figures/circuits';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

const FLUIDS: Record<string, { name: string; rho: number }> = {
  fresh: { name: 'fresh water', rho: 1000 },
  sea: { name: 'sea water', rho: 1025 },
  oil: { name: 'cooking oil', rho: 920 },
  mercury: { name: 'mercury', rho: 13534 },
};

/** Pressure at a depth in a liquid. */
export function PressureDepthLab() {
  const [h, setH] = useState(10);
  const [fluid, setFluid] = useState('fresh');
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setH(10); setFluid('fresh'); setRevealed(false); };
  const rho = FLUIDS[fluid].rho;
  const r = hydrostatic(rho, h);
  const pmax = hydrostatic(rho, 50).absolute / 1000;
  return (
    <Lab title="Pressure at depth" onReset={reset}
      assumptions={['Liquid at rest, uniform density, g = 9.81 m/s²; atmospheric pressure 101.3 kPa at the surface.', 'Gauge pressure = ρgh (what a tyre gauge reads); absolute pressure = atmospheric + ρgh.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="pd-h" label="Depth" value={h} min={0} max={50} step={1} unit="m" onInput={setH} />
          <Select id="pd-fluid" label="Liquid" value={fluid} options={Object.entries(FLUIDS).map(([k, v]) => ({ value: k, label: `${v.name} (${v.rho} kg/m³)` }))} onChange={setFluid} />
        </div>
        <div class="stack">
          <Predict id="pd-pred" question="a narrow tube and a wide tank are filled with water to the same depth. Where is the pressure at the bottom larger?" options={[{ value: 'tank', label: 'In the wide tank: it holds more water' }, { value: 'same', label: 'The same in both' }, { value: 'tube', label: 'In the narrow tube' }]} answer="same"
            explain="Pressure depends only on depth, density and g: p = ρgh. The shape and the amount of liquid do not matter (the ‘hydrostatic paradox’)." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Absolute pressure against depth in ${FLUIDS[fluid].name}`} x={{ min: 0, max: 50, label: 'depth (m)' }} y={{ min: 0, max: pmax * 1.05, label: 'absolute pressure (kPa)' }}
            series={[{ points: sample((d) => hydrostatic(rho, d).absolute / 1000, 0, 50, 2), width: 2.5 }]}
            hlines={[{ y: 101.3, label: 'atmosphere', dash: '3 4' }]}
            markers={[{ x: h, y: r.absolute / 1000, label: `${dnum(r.absolute / 1000, 4)} kPa`, anchor: h > 35 ? 'end' : 'start', dy: -8 }]} />
          <Readout items={[{ label: 'gauge pressure ρgh', value: `${dnum(r.gauge / 1000, 4)} kPa` }, { label: 'absolute pressure', value: `${dnum(r.absolute / 1000, 4)} kPa` }, { label: 'in atmospheres', value: `${dnum(r.absolute / 101325, 3)} atm` }, { label: 'force on 1 cm² (absolute)', value: `${dnum(r.absolute * 1e-4, 3)} N` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Floating and sinking: an object of chosen density in a chosen liquid. */
export function BuoyancyLab() {
  const [rhoObj, setRhoObj] = useState(700);
  const [V, setV] = useState(2);
  const [fluid, setFluid] = useState('fresh');
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setRhoObj(700); setV(2); setFluid('fresh'); setRevealed(false); };
  const rhoF = FLUIDS[fluid].rho;
  const b = buoyancy(rhoObj, V / 1000, rhoF);
  const side = 90, surf = 70, top = b.floats ? surf - side * (1 - b.fracSub) : 150;
  return (
    <Lab title="Floating and sinking" onReset={reset}
      assumptions={['A uniform solid block, fully immersed or floating upright; liquid at rest; g = 9.81 N/kg.', 'Buoyant force = weight of liquid displaced (Archimedes). A sunk block resting on the bottom also feels a support force.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="bu-rho" label="Density of the block" value={rhoObj} min={100} max={12000} step={50} unit="kg/m³" onInput={setRhoObj} />
          <Slider id="bu-V" label="Volume of the block" value={V} min={0.5} max={10} step={0.5} unit="L" onInput={setV} />
          <Select id="bu-fluid" label="Liquid" value={fluid} options={Object.entries(FLUIDS).map(([k, v]) => ({ value: k, label: `${v.name} (${v.rho} kg/m³)` }))} onChange={setFluid} />
        </div>
        <div class="stack">
          <Predict id="bu-pred" question="a steel block (7870 kg/m³) is placed in a bath of mercury (13 534 kg/m³). What happens?" options={[{ value: 'sink', label: 'It sinks: steel is a metal and heavy' }, { value: 'float', label: 'It floats, with more than half submerged' }, { value: 'surface', label: 'It floats almost entirely above the surface' }]} answer="float"
            explain="Steel is less dense than mercury, so it floats, with 7870/13 534 ≈ 58 % of its volume submerged. Try it: set 7850 kg/m³ and choose mercury." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Svg w={420} h={260} label={`A ${rhoObj} kg/m³ block in ${FLUIDS[fluid].name}: ${b.floats ? `it floats with ${dnum(100 * b.fracSub, 3)} % submerged` : 'it sinks'}.`}>
            <rect x={40} y={surf} width={340} height={180} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)' }} />
            <rect x={165} y={b.floats ? top : 250 - side} width={side} height={side} style={{ fill: 'var(--warn)', opacity: 0.8, stroke: 'var(--ink)' }} />
            <text x={210} y={30} text-anchor="middle" style={Tb}>{b.floats ? `floats: ${dnum(100 * b.fracSub, 3)} % submerged` : 'sinks to the bottom'}</text>
          </Svg>
          <Readout items={[{ label: 'weight', value: `${dnum(b.weight, 3)} N` }, { label: 'buoyant force', value: `${dnum(b.Fb, 3)} N` }, { label: 'buoyant force if fully submerged', value: `${dnum(b.FbFull, 3)} N` }, { label: 'apparent weight in the liquid', value: `${dnum(b.apparentWeight, 3)} N` }]} />
        </div>
      </div>
    </Lab>
  );
}

const SOLIDS: Record<string, { name: string; c: number }> = {
  al: { name: 'aluminium', c: 900 },
  fe: { name: 'iron', c: 450 },
  cu: { name: 'copper', c: 385 },
  pb: { name: 'lead', c: 128 },
};

/** A hot metal block dropped into water: final temperature. */
export function CalorimetryLab() {
  const [metal, setMetal] = useState('al');
  const [mm, setMm] = useState(0.5);
  const [Tm, setTm] = useState(100);
  const [mw, setMw] = useState(1);
  const [Tw, setTw] = useState(20);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMetal('al'); setMm(0.5); setTm(100); setMw(1); setTw(20); setRevealed(false); };
  const c = SOLIDS[metal].c;
  const Tf = mixTemperature(mm, c, Tm, mw, 4186, Tw);
  const Q = mw * 4186 * (Tf - Tw);
  return (
    <Lab title="Mixing: a hot block in cold water" onReset={reset}
      assumptions={['No heat exchanged with the container or the air; no water boils; specific heat capacities constant.', 'c(water) = 4186 J/(kg·K). Temperatures in °C; differences in °C and K are the same.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="ca-metal" label="Metal" value={metal} options={Object.entries(SOLIDS).map(([k, v]) => ({ value: k, label: `${v.name} (c = ${v.c} J/(kg·K))` }))} onChange={setMetal} />
          <Slider id="ca-mm" label="Mass of metal" value={mm} min={0.1} max={2} step={0.1} unit="kg" onInput={setMm} format={(v) => v.toFixed(1)} />
          <Slider id="ca-Tm" label="Metal temperature" value={Tm} min={40} max={100} step={5} unit="°C" onInput={setTm} />
          <Slider id="ca-mw" label="Mass of water" value={mw} min={0.1} max={3} step={0.1} unit="kg" onInput={setMw} format={(v) => v.toFixed(1)} />
          <Slider id="ca-Tw" label="Water temperature" value={Tw} min={0} max={40} step={1} unit="°C" onInput={setTw} />
        </div>
        <div class="stack">
          <Predict id="ca-pred" question="0.5 kg of aluminium at 100 °C is dropped into 1 kg of water at 20 °C. Roughly where does the temperature settle?" options={[{ value: '60', label: 'About 60 °C, halfway' }, { value: '28', label: 'About 28 °C, much closer to the water' }, { value: '75', label: 'About 75 °C, closer to the metal' }]} answer="28"
            explain="Water’s specific heat capacity is about 4.7 times aluminium’s, and there is twice as much of it, so the water barely warms: m c ΔT must balance. The answer is 27.8 °C." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'final temperature', value: `${dnum(Tf, 3)} °C` }, { label: 'water warms by', value: `${dnum(Tf - Tw, 3)} K` }, { label: 'metal cools by', value: `${dnum(Tm - Tf, 3)} K` }, { label: 'heat transferred', value: `${dnum(Q / 1000, 3)} kJ` }]} />
        </div>
      </div>
    </Lab>
  );
}

const ELEMENTS: Record<string, { name: string; U: number }> = {
  single: { name: 'single-glazed window', U: 5.7 },
  double: { name: 'double-glazed window', U: 2.8 },
  triple: { name: 'triple-glazed window', U: 0.8 },
  brick: { name: 'uninsulated brick wall', U: 1.6 },
  wall: { name: 'wall with 10 cm insulation', U: 0.3 },
};

/** Heat loss through a wall or window: P = U A ΔT. */
export function InsulationLab() {
  const [el, setEl] = useState('double');
  const [A, setA] = useState(10);
  const [Tin, setTin] = useState(21);
  const [Tout, setTout] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setEl('double'); setA(10); setTin(21); setTout(0); setRevealed(false); };
  const U = ELEMENTS[el].U;
  const P = uLoss(U, A, Tin - Tout);
  return (
    <Lab title="Heat loss through walls and windows" onReset={reset}
      assumptions={['Steady state: P = U A ΔT, with illustrative U-values (W/(m²·K)); real values depend on the actual construction.', 'Ignores air leaks (draughts), which can add a large extra loss.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="in-el" label="Building element" value={el} options={Object.entries(ELEMENTS).map(([k, v]) => ({ value: k, label: `${v.name} (U ≈ ${v.U})` }))} onChange={setEl} />
          <Slider id="in-A" label="Area" value={A} min={1} max={50} step={1} unit="m²" onInput={setA} />
          <Slider id="in-Tin" label="Inside temperature" value={Tin} min={15} max={25} step={1} unit="°C" onInput={setTin} />
          <Slider id="in-Tout" label="Outside temperature" value={Tout} min={-15} max={15} step={1} unit="°C" onInput={setTout} />
        </div>
        <div class="stack">
          <Predict id="in-pred" question="replacing 10 m² of single glazing (U ≈ 5.7) with triple glazing (U ≈ 0.8) cuts the heat loss through that area by roughly:" options={[{ value: '20', label: 'about 20 %' }, { value: '50', label: 'about half' }, { value: '85', label: 'about 85 %' }]} answer="85"
            explain="Heat loss is proportional to U: 0.8/5.7 ≈ 0.14, so the loss falls by about 86 %." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Readout items={[{ label: 'temperature difference', value: `${Tin - Tout} K` }, { label: 'heat loss', value: `${dnum(P, 3)} W` }, { label: 'energy per day', value: `${dnum((P * 24) / 1000, 3)} kWh` }, { label: 'loss per kelvin', value: `${dnum(U * A, 3)} W/K` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Ideal gas in a cylinder: pressure from amount, temperature and volume. */
export function GasLab() {
  const [n, setN] = useState(1);
  const [Tk, setTk] = useState(300);
  const [V, setV] = useState(25);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setN(1); setTk(300); setV(25); setRevealed(false); };
  const p = idealGasP(n, Tk, V / 1000);
  return (
    <Lab title="An ideal gas in a cylinder" onReset={reset}
      assumptions={['Ideal-gas model pV = nRT, R = 8.314 J/(mol·K); temperature in kelvin.', 'Good for air and most gases near room conditions; fails near liquefaction and at very high pressures.']}>
      <div class="lab-body">
        <div class="controls">
          <Slider id="gs-n" label="Amount of gas" value={n} min={0.2} max={3} step={0.1} unit="mol" onInput={setN} format={(v) => v.toFixed(1)} />
          <Slider id="gs-T" label="Temperature" value={Tk} min={100} max={600} step={10} unit="K" onInput={setTk} />
          <Slider id="gs-V" label="Volume" value={V} min={5} max={50} step={1} unit="L" onInput={setV} />
        </div>
        <div class="stack">
          <Predict id="gs-pred" question="a sealed gas is heated from 27 °C to 327 °C at constant volume. Its pressure:" options={[{ value: '12', label: 'rises about 12 times (327/27)' }, { value: '2', label: 'doubles' }, { value: '1.1', label: 'rises by about 10 %' }]} answer="2"
            explain="Use kelvin: 300 K → 600 K doubles the absolute temperature, so the pressure doubles. Ratios of Celsius temperatures are meaningless." revealed={revealed} onReveal={() => setRevealed(true)} />
          <Plot title={`Isotherm at ${Tk} K for ${n.toFixed(1)} mol; current state ${V} L, ${dnum(p / 1000, 3)} kPa`} x={{ min: 0, max: 50, label: 'volume (L)' }} y={{ min: 0, max: Math.max(150, (idealGasP(n, Tk, 0.005) / 1000) * 1.05), label: 'pressure (kPa)' }}
            series={[{ points: sample((v) => idealGasP(n, Tk, v / 1000) / 1000, 5, 50, 120), width: 2.5 }]}
            markers={[{ x: V, y: p / 1000, label: `${dnum(p / 1000, 3)} kPa`, anchor: V > 35 ? 'end' : 'start', dy: -8 }]} />
          <Readout items={[{ label: 'pressure', value: `${dnum(p / 1000, 3)} kPa` }, { label: 'in atmospheres', value: `${dnum(p / 101325, 3)} atm` }, { label: 'pV', value: `${dnum((p * V) / 1000, 4)} J` }, { label: 'nRT', value: `${dnum(n * R_GAS * Tk, 4)} J` }]} />
        </div>
      </div>
    </Lab>
  );
}

/** Carnot limits for a heat engine and a heat pump. */
export function HeatEngineLab() {
  const [mode, setMode] = useState<'engine' | 'pump'>('engine');
  const [Th, setTh] = useState(mode === 'engine' ? 800 : 35);
  const [Tc, setTc] = useState(mode === 'engine' ? 300 : 0);
  const [revealed, setRevealed] = useState(false);
  const reset = () => { setMode('engine'); setTh(800); setTc(300); setRevealed(false); };
  const change = (m: 'engine' | 'pump') => { setMode(m); if (m === 'engine') { setTh(800); setTc(300); } else { setTh(35); setTc(0); } };
  const engine = mode === 'engine';
  const ThK = engine ? Th : Th + 273.15, TcK = engine ? Tc : Tc + 273.15;
  const valid = ThK > TcK;
  const eta = valid ? carnotEfficiency(ThK, TcK) : 0;
  const cop = valid ? carnotCopHeating(ThK, TcK) : Infinity;
  return (
    <Lab title="Heat engines and heat pumps: the Carnot limit" onReset={reset}
      assumptions={['Carnot limits: η_max = 1 − T_c/T_h for an engine; COP_max = T_h/(T_h − T_c) for heating. Temperatures in kelvin in the formulas.', 'Real machines reach roughly 40–70 % of these limits; the “typical real” figures shown use 50 % as an illustration.']}>
      <div class="lab-body">
        <div class="controls">
          <Select id="he-mode" label="Machine" value={mode} options={[{ value: 'engine', label: 'heat engine (temperatures in K)' }, { value: 'pump', label: 'heat pump for heating (temperatures in °C)' }]} onChange={change} />
          {engine ? <>
            <Slider id="he-Th" label="Hot reservoir" value={Th} min={350} max={1500} step={10} unit="K" onInput={setTh} />
            <Slider id="he-Tc" label="Cold reservoir" value={Tc} min={250} max={400} step={5} unit="K" onInput={setTc} />
          </> : <>
            <Slider id="he-Th" label="Heating water (flow)" value={Th} min={25} max={65} step={1} unit="°C" onInput={setTh} />
            <Slider id="he-Tc" label="Outside air" value={Tc} min={-20} max={15} step={1} unit="°C" onInput={setTc} />
          </>}
        </div>
        <div class="stack">
          <Predict id="he-pred" question="a heat pump heats a house with underfloor heating at 35 °C. The outside air drops from +10 °C to −10 °C. What happens to its best possible COP?" options={[{ value: 'same', label: 'It stays the same' }, { value: 'up', label: 'It rises' }, { value: 'down', label: 'It falls, roughly halving' }]} answer="down"
            explain="COP_max = T_h/(T_h − T_c): with T_h = 308 K, a 25 K lift gives 12.3, a 45 K lift gives 6.8. Pumping heat ‘uphill’ over a bigger difference costs more work." revealed={revealed} onReveal={() => setRevealed(true)} />
          {!valid && <p class="note">The hot side must be hotter than the cold side.</p>}
          <Readout items={engine
            ? [{ label: 'Carnot efficiency (maximum)', value: `${dnum(100 * eta, 3)} %` }, { label: 'typical real (≈ 50 % of limit)', value: `${dnum(50 * eta, 3)} %` }, { label: 'heat rejected per 100 J in (ideal)', value: `${dnum(100 * (1 - eta), 3)} J` }]
            : [{ label: 'temperature lift', value: `${Th - Tc} K` }, { label: 'Carnot COP (maximum)', value: valid ? `${dnum(cop, 3)}` : '—' }, { label: 'typical real COP (≈ 50 % of limit)', value: valid ? `${dnum(cop / 2, 3)}` : '—' }, { label: 'heat delivered per kWh of electricity (typical)', value: valid ? `${dnum(cop / 2, 3)} kWh` : '—' }]} />
        </div>
      </div>
    </Lab>
  );
}
