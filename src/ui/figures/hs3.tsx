/* High-school figures: pressure, fluids, buoyancy, heating curve, heat transfer, gas laws, heat engines. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;
const water = 'var(--accent-weak)';

/** The same 600 N weight on a stiletto heel, a shoe and a snowshoe. */
export function PressureFootprints() {
  const items: [string, number, number][] = [['stiletto heel', 1, 600], ['flat shoe (one)', 200, 3], ['snowshoe', 1500, 0.4]];
  return (
    <Svg w={640} h={220} label="The same 600 N weight on three contact areas: a stiletto heel of 1 cm² gives 6 000 000 Pa (6 MPa); a flat shoe of 200 cm² gives 30 000 Pa; a snowshoe of 1500 cm² gives 4000 Pa. Pressure is force divided by area.">
      {items.map(([n, cm2], i) => {
        const x = 30 + i * 210, s = Math.sqrt(cm2) * 2.2;
        const p = 600 / (cm2 * 1e-4);
        return <g key={n}>
          <Arrow x1={x + 80} y1={14} x2={x + 80} y2={58} c="var(--el)" />
          <text x={x + 90} y={36} style={T}>600 N</text>
          <rect x={x + 80 - Math.max(2, s) / 2} y={118 - Math.max(2, s) / 2} width={Math.max(2, s)} height={Math.max(2, s)} style={{ fill: 'var(--accent)', opacity: 0.7 }} />
          <text x={x + 80} y={186} text-anchor="middle" style={Tb}>{n}</text>
          <text x={x + 80} y={204} text-anchor="middle" style={Tm}>{cm2} cm² → {p >= 1e6 ? `${p / 1e6} MPa` : `${p / 1000} kPa`}</text>
        </g>;
      })}
    </Svg>
  );
}

/** Absolute pressure against depth in fresh water and sea water. */
export function DepthPressure() {
  const f = (rho: number) => (h: number) => (101325 + rho * 9.81 * h) / 1000;
  return (
    <Plot title="Absolute pressure against depth: 101 kPa at the surface, rising by about 9.8 kPa per metre in fresh water and 10.1 kPa per metre in sea water. At 10 m in fresh water the pressure has doubled."
      x={{ min: 0, max: 40, label: 'depth (m)' }} y={{ min: 0, max: 520, label: 'absolute pressure (kPa)' }}
      series={[{ points: sample(f(1000), 0, 40, 2), width: 2.5 }, { points: sample(f(1025), 0, 40, 2), color: 'var(--el)', dash: '6 4' }]}
      hlines={[{ y: 101.3, label: 'atmosphere 101 kPa', dash: '3 4' }]}
      markers={[{ x: 10, y: 199.4, label: '≈ 2 atm at 10 m', anchor: 'start', dy: 16 }]}
      legend={[{ label: 'fresh water', color: 'var(--accent)' }, { label: 'sea water', color: 'var(--el)', dash: '6 4' }]} />
  );
}

/** Hydraulic press: small piston, large piston, same pressure. */
export function HydraulicPress() {
  return (
    <Svg w={560} h={240} label="A hydraulic press. A 100 N force on a small piston of 5 cm² creates a pressure of 200 kPa throughout the oil. On a large piston of 250 cm² that pressure gives 5000 N. The small piston must move 50 times further than the large one.">
      <path d="M60,90 L60,200 L480,200 L480,60 L380,60 L380,170 L120,170 L120,90 Z" style={{ fill: water, stroke: 'var(--ink)', strokeWidth: 2 }} />
      <rect x={58} y={84} width={64} height={12} style={{ fill: 'var(--muted)' }} />
      <rect x={378} y={54} width={104} height={12} style={{ fill: 'var(--muted)' }} />
      <Arrow x1={90} y1={36} x2={90} y2={80} c="var(--el)" /><text x={100} y={44} style={Tb}>100 N</text><text x={90} y={118} text-anchor="middle" style={Tm}>5 cm²</text>
      <Arrow x1={430} y1={50} x2={430} y2={12} c="var(--accent)" /><text x={442} y={28} style={Tb}>5000 N</text><text x={400} y={90} style={Tm}>250 cm²</text>
      <text x={270} y={192} text-anchor="middle" style={T}>p = 100 N / 5 cm² = 200 kPa everywhere in the oil</text>
      <text x={270} y={226} text-anchor="middle" style={Tm}>Pascal’s principle: pressure applied to an enclosed fluid is transmitted undiminished</text>
    </Svg>
  );
}

