/**
 * Inductance, transformers and transmission (idealised models).
 *  - RL switching: ideal DC source, constant L and R, ideal switch.
 *  - Transformer: ideal (no losses, no magnetising current) unless stated.
 *  - Transmission: one-way line resistance per conductor is not separated;
 *    `R` is the total resistance in the current path, single-phase equivalent.
 */
import { MU0 } from './magnetism';

/** Inductance of a long solenoid: L = μ_r μ₀ N² A / ℓ (H). */
export function solenoidInductance(N: number, areaM2: number, lengthM: number, muR = 1): number {
  if (!(lengthM > 0)) throw new RangeError('length must be positive');
  return (muR * MU0 * N * N * areaM2) / lengthM;
}

/** Magnitude of the self-induced emf for a current change ΔI in Δt: |ε| = L ΔI/Δt. */
export function selfInducedEmf(L: number, dI: number, dt: number): number {
  if (!(dt > 0)) throw new RangeError('dt must be positive');
  return (L * Math.abs(dI)) / dt;
}

/** Energy stored in an inductor: W = ½ L I² (J). */
export const inductorEnergy = (L: number, I: number) => 0.5 * L * I * I;

/** Time constant τ = L/R (s). */
export function timeConstant(L: number, R: number): number {
  if (!(R > 0)) throw new RangeError('R must be positive');
  return L / R;
}

/** Switch-on: I(t) = (V/R)(1 − e^(−t/τ)). */
export const rlRise = (V: number, R: number, L: number, t: number) => (V / R) * (1 - Math.exp(-t / timeConstant(L, R)));

/** Decay through a resistance path (e.g. a freewheel diode, ignoring its forward voltage): I(t) = I₀ e^(−t/τ). */
export const rlDecay = (I0: number, R: number, L: number, t: number) => I0 * Math.exp(-t / timeConstant(L, R));

// ---------------------------------------------------------------- transformers

/** Ideal transformer: V_s = V_p N_s/N_p; with a resistive load R on the secondary, I_s = V_s/R and I_p = I_s N_s/N_p. */
export function idealTransformer(Vp: number, Np: number, Ns: number, Rload?: number) {
  if (!(Np > 0) || !(Ns > 0)) throw new RangeError('turns must be positive');
  const Vs = (Vp * Ns) / Np;
  if (Rload === undefined) return { Vs, Is: 0, Ip: 0, S: 0 };
  const Is = Vs / Rload, Ip = (Is * Ns) / Np;
  return { Vs, Is, Ip, S: Vs * Is };
}

/** Rated secondary current of a transformer of rating S (VA) at secondary voltage Vs. */
export const ratedCurrent = (S: number, V: number) => S / V;

/** Transformer efficiency at a load fraction x of rated output with fixed iron loss and full-load copper loss (W). */
export function transformerEfficiency(Prated: number, x: number, Piron: number, PcuFull: number) {
  const out = x * Prated, loss = Piron + x * x * PcuFull;
  return { out, loss, eta: out / (out + loss) };
}

/** Power P delivered at voltage V through a path of resistance R: current, I²R loss and its fraction of P. */
export function transmissionLoss(P: number, V: number, R: number) {
  const I = P / V, loss = I * I * R;
  return { I, loss, fraction: loss / P, drop: I * R };
}

// ---------------------------------------------------------------- generation

/** Capacity factor: energy actually produced ÷ (rated power × hours in the period). */
export const capacityFactor = (energyMWh: number, ratedMW: number, hours = 8760) => energyMWh / (ratedMW * hours);
