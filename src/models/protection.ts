/**
 * Simplified educational model of protective devices on ONE single-phase final
 * circuit (230 V, 50 Hz) in a TN-type system with a separate protective
 * conductor (PE), feeding one Class I appliance (metal case connected to PE).
 *
 * It is NOT a design, verification or cable-selection tool. All impedances are
 * illustrative round numbers, devices are idealised, and the trip-time
 * statements are the general characteristics commonly summarised from the
 * product standards for MCBs (IEC 60898-1, type B) and residual-current
 * devices (IEC 61008-1, general type). Real installations, earthing systems
 * (TN-C, TN-C-S, TT…) and national rules differ; see the lesson text.
 */

export type FaultKind =
  | 'none'
  | 'overload'
  | 'ln-short'
  | 'l-case'
  | 'direct-contact'
  | 'l-n-body'
  | 'leakage';

export interface ProtectionInput {
  fault: FaultKind;
  rcdInstalled: boolean;
  peIntact: boolean;
  /** whether a person is touching the appliance case (relevant to l-case) */
  personTouching: boolean;
}

export interface ProtectionResult {
  /** currents in amperes (RMS) */
  iLine: number;
  iNeutral: number;
  iPE: number;
  iBody: number;
  /** residual current seen by the RCD = |I_L − I_N| */
  residual: number;
  /** approximate case-to-earth voltage while the fault persists */
  touchVoltage: number;
  mcb: 'no-trip' | 'thermal-slow' | 'magnetic-fast';
  rcd: 'not-installed' | 'no-trip' | 'trip';
  /** what clears the fault, plain language */
  outcome: string;
  hazard: 'none' | 'fire' | 'shock' | 'shock-severe';
  explanation: string[];
}

export const PARAMS = {
  U0: 230, // V, nominal line-to-earth voltage
  In: 16, // A, MCB rating (type B)
  IdN: 0.03, // A, RCD rated residual operating current (30 mA)
  loopLN: 0.6, // Ω, illustrative line–neutral loop impedance
  loopLPE: 0.8, // Ω, illustrative line–PE fault loop impedance
  rBody: 1500, // Ω, illustrative body + contact + floor resistance (varies widely)
  normalLoad: 10, // A
  overloadLoad: 25, // A — about 1.56 × In, above the 1.45 × In conventional tripping current
  leakage: 0.005, // A, small insulation leakage
};

export function mcbResponse(i: number, In = PARAMS.In): ProtectionResult['mcb'] {
  if (i >= 5 * In) return 'magnetic-fast'; // type B: instantaneous trip guaranteed at ≥ 5 In
  if (i > 1.45 * In) return 'thermal-slow'; // conventional tripping current 1.45 In
  return 'no-trip';
}

export function rcdResponse(residual: number, installed: boolean, IdN = PARAMS.IdN): ProtectionResult['rcd'] {
  if (!installed) return 'not-installed';
  // must trip at ≥ IΔn; must not trip below 0.5 IΔn; between: may or may not (model: no trip)
  return residual >= IdN ? 'trip' : 'no-trip';
}

