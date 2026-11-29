/**
 * Unit parsing and dimensional analysis.
 *
 * A unit expression is parsed into (factor, dimension vector) where the
 * dimension vector holds exponents of the SI base quantities
 * [length m, mass kg, time s, current A, temperature K, amount mol].
 *
 * Grammar (case-sensitive, as SI symbols are):
 *   expr   := term ( ( '*' | '·' | '⋅' | ' ' | '.' ) term | '/' term )*
 *   term   := '(' expr ')' power? | atom power?
 *   power  := '^' int | superscript digits | trailing int (m2, mm2)
 *   atom   := unit | prefix unit | two adjacent units (e.g. "Nm", "VA")
 * Latin and Bulgarian Cyrillic symbols are both accepted (м, кг, с, А, В, Ом,
 * Вт, Дж, Н, ч, мин, Хц, Кл, кВт·ч ...). No arbitrary expressions are
 * evaluated: only this table-driven grammar.
 * Temperature in °C is deliberately NOT supported as an absolute scale
 * (it is affine); the delivered exercises use kelvin.
 */

export type Dims = [number, number, number, number, number, number];
export const DIMLESS: Dims = [0, 0, 0, 0, 0, 0];

interface UnitDef { factor: number; dims: Dims; prefix: boolean; name: string }

const d = (m = 0, kg = 0, s = 0, A = 0, K = 0, mol = 0): Dims => [m, kg, s, A, K, mol];

