import { useState } from 'preact/hooks';
import type { CurriculumNode, Exercise, SourceCitation } from '../../content/types';
import { getNode, SOURCE_MAP, TRACK_MAP, MODULE_MAP, nodeTrack } from '../../content';
import { actions, nodeEvidence, useData } from '../../app/state';
import { STATUS_LABEL, readinessScore } from '../../progress/mastery';
import { describeSchedule } from '../../progress/review';
import { NodeLink, Inline } from './Markup';
import { ExerciseCard, type ExerciseResult } from './Exercise';
import type { AttemptMode } from '../../progress/types';

export function TrackBadge({ track }: { track: string }) {
  const t = TRACK_MAP.get(track);
  return <span class="badge" data-track={track} title={t?.title} aria-label={t ? `Track ${t.letter}: ${t.title}` : track}>{t?.letter ?? '?'}</span>;
}

export function ContentChip({ status }: { status: string }) {
  const label = ({ planned: 'Planned', draft: 'Draft', 'source-checked': 'Source-checked', 'learner-ready': 'Learner-ready' } as Record<string, string>)[status] ?? status;
  return <span class="chip" data-status={status} title="Content status (see Curriculum map for criteria)">{label}</span>;
}

export function ProgressChip({ id }: { id: string }) {
  const data = useData();
  const n = getNode(id);
  if (!n || n.kind === 'planned') return null;
  const ev = nodeEvidence(data, id);
  const mathSkip = n.kind === 'math' && data.math[id]?.skippedWithWarning && ev.status !== 'mastered' && ev.status !== 'due';
  const glyph = { unseen: '○', learning: '◔', practiced: '◑', mastered: '●', due: '↻' }[ev.status];
  return <span class="chip" data-progress={ev.status} title={ev.reason}><span aria-hidden="true">{glyph}</span>{STATUS_LABEL[ev.status]}{mathSkip ? ' · skipped' : ''}</span>;
}

export function NodeRow({ id, showTrack = true }: { id: string; showTrack?: boolean }) {
  const n = getNode(id);
  if (!n) return <span class="muted">Unknown item {id}</span>;
  return (
    <span class="row" style={{ gap: '8px' }}>
      {showTrack && <TrackBadge track={nodeTrack(n)} />}
      <NodeLink id={id}><span class="node-title" data-planned={n.kind === 'planned' ? 'true' : undefined}>{n.title}</span></NodeLink>
      {n.kind === 'planned' ? <ContentChip status="planned" /> : <ProgressChip id={id} />}
    </span>
  );
}

/** Whether a prerequisite has enough evidence not to warn about. */
export function prereqSatisfied(data: ReturnType<typeof useData>, id: string): boolean {
  const n = getNode(id);
  if (!n || n.kind === 'planned') return true; // planned prerequisites cannot be required evidence
  const st = nodeEvidence(data, id).status;
  if (n.kind === 'math') return st === 'mastered' || st === 'due' || !!data.math[id]?.skippedWithWarning || !!data.math[id]?.selfDeclared;
  return st === 'practiced' || st === 'mastered' || st === 'due';
}

export function PrereqWarning({ node }: { node: CurriculumNode }) {
  const data = useData();
  const missing = node.prerequisites.required.filter((p) => !prereqSatisfied(data, p));
  if (missing.length === 0 || data.prereqAck[node.id]) return null;
  return (
    <div class="notice warn" role="note">
      <strong>Prerequisites without evidence yet</strong>
      <p class="small">This is a warning, not a lock. The items below are required background; the app has no record of you practising them. Each maths unit has a short readiness check, so if you already know the material you can prove it in a few minutes.</p>
      <ul class="stack" style={{ margin: 0, paddingLeft: '1.1em', gap: '4px' }}>{missing.map((m) => <li key={m}><NodeRow id={m} /></li>)}</ul>
      <div class="btn-row"><button type="button" class="btn quiet" onClick={() => actions.ackPrereq(node.id)}>Continue with this lesson anyway</button></div>
    </div>
  );
}

