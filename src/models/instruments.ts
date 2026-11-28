/** Instrument models: ideal-vs-real meter readings, shunts, multipliers, accuracy specs. */

export const parallel2 = (a: number, b: number) => (a === Infinity ? b : b === Infinity ? a : (a * b) / (a + b));

/** Voltage across R2 in a divider R1–R2 on an ideal source, read by a voltmeter of resistance Rv. */
export function dividerReading(V: number, R1: number, R2: number, Rv: number) {
  const trueV = (V * R2) / (R1 + R2);
  const r2v = parallel2(R2, Rv);
  const measured = (V * r2v) / (R1 + r2v);
  return { trueV, measured, errorPct: ((measured - trueV) / trueV) * 100 };
}

/** Current in a single resistor R from an ideal source V, read by an ammeter of resistance Ra in series. */
export function ammeterReading(V: number, R: number, Ra: number) {
  const trueI = V / R;
  const measured = V / (R + Ra);
  return { trueI, measured, errorPct: ((measured - trueI) / trueI) * 100, burdenV: measured * Ra };
}

/** Shunt resistance that extends a meter (full-scale Ig, resistance Rg) to full-scale current I. */
export function shuntFor(Ig: number, Rg: number, I: number) {
  if (I <= Ig) throw new RangeError('I must exceed Ig');
  return (Ig * Rg) / (I - Ig);
}

/** Series (multiplier) resistance that turns the meter into a voltmeter of full-scale V. */
export function multiplierFor(Ig: number, Rg: number, V: number) {
  return V / Ig - Rg;
}

/** Uncertainty of a digital reading specified as ±(pct % of reading + digits × resolution). */
export function readingUncertainty(reading: number, pct: number, digits: number, resolution: number) {
  const u = (Math.abs(reading) * pct) / 100 + digits * resolution;
  return { u, low: reading - u, high: reading + u };
}
