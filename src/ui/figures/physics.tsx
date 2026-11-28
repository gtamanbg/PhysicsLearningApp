/* Physics figures, all generated from the same models the lessons use. */
import { Plot, sample } from './Plot';
import { Arrow } from './math';
import { lampCurrent } from '../../models/physics';

const T = { fill: 'var(--ink)', fontSize: '13px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const S = { stroke: 'var(--ink)', strokeWidth: 2, fill: 'none' } as const;

/** Piecewise-linear walk: position–time graph. */
export const WALK: [number, number][] = [[0, 0], [60, 90], [120, 90], [180, 30], [240, 30]];
export function XtWalk() {
  return (
    <Plot title="Position–time graph of a walk: from 0 to 60 s position rises from 0 to 90 m; 60–120 s stays at 90 m; 120–180 s falls back to 30 m; 180–240 s stays at 30 m."
      x={{ min: 0, max: 240, label: 'time t (s)', ticks: [0, 60, 120, 180, 240] }} y={{ min: -10, max: 110, label: 'position x (m)', ticks: [0, 30, 60, 90] }}
      series={[{ points: WALK }]} markers={WALK.map(([t, x]) => ({ x: t, y: x, r: 3.5 }))}>
      {(sx, sy) => (
        <g>
          <text x={sx(25)} y={sy(62)} style={T}>A: +1.5 m/s</text>
          <text x={sx(75)} y={sy(98)} style={T}>B: at rest</text>
          <text x={sx(152)} y={sy(72)} style={T}>C: −1.0 m/s</text>
          <text x={sx(195)} y={sy(38)} style={T}>D: at rest</text>
        </g>
      )}
    </Plot>
  );
}

/** Velocity–time graph with shaded displacement area. */
export function VtArea({ v0 = 0, a = 2, t1 = 3 }: { v0?: number; a?: number; t1?: number }) {
  const v1 = v0 + a * t1, x = v0 * t1 + 0.5 * a * t1 * t1;
  const vmax = Math.max(v1, v0) * 1.25 + 1;
  return (
    <Plot title={`Velocity–time graph: velocity rises uniformly from ${v0} to ${v1} m/s in ${t1} s; the shaded area under the line equals the displacement, ${x} m.`}
      x={{ min: 0, max: t1 * 1.4, label: 'time t (s)' }} y={{ min: 0, max: vmax, label: 'velocity v (m/s)' }}
      areas={[{ points: [[0, 0], [0, v0], [t1, v1], [t1, 0]], opacity: 0.25 }]} series={[{ points: sample((t) => v0 + a * Math.min(t, t1), 0, t1 * 1.4, 2 + Math.ceil(t1 * 4)) }]}
      markers={[{ x: t1, y: v1, label: `(${t1} s, ${v1} m/s)`, anchor: 'end', dy: -10 }]}>
      {(sx, sy) => (
        <g>
          <text x={sx(t1 * 0.7)} y={sy(Math.max(v0, v1) * 0.14)} text-anchor="middle" style={{ ...T, fontWeight: 700 }}>area = {x} m</text>
          <text x={sx(t1 * 0.7)} y={sy(Math.max(v0, v1) * 0.14) + 15} text-anchor="middle" style={Tm}>= displacement</text>
          <text x={sx(t1 * 0.42) - 6} y={sy(v0 + a * t1 * 0.42) - 10} text-anchor="end" style={{ ...T, fill: 'var(--accent)' }}>slope = a = {a} m/s²</text>
        </g>
      )}
    </Plot>
  );
}

/** Free-body diagram of a crate pulled by a rope at angle θ on a level floor. */
export function FbdCrate({ angle = 30, labels = true }: { angle?: number; labels?: boolean }) {
  const cx = 200, cy = 140, th = (angle * Math.PI) / 180;
  return (
    <svg viewBox="0 0 420 290" width={420} height={290} role="img" aria-label={`Free-body diagram of a crate on a level floor pulled by a rope at ${angle} degrees above horizontal. Forces: the pull along the rope, the weight straight down, the normal force straight up from the floor, and friction horizontally opposing the motion.`}>
      <line x1={40} x2={380} y1={190} y2={190} style={{ ...S, stroke: 'var(--muted)' }} />
      {Array.from({ length: 17 }, (_, i) => <line key={i} x1={40 + i * 20} y1={190} x2={30 + i * 20} y2={200} style={{ stroke: 'var(--muted)', strokeWidth: 1 }} />)}
      <rect x={cx - 50} y={cy - 50} width={100} height={100} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <circle cx={cx} cy={cy} r={4} style={{ fill: 'var(--ink)' }} />
      <Arrow x1={cx} y1={cy} x2={cx + 130 * Math.cos(th)} y2={cy - 130 * Math.sin(th)} color="var(--accent)" w={3} />
      <Arrow x1={cx} y1={cy} x2={cx} y2={cy + 110} color="var(--hs)" w={3} />
      <Arrow x1={cx} y1={cy} x2={cx} y2={cy - 85} color="var(--col)" w={3} />
      <Arrow x1={cx} y1={cy} x2={cx - 80} y2={cy} color="var(--el)" w={3} />
      {labels && <>
        <text x={cx + 130 * Math.cos(th) + 6} y={cy - 130 * Math.sin(th)} style={{ ...T, fill: 'var(--accent)', fontWeight: 700 }}>pull F (rope)</text>
        <text x={cx + 8} y={cy + 105} style={{ ...T, fill: 'var(--hs)', fontWeight: 700 }}>weight W = mg</text>
        <text x={cx + 8} y={cy - 78} style={{ ...T, fill: 'var(--col)', fontWeight: 700 }}>normal force N</text>
        <text x={cx - 84} y={cy - 8} text-anchor="end" style={{ ...T, fill: 'var(--el)', fontWeight: 700 }}>friction f</text>
        <path d={`M${cx + 40},${cy} A40,40 0 0,0 ${cx + 40 * Math.cos(th)},${cy - 40 * Math.sin(th)}`} style={{ ...S, strokeWidth: 1.5 }} />
        <text x={cx + 46} y={cy - 6} style={T}>{angle}°</text>
        <text x={40} y={280} style={Tm}>all arrows start at the object’s centre; lengths are only schematic here</text>
      </>}
    </svg>
  );
}

/** Energy transfer bar: input energy split into useful and wasted. */
export function EnergyTransfer({ input = 1000, useful = 850, what = 'electric kettle', usefulLabel = 'heating the water', wasteLabel = 'heating the kettle body and the air' }: { input?: number; useful?: number; what?: string; usefulLabel?: string; wasteLabel?: string }) {
  const W = 560, bw = 440, l = 60, u = (useful / input) * bw;
  return (
    <svg viewBox={`0 0 ${W} 180`} width={W} height={180} role="img" aria-label={`Energy transfer for an ${what}: ${input} J of electrical energy in; ${useful} J useful (${usefulLabel}); ${input - useful} J dissipated (${wasteLabel}). Efficiency ${((useful / input) * 100).toFixed(0)} percent.`}>
      <text x={l} y={24} style={{ ...T, fontWeight: 700 }}>{what}: {input} J of electrical energy in</text>
      <rect x={l} y={36} width={bw} height={30} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)' }} />
      <rect x={l} y={36} width={u} height={30} style={{ fill: 'var(--accent)', fillOpacity: 0.55 }} />
      {Array.from({ length: Math.floor((bw - u) / 8) }, (_, i) => <line key={i} x1={l + u + i * 8} y1={66} x2={l + u + i * 8 + 8} y2={36} style={{ stroke: 'var(--el)', strokeWidth: 1.2 }} />)}
      <text x={l + u / 2} y={88} text-anchor="middle" style={T}>useful: {useful} J</text>
      <text x={l + u / 2} y={104} text-anchor="middle" style={Tm}>{usefulLabel}</text>
      <text x={l + u + (bw - u) / 2} y={88} text-anchor="middle" style={T}>{input - useful} J</text>
      <text x={l + u + (bw - u) / 2} y={104} text-anchor="middle" style={Tm}>dissipated</text>
      <text x={l} y={135} style={T}>efficiency = useful ÷ input = {useful}/{input} = {((useful / input) * 100).toFixed(0)} %</text>
      <text x={l} y={154} style={Tm}>dissipated energy: {wasteLabel}.</text>
      <text x={l} y={168} style={Tm}>Energy is conserved; it is the useful share that is less than 100 %.</text>
    </svg>
  );
}

