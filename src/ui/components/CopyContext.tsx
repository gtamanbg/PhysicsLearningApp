import { useState } from 'preact/hooks';

/**
 * “Copy this question and lesson context” — a clearly labelled non-AI
 * fallback. It only copies text to the clipboard so you can paste it into a
 * tutor or assistant of your choice. Nothing is sent anywhere by this app.
 */
export function CopyContext({ text, label = 'Copy question & context' }: { text: () => string; label?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [manual, setManual] = useState('');
  const copy = () => {
    const t = text();
    const fallback = () => { setManual(t); setState('manual'); };
    try {
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(t).then(() => { setState('copied'); setTimeout(() => setState('idle'), 2500); }, fallback);
      else fallback();
    } catch { fallback(); }
  };
  return (
    <>
      <button type="button" class="btn quiet" onClick={copy} title="Copies text to your clipboard only; nothing is sent anywhere">{state === 'copied' ? 'Copied' : label}</button>
      {state === 'manual' && (
        <div class="notice" style={{ flexBasis: '100%' }}>
          <span class="small">Clipboard access is blocked here. Select the text below and copy it manually:</span>
          <textarea class="textarea-code" readOnly value={manual} onFocus={(e) => (e.target as HTMLTextAreaElement).select()} />
          <div><button class="btn quiet" type="button" onClick={() => setState('idle')}>Close</button></div>
        </div>
      )}
    </>
  );
}
