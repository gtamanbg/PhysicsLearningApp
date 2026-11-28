/**
 * Start/stop control circuit with a self-holding (latching) contact, as a
 * logic model of a contactor K driving a motor:
 *
 *   control supply ─ [overload contact OL, NC] ─ [Stop, NC] ─┬─ [Start, NO] ──┬─ coil K ─ return
 *                                                             └─ [K aux, NO] ──┘
 *
 * The contactor is energised when the control supply is present, the
 * overload contact is closed, Stop is not pressed, and either Start is pressed
 * or K's own auxiliary contact is already closed (self-holding). Mechanical
 * delays, contact bounce and coil drop-out voltage are not modelled.
 */

export interface ControlInputs { supply: boolean; start: boolean; stop: boolean; overloadTripped: boolean }

export function nextK(K: boolean, i: ControlInputs): boolean {
  return i.supply && !i.overloadTripped && !i.stop && (i.start || K);
}

/** Run a sequence of input states from an initial contactor state; returns K after each step. */
export function runSequence(steps: ControlInputs[], K0 = false): boolean[] {
  const out: boolean[] = [];
  let K = K0;
  for (const s of steps) { K = nextK(K, s); out.push(K); }
  return out;
}

/** Which parts of the control circuit carry current in a given state (for highlighting). */
export function energisedPaths(K: boolean, i: ControlInputs) {
  const upstream = i.supply && !i.overloadTripped && !i.stop;
  return {
    toStop: i.supply && !i.overloadTripped,
    startBranch: upstream && i.start,
    holdBranch: upstream && K,
    coil: upstream && (i.start || K),
    motor: K && i.supply,
  };
}

/** Coil current and power of a DC relay or contactor coil. */
export function coilCurrent(V: number, R: number) {
  if (!(R > 0)) throw new RangeError('R must be positive');
  return { I: V / R, P: (V * V) / R };
}