/** I–V characteristic: ohmic resistor vs filament lamp (illustrative). */
export function IvCurves({ R = 40 }: { R?: number }) {
  return (
    <Plot title={`Current–voltage graphs: a ${R} ohm resistor gives a straight line through the origin; a filament lamp (illustrative model) gives a curve that bends over as it heats.`}
      x={{ min: 0, max: 12, label: 'voltage V (V)' }} y={{ min: 0, max: 0.32, label: 'current I (A)' }}
      series={[{ points: sample((v) => v / R, 0, 12, 2) }, { points: sample((v) => lampCurrent(v), 0, 12, 60), color: 'var(--el)', dash: '7 4' }]}
      legend={[{ label: `resistor, R = ${R} Ω (ohmic)`, color: 'var(--accent)' }, { label: 'filament lamp (non-ohmic, illustrative)', color: 'var(--el)', dash: '7 4' }]} />
  );
}

/** Stacked x(t), v(t), a(t) for constant acceleration, aligned in time. */
export function KinematicsStack({ x0 = 0, v0 = 0, a = 2, tmax = 4 }: { x0?: number; v0?: number; a?: number; tmax?: number }) {
  const xs = (t: number) => x0 + v0 * t + 0.5 * a * t * t, vs = (t: number) => v0 + a * t;
  const xsamp = sample(xs, 0, tmax, 100).map((p) => p[1]);
  const xlo = Math.min(0, ...xsamp), xm = Math.max(...xsamp) * 1.1 + 1, vm = Math.max(Math.abs(vs(0)), Math.abs(vs(tmax))) * 1.2 + 1;
  return (
    <svg viewBox="0 0 520 660" width={520} height={660} role="img" aria-label={`Three aligned graphs for constant acceleration ${a} m/s² starting from x0 = ${x0} m and v0 = ${v0} m/s: position is a parabola, velocity a straight line of slope ${a}, acceleration a horizontal line at ${a}.`}>
      <g><Plot width={520} height={220} title="position x(t)" x={{ min: 0, max: tmax, label: 'time t (s)' }} y={{ min: xlo, max: xm, label: 'x (m)' }} series={[{ points: sample(xs, 0, tmax) }]} /></g>
      <g transform="translate(0,220)"><Plot width={520} height={220} title="velocity v(t) = dx/dt" x={{ min: 0, max: tmax, label: 'time t (s)' }} y={{ min: Math.min(0, -vm), max: vm, label: 'v (m/s)' }} series={[{ points: sample(vs, 0, tmax, 2), color: 'var(--hs)' }]} /></g>
      <g transform="translate(0,440)"><Plot width={520} height={220} title="acceleration a(t) = dv/dt" x={{ min: 0, max: tmax, label: 'time t (s)' }} y={{ min: Math.min(0, a * 1.5), max: Math.max(a * 1.5, 1), label: 'a (m/s²)' }} series={[{ points: [[0, a], [tmax, a]], color: 'var(--el)' }]} /></g>
    </svg>
  );
}

