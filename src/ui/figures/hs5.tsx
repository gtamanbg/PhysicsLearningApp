/* High-school figures: reflection, plane mirror, total internal reflection, lens rays, atom, energy levels, decay, spectrum. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';
import { hydrogenLevel, hydrogenLine } from '../../models/hs5';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;

/** Law of reflection at a plane mirror. */
export function ReflectionLaw() {
  const cx = 260, cy = 210, L = 170, a = (40 * Math.PI) / 180;
  return (
    <Svg w={520} h={250} label="Law of reflection: a ray strikes a mirror at 40° to the normal and leaves at 40° on the other side. Incident ray, normal and reflected ray lie in one plane.">
      <line x1={60} y1={cy} x2={460} y2={cy} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} />
      {Array.from({ length: 20 }, (_, i) => <line key={i} x1={65 + i * 20} y1={cy + 2} x2={55 + i * 20} y2={cy + 14} style={{ stroke: 'var(--muted)' }} />)}
      <line x1={cx} y1={cy} x2={cx} y2={30} style={{ stroke: 'var(--muted)', strokeDasharray: '5 4' }} /><text x={cx + 6} y={40} style={Tm}>normal</text>
      <Arrow x1={cx - L * Math.sin(a)} y1={cy - L * Math.cos(a)} x2={cx} y2={cy} c="var(--warn)" />
      <Arrow x1={cx} y1={cy} x2={cx + L * Math.sin(a)} y2={cy - L * Math.cos(a)} c="var(--warn)" />
      <text x={cx - 52} y={cy - 70} style={T}>i = 40°</text><text x={cx + 16} y={cy - 70} style={T}>r = 40°</text>
      <text x={cx - L * Math.sin(a) - 10} y={cy - L * Math.cos(a) - 8} text-anchor="middle" style={Tm}>incident ray</text>
      <text x={cx + L * Math.sin(a) + 10} y={cy - L * Math.cos(a) - 8} text-anchor="middle" style={Tm}>reflected ray</text>
      <text x={70} y={cy + 32} style={Tm}>mirror</text>
    </Svg>
  );
}

/** Image in a plane mirror: as far behind as the object is in front. */
export function PlaneMirrorImage() {
  return (
    <Svg w={560} h={240} label="A candle 120 units in front of a plane mirror forms a virtual image 120 units behind it, upright and the same size. Rays from the candle reflect into the eye; traced back (dashed) they appear to come from the image.">
      <line x1={280} y1={20} x2={280} y2={220} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} /><text x={286} y={34} style={Tm}>mirror</text>
      <rect x={154} y={140} width={12} height={60} style={{ fill: 'var(--warn)' }} /><text x={160} y={132} text-anchor="middle" style={T}>object</text>
      <rect x={394} y={140} width={12} height={60} style={{ fill: 'var(--warn)', opacity: 0.35 }} /><text x={400} y={132} text-anchor="middle" style={Tm}>virtual image</text>
      <Arrow x1={160} y1={140} x2={280} y2={110} c="var(--el)" w={2} />
      <Arrow x1={280} y1={110} x2={120} y2={70} c="var(--el)" w={2} />
      <line x1={280} y1={110} x2={400} y2={140} style={{ stroke: 'var(--el)', strokeDasharray: '4 4' }} />
      <circle cx={112} cy={68} r={8} style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: 2 }} /><text x={100} y={52} style={Tm}>eye</text>
      <line x1={160} y1={214} x2={280} y2={214} style={{ stroke: 'var(--muted)' }} /><text x={220} y={230} text-anchor="middle" style={Tm}>d</text>
      <line x1={280} y1={214} x2={400} y2={214} style={{ stroke: 'var(--muted)' }} /><text x={340} y={230} text-anchor="middle" style={Tm}>d</text>
    </Svg>
  );
}

/** Total internal reflection inside an optical fibre. */
export function FibreTir() {
  const pts: [number, number][] = [[20, 120], [90, 60], [190, 180], [290, 60], [390, 180], [490, 60], [580, 132]];
  return (
    <Svg w={620} h={240} label="An optical fibre: light enters the glass core and strikes the boundary with the cladding at more than the critical angle each time, so it is totally internally reflected and zig-zags along the fibre with very little loss.">
      <rect x={10} y={40} width={600} height={160} rx={10} style={{ fill: 'var(--accent-weak)', stroke: 'var(--ink)' }} />
      <rect x={10} y={55} width={600} height={130} style={{ fill: 'var(--surface)', opacity: 0.6 }} />
      <path d={'M' + pts.map(([x, y]) => `${x},${y}`).join(' L')} style={{ fill: 'none', stroke: 'var(--warn)', strokeWidth: 2.5 }} />
      <text x={20} y={30} style={Tm}>cladding (lower refractive index)</text>
      <text x={250} y={124} style={Tb}>core (higher refractive index)</text>
      <text x={20} y={222} style={Tm}>each reflection at more than the critical angle: total internal reflection</text>
    </Svg>
  );
}