/** A block in water: weight down, buoyant force up, displaced water. */
export function BuoyancyFig({ floats = false }: { floats?: boolean }) {
  const top = floats ? 62 : 110, h = 70;
  return (
    <Svg w={520} h={250} label={floats ? 'A floating block: part of it is below the surface. Its weight (down) is balanced by the buoyant force (up), which equals the weight of the water displaced by the submerged part.' : 'A fully submerged block: the buoyant force upwards equals the weight of the water it displaces. If the weight is larger, the block sinks; its apparent weight is weight minus buoyant force.'}>
      <rect x={40} y={90} width={300} height={140} style={{ fill: water, stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <line x1={40} y1={90} x2={340} y2={90} style={{ stroke: 'var(--accent)', strokeWidth: 2 }} />
      <rect x={150} y={top} width={80} height={h} style={{ fill: 'var(--warn)', opacity: 0.75, stroke: 'var(--ink)' }} />
      <Arrow x1={190} y1={top + h / 2} x2={190} y2={top + h / 2 + 70} c="var(--el)" /><text x={198} y={top + h / 2 + 64} style={Tb}>weight W</text>
      <Arrow x1={175} y1={top + h} x2={175} y2={top + h - (floats ? 90 : 60)} c="var(--accent)" />
      <text x={360} y={top + 10} style={Tb}>buoyant force F_b</text>
      <text x={360} y={top + 28} style={T}>= weight of displaced fluid</text>
      <text x={360} y={top + 46} style={T}>= ρ_fluid g V_submerged</text>
      <text x={360} y={top + 76} style={Tm}>{floats ? 'floating: F_b = W' : 'sinking: W > F_b'}</text>
      <text x={360} y={top + 94} style={Tm}>{floats ? '' : 'apparent weight = W − F_b'}</text>
    </Svg>
  );
}

/** Temperature of 1 kg of water (starting as ice at −20 °C) against energy supplied. */
export function WaterHeatingCurve() {
  const cI = 2100, cW = 4186, cS = 2010, Lf = 334e3, Lv = 2256e3;
  const pts: [number, number][] = [];
  let E = 0;
  pts.push([0, -20]); E += cI * 20; pts.push([E / 1000, 0]); E += Lf; pts.push([E / 1000, 0]); E += cW * 100; pts.push([E / 1000, 100]); E += Lv; pts.push([E / 1000, 100]); E += cS * 20; pts.push([E / 1000, 120]);
  return (
    <Plot title="Heating 1 kg of ice from −20 °C to steam at 120 °C. The temperature stops rising while the ice melts (334 kJ) and while the water boils (2256 kJ): the energy goes into changing state, not into raising the temperature."
      x={{ min: 0, max: 3200, label: 'energy supplied (kJ)' }} y={{ min: -30, max: 130, label: 'temperature (°C)' }}
      series={[{ points: pts, width: 2.5 }]}
      markers={[{ x: (cI * 20 + Lf / 2) / 1000, y: 0, label: 'melting', dy: -10 }, { x: (cI * 20 + Lf + cW * 100 + Lv / 2) / 1000, y: 100, label: 'boiling (latent heat)', dy: -10 }, { x: (cI * 20 + Lf + 210e3) / 1000, y: 50, label: 'water warms', anchor: 'start', dy: 4 }]} />
  );
}

/** Conduction, convection and radiation. */
export function HeatTransferModes() {
  return (
    <Svg w={680} h={230} label="Three ways heat travels. Conduction: energy passes particle to particle through a solid wall from the warm side to the cold side. Convection: warm fluid rises, cools and sinks, carrying energy in a loop. Radiation: infrared waves travel from a hot surface across empty space.">
      <g>
        <text x={110} y={22} text-anchor="middle" style={Tb}>conduction</text>
        <rect x={90} y={40} width={40} height={140} style={{ fill: 'var(--muted)', opacity: 0.45 }} />
        <text x={50} y={110} text-anchor="middle" style={T}>warm</text><text x={170} y={110} text-anchor="middle" style={T}>cold</text>
        <Arrow x1={60} y1={130} x2={165} y2={130} c="var(--el)" />
        <text x={110} y={205} text-anchor="middle" style={Tm}>through solids; P = kAΔT/d</text>
      </g>
      <g>
        <text x={340} y={22} text-anchor="middle" style={Tb}>convection</text>
        <rect x={270} y={40} width={140} height={140} rx={6} style={{ fill: water, stroke: 'var(--ink)' }} />
        <rect x={300} y={182} width={80} height={8} style={{ fill: 'var(--el)' }} />
        <path d="M340,170 C340,110 345,70 360,60 C390,50 400,80 395,120 C390,160 370,170 340,170" style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 2 }} />
        <path d="M340,170 C340,110 335,70 320,60 C290,50 280,80 285,120 C290,160 310,170 340,170" style={{ fill: 'none', stroke: 'var(--accent)', strokeWidth: 2 }} />
        <Arrow x1={341} y1={120} x2={342} y2={86} c="var(--el)" />
        <text x={340} y={205} text-anchor="middle" style={Tm}>warm fluid rises, cool fluid sinks</text>
      </g>
      <g>
        <text x={570} y={22} text-anchor="middle" style={Tb}>radiation</text>
        <circle cx={500} cy={110} r={26} style={{ fill: 'var(--warn)' }} />
        {[-30, 0, 30].map((a) => <path key={a} d={`M535,${110 + a * 0.8} q10,-8 20,0 t20,0 t20,0 t20,0`} style={{ fill: 'none', stroke: 'var(--el)', strokeWidth: 2 }} />)}
        <rect x={625} y={70} width={14} height={80} style={{ fill: 'var(--muted)' }} />
        <text x={570} y={205} text-anchor="middle" style={Tm}>infrared; needs no medium</text>
      </g>
    </Svg>
  );
}

