/**
 * Number parsing for learner input.
 *
 * Rules (documented in README and shown in the answer-format help):
 *  - A single decimal separator is accepted: either a comma ("2,5") or a point
 *    ("2.5"). The comma is ALWAYS a decimal separator here, never a thousands
 *    separator, so "1,234" means 1.234. The interpretation is echoed back.
 *  - Mixing comma and point in one number ("1.234,5") is rejected as ambiguous.
 *  - Digit groups may be separated by spaces (including no-break and thin
 *    spaces) only in groups of exactly three: "7 200 000", "1 234,5".
 *  - Scientific notation: 3e8, 3E8, 3×10^8, 3*10^8, 3x10^8, 3·10^8, 3×10⁸,
 *    and the exponent may be negative (1,6×10^-19).
 *  - Unicode minus (−) and en dash are read as minus.
 */

export interface ParsedNumber {
  value: number;
  /** remainder of the input after the number (the unit, trimmed) */
  rest: string;
  /** human-readable interpretation, e.g. "2,5 → 2.5" */
  interpretation: string;
  usedComma: boolean;
}

export type NumberParseResult = { ok: true; num: ParsedNumber } | { ok: false; error: string };

const SUPERSCRIPTS: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+',
};

export function normalizeSpaces(s: string): string {
  return s.replace(/[    ]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function normalizeMinus(s: string): string {
  return s.replace(/[−–‒]/g, '-');
}

export function parseNumberPrefix(raw: string): NumberParseResult {
  let s = normalizeMinus(normalizeSpaces(raw));
  if (!s) return { ok: false, error: 'Enter a number.' };

  // mantissa: sign, digits with optional 3-digit space groups, optional decimal part
  const mant = /^([+-]?)\s*((?:\d{1,3}(?: \d{3})+)|\d+)?(?:([.,])(\d+))?/.exec(s);
  if (!mant || (!mant[2] && !mant[4])) {
    return { ok: false, error: 'The answer should start with a number, for example 2,5 A or 2.5 A.' };
  }
  const sign = mant[1] === '-' ? -1 : 1;
  const intPart = (mant[2] ?? '0').replace(/ /g, '');
  const sep = mant[3];
  const frac = mant[4] ?? '';
  let consumed = mant[0].length;
  let after = s.slice(consumed);

  // a second separator directly after the number means mixed/ambiguous notation
  if (/^[.,]\d/.test(after)) {
    return {
      ok: false,
      error: 'This number contains more than one separator (for example "1.234,5" or "1,234,5"). Use one decimal separator only — a comma or a point — and write thousands with spaces or no separator at all.',
    };
  }

  let exponent = 0;
  let expText = '';
  // e-notation
  const eNot = /^\s*[eE]\s*([+-]?\d+)/.exec(after);
  // ×10^n notation (x, ×, *, ·, ⋅)
  const tenNot = /^\s*[x×*·⋅]\s*10\s*(?:\^\s*([+-]?\d+)|([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))/.exec(after);
  if (eNot) {
    exponent = parseInt(eNot[1], 10);
    expText = `×10^${exponent}`;
    consumed += eNot[0].length;
  } else if (tenNot) {
    const e = tenNot[1] ?? [...(tenNot[2] ?? '')].map((c) => SUPERSCRIPTS[c] ?? c).join('');
    exponent = parseInt(e, 10);
    expText = `×10^${exponent}`;
    consumed += tenNot[0].length;
  }
  after = s.slice(consumed);

  const mantissa = parseFloat(`${intPart}.${frac || '0'}`);
  const value = sign * mantissa * Math.pow(10, exponent);
  if (!Number.isFinite(value)) return { ok: false, error: 'That number is too large to use.' };

  const shown = `${sign < 0 ? '−' : ''}${intPart}${frac ? '.' + frac : ''}${expText}`;
  const typed = s.slice(0, consumed).trim();
  const interpretation = sep === ',' ? `read "${typed}" as ${shown} (comma = decimal separator)` : `read "${typed}" as ${shown}`;
  return { ok: true, num: { value, rest: after.trim(), interpretation, usedComma: sep === ',' } };
}

/** Parse a string that must be ONLY a number (no unit). */
export function parseNumberOnly(raw: string): NumberParseResult {
  const r = parseNumberPrefix(raw);
  if (!r.ok) return r;
  if (r.num.rest) return { ok: false, error: `Unexpected text after the number: "${r.num.rest}".` };
  return r;
}

/** Significant-figure-aware formatting for display (point as separator, or comma if requested). */
export function formatNumber(x: number, sig = 3, decimalComma = false): string {
  if (!Number.isFinite(x)) return String(x);
  if (x === 0) return '0';
  const abs = Math.abs(x);
  let out: string;
  if (abs >= 1e6 || abs < 1e-3) {
    const [m, e] = x.toExponential(sig - 1).split('e');
    out = `${trimZeros(m)}×10^${parseInt(e, 10)}`;
  } else {
    out = trimZeros(x.toPrecision(sig));
    if (out.includes('e')) out = trimZeros(Number(out).toString());
  }
  return decimalComma ? out.replace('.', ',') : out;
}

function trimZeros(s: string): string {
  if (!s.includes('.')) return s;
  return s.replace(/\.?0+$/, '');
}