export function simulateProtection(inp: ProtectionInput): ProtectionResult {
  const P = PARAMS;
  let iL = 0, iN = 0, iPE = 0, iBody = 0, touch = 0;
  let hazard: ProtectionResult['hazard'] = 'none';
  const ex: string[] = [];

  switch (inp.fault) {
    case 'none':
      iL = iN = P.normalLoad;
      ex.push('All current that leaves on the line conductor returns on the neutral, so there is no residual current and nothing flows in PE.');
      break;
    case 'overload':
      iL = iN = P.overloadLoad;
      hazard = 'fire';
      ex.push(`${P.overloadLoad} A flows through a circuit protected at ${P.In} A. Line and neutral currents are still equal: this is too much healthy current, not a leak to earth.`);
      ex.push('The MCB’s thermal (bimetal) element heats and trips after a delay (seconds to minutes, depending on the overload), protecting the cable from overheating.');
      ex.push('An RCD cannot detect an overload, because nothing is missing from the return path.');
      break;
    case 'ln-short':
      iL = iN = P.U0 / P.loopLN;
      hazard = 'fire';
      ex.push(`Line touches neutral. Only the loop impedance (≈${P.loopLN} Ω here) limits the current: about ${Math.round(P.U0 / P.loopLN)} A.`);
      ex.push(`That exceeds 5 × ${P.In} A, so the type-B MCB’s magnetic element trips almost instantly.`);
      ex.push('Line and neutral still carry equal currents, so an RCD sees no residual current and does not trip. Short circuits are the job of overcurrent protection.');
      break;
    case 'l-case':
      if (inp.peIntact) {
        iPE = P.U0 / P.loopLPE;
        iL = P.normalLoad + iPE; // simplified: fault current dominates
        iN = P.normalLoad;
        touch = iPE * (P.loopLPE / 2); // crude: about half the loop drop appears on the PE path
        hazard = 'shock';
        ex.push(`The line conductor touches the earthed metal case. A large fault current (≈${Math.round(iPE)} A) returns through the protective conductor instead of the neutral.`);
        ex.push('The case briefly rises to a dangerous touch voltage, but the low-impedance PE path makes the fault current large enough for the MCB to trip magnetically, disconnecting quickly (automatic disconnection of supply).');
        ex.push('Because that current is missing from the neutral, an RCD would also see a large residual current and trip.');
        if (inp.personTouching) {
          iBody = touch / P.rBody;
          ex.push(`A person touching the case meanwhile is in parallel with the PE path; with the PE intact, most fault current bypasses them (≈${(iBody * 1000).toFixed(0)} mA through the body in this crude model) until disconnection.`);
        }
      } else {
        touch = P.U0;
        hazard = inp.personTouching ? 'shock-severe' : 'shock';
        ex.push('The protective conductor is broken, so the case is connected to the line conductor with no low-impedance path to earth. The case now sits at about 230 V relative to earth.');
        if (inp.personTouching) {
          iBody = P.U0 / P.rBody;
          iL = P.normalLoad + iBody;
          iN = P.normalLoad;
          ex.push(`A person touching the case completes a path to earth: ≈${(iBody * 1000).toFixed(0)} mA through the body (assumed ${P.rBody} Ω total; real values vary widely). This is far below any MCB trip level, but well above levels associated with serious harm.`);
          ex.push(inp.rcdInstalled ? `The ${P.IdN * 1000} mA RCD detects the imbalance between line and neutral and disconnects rapidly — this is “additional protection”, a backup when other measures fail.` : 'Without an RCD nothing disconnects. This is the situation protective earthing is meant to prevent and RCD additional protection is meant to back up.');
        } else {
          iL = iN = P.normalLoad;
          ex.push('Nothing flows to earth yet, so no device can detect the fault. The appliance still appears to work normally, which is why a broken PE is a hidden hazard.');
        }
      }
      break;
    case 'direct-contact':
      iBody = P.U0 / P.rBody;
      iL = P.normalLoad + iBody;
      iN = P.normalLoad;
      hazard = 'shock-severe';
      ex.push(`A person touches a live (line) conductor while standing on earth. ≈${(iBody * 1000).toFixed(0)} mA flows through the body to earth in this illustrative model.`);
      ex.push('The MCB cannot help: the extra current is tiny compared with its rating.');
      ex.push(inp.rcdInstalled ? 'The RCD sees the missing current and trips quickly. It limits the duration of the shock; it does not prevent the shock itself.' : 'Without an RCD, nothing disconnects.');
      break;
    case 'l-n-body':
      iBody = P.U0 / P.rBody;
      iL = iN = P.normalLoad + iBody;
      hazard = 'shock-severe';
      ex.push('A person, insulated from earth, touches line with one hand and neutral with the other. Current flows through the body from line to neutral.');
      ex.push('All of it returns on the neutral, so line and neutral currents stay equal: the RCD sees no residual current and does NOT trip, and the MCB sees only a small extra load.');
      ex.push('This is a key limitation: an RCD only detects current that leaves the line/neutral pair, typically to earth.');
      break;
    case 'leakage':
      iL = P.normalLoad + P.leakage;
      iN = P.normalLoad;
      iPE = inp.peIntact ? P.leakage : 0;
      ex.push(`Slightly damaged or damp insulation lets ≈${P.leakage * 1000} mA leak to the PE conductor.`);
      ex.push(`That is below half of ${P.IdN * 1000} mA, where an RCD must not trip. Several small leakages on one RCD can add up and cause “nuisance” tripping — which is information, not a fault of the RCD.`);
      break;
  }
  const residual = Math.abs(iL - iN);
  const mcb = mcbResponse(iL);
  const rcd = rcdResponse(residual, inp.rcdInstalled);
  let outcome: string;
  if (mcb === 'magnetic-fast') outcome = rcd === 'trip' ? 'MCB trips instantly (magnetic); RCD also trips.' : 'MCB trips instantly (magnetic).';
  else if (mcb === 'thermal-slow') outcome = 'MCB trips after a delay (thermal).';
  else if (rcd === 'trip') outcome = 'RCD trips quickly; MCB does not respond.';
  else if (hazard === 'none') outcome = 'Nothing trips — and nothing should.';
  else outcome = 'Nothing trips: the hazard persists.';
  return { iLine: iL, iNeutral: iN, iPE, iBody, residual, touchVoltage: touch, mcb, rcd, outcome, hazard, explanation: ex };
}