const BASE: Record<string, UnitDef> = {
  m: { factor: 1, dims: d(1), prefix: true, name: 'metre' },
  g: { factor: 1e-3, dims: d(0, 1), prefix: true, name: 'gram' },
  t: { factor: 1e3, dims: d(0, 1), prefix: false, name: 'tonne' },
  s: { factor: 1, dims: d(0, 0, 1), prefix: true, name: 'second' },
  min: { factor: 60, dims: d(0, 0, 1), prefix: false, name: 'minute' },
  h: { factor: 3600, dims: d(0, 0, 1), prefix: false, name: 'hour' },
  A: { factor: 1, dims: d(0, 0, 0, 1), prefix: true, name: 'ampere' },
  K: { factor: 1, dims: d(0, 0, 0, 0, 1), prefix: false, name: 'kelvin' },
  mol: { factor: 1, dims: d(0, 0, 0, 0, 0, 1), prefix: false, name: 'mole' },
  N: { factor: 1, dims: d(1, 1, -2), prefix: true, name: 'newton' },
  J: { factor: 1, dims: d(2, 1, -2), prefix: true, name: 'joule' },
  eV: { factor: 1.602176634e-19, dims: d(2, 1, -2), prefix: true, name: 'electronvolt' }, // keV, MeV accepted
  W: { factor: 1, dims: d(2, 1, -3), prefix: true, name: 'watt' },
  Wh: { factor: 3600, dims: d(2, 1, -2), prefix: true, name: 'watt-hour' },
  VA: { factor: 1, dims: d(2, 1, -3), prefix: true, name: 'volt-ampere' },
  var: { factor: 1, dims: d(2, 1, -3), prefix: true, name: 'volt-ampere reactive' },
  VAr: { factor: 1, dims: d(2, 1, -3), prefix: true, name: 'volt-ampere reactive' },
  V: { factor: 1, dims: d(2, 1, -3, -1), prefix: true, name: 'volt' },
  'Ω': { factor: 1, dims: d(2, 1, -3, -2), prefix: true, name: 'ohm' },
  ohm: { factor: 1, dims: d(2, 1, -3, -2), prefix: true, name: 'ohm' },
  Ohm: { factor: 1, dims: d(2, 1, -3, -2), prefix: true, name: 'ohm' },
  ohms: { factor: 1, dims: d(2, 1, -3, -2), prefix: true, name: 'ohm' },
  S: { factor: 1, dims: d(-2, -1, 3, 2), prefix: true, name: 'siemens' },
  C: { factor: 1, dims: d(0, 0, 1, 1), prefix: true, name: 'coulomb' },
  Ah: { factor: 3600, dims: d(0, 0, 1, 1), prefix: true, name: 'ampere-hour' },
  Hz: { factor: 1, dims: d(0, 0, -1), prefix: true, name: 'hertz' },
  Bq: { factor: 1, dims: d(0, 0, -1), prefix: true, name: 'becquerel' }, // decays per second (same dimension as Hz)
  D: { factor: 1, dims: d(-1), prefix: false, name: 'dioptre' }, // lens power, 1 D = 1 m⁻¹
  Pa: { factor: 1, dims: d(-1, 1, -2), prefix: true, name: 'pascal' },
  bar: { factor: 1e5, dims: d(-1, 1, -2), prefix: true, name: 'bar' }, // 1 bar = 100 kPa; mbar accepted
  atm: { factor: 101325, dims: d(-1, 1, -2), prefix: false, name: 'standard atmosphere' },
  'бар': { factor: 1e5, dims: d(-1, 1, -2), prefix: false, name: 'bar' },
  L: { factor: 1e-3, dims: d(3), prefix: true, name: 'litre' },
  l: { factor: 1e-3, dims: d(3), prefix: true, name: 'litre' },
  F: { factor: 1, dims: d(-2, -1, 4, 2), prefix: true, name: 'farad' },
  H: { factor: 1, dims: d(2, 1, -2, -2), prefix: true, name: 'henry' },
  T: { factor: 1, dims: d(0, 1, -2, -1), prefix: true, name: 'tesla' },
  Wb: { factor: 1, dims: d(2, 1, -2, -1), prefix: true, name: 'weber' },
  rad: { factor: 1, dims: d(), prefix: true, name: 'radian' },
  deg: { factor: Math.PI / 180, dims: d(), prefix: false, name: 'degree' },
  '°': { factor: Math.PI / 180, dims: d(), prefix: false, name: 'degree' },
  '%': { factor: 0.01, dims: d(), prefix: false, name: 'percent' },
  // rotational speed as revolutions (cycles) per minute: 1 rpm = 1/60 s⁻¹ (compare with Hz, not with rad/s)
  rpm: { factor: 1 / 60, dims: d(0, 0, -1), prefix: false, name: 'revolutions per minute' },
  // Bulgarian (Cyrillic) symbols
  'м': { factor: 1, dims: d(1), prefix: true, name: 'metre' },
  'г': { factor: 1e-3, dims: d(0, 1), prefix: true, name: 'gram' },
  'с': { factor: 1, dims: d(0, 0, 1), prefix: true, name: 'second' },
  'мин': { factor: 60, dims: d(0, 0, 1), prefix: false, name: 'minute' },
  'ч': { factor: 3600, dims: d(0, 0, 1), prefix: false, name: 'hour' },
  'А': { factor: 1, dims: d(0, 0, 0, 1), prefix: true, name: 'ampere' },
  'Н': { factor: 1, dims: d(1, 1, -2), prefix: true, name: 'newton' },
  'Дж': { factor: 1, dims: d(2, 1, -2), prefix: true, name: 'joule' },
  'Вт': { factor: 1, dims: d(2, 1, -3), prefix: true, name: 'watt' },
  'Втч': { factor: 3600, dims: d(2, 1, -2), prefix: true, name: 'watt-hour' },
  'В': { factor: 1, dims: d(2, 1, -3, -1), prefix: true, name: 'volt' },
  'Ом': { factor: 1, dims: d(2, 1, -3, -2), prefix: true, name: 'ohm' },
  'Кл': { factor: 1, dims: d(0, 0, 1, 1), prefix: true, name: 'coulomb' },
  'Хц': { factor: 1, dims: d(0, 0, -1), prefix: true, name: 'hertz' },
  'Па': { factor: 1, dims: d(-1, 1, -2), prefix: true, name: 'pascal' },
  'л': { factor: 1e-3, dims: d(3), prefix: true, name: 'litre' },
  'об': { factor: 1, dims: d(), prefix: false, name: 'revolution' }, // об/мин = rpm
};