export function Breadcrumb({ node }: { node: CurriculumNode }) {
  const track = TRACK_MAP.get(nodeTrack(node));
  const mod = MODULE_MAP.get(node.module);
  return (
    <nav aria-label="Breadcrumb" class="small muted row" style={{ gap: '6px' }}>
      <a href={`#track-${track?.id}`}>{track?.title}</a><span aria-hidden="true">›</span><span>{mod?.title}</span>
    </nav>
  );
}

export function Sources({ sources }: { sources: SourceCitation[] }) {
  return (
    <ul class="stack small" style={{ paddingLeft: '1.1em', margin: 0, gap: '6px' }}>
      {sources.map((s, i) => {
        const src = SOURCE_MAP.get(s.source);
        return (
          <li key={i}>
            <strong>{src?.title ?? s.source}</strong>{src?.edition ? ` (${src.edition})` : ''} — {s.locator}. <span class="muted">Used for: {s.usedFor}</span>
            {src && <><br /><span class="muted">{src.license}. {src.verification}</span> <a href="#sources">Registry</a></>}
          </li>
        );
      })}
    </ul>
  );
}

export function Notes({ node }: { node: string }) {
  const data = useData();
  const [text, setText] = useState(data.notes[node]?.text ?? '');
  const [saved, setSaved] = useState(false);
  return (
    <div class="stack">
      <label for={`note-${node}`} class="small">Your notes for this page (saved with your progress)</label>
      <textarea id={`note-${node}`} value={text} onInput={(e) => { setText((e.target as HTMLTextAreaElement).value); setSaved(false); }} />
      <div class="btn-row">
        <button class="btn secondary" type="button" onClick={() => { actions.setNote(node, text); setSaved(true); }}>Save note</button>
        {saved && <span class="small muted" role="status">Saved.</span>}
      </div>
    </div>
  );
}

// window.prompt() is blocked in the claude.ai frame, so difficulties use an inline form
export function DifficultyForm({ node }: { node: string }) {
  const [t, setT] = useState('');
  const [done, setDone] = useState(false);
  return (
    <form class="stack" onSubmit={(e) => { e.preventDefault(); if (t.trim()) { actions.addDifficulty(t.trim(), node); setT(''); setDone(true); } }}>
      <label for={`diff-${node}`} class="small">Record a recurring difficulty (goes to your Difficulties notebook)</label>
      <div class="answer-row"><input id={`diff-${node}`} type="text" value={t} onInput={(e) => { setT((e.target as HTMLInputElement).value); setDone(false); }} style={{ width: 'min(28rem,100%)' }} /><button class="btn quiet" type="submit" disabled={!t.trim()}>Add</button>{done && <span class="small muted" role="status">Added.</span>}</div>
    </form>
  );
}

export function BookmarkButton({ id }: { id: string }) {
  const data = useData();
  const on = data.bookmarks.includes(id);
  return <button type="button" class="btn quiet" aria-pressed={on} onClick={() => actions.toggleBookmark(id)}>{on ? '★ Bookmarked' : '☆ Bookmark'}</button>;
}

export function EvidencePanel({ id }: { id: string }) {
  const data = useData();
  const ev = nodeEvidence(data, id);
  const n = getNode(id);
  if (!n || n.kind === 'planned') return null;
  return (
    <div class="card stack" style={{ gap: '8px' }}>
      <span class="eyebrow">Your evidence</span>
      <ProgressChip id={id} />
      <p class="small"><Inline text={ev.reason} /></p>
      <dl class="dl small">
        <dt>Independent</dt><dd class="num">{ev.independent} / {ev.total}</dd>
        <dt>Hinted only</dt><dd class="num">{ev.hintedOnly}</dd>
        <dt>Revealed only</dt><dd class="num">{ev.revealedOnly}</dd>
      </dl>
      <p class="small muted">{describeSchedule(data.reviews[id])}</p>
      {(ev.status === 'mastered' || ev.status === 'due') && <button class="btn quiet" type="button" onClick={() => actions.demote(id, true)}>Treat as not mastered</button>}
      {data.demoted[id] && <button class="btn quiet" type="button" onClick={() => actions.demote(id, false)}>Undo “not mastered”</button>}
      <a class="small" href="#progress-rules">How progress is decided</a>
    </div>
  );
}