/** Ray diagram for a converging lens with the object beyond 2f. */
export function LensRays({ f = 100, dObj = 250 }: { f?: number; dObj?: number }) {
  const cx = 320, ay = 140, h = 60;
  const di = 1 / (1 / f - 1 / dObj), hi = -h * (di / dObj);
  const ox = cx - dObj, ix = cx + di;
  return (
    <Svg w={640} h={260} label={`Converging lens of focal length ${f} units with an object ${dObj} units away. A ray parallel to the axis refracts through the far focal point; a ray through the centre goes straight on. They meet ${di.toFixed(0)} units behind the lens, forming a real, inverted, ${Math.abs(hi) < h ? 'smaller' : 'larger'} image.`}>
      <line x1={10} y1={ay} x2={630} y2={ay} style={{ stroke: 'var(--muted)' }} />
      <path d={`M${cx},${ay - 100} Q${cx + 18},${ay} ${cx},${ay + 100} Q${cx - 18},${ay} ${cx},${ay - 100}`} style={{ fill: 'var(--accent-weak)', stroke: 'var(--accent)', strokeWidth: 2 }} />
      {[-1, 1, -2, 2].map((k) => <g key={k}><circle cx={cx + k * f} cy={ay} r={3} style={{ fill: 'var(--ink)' }} /><text x={cx + k * f} y={ay + 18} text-anchor="middle" style={Tm}>{Math.abs(k) === 1 ? 'F' : '2F'}</text></g>)}
      <Arrow x1={ox} y1={ay} x2={ox} y2={ay - h} c="var(--warn)" w={3} /><text x={ox} y={ay - h - 8} text-anchor="middle" style={T}>object</text>
      <Arrow x1={ix} y1={ay} x2={ix} y2={ay - hi} c="var(--el)" w={3} /><text x={ix} y={ay - hi + 18} text-anchor="middle" style={T}>image</text>
      <line x1={ox} y1={ay - h} x2={cx} y2={ay - h} style={{ stroke: 'var(--warn)', strokeWidth: 1.5 }} />
      <line x1={cx} y1={ay - h} x2={ix} y2={ay - hi} style={{ stroke: 'var(--warn)', strokeWidth: 1.5 }} />
      <line x1={ox} y1={ay - h} x2={ix} y2={ay - hi} style={{ stroke: 'var(--warn)', strokeWidth: 1.5, strokeDasharray: '1 0' }} />
    </Svg>
  );
}

