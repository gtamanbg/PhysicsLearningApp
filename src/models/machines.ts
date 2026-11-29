/**
 * Electrical machines (idealised): rotating-coil generator, DC motor with
 * back-emf, three-phase rotating field and induction-motor slip, nameplate
 * arithmetic. Speeds in rpm (revolutions per minute).
 */

const rad = (rpm: number) => (2 * Math.PI * rpm) / 60;

/** Peak emf of a coil of N turns and area A (m²) rotating at n rpm in a uniform field B: ε₀ = NBAω. */
export const generatorPeakEmf = (N: number, B: number, A: number, rpm: number) => N * B * A * rad(rpm);

/** Frequency of a synchronous generator with p pole PAIRS turning at n rpm: f = p n / 60. */
export const generatorFrequency = (polePairs: number, rpm: number) => (polePairs * rpm) / 60;

/** Synchronous speed (rpm) of the rotating field for supply frequency f and p pole pairs: n_s = 60 f / p. */
export function synchronousSpeed(f: number, polePairs: number): number {
  if (!(polePairs >= 1)) throw new RangeError('at least one pole pair');
  return (60 * f) / polePairs;
}

/** Slip s = (n_s − n)/n_s (fraction). */
export const slip = (ns: number, n: number) => (ns - n) / ns;

/** Rotor speed for a given slip. */
export const rotorSpeed = (ns: number, s: number) => ns * (1 - s);

/** DC motor armature current: I = (V − E_b)/R_a; at standstill E_b = 0. */
export function dcMotorCurrent(V: number, Eb: number, Ra: number): number {
  if (!(Ra > 0)) throw new RangeError('Ra must be positive');
  return (V - Eb) / Ra;
}

/** Line current of a three-phase motor from its shaft output: I = P_out / (√3 V_L cos φ η). */
export const motorLineCurrent = (Pout: number, VL: number, pf: number, eta: number) => Pout / (Math.sqrt(3) * VL * pf * eta);

/** Shaft torque from output power and speed: T = P / ω = 60 P / (2π n). */
export const shaftTorque = (P: number, rpm: number) => P / rad(rpm);

/**
 * Field of three stator windings 120° apart carrying balanced currents, at
 * electrical angle θ = ωt (degrees). Each winding’s field lies along its own
 * axis (0°, 120°, 240°) with strength proportional to its instantaneous
 * current; the resultant has constant magnitude 1.5 × (one winding’s peak)
 * and points at angle θ — a field rotating at synchronous speed.
 */
export function rotatingField(thetaDeg: number, reverse = false) {
  const th = (thetaDeg * Math.PI) / 180;
  const axes = [0, 120, 240];
  const shifts = reverse ? [0, 240, 120] : [0, 120, 240]; // swapping two phases reverses the sequence
  const parts = axes.map((ax, k) => {
    const i = Math.cos(th - (shifts[k] * Math.PI) / 180); // instantaneous current (per unit)
    const a = (ax * Math.PI) / 180;
    return { axisDeg: ax, current: i, x: i * Math.cos(a), y: i * Math.sin(a) };
  });
  const x = parts.reduce((s, p) => s + p.x, 0), y = parts.reduce((s, p) => s + p.y, 0);
  return { parts, x, y, magnitude: Math.hypot(x, y), angleDeg: (Math.atan2(y, x) * 180) / Math.PI };
}
