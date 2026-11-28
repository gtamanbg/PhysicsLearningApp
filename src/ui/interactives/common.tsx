import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { Inline } from '../components/Markup';

export function Lab({ title, onReset, children, assumptions, extraHead, wide }: { title: string; onReset: () => void; children: ComponentChildren; assumptions: string[]; extraHead?: ComponentChildren; wide?: boolean }) {
  return (
    <section class={`lab${wide ? ' lab-wide' : ''}`} aria-label={`Interactive: ${title}`}>
      <header>
        <strong>{title}</strong>
        <div class="btn-row">
          {extraHead}
          <button type="button" class="btn quiet" onClick={onReset}>Reset</button>
        </div>
      </header>
      {children}
      <div class="assumptions">
        <strong>Model and assumptions</strong>
        <ul>{assumptions.map((a) => <li key={a}><Inline text={a} /></li>)}</ul>
      </div>
    </section>
  );
}

export function Slider({ id, label, value, min, max, step, unit, onInput, format }: { id: string; label: string; value: number; min: number; max: number; step: number; unit: string; onInput: (v: number) => void; format?: (v: number) => string }) {
  return (
    <div class="control">
      <label for={id}><span>{label}</span><output for={id}>{format ? format(value) : value} {unit}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onInput={(e) => onInput(Number((e.target as HTMLInputElement).value))} aria-valuetext={`${format ? format(value) : value} ${unit}`} />
    </div>
  );
}

export function Select<T extends string>({ id, label, value, options, onChange }: { id: string; label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div class="control">
      <label for={id}><span>{label}</span></label>
      <select id={id} value={value} onChange={(e) => onChange((e.target as HTMLSelectElement).value as T)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Readout({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl class="readout" aria-live="polite">
      {items.map((i) => <div key={i.label}><dt>{i.label}</dt><dd>{i.value}</dd></div>)}
    </dl>
  );
}

/**
 * Predict-before-you-look prompt. The learner chooses an option, then
 * confirms; only then is `revealed` true and the observation explained.
 * Changing `resetKey` (e.g. a scenario) asks for a new prediction.
 */
export function Predict({ id, question, options, answer, explain, onReveal, revealed }: { id: string; question: string; options: { value: string; label: string }[]; answer?: string; explain: string; onReveal: (choice: string) => void; revealed: boolean }) {
  const [choice, setChoice] = useState('');
  return (
    <div class="predict">
      <fieldset>
        <legend><Inline text={`Predict: ${question}`} /></legend>
        {options.map((o) => (
          <label key={o.value} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <input type="radio" name={id} value={o.value} checked={choice === o.value} disabled={revealed} onChange={() => setChoice(o.value)} />
            <span><Inline text={o.label} /></span>
          </label>
        ))}
      </fieldset>
      {!revealed && <div><button type="button" class="btn secondary" disabled={!choice} onClick={() => onReveal(choice)}>Lock in prediction and show</button></div>}
      {revealed && (
        <p role="status">
          {answer !== undefined && <strong>{choice === answer ? 'Your prediction matches. ' : 'The model behaves differently from your prediction. '}</strong>}
          <Inline text={explain} />
        </p>
      )}
    </div>
  );
}

export function useReducedMotion(pref: 'system' | 'on' | 'off'): boolean {
  if (pref === 'on') return true;
  if (pref === 'off') return false;
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
}

export function fmtNum(x: number, sig = 3): string {
  if (!Number.isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '—';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e5 || a < 1e-3) {
    const [m, e] = x.toExponential(sig - 1).split('e');
    return `${Number(m)}×10^${Number(e)}`.replace('-', '−');
  }
  return String(Number(x.toPrecision(sig))).replace('-', '−');
}

/** Number as TeX: 2.5\times10^{-6} or plain digits. */
export function texNum(x: number, sig = 4): string {
  if (!Number.isFinite(x)) return '\\text{—}';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e5 || a < 1e-3) {
    const [m, e] = x.toExponential(sig - 1).split('e');
    return `${Number(m)}\\times10^{${Number(e)}}`;
  }
  return String(Number(x.toPrecision(sig)));
}

let displayComma = false;
/** Set by the app from the learner's preference; affects displayed numbers in labs. */
export function setDisplayComma(on: boolean) { displayComma = on; }
export function dnum(x: number, sig = 3): string {
  const s = fmtNum(x, sig);
  return displayComma ? s.replace('.', ',') : s;
}