const PREFIX: Record<string, number> = {
  T: 1e12, G: 1e9, M: 1e6, k: 1e3, h: 1e2, d: 1e-1, c: 1e-2, m: 1e-3,
  'µ': 1e-6, 'μ': 1e-6, u: 1e-6, n: 1e-9, p: 1e-12,
  // Cyrillic prefixes
  'Т': 1e12, 'Г': 1e9, 'М': 1e6, 'к': 1e3, 'д': 1e-1, 'с': 1e-2, 'м': 1e-3, 'мк': 1e-6, 'н': 1e-9,
};

export interface ParsedUnit { factor: number; dims: Dims; text: string }
export type UnitParseResult = { ok: true; unit: ParsedUnit } | { ok: false; error: string };

const SUP: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };

function mul(a: ParsedUnit, b: ParsedUnit, sign = 1): ParsedUnit {
  return {
    factor: a.factor * Math.pow(b.factor, sign),
    dims: a.dims.map((x, i) => x + sign * b.dims[i]) as Dims,
    text: a.text ? `${a.text}${sign < 0 ? '/' : '·'}${b.text}` : b.text,
  };
}

function pow(a: ParsedUnit, n: number): ParsedUnit {
  return { factor: Math.pow(a.factor, n), dims: a.dims.map((x) => x * n) as Dims, text: `${a.text}^${n}` };
}

function atom(sym: string): ParsedUnit | null {
  const b = BASE[sym];
  if (b) return { factor: b.factor, dims: b.dims, text: sym };
  // prefix + unit (longest prefix first so "мк" beats "м")
  const prefixes = Object.keys(PREFIX).sort((x, y) => y.length - x.length);
  for (const p of prefixes) {
    if (sym.startsWith(p) && sym.length > p.length) {
      const u = BASE[sym.slice(p.length)];
      if (u && u.prefix) return { factor: PREFIX[p] * u.factor, dims: u.dims, text: sym };
    }
  }
  return null;
}

function atomOrPair(sym: string): ParsedUnit | null {
  const a = atom(sym);
  if (a) return a;
  // two adjacent units without separator: "Nm", "Ws", "kWh" handled above, "VAh" etc.
  for (let i = 1; i < sym.length; i++) {
    const x = atom(sym.slice(0, i));
    const y = x && atom(sym.slice(i));
    if (x && y) return { ...mul(x, y), text: sym };
  }
  return null;
}

class Parser {
  i = 0;
  constructor(private s: string) {}
  peek() { return this.s[this.i]; }
  eof() { return this.i >= this.s.length; }

  expr(): ParsedUnit {
    let acc: ParsedUnit = { factor: 1, dims: [...DIMLESS] as Dims, text: '' };
    let first = true;
    while (!this.eof() && this.peek() !== ')') {
      let sign = 1;
      const c = this.peek();
      if (c === '/') { sign = -1; this.i++; this.skipSpaces(); }
      else if (!first && (c === '*' || c === '·' || c === '⋅' || c === '.' || c === ' ')) {
        this.i++; this.skipSpaces();
        if (this.peek() === '/') continue;
      } else if (!first) {
        throw new Error(`Unexpected "${c}" in unit.`);
      }
      const t = this.term();
      acc = mul(acc, t, sign);
      first = false;
    }
    return acc;
  }

  skipSpaces() { while (this.peek() === ' ') this.i++; }

