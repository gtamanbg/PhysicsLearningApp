/* College figures: concave-mirror ray diagram, refracting telescope, double-slit geometry, thin-film reflection, light clock, γ against speed, blackbody curves. */
import { Plot, sample } from './Plot';
import { Svg } from './circuits';
import { Arrow } from './hs2';
import { gamma, planck } from '../../models/col6';

const T = { fill: 'var(--ink)', fontSize: '12px', fontFamily: 'var(--font-ui)' } as const;
const Tm = { fill: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' } as const;
const Tb = { ...T, fontWeight: 700 } as const;
const ray = { stroke: 'var(--warn)', strokeWidth: 1.5, fill: 'none' } as const;

/** Concave mirror, f = 10 cm, object at 30 cm: real inverted image at 15 cm. */
export function ConcaveMirror() {
  const k = 12, mx = 500, ay = 130, h = 50;
  const ox = mx - 30 * k, Fx = mx - 10 * k, Cx = mx - 20 * k, ix = mx - 15 * k;
  return (
    <Svg w={560} h={250} label="Ray diagram for a concave mirror of focal length 10 cm (radius 20 cm) with an object 30 cm away. A ray parallel to the axis reflects through the focal point F; a ray through F reflects parallel to the axis. They cross 15 cm from the mirror, forming a real, inverted image half the size of the object, between F and the centre of curvature C.">
      <line x1={20} y1={ay} x2={mx + 10} y2={ay} style={{ stroke: 'var(--muted)' }} />
      <path d={`M${mx - 12},${ay - 100} Q${mx + 12},${ay} ${mx - 12},${ay + 100}`} style={{ fill: 'none', stroke: 'var(--accent)', strokeWidth: 3 }} />
      {[[Fx, 'F'], [Cx, 'C']].map(([x, l]) => <g key={l as string}><circle cx={x as number} cy={ay} r={3} style={{ fill: 'var(--ink)' }} /><text x={x as number} y={ay + 16} text-anchor="middle" style={T}>{l}</text></g>)}
      <Arrow x1={ox} y1={ay} x2={ox} y2={ay - h} c="var(--ink)" w={3} /><text x={ox} y={ay + 16} text-anchor="middle" style={T}>object</text>
      <polyline points={`${ox},${ay - h} ${mx},${ay - h} ${ix - 60},${ay + h / 2 + (60 * h) / (mx - Fx)}`} style={ray} />
      <polyline points={`${ox},${ay - h} ${mx},${ay + h / 2} ${ix - 60},${ay + h / 2}`} style={ray} />
      <Arrow x1={ix} y1={ay} x2={ix} y2={ay + h / 2} c="var(--el)" w={3} /><text x={ix} y={ay + h / 2 + 18} text-anchor="middle" style={T}>image</text>
      <text x={20} y={22} style={Tb}>concave mirror: f = R/2 = 10 cm</text>
      <text x={20} y={42} style={T}>d_o = 30 cm → d_i = 15 cm, m = −0.5</text>
    </Svg>
  );
}

/** Refracting telescope: objective and eyepiece share a focal point. */
export function Telescope() {
  const ay = 130, ox = 80, fo = 300, fe = 60, ex = ox + fo + fe, ix = ox + fo, yi = ay + 30;
  const ys = [ay - 40, ay, ay + 40];
  return (
    <Svg w={600} h={250} label="Refracting telescope: parallel rays from a distant star enter the long-focus objective at a small angle and converge to an intermediate image at its focal point, which is also the focal point of the short-focus eyepiece. The rays leave the eyepiece parallel again but at a larger angle. Angular magnification M = −f_o/f_e, here −5.">
      <line x1={10} y1={ay} x2={590} y2={ay} style={{ stroke: 'var(--muted)' }} />
      {[[ox, 90], [ex, 60]].map(([x, s]) => <path key={x} d={`M${x},${ay - s} Q${x + 12},${ay} ${x},${ay + s} Q${x - 12},${ay} ${x},${ay - s}`} style={{ fill: 'var(--accent-weak)', stroke: 'var(--accent)', strokeWidth: 2 }} />)}
      {ys.map((y0) => {
        const ye = yi + ((yi - y0) * fe) / fo;
        return <polyline key={y0} points={`${ox - 70},${y0 - 7} ${ox},${y0} ${ex},${ye} ${ex + 100},${ye - 50}`} style={ray} />;
      })}
      <line x1={ix} y1={ay} x2={ix} y2={yi} style={{ stroke: 'var(--el)', strokeWidth: 3 }} />
      <text x={ix - 4} y={yi + 18} text-anchor="middle" style={Tm}>intermediate image</text>
      <text x={ox} y={ay + 112} text-anchor="middle" style={T}>objective, f_o</text>
      <text x={ex} y={ay + 82} text-anchor="middle" style={T}>eyepiece, f_e</text>
      <text x={20} y={22} style={Tb}>M = −f_o / f_e</text>
      <text x={20} y={40} style={Tm}>tube length f_o + f_e</text>
    </Svg>
  );
}

/** Double slit: path difference d sin θ. */
export function DoubleSlitGeometry() {
  const sx = 140, y1 = 100, y2 = 160, th = 0.35, L = 330;
  const tx = sx + L, ty = 130 - L * Math.tan(th);
  return (
    <Svg w={560} h={260} label="Two slits a distance d apart send light to a distant point on a screen at angle θ. The ray from the lower slit travels further by d sin θ, shown as the short side of a small right-angled triangle at the slits. Bright fringes where d sin θ = mλ, dark where it is (m + ½)λ.">
      <line x1={sx} y1={20} x2={sx} y2={y1 - 6} style={{ stroke: 'var(--ink)', strokeWidth: 4 }} />
      <line x1={sx} y1={y1 + 6} x2={sx} y2={y2 - 6} style={{ stroke: 'var(--ink)', strokeWidth: 4 }} />
      <line x1={sx} y1={y2 + 6} x2={sx} y2={240} style={{ stroke: 'var(--ink)', strokeWidth: 4 }} />
      {[0, 1, 2].map((i) => <line key={i} x1={30} y1={60 + i * 70} x2={sx - 10} y2={60 + i * 70} style={{ stroke: 'var(--muted)' }} />)}
      <text x={30} y={48} style={Tm}>plane wave, λ</text>
      <line x1={sx} y1={y1} x2={tx} y2={ty} style={ray} /><line x1={sx} y1={y2} x2={tx} y2={ty + 60} style={ray} />
      <line x1={sx} y1={130} x2={sx + 300} y2={130} style={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }} />
      <line x1={sx} y1={y1} x2={sx + 60 * Math.sin(th) * Math.cos(th)} y2={y2 - 60 * Math.sin(th) * Math.sin(th)} style={{ stroke: 'var(--el)', strokeWidth: 2 }} />
      <text x={sx - 10} y={134} text-anchor="end" style={Tb}>d</text>
      <text x={sx + 30} y={y2 + 22} style={T}>path difference d sin θ</text>
      <text x={sx + 110} y={124} style={T}>θ</text>
      <text x={380} y={40} style={Tb}>bright: d sin θ = mλ</text>
      <text x={380} y={60} style={T}>dark: d sin θ = (m + ½)λ</text>
      <text x={380} y={80} style={Tm}>fringe spacing ≈ λL/d</text>
    </Svg>
  );
}