/** Force–extension graph of a spring with shaded work area between x1 and x2. */
export function SpringWork({ k = 200, x1 = 0, x2 = 0.1 }: { k?: number; x1?: number; x2?: number }) {
  const W = 0.5 * k * (x2 * x2 - x1 * x1);
  return (
    <Plot title={`Force needed to stretch a spring, F = kx with k = ${k} N/m. The shaded area from x = ${x1} m to ${x2} m is the work done, ${W.toFixed(2)} J.`}
      x={{ min: 0, max: x2 * 1.4, label: 'extension x (m)' }} y={{ min: 0, max: k * x2 * 1.4, label: 'applied force F (N)' }}
      areas={[{ points: [[x1, 0], [x1, k * x1], [x2, k * x2], [x2, 0]], opacity: 0.28 }]} series={[{ points: sample((x) => k * x, 0, x2 * 1.4, 2) }]}
      markers={[{ x: x2, y: k * x2, label: `${(k * x2).toFixed(0)} N`, anchor: 'end', dy: -10 }]}>
      {(sx, sy) => <text x={sx((x1 + x2) * 0.62)} y={sy(k * x2 * 0.2)} text-anchor="middle" style={{ ...T, fontWeight: 700 }}>W = area = {W.toFixed(2)} J</text>}
    </Plot>
  );
}

/**
 * Conceptual diagram of one final circuit with protective devices in a TN-type
 * system with separate PE. Not a wiring diagram; no installation details.
 */