/** Practice set with learning / assessment modes. */
export function PracticeSet({ node, title, version, items }: { node: string; title: string; version: number; items: Exercise[] }) {
  const data = useData();
  const mode = data.prefs.mode;
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<Record<string, ExerciseResult>>({});
  const [revealed, setRevealed] = useState(false);
  const answered = Object.keys(results).length;
  const setMode = (m: 'learn' | 'assess') => { actions.setPref('mode', m); setRound(round + 1); setResults({}); setRevealed(false); };
  const ind = Object.values(results).filter((r) => r.correct && r.support === 'independent').length;
  return (
    <div class="stack">
      <div class="row" style={{ justifyContent: 'space-between' }}>
        <div class="mode-switch" role="group" aria-label="Practice mode">
          <button type="button" aria-pressed={mode === 'learn'} onClick={() => setMode('learn')}>Learning mode</button>
          <button type="button" aria-pressed={mode === 'assess'} onClick={() => setMode('assess')}>Assessment mode</button>
        </div>
        <span class="small muted">{mode === 'learn' ? 'Hints available; instant feedback; retry allowed.' : 'No hints; one answer per item; results at the end.'}</span>
      </div>
      {items.map((ex, i) => (
        <ExerciseCard key={`${round}-${ex.id}`} node={node} nodeTitle={title} version={version} ex={ex} index={i} mode={mode as AttemptMode}
          showFeedback={mode === 'assess' ? revealed : undefined} onResult={(r) => setResults((s) => (s[ex.id] && mode === 'learn' ? s : { ...s, [ex.id]: r }))} />
      ))}
      {mode === 'assess' && (
        <div class="card stack">
          {!revealed ? (
            <>
              <p>{answered} of {items.length} answered.</p>
              <div class="btn-row"><button class="btn" type="button" onClick={() => setRevealed(true)}>Finish and show results</button></div>
            </>
          ) : (
            <>
              <p><strong>Result: {ind} of {items.length} correct.</strong> {items.length - answered > 0 ? `${items.length - answered} left unanswered.` : ''} Feedback is now shown on each item.</p>
              <div class="btn-row"><button class="btn secondary" type="button" onClick={() => { setRound(round + 1); setResults({}); setRevealed(false); }}>Start the assessment again</button></div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/** Readiness check runner for math units (no hints, results at the end). */
export function ReadinessCheck({ node, title, version, items, onDone }: { node: string; title: string; version: number; items: Exercise[]; onDone?: (passed: boolean) => void }) {
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<Record<string, ExerciseResult>>({});
  const [finished, setFinished] = useState<null | { score: number; total: number; passed: boolean }>(null);
  const finish = () => {
    const fake = Object.entries(results).map(([ex, r]) => ({ ex, correct: r.correct, support: r.support }));
    const s = readinessScore(fake as never, items.length);
    setFinished(s);
    actions.readinessResult(node, s.score, s.total, s.passed);
    onDone?.(s.passed);
  };
  return (
    <div class="stack">
      <p class="small">{items.length} short items, no hints. Passing (at least 80 % correct) records this unit as provisionally mastered, so lessons stop warning about it. You can retake it at any time.</p>
      {items.map((ex, i) => (
        <ExerciseCard key={`${round}-${ex.id}`} node={node} nodeTitle={`${title} (readiness check)`} version={version} ex={ex} index={i} mode="readiness" single showFeedback={!!finished}
          onResult={(r) => setResults((s) => ({ ...s, [ex.id]: r }))} />
      ))}
      <div class="card stack">
        {!finished ? (
          <div class="btn-row"><span>{Object.keys(results).length} of {items.length} answered.</span><button class="btn" type="button" onClick={finish} disabled={Object.keys(results).length === 0}>Finish readiness check</button></div>
        ) : (
          <>
            <p role="status"><strong>{finished.passed ? 'Passed' : 'Not yet'}: {finished.score} of {finished.total} correct.</strong> {finished.passed ? 'This unit now counts as provisionally mastered.' : 'Work through the unit (or the items you missed), then try again.'}</p>
            <div class="btn-row"><button class="btn secondary" type="button" onClick={() => { setRound(round + 1); setResults({}); setFinished(null); }}>Retake</button></div>
          </>
        )}
      </div>
    </div>
  );
}