/** Thin-film interference. */
export function ThinFilm() {
  return (
    <Svg w={560} h={230} label="Light falls almost perpendicularly on a thin film of thickness t and refractive index n. Part reflects from the top surface and part from the bottom; the second travels an extra distance 2t inside the film (optical path 2nt). A reflection from a medium of higher refractive index adds a half-wavelength phase shift. For an anti-reflection coating with both reflections shifted, destructive interference needs 2nt = λ/2, so t = λ/(4n).">
      <rect x={40} y={90} width={480} height={50} style={{ fill: 'var(--accent-weak)', stroke: 'var(--accent)' }} />
      <rect x={40} y={140} width={480} height={70} style={{ fill: 'var(--line)', opacity: 0.6 }} />
      <text x={50} y={80} style={T}>air, n = 1.00</text><text x={50} y={120} style={Tb}>film, n = 1.38, thickness t</text><text x={50} y={200} style={T}>glass, n = 1.50</text>
      <polyline points="220,20 250,90 270,140 290,90 320,20" style={ray} />
      <line x1={250} y1={90} x2={280} y2={20} style={ray} />
      <text x={330} y={34} style={T}>two reflected rays interfere</text>
      <text x={330} y={52} style={Tm}>extra optical path ≈ 2nt</text>
      <text x={330} y={70} style={Tm}>both reflections shifted by ½λ</text>
    </Svg>
  );
}

