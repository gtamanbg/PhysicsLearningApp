import { useState } from 'preact/hooks';
import { persistence, backupLocal, listBackups, readBackup } from '../../storage/persistence';
import { makeExport, mergeData, parseImport, summarize, type ValidationResult } from '../../storage/validate';
import { emptyData, type AppData } from '../../progress/types';
import { actions, nodeEvidence, useData, useStorageStatus } from '../../app/state';
import { DELIVERED_LESSONS, DELIVERED_MATH, TRACK_MAP } from '../../content';
import { STATUS_LABEL } from '../../progress/mastery';
import { INTERVALS_DAYS } from '../../progress/review';
import { CopyContext } from '../components/CopyContext';

async function saveFile(filename: string, text: string): Promise<'saved' | 'fallback' | 'declined'> {
  const claude = (globalThis as unknown as { claude?: { use(n: string): Promise<unknown> } }).claude;
  if (claude?.use) {
    try {
      const dl = (await claude.use('downloads')) as { save(r: { filename: string; data: string }): Promise<unknown> } | null;
      if (dl) { await dl.save({ filename, data: text }); return 'saved'; }
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code === 'declined') return 'declined';
      return 'fallback';
    }
    return 'fallback';
  }
  try {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return 'saved';
  } catch { return 'fallback'; }
}

export function progressSummary(d: AppData): string {
  const lines = [`Physics learning progress — ${new Date().toLocaleString('en-GB')}`, ''];
  for (const n of [...DELIVERED_LESSONS, ...DELIVERED_MATH]) {
    const ev = nodeEvidence(d, n.id);
    const track = n.kind === 'math' ? 'Maths' : TRACK_MAP.get(n.track)?.letter;
    lines.push(`[${track}] ${n.title}: ${STATUS_LABEL[ev.status]} (${ev.independent}/${ev.total} independent)`);
  }
  const s = summarize(d);
  lines.push('', `Attempts recorded: ${s.attempts}. Notes: ${s.notes}. Open difficulties: ${d.difficulties.filter((x) => !x.resolved).length}.`);
  return lines.join('\n');
}