/** Nuclear model of an atom (not to scale). */
export function AtomModel() {
  return (
    <Svg w={560} h={240} label="Nuclear model of a lithium-7 atom (not to scale): a tiny nucleus of 3 protons and 4 neutrons, surrounded by 3 electrons. The nucleus is about 100 000 times smaller than the atom but holds almost all its mass.">
      <circle cx={150} cy={120} r={95} style={{ fill: 'none', stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <circle cx={150} cy={120} r={55} style={{ fill: 'none', stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      {[[-6, -5, 'p'], [6, -5, 'n'], [0, 5, 'p'], [-9, 6, 'n'], [9, 6, 'n'], [-2, -12, 'n'], [3, 14, 'p']].map(([x, y, k], i) => <circle key={i} cx={150 + (x as number)} cy={120 + (y as number)} r={6} style={{ fill: k === 'p' ? 'var(--warn)' : 'var(--muted)' }} />)}
      {[[150 + 55, 120], [150 - 95 * 0.6, 120 - 95 * 0.8], [150 - 30, 120 + 90]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} style={{ fill: 'var(--accent)' }} />)}
      <circle cx={320} cy={70} r={6} style={{ fill: 'var(--warn)' }} /><text x={334} y={74} style={T}>proton: charge +e, mass ≈ 1 u</text>
      <circle cx={320} cy={100} r={6} style={{ fill: 'var(--muted)' }} /><text x={334} y={104} style={T}>neutron: no charge, mass ≈ 1 u</text>
      <circle cx={320} cy={130} r={5} style={{ fill: 'var(--accent)' }} /><text x={334} y={134} style={T}>electron: charge −e, mass ≈ 1/1836 u</text>
      <text x={310} y={174} style={Tb}>lithium-7: ⁷₃Li</text>
      <text x={310} y={192} style={Tm}>3 protons, 4 neutrons, 3 electrons (not to scale)</text>
    </Svg>
  );
}

/** Hydrogen energy levels with the visible (Balmer) transitions. */
export function EnergyLevels() {
  const y = (E: number) => 30 + Math.sqrt(-E / 13.6) * 200; // compressed scale so the upper levels stay readable
  const lines = [3, 4, 5, 6].map((n) => ({ n, nm: hydrogenLine(n, 2) * 1e9 }));
  const col: Record<number, string> = { 3: '#d63b2f', 4: '#2fa6b3', 5: '#3a5bd6', 6: '#6b3ad6' };
  return (
    <Svg w={600} h={260} label={'Hydrogen energy levels (Bohr model): n = 1 at −13.6 eV, n = 2 at −3.40 eV, n = 3 at −1.51 eV, n = 4 at −0.85 eV, up to 0 eV (ionisation). Transitions down to n = 2 emit visible light: ' + lines.map((l) => `from n = ${l.n}, ${l.nm.toFixed(0)} nm`).join('; ') + '.'}>
      {[1, 2, 3, 4, 5, 6].map((n) => <g key={n}><line x1={60} y1={y(hydrogenLevel(n))} x2={330} y2={y(hydrogenLevel(n))} style={{ stroke: 'var(--ink)', strokeWidth: n < 4 ? 2 : 1 }} />{n < 6 && <text x={340} y={y(hydrogenLevel(n)) + 4} style={Tm}>n = {n}: {hydrogenLevel(n).toFixed(2)} eV</text>}</g>)}
      <line x1={60} y1={30} x2={330} y2={30} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} /><text x={340} y={26} style={Tm}>0 eV (ionised)</text>
      {lines.map((l, i) => <Arrow key={l.n} x1={110 + i * 50} y1={y(hydrogenLevel(l.n))} x2={110 + i * 50} y2={y(hydrogenLevel(2))} c={col[l.n]} />)}
      {lines.map((l, i) => <text key={l.n} x={110 + i * 50} y={y(hydrogenLevel(2)) + 16} text-anchor="middle" style={Tm}>{l.nm.toFixed(0)} nm</text>)}
      <text x={340} y={175} style={T}>downward jumps to n = 2</text><text x={340} y={191} style={T}>emit visible light</text><text x={340} y={250} style={Tm}>spacing compressed, not to scale</text>
    </Svg>
  );
}

/** Decay curve with half-lives marked. */
export function DecayCurve({ T = 8 }: { T?: number }) {
  return (
    <Plot title={`Radioactive decay with a half-life of ${T} days: after each half-life half of the remaining nuclei have decayed — 100 %, 50 %, 25 %, 12.5 %, 6.25 %.`}
      x={{ min: 0, max: 5 * T, label: 'time (days)' }} y={{ min: 0, max: 105, label: 'undecayed nuclei (%)' }}
      series={[{ points: sample((t) => 100 * Math.pow(0.5, t / T), 0, 5 * T, 200), width: 2.5 }]}
      markers={[1, 2, 3, 4].map((k) => ({ x: k * T, y: 100 / Math.pow(2, k), label: `${100 / Math.pow(2, k)} %`, anchor: 'start' as const, dy: -8 }))}
      vlines={[1, 2, 3].map((k) => ({ x: k * T, dash: '2 4' }))} />
  );
}

/** The electromagnetic spectrum. */
export function EmSpectrum() {
  const bands: [string, string][] = [['radio', '> 1 mm'], ['microwave', '1 mm – 1 m'], ['infrared', '700 nm – 1 mm'], ['visible', '400–700 nm'], ['ultraviolet', '10–400 nm'], ['X-rays', '0.01–10 nm'], ['gamma', '< 0.01 nm']];
  return (
    <Svg w={680} h={150} label="The electromagnetic spectrum, from long to short wavelength: radio, microwave, infrared, visible (400–700 nm), ultraviolet, X-rays, gamma rays. Shorter wavelength means higher frequency and higher photon energy. All travel at 3.0 × 10⁸ m/s in a vacuum.">
      {bands.map(([n, r], i) => <g key={n}>
        <rect x={10 + i * 94} y={30} width={90} height={40} style={{ fill: i === 3 ? 'url(#vis)' : 'var(--accent-weak)', stroke: 'var(--ink)' }} />
        <text x={55 + i * 94} y={55} text-anchor="middle" style={Tb}>{n}</text>
        <text x={55 + i * 94} y={88} text-anchor="middle" style={Tm}>{r}</text>
      </g>)}
      <defs><linearGradient id="vis"><stop offset="0" stop-color="#d63b2f" /><stop offset="0.5" stop-color="#3fb34a" /><stop offset="1" stop-color="#6b3ad6" /></linearGradient></defs>
      <Arrow x1={20} y1={120} x2={660} y2={120} c="var(--ink)" w={1.5} />
      <text x={20} y={140} style={Tm}>longer wavelength, lower frequency, lower photon energy</text>
      <text x={660} y={140} text-anchor="end" style={Tm}>higher frequency and energy</text>
    </Svg>
  );
}