/** A light clock at rest and moving. */
export function LightClock() {
  return (
    <Svg w={580} h={240} label="Left: a light clock at rest — a pulse bounces straight up and down between mirrors a distance L apart, one tick taking Δt₀ = 2L/c. Right: the same clock moving sideways at speed v, seen from the ground: the pulse follows a longer zigzag path, but still at speed c, so each tick takes longer, Δt = γΔt₀ with γ = 1/√(1 − v²/c²).">
      <line x1={60} y1={40} x2={120} y2={40} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} /><line x1={60} y1={190} x2={120} y2={190} style={{ stroke: 'var(--ink)', strokeWidth: 3 }} />
      <Arrow x1={85} y1={186} x2={85} y2={46} c="var(--warn)" /><Arrow x1={95} y1={44} x2={95} y2={184} c="var(--warn)" />
      <text x={130} y={118} style={T}>L</text><text x={40} y={222} style={T}>at rest: Δt₀ = 2L/c</text>
      {[0, 1, 2].map((i) => <g key={i}><line x1={240 + i * 150} y1={40} x2={300 + i * 150} y2={40} style={{ stroke: 'var(--ink)', strokeWidth: 3, opacity: 0.35 + 0.3 * i }} /><line x1={240 + i * 150} y1={190} x2={300 + i * 150} y2={190} style={{ stroke: 'var(--ink)', strokeWidth: 3, opacity: 0.35 + 0.3 * i }} /></g>)}
      <polyline points="270,190 345,40 420,190" style={ray} />
      <line x1={270} y1={190} x2={345} y2={190} style={{ stroke: 'var(--el)', strokeDasharray: '4 3' }} /><line x1={345} y1={190} x2={345} y2={40} style={{ stroke: 'var(--el)', strokeDasharray: '4 3' }} />
      <text x={286} y={206} style={T}>vΔt/2</text><text x={352} y={120} style={T}>L</text><text x={270} y={106} style={T}>cΔt/2</text>
      <Arrow x1={470} y1={115} x2={540} y2={115} c="var(--accent)" w={3} /><text x={490} y={106} style={Tb}>v</text>
      <text x={240} y={222} style={T}>moving: (cΔt/2)² = L² + (vΔt/2)² ⇒ Δt = γΔt₀</text>
    </Svg>
  );
}

/** Lorentz factor against speed. */
export function GammaPlot() {
  return (
    <Plot title="The Lorentz factor γ = 1/√(1 − v²/c²) against speed. It stays within 1 % of 1 up to about 0.14c — which is why Newtonian mechanics works so well for everyday speeds — reaches 1.25 at 0.6c, and grows without limit as v approaches c."
      x={{ min: 0, max: 1, label: 'speed v/c' }} y={{ min: 0, max: 8, label: 'γ' }}
      series={[{ points: sample(gamma, 0, 0.992, 300), width: 2.5 }]}
      hlines={[{ y: 1, dash: '3 4' }]}
      markers={[{ x: 0.6, y: 1.25, label: '0.6c: γ = 1.25', dy: -10, anchor: 'end' }, { x: 0.8, y: 1.667, label: '0.8c: 1.67', dy: -10, anchor: 'end' }, { x: 0.99, y: 7.09, label: '0.99c: 7.09', anchor: 'end', dy: 4 }]} />
  );
}

/** Planck curves at three temperatures. */
export function BlackbodyCurves() {
  const Ts = [3000, 4500, 5800], cols = ['var(--warn)', 'var(--muted)', 'var(--accent)'];
  const peak = planck(2.898e-3 / 5800, 5800);
  return (
    <Plot title="Blackbody spectra at 3000 K (an incandescent filament), 4500 K and 5800 K (the Sun’s surface), relative to the 5800 K peak. Hotter bodies radiate more at every wavelength and their peak moves to shorter wavelengths (Wien’s law λ_max = b/T). The visible band, 380–750 nm, is marked."
      x={{ min: 100, max: 2500, label: 'wavelength (nm)' }} y={{ min: 0, max: 1.1, label: 'spectral radiance (relative)' }}
      series={Ts.map((T0, i) => ({ points: sample((nm) => planck(nm * 1e-9, T0) / peak, 100, 2500, 300), color: cols[i], width: 2.5 }))}
      vlines={[{ x: 380, dash: '3 4' }, { x: 750, label: 'visible band 380–750 nm', dash: '3 4' }]}
      legend={Ts.map((T0, i) => ({ label: `${T0} K`, color: cols[i] }))} />
  );
}