export function DataPage() {
  const data = useData();
  const status = useStorageStatus();
  const [exportText, setExportText] = useState('');
  const [exportMsg, setExportMsg] = useState('');
  const [importText, setImportText] = useState('');
  const [check, setCheck] = useState<ValidationResult | null>(null);
  const [replaceConfirm, setReplaceConfirm] = useState('');
  const [resetConfirm, setResetConfirm] = useState('');
  const [msg, setMsg] = useState('');
  const [backups, setBackups] = useState(listBackups());
  const s = summarize(data);

  const doExport = async () => {
    const text = JSON.stringify(makeExport(data), null, 2);
    setExportText(text);
    const r = await saveFile(`physics-progress-${new Date().toISOString().slice(0, 10)}.json`, text);
    setExportMsg(r === 'saved' ? 'File offered for download. The full text is also shown below.' : r === 'declined' ? 'Download declined. You can copy the text below instead.' : 'Downloads are not available here. Copy the text below and save it as a .json file.');
  };
  const readFile = (f: File | undefined) => {
    if (!f) return;
    const fr = new FileReader();
    fr.onload = () => { const t = String(fr.result ?? ''); setImportText(t); setCheck(parseImport(t)); };
    fr.readAsText(f);
  };

  return (
    <div class="page" style={{ maxWidth: '56rem' }}>
      <header class="page-head"><span class="eyebrow">My data</span><h1>Where your progress is kept</h1></header>
      <section class="card stack">
        <h2 style={{ fontSize: 'var(--step-1)' }}>Storage</h2>
        <p><strong>{({ starting: 'Starting…', memory: 'Temporary (this tab only)', local: 'This browser only', account: 'Your claude.ai account + this browser', 'account-error': 'This browser only (account storage unreachable)' } as Record<string, string>)[status.mode]}</strong></p>
        <p class="small">{status.detail}</p>
        <dl class="dl small">
          <dt>Last saved locally</dt><dd>{status.lastSavedLocal ? new Date(status.lastSavedLocal).toLocaleString('en-GB') : '—'}</dd>
          <dt>Last saved to account</dt><dd>{status.lastSavedAccount ? new Date(status.lastSavedAccount).toLocaleString('en-GB') : '—'}</dd>
        </dl>
        <details class="small"><summary>What the two kinds of storage mean</summary>
          <p><strong>Browser storage</strong> (localStorage) keeps data on this device, in this browser profile. Clearing site data, using a private window, or switching browser or device loses it. It is never sent anywhere.</p>
          <p><strong>Account storage</strong> is used only when this app runs as a published claude.ai artifact and you are signed in. Data is written to the artifact’s database under a per-person path that the platform keeps private to you. Signing in elsewhere with the same account should show the same data, but <strong>cross-device synchronisation has not been tested</strong> for this project, so keep exports as a backup. Two devices editing at once: attempt records are merged (never dropped); other fields follow the most recent save.</p>
          <p>Collected data is limited to what is needed for learning: page visits, answers (truncated to 300 characters), hint use, confidence, review dates, notes, bookmarks, difficulties and preferences. There are no analytics and no advertising.</p>
        </details>
        <dl class="dl small"><dt>Attempts</dt><dd class="num">{s.attempts}</dd><dt>Pages visited</dt><dd class="num">{s.visited}</dd><dt>Notes</dt><dd class="num">{s.notes}</dd><dt>Bookmarks</dt><dd class="num">{s.bookmarks}</dd><dt>Reviews scheduled</dt><dd class="num">{s.reviews}</dd><dt>Data started</dt><dd>{new Date(s.createdAt).toLocaleString('en-GB')}</dd></dl>
      </section>

      <section class="card stack">
        <h2 style={{ fontSize: 'var(--step-1)' }}>Export</h2>
        <p class="small">A versioned JSON file containing everything listed above. Keep it as a backup or to move to another browser.</p>
        <div class="btn-row"><button class="btn" type="button" onClick={doExport}>Export progress (JSON)</button><CopyContext label="Copy readable summary" text={() => progressSummary(data)} /></div>
        {exportMsg && <p class="small" role="status">{exportMsg}</p>}
        {exportText && <><label for="exp" class="small">Export text</label><textarea id="exp" class="textarea-code" readOnly value={exportText} onFocus={(e) => (e.target as HTMLTextAreaElement).select()} /><CopyContext label="Copy export text" text={() => exportText} /></>}
        <details class="small"><summary>Readable progress summary</summary><pre style={{ whiteSpace: 'pre-wrap' }} class="mono small">{progressSummary(data)}</pre></details>
      </section>

      <section class="card stack">
        <h2 style={{ fontSize: 'var(--step-1)' }}>Import</h2>
        <p class="small">Choose an exported file, or paste its text. It is validated before anything changes. Merging keeps all attempts from both; replacing makes an automatic backup first.</p>
        <label for="imp-file" class="small">File</label>
        <input id="imp-file" type="file" accept="application/json,.json" onChange={(e) => readFile((e.target as HTMLInputElement).files?.[0])} />
        <label for="imp-text" class="small">…or paste</label>
        <textarea id="imp-text" class="textarea-code" value={importText} onInput={(e) => { const t = (e.target as HTMLTextAreaElement).value; setImportText(t); setCheck(t.trim() ? parseImport(t) : null); }} />
        {check && !check.ok && <div class="notice bad" role="alert"><strong>This file cannot be imported</strong>{check.errors.map((er) => <span key={er} class="small">{er}</span>)}</div>}
        {check && check.ok && (() => { const t = summarize(check.data); return (
          <div class="notice ok">
            <strong>Valid progress file</strong>
            <span class="small">{t.attempts} attempts, {t.visited} pages visited, {t.notes} notes; last updated {new Date(t.updatedAt).toLocaleString('en-GB')}.</span>
            {check.warnings.map((w) => <span key={w} class="small">Note: {w}</span>)}
            <div class="btn-row">
              <button class="btn" type="button" onClick={() => { backupLocal(data, 'before import (merge)'); persistence.replace(mergeData(data, check.data)); setMsg('Merged. A backup of the previous state was kept in this browser.'); setCheck(null); setImportText(''); setBackups(listBackups()); }}>Merge with my current progress</button>
            </div>
            <div class="row">
              <label for="rc" class="small">To replace instead, type REPLACE:</label>
              <input id="rc" type="text" value={replaceConfirm} onInput={(e) => setReplaceConfirm((e.target as HTMLInputElement).value)} style={{ width: '8rem', padding: '4px 6px' }} />
              <button class="btn danger" type="button" disabled={replaceConfirm !== 'REPLACE'} onClick={() => { backupLocal(data, 'before import (replace)'); persistence.replace(check.data); setMsg('Replaced. The previous state was backed up in this browser.'); setCheck(null); setImportText(''); setReplaceConfirm(''); setBackups(listBackups()); }}>Replace my progress</button>
            </div>
          </div>
        ); })()}
        {msg && <p class="small" role="status">{msg}</p>}
      </section>

      <section class="card stack">
        <h2 style={{ fontSize: 'var(--step-1)' }}>Automatic backups in this browser</h2>
        {backups.length ? <ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{backups.map((b) => <li key={b.key} class="row" style={{ justifyContent: 'space-between' }}><span class="small">{new Date(b.ts).toLocaleString('en-GB')} — {b.reason}</span><button class="btn quiet" type="button" onClick={() => { const d = readBackup(b.key); if (d) { backupLocal(data, 'before restoring a backup'); persistence.replace(d); setMsg('Backup restored.'); setBackups(listBackups()); } }}>Restore</button></li>)}</ul> : <p class="small muted">None yet. A backup is made automatically before any import or reset (up to three are kept).</p>}
      </section>

      <section class="card stack">
        <h2 style={{ fontSize: 'var(--step-1)' }}>Reset</h2>
        <p class="small">Erases all progress, notes and preferences{status.mode === 'account' ? ' here and in your account storage' : ''}. A backup is kept in this browser first; exporting beforehand is still wise.</p>
        <div class="row">
          <label for="rs" class="small">Type RESET to confirm:</label>
          <input id="rs" type="text" value={resetConfirm} onInput={(e) => setResetConfirm((e.target as HTMLInputElement).value)} style={{ width: '8rem', padding: '4px 6px' }} />
          <button class="btn danger" type="button" disabled={resetConfirm !== 'RESET'} onClick={() => { backupLocal(data, 'before reset'); persistence.replace(emptyData()); setResetConfirm(''); setMsg('All progress was reset. A backup is listed above.'); setBackups(listBackups()); }}>Reset everything</button>
        </div>
      </section>
    </div>
  );
}