  term(): ParsedUnit {
    let base: ParsedUnit;
    if (this.peek() === '(') {
      this.i++;
      base = this.expr();
      if (this.peek() !== ')') throw new Error('Missing ")" in unit.');
      this.i++;
      base = { ...base, text: `(${base.text})` };
    } else {
      const m = /^([A-Za-zΩµμ°%Ѐ-ӿ]+)/.exec(this.s.slice(this.i));
      if (!m) throw new Error(`Cannot read the unit near "${this.s.slice(this.i)}".`);
      this.i += m[1].length;
      const u = atomOrPair(m[1]);
      if (!u) throw new Error(`Unknown unit "${m[1]}".`);
      base = u;
    }
    // power
    const rest = this.s.slice(this.i);
    const p1 = /^\^\s*(?:\(\s*([+-]?\d+)\s*\)|([+-]?\d+))/.exec(rest);
    const p2 = /^([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/.exec(rest);
    const p3 = /^(-?\d+)/.exec(rest);
    const pm = p1 ?? p2 ?? p3;
    if (pm) {
      this.i += pm[0].length;
      const digits = pm[1] ?? pm[2];
      const n = parseInt([...digits].map((ch) => SUP[ch] ?? ch).join(''), 10);
      base = pow(base, n);
    }
    return base;
  }
}

export function parseUnit(raw: string): UnitParseResult {
  const s = raw.replace(/[   ]/g, ' ').replace(/\s+/g, ' ').trim()
    .replace(/\bohms?\b/gi, 'Ω').replace(/[ΩΩω]/g, 'Ω');
  if (!s) return { ok: true, unit: { factor: 1, dims: [...DIMLESS] as Dims, text: '' } };
  if (/°\s*[CС]|℃/.test(s)) {
    return { ok: false, error: 'Celsius temperatures are not accepted as answers here because °C is an offset scale. Give temperatures in kelvin (K).' };
  }
  try {
    const p = new Parser(s);
    const u = p.expr();
    if (!p.eof()) return { ok: false, error: `Cannot read the unit near "${s.slice(p.i)}".` };
    return { ok: true, unit: u };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export function sameDims(a: Dims, b: Dims): boolean {
  return a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
}

export function isDimless(a: Dims): boolean {
  return sameDims(a, DIMLESS);
}

const QUANTITY_NAMES: { dims: Dims; name: string; si: string }[] = [
  { dims: d(1), name: 'length', si: 'm' },
  { dims: d(2), name: 'area', si: 'm²' },
  { dims: d(3), name: 'volume', si: 'm³' },
  { dims: d(0, 1), name: 'mass', si: 'kg' },
  { dims: d(0, 0, 1), name: 'time', si: 's' },
  { dims: d(0, 0, -1), name: 'frequency', si: 'Hz' },
  { dims: d(1, 0, -1), name: 'speed or velocity', si: 'm/s' },
  { dims: d(1, 0, -2), name: 'acceleration', si: 'm/s²' },
  { dims: d(1, 1, -2), name: 'force', si: 'N' },
  { dims: d(1, 1, -1), name: 'momentum', si: 'kg·m/s' },
  { dims: d(2, 1, -2), name: 'energy or work', si: 'J' },
  { dims: d(2, 1, -3), name: 'power', si: 'W' },
  { dims: d(-1, 1, -2), name: 'pressure', si: 'Pa' },
  { dims: d(-3, 1), name: 'density', si: 'kg/m³' },
  { dims: d(0, 0, 0, 1), name: 'electric current', si: 'A' },
  { dims: d(0, 0, 1, 1), name: 'electric charge', si: 'C' },
  { dims: d(2, 1, -3, -1), name: 'voltage (potential difference)', si: 'V' },
  { dims: d(2, 1, -3, -2), name: 'resistance', si: 'Ω' },
  { dims: d(3, 1, -3, -2), name: 'resistivity', si: 'Ω·m' },
  { dims: d(0, 0, 0, 0, 1), name: 'temperature', si: 'K' },
  { dims: d(-2, -1, 4, 2), name: 'capacitance', si: 'F' },
  { dims: d(), name: 'a dimensionless number', si: '' },
];

export function describeDims(dm: Dims): string {
  const q = QUANTITY_NAMES.find((x) => sameDims(x.dims, dm));
  if (q) return q.name;
  const names = ['m', 'kg', 's', 'A', 'K', 'mol'];
  const parts = dm.map((e, i) => (e ? `${names[i]}${e !== 1 ? '^' + e : ''}` : '')).filter(Boolean);
  return `a quantity with units ${parts.join('·')}`;
}

/** Convert `value` expressed in unit `u` to SI. */
export function toSI(value: number, u: ParsedUnit): number {
  return value * u.factor;
}

/** Convert an SI value into the given unit string (for display / explorer). */
export function fromSI(valueSI: number, unit: string): number | null {
  const p = parseUnit(unit);
  if (!p.ok) return null;
  return valueSI / p.unit.factor;
}