/** Boyle’s law isotherms and Charles’s law line. */
export function GasLawsPlot({ kind = 'boyle' }: { kind?: 'boyle' | 'charles' }) {
  if (kind === 'charles') {
    return (
      <Plot title="Volume of a fixed amount of gas at constant pressure against temperature: a straight line that, extended backwards, reaches zero volume at −273 °C (0 K). Real gases liquefy before that."
        x={{ min: -300, max: 200, label: 'temperature (°C)' }} y={{ min: 0, max: 1.8, label: 'volume (L)' }}
        series={[{ points: sample((t) => (t + 273.15) / 273.15, 0, 200, 2), width: 2.5 }, { points: sample((t) => (t + 273.15) / 273.15, -273.15, 0, 2), dash: '5 5', color: 'var(--muted)' }]}
        markers={[{ x: -273.15, y: 0, label: '0 K = −273 °C', anchor: 'start', dy: -10 }, { x: 0, y: 1, label: '1.00 L at 0 °C', anchor: 'start', dy: -8 }]} />
    );
  }
  const iso = (T: number) => (V: number) => (1 * 8.314 * T) / (V / 1000) / 1000;
  return (
    <Plot title="Pressure against volume for 1 mol of gas at 300 K and 600 K (isotherms): halving the volume doubles the pressure (Boyle's law); doubling the absolute temperature doubles the pressure at the same volume."
      x={{ min: 0, max: 50, label: 'volume (L)' }} y={{ min: 0, max: 600, label: 'pressure (kPa)' }}
      series={[{ points: sample(iso(300), 5, 50, 120), width: 2.5 }, { points: sample(iso(600), 9, 50, 120), color: 'var(--el)', width: 2.5 }]}
      markers={[{ x: 24.9, y: 100.2, label: '24.9 L, 100 kPa', anchor: 'start', dy: -10 }, { x: 12.47, y: 200, label: 'half the volume: 200 kPa', anchor: 'start', dy: -8 }]}
      legend={[{ label: '300 K', color: 'var(--accent)' }, { label: '600 K', color: 'var(--el)' }]} />
  );
}

/** Heat engine and heat pump energy flows. */
export function HeatEngineFig() {
  const box = (x: number, y: number, w: number, label: string, c: string) => <g><rect x={x} y={y} width={w} height={34} rx={6} style={{ fill: c, opacity: 0.25, stroke: 'var(--ink)' }} /><text x={x + w / 2} y={y + 22} text-anchor="middle" style={Tb}>{label}</text></g>;
  return (
    <Svg w={640} h={260} label="Left: a heat engine takes heat Q_h from a hot reservoir, delivers work W and rejects heat Q_c to a cold reservoir; Q_h = W + Q_c. Right: a heat pump uses work W to move heat Q_c from the cold outside to the warm inside, delivering Q_h = Q_c + W.">
      <text x={150} y={18} text-anchor="middle" style={Tb}>heat engine</text>
      {box(60, 28, 180, 'hot reservoir T_h', 'var(--warn)')}
      <circle cx={150} cy={130} r={30} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} /><text x={150} y={134} text-anchor="middle" style={Tb}>engine</text>
      {box(60, 208, 180, 'cold reservoir T_c', 'var(--accent)')}
      <Arrow x1={150} y1={62} x2={150} y2={99} c="var(--el)" /><text x={160} y={86} style={T}>Q_h</text>
      <Arrow x1={150} y1={161} x2={150} y2={206} c="var(--el)" /><text x={160} y={188} style={T}>Q_c</text>
      <Arrow x1={181} y1={130} x2={250} y2={130} c="var(--ink)" /><text x={256} y={134} style={Tb}>W</text>
      <text x={470} y={18} text-anchor="middle" style={Tb}>heat pump</text>
      {box(380, 28, 180, 'warm house T_h', 'var(--warn)')}
      <circle cx={470} cy={130} r={30} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} /><text x={470} y={134} text-anchor="middle" style={Tb}>pump</text>
      {box(380, 208, 180, 'cold outside T_c', 'var(--accent)')}
      <Arrow x1={470} y1={99} x2={470} y2={62} c="var(--el)" /><text x={480} y={86} style={T}>Q_h = Q_c + W</text>
      <Arrow x1={470} y1={206} x2={470} y2={161} c="var(--el)" /><text x={480} y={188} style={T}>Q_c</text>
      <Arrow x1={370} y1={130} x2={439} y2={130} c="var(--ink)" /><text x={340} y={134} style={Tb}>W</text>
    </Svg>
  );
}