export function PreferencesPage() {
  const data = useData();
  const p = data.prefs;
  const sel = (id: string, label: string, value: string, opts: [string, string][], on: (v: string) => void) => (
    <div class="control"><label for={id}>{label}</label><select id={id} value={value} onChange={(e) => on((e.target as HTMLSelectElement).value)} style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)', maxWidth: '24rem' }}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
  );
  return (
    <div class="page" style={{ maxWidth: '40rem' }}>
      <header class="page-head"><span class="eyebrow">Preferences</span><h1>Display and practice</h1></header>
      <div class="card stack">
        {sel('pf-theme', 'Colour theme', p.theme, [['system', 'Follow the system'], ['light', 'Light'], ['dark', 'Dark']], (v) => actions.setPref('theme', v as typeof p.theme))}
        {sel('pf-text', 'Text size', p.textSize, [['normal', 'Normal'], ['large', 'Large']], (v) => actions.setPref('textSize', v as typeof p.textSize))}
        {sel('pf-motion', 'Motion in simulations', p.reducedMotion, [['system', 'Follow the system setting'], ['on', 'Reduce motion (no animation)'], ['off', 'Allow animation']], (v) => actions.setPref('reducedMotion', v as typeof p.reducedMotion))}
        {sel('pf-mode', 'Default practice mode', p.mode, [['learn', 'Learning mode — hints and instant feedback'], ['assess', 'Assessment mode — no hints, results at the end']], (v) => actions.setPref('mode', v as typeof p.mode))}
        {sel('pf-comma', 'Decimal separator in displayed results', p.decimalComma ? 'comma' : 'point', [['point', 'Point (2.5)'], ['comma', 'Comma (2,5)']], (v) => actions.setPref('decimalComma', v === 'comma'))}
        <p class="small muted">Answer input always accepts both: “2,5” and “2.5” are read as two and a half.</p>
      </div>
    </div>
  );
}