export function ProtectionDiagram({ fault = 'none' as 'none' | 'l-case', peBroken = false }: { fault?: 'none' | 'l-case'; peBroken?: boolean }) {
  const red = 'var(--bad)';
  const faultPath = fault === 'l-case';
  return (
    <svg viewBox="0 0 640 330" width={640} height={330} role="img" aria-label={`Conceptual protective arrangement: the supply feeds line (L) and neutral (N) conductors through a circuit-breaker (MCB) on the line and a residual-current device (RCD) on both line and neutral, to an appliance with a metal case. The case is connected by the protective conductor (PE) to the main earthing terminal and earth.${faultPath ? ' A fault connects the line conductor to the case; fault current returns through the PE conductor (highlighted).' : ''}${peBroken ? ' The PE conductor is broken.' : ''}`}>
      <rect x={10} y={40} width={80} height={170} rx={6} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)' }} />
      <text x={50} y={30} text-anchor="middle" style={{ ...T, fontWeight: 700 }}>supply</text>
      <text x={50} y={128} text-anchor="middle" style={Tm}>230 V</text><text x={50} y={142} text-anchor="middle" style={Tm}>50 Hz</text>
      {/* conductors */}
      <line x1={90} y1={70} x2={470} y2={70} style={{ ...S, stroke: faultPath ? red : 'var(--ink)', strokeWidth: faultPath ? 3 : 2 }} />
      <line x1={90} y1={130} x2={470} y2={130} style={S} />
      <line x1={90} y1={200} x2={peBroken ? 400 : 560} y2={200} style={{ ...S, stroke: faultPath && !peBroken ? red : 'var(--ok)', strokeWidth: faultPath && !peBroken ? 3 : 2, strokeDasharray: '10 4' }} />
      {peBroken && <><line x1={420} y1={200} x2={560} y2={200} style={{ ...S, stroke: 'var(--ok)', strokeDasharray: '10 4' }} /><text x={410} y={192} text-anchor="middle" style={{ ...T, fill: red, fontWeight: 700 }}>✕ break</text></>}
      <text x={98} y={64} style={T}>L (line)</text><text x={98} y={124} style={T}>N (neutral)</text><text x={98} y={194} style={T}>PE (protective conductor)</text>
      {/* MCB */}
      <rect x={180} y={55} width={54} height={30} rx={4} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <text x={207} y={75} text-anchor="middle" style={{ ...T, fontWeight: 700 }}>MCB</text>
      <text x={207} y={46} text-anchor="middle" style={Tm}>overcurrent</text>
      {/* RCD */}
      <rect x={290} y={50} width={70} height={95} rx={4} style={{ fill: 'var(--surface)', stroke: 'var(--ink)', strokeWidth: 2 }} />
      <text x={325} y={102} text-anchor="middle" style={{ ...T, fontWeight: 700 }}>RCD</text>
      <text x={325} y={118} text-anchor="middle" style={Tm}>compares</text><text x={325} y={131} text-anchor="middle" style={Tm}>L and N</text>
      <text x={325} y={42} text-anchor="middle" style={Tm}>residual current</text>
      {/* appliance */}
      <rect x={470} y={45} width={150} height={115} rx={6} style={{ fill: 'var(--surface-2)', stroke: 'var(--ink)', strokeWidth: 3 }} />
      <text x={545} y={36} text-anchor="middle" style={{ ...T, fontWeight: 700 }}>Class I appliance</text>
      <text x={478} y={152} style={Tm}>metal case</text>
      <rect x={500} y={85} width={60} height={20} style={{ fill: 'var(--surface)', stroke: 'var(--ink)' }} />
      <text x={530} y={99} text-anchor="middle" style={Tm}>heater</text>
      <line x1={470} y1={70} x2={500} y2={95} style={S} /><line x1={470} y1={130} x2={500} y2={95} style={S} />
      {faultPath && <><line x1={480} y1={70} x2={560} y2={160} style={{ stroke: red, strokeWidth: 3 }} /><text x={575} y={130} style={{ ...T, fill: red, fontWeight: 700 }}>fault</text></>}
      <line x1={560} y1={160} x2={560} y2={200} style={{ ...S, stroke: faultPath && !peBroken ? red : 'var(--ok)', strokeDasharray: '10 4' }} />
      {/* earth */}
      <line x1={50} y1={210} x2={50} y2={260} style={{ ...S, stroke: 'var(--ok)' }} />
      <line x1={30} y1={260} x2={70} y2={260} style={{ ...S, stroke: 'var(--ok)' }} /><line x1={36} y1={268} x2={64} y2={268} style={{ ...S, stroke: 'var(--ok)' }} /><line x1={42} y1={276} x2={58} y2={276} style={{ ...S, stroke: 'var(--ok)' }} />
      <text x={78} y={268} style={Tm}>main earthing terminal and earth</text>
      <text x={10} y={300} style={Tm}>Conceptual only — not a wiring diagram. Real arrangements depend on the earthing</text>
      <text x={10} y={314} style={Tm}>system (TN-C-S, TT …) and on Bulgarian rules. PE drawn dashed green (real PE is green-and-yellow).</text>
    </svg>
  );
}
