/**
 * Earthing systems (TN-S, TN-C-S, TN-C, TT) and what happens in two faults:
 * a line-to-exposed-metal fault, and a break of the neutral / PEN conductor
 * while a load is switched on. All impedances are ILLUSTRATIVE round numbers
 * chosen to show the physics, not design values; real values come from
 * measurement and the rules taught in your course.
 */
import { mcbResponse, rcdResponse } from './protection';

export type EarthingSystem = 'TN-S' | 'TN-C-S' | 'TN-C' | 'TT';
export type EarthFault = 'line-case' | 'neutral-break';

export const EARTH_PARAMS = {
  U0: 230, // V
  Rsupply: 0.1, // Ω, transformer and supply line (illustrative)
  RL: 0.35, // Ω, line conductor of the circuit
  RPE: 0.35, // Ω, protective conductor of the circuit (or PEN share)
  RB: 2, // Ω, supply (transformer) earth electrode, TT
  In: 16, // A, circuit-breaker rating (type B)
};

export interface EarthingResult {
  path: string;
  Zs: number | null; // Ω, fault-loop impedance (null: no defined loop)
  If: number | null; // A, fault current
  touch: number; // V, voltage of exposed metal to earth while the fault persists
  mcb: 'no-trip' | 'thermal-slow' | 'magnetic-fast';
  rcd: 'not-installed' | 'no-trip' | 'trip' | 'not-possible';
  outcome: string;
  danger: 'low' | 'high';
}

export function earthingFault(system: EarthingSystem, fault: EarthFault, opts: { RA?: number; rcd?: boolean } = {}): EarthingResult {
  const P = EARTH_PARAMS;
  const RA = opts.RA ?? 50;
  const rcdFitted = !!opts.rcd && system !== 'TN-C'; // an RCD needs a separate protective conductor
  if (fault === 'line-case') {
    if (system === 'TT') {
      const Zs = P.Rsupply + P.RL + RA + P.RB;
      const If = P.U0 / Zs;
      const touch = If * RA;
      const mcb = mcbResponse(If, P.In);
      const rcd = rcdResponse(If, rcdFitted);
      return {
        path: 'line → metal case → protective conductor → consumer’s earth electrode R_A → soil → supply earth electrode R_B → transformer star point',
        Zs, If, touch, mcb, rcd,
        outcome: rcd === 'trip' ? 'The RCD sees the whole fault current as residual current and disconnects quickly.' : mcb === 'no-trip' ? 'Nothing disconnects: the fault current is far too small for the circuit-breaker, and the metal case stays at a dangerous voltage.' : 'The circuit-breaker trips only slowly.',
        danger: rcd === 'trip' || touch < 50 ? 'low' : 'high',
      };
    }
    const Zs = P.Rsupply + P.RL + P.RPE;
    const If = P.U0 / Zs;
    const touch = If * P.RPE;
    const mcb = mcbResponse(If, P.In);
    const rcd = system === 'TN-C' && opts.rcd ? 'not-possible' : rcdResponse(If, rcdFitted);
    return {
      path: system === 'TN-C' ? 'line → metal case → PEN conductor → transformer star point (a metal path)' : 'line → metal case → protective conductor → (PEN in the supply cable, for TN-C-S) → transformer star point (a metal path)',
      Zs, If, touch, mcb, rcd,
      outcome: mcb === 'magnetic-fast' ? 'The fault current is hundreds of amperes: the circuit-breaker trips magnetically within a fraction of a second, so the touch voltage lasts only briefly.' : 'The circuit-breaker would trip only slowly.',
      danger: mcb === 'magnetic-fast' ? 'low' : 'high',
    };
  }
  // neutral / PEN break with a load switched on (exposed metal connected downstream of the break)
  switch (system) {
    case 'TN-S':
      return { path: 'N is broken but PE is a separate, intact conductor', Zs: null, If: null, touch: 0, mcb: 'no-trip', rcd: opts.rcd ? 'no-trip' : 'not-installed', outcome: 'Appliances stop working, but their metal cases stay connected to earth through the intact PE. (The broken neutral itself can be live.)', danger: 'low' };
    case 'TT':
      return { path: 'N is broken; exposed metal is earthed through the consumer’s own electrode, independent of N', Zs: null, If: null, touch: 0, mcb: 'no-trip', rcd: opts.rcd ? 'no-trip' : 'not-installed', outcome: 'Appliances stop working; metal cases stay at earth potential through R_A. (The broken neutral itself can be live.)', danger: 'low' };
    case 'TN-C':
      return { path: 'the PEN is broken; downstream of the break it is connected to the line through the switched-on load', Zs: null, If: null, touch: P.U0, mcb: 'no-trip', rcd: opts.rcd ? 'not-possible' : 'not-installed', outcome: 'Every metal case connected to the PEN beyond the break rises to about 230 V — with no current flowing, nothing trips. This is the classic danger of combined PEN conductors in final circuits.', danger: 'high' };
    case 'TN-C-S':
      return { path: 'the supply PEN is broken upstream of the split; the installation’s PE and N are joined at the origin', Zs: null, If: null, touch: P.U0, mcb: 'no-trip', rcd: opts.rcd ? 'no-trip' : 'not-installed', outcome: 'All exposed metal in the building rises towards line voltage (how far depends on the loads and on any earth electrodes and bonding). RCDs do not see it as a residual current. Supply PEN conductors are therefore built to make breaks very unlikely, with repeated earthing along the line.', danger: 'high' };
  }
}