export function RulesPage() {
  return (
    <div class="page prose" style={{ maxWidth: 'var(--read)' }}>
      <span class="eyebrow">How progress works</span>
      <h1>The rules behind progress and recommendations</h1>
      <p>Every status, schedule and recommendation in this app comes from the simple rules below. Nothing is decided by an opaque model, and you can override any recommendation by opening a different lesson.</p>
      <h2>Kinds of evidence</h2>
      <p>Each answer is recorded with the support you used. <strong>Independent</strong>: no hints. <strong>Hinted</strong>: at least one hint was open. <strong>Revealed</strong>: the full solution was shown before answering. Only independent correct answers count towards mastery. Opening a page, reading hints or revealing solutions never counts as mastery evidence.</p>
      <h2>Statuses</h2>
      <ul>
        <li><strong>Unseen</strong>: never opened and no attempts.</li>
        <li><strong>Learning</strong>: opened, or fewer than four different practice items attempted.</li>
        <li><strong>Practised</strong>: at least four different practice items attempted (or all of them, if fewer).</li>
        <li><strong>Provisionally mastered</strong>: at least 70 % of the practice items answered correctly and independently, including a numerical item where the lesson has one. A maths unit can also reach it by passing its readiness check (at least 80 %, no hints). “Provisional” because practice inside one lesson is weaker evidence than later, mixed retrieval.</li>
        <li><strong>Due for review</strong>: provisionally mastered, and the review date has passed.</li>
      </ul>
      <p>Explanations in words are self-assessed against a rubric. The app cannot grade them reliably, so it does not pretend to. You can demote any item (“treat as not mastered”); you cannot promote one by hand.</p>
      <h2>Spaced review</h2>
      <p>An item enters the review schedule when it first becomes provisionally mastered. Reviews fall due after {INTERVALS_DAYS.join(', ')} days. A review round asks two items from the lesson, choosing parameterised items with fresh numbers first, and mixes several lessons together. Passing (every review item correct without hints) moves it to the next interval. Missing any item returns it to the first interval.</p>
      <h2>Recommendations</h2>
      <ul>
        <li><strong>R1 Next on route</strong>: the first written item on your chosen route that is not provisionally mastered. Maths units you chose to skip count as done.</li>
        <li><strong>R2 Consider first</strong>: required prerequisites of that item for which there is no evidence.</li>
        <li><strong>R3 Continue</strong>: the most recently opened item that is not mastered.</li>
        <li><strong>R4 Reviews</strong>: items whose review date has passed, oldest first.</li>
      </ul>
      <p>Prerequisites produce warnings, never locks. You may continue past a warning, and the app records that you chose to.</p>
      <h2>Numerical answers</h2>
      <p>Numbers are converted to SI before comparison, so equivalent units are accepted (7.2 MJ for 2 kWh). The default tolerance is 1 % of the expected value, which suits three-significant-figure data; some items set their own. A unit for a different kind of quantity (amperes where watts are asked for) is marked wrong with an explanation. A missing or unknown unit is not counted as an attempt; you are asked to fix it. Conversion exercises require the target unit.</p>
      <p>Decimal input: either a comma or a point may be the decimal separator, but not both in one number. A comma is always a decimal separator here, so “1,234” means 1.234; the app shows how it read your number. Thousands may be grouped with spaces in threes (“7 200 000”). Scientific notation: 3e8, 3×10^8, 1,6e-19.</p>
      <p>Diagnosis of wrong answers is cautious. When a number matches a known mistake for that exercise (for example multiplying by 3.6 instead of dividing), the app says what that mistake is. Otherwise it only suggests possibilities (a power-of-ten slip, a sign, rounding). Multi-step items can locate the first step that differs, which supports a firmer diagnosis than a final number alone.</p>
    </div>
  );
}

export function AboutPage() {
  return (
    <div class="page prose" style={{ maxWidth: 'var(--read)' }}>
      <span class="eyebrow">About</span>
      <h1>About this site</h1>
      <p>A private learning site for one adult learner: three connected physics tracks (High-School Physics, Physics for Electrician Training, First-Year College Physics) and a Mathematics Workshop. Lessons, hints, explanations, practice, simulations and progress tracking all work without any AI service.</p>
      <h2>What this site is not</h2>
      <ul>
        <li>It is not an electrical qualification and not an authorisation to carry out electrical work. All electrical experiments here are simulations. Do not work on energised (live) circuits. Practical work on installations belongs in supervised training with a qualified instructor and under the rules that apply in Bulgaria.</li>
        <li>It has not been reviewed by a qualified human educator or electrician. Numerical examples are checked by automated tests against independent hand calculations. That is useful, but it is not professional review.</li>
        <li>Its Bulgarian curriculum alignment is provisional, because the official documents could not be inspected while it was built.</li>
      </ul>
      <h2>No AI tutor</h2>
      <p>There is deliberately no chat box. Instead, each exercise and lesson has a clearly labelled “Copy question &amp; context” button that copies the text to your clipboard, so you can paste it into a tutor or assistant of your choice. A live AI tutor may be added later only after its costs, privacy and limits are checked and you approve it.</p>
      <h2>Notation</h2>
      <p>SI units and metric examples throughout; European (IEC-style) circuit symbols, with a legend wherever a circuit appears. Bulgarian mains is described as 230 V, 50 Hz.</p>
    </div>
  );
}
