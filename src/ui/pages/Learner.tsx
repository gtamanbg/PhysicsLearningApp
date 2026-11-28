import { useMemo, useState } from 'preact/hooks';
import { DIAGNOSTIC } from '../../content/diagnostic';
import { NODES, getNode, isDelivered, nodeTrack } from '../../content';
import type { Exercise } from '../../content/types';
import { actions, useData, uid } from '../../app/state';
import { dueNodes, INTERVALS_DAYS } from '../../progress/review';
import { mulberry32 } from '../../lib/rng';
import { ExerciseCard, type ExerciseResult } from '../components/Exercise';
import { NodeRow, TrackBadge } from '../components/NodeParts';
import { NodeLink } from '../components/Markup';
import { GeneralSyllabus } from '../components/GeneralSyllabus';

// ---------------------------------------------------------------- review

function pickReviewItems(nodeId: string, data: ReturnType<typeof useData>, n = 2): Exercise[] {
  const node = getNode(nodeId);
  if (!isDelivered(node)) return [];
  const last = new Map<string, string>();
  for (const a of data.attempts) if (a.node === nodeId) last.set(a.ex, a.ts);
  // prefer parameterised items (fresh numbers), then the least recently attempted
  const sorted = [...node.practice].filter((e) => e.kind !== 'open').sort((a, b) => (a.kind === 'param' ? -1 : 0) - (b.kind === 'param' ? -1 : 0) || (last.get(a.id) ?? '').localeCompare(last.get(b.id) ?? ''));
  return sorted.slice(0, n);
}

export function ReviewPage() {
  const data = useData();
  const due = dueNodes(data).slice(0, 4);
  const [round, setRound] = useState(0);
  const items = useMemo(() => {
    const all = due.flatMap((id) => pickReviewItems(id, data).map((ex) => ({ node: id, ex })));
    const rnd = mulberry32(round + new Date().getDate());
    for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
    return all;
  }, [due.join(','), round]);
  const [results, setResults] = useState<Record<string, ExerciseResult>>({});
  const [finished, setFinished] = useState<Record<string, boolean> | null>(null);
  const upcoming = Object.entries(data.reviews).filter(([, r]) => new Date(r.due) > new Date()).sort((a, b) => a[1].due.localeCompare(b[1].due)).slice(0, 8);

  const finish = () => {
    const out: Record<string, boolean> = {};
    for (const id of due) {
      const mine = items.filter((it) => it.node === id);
      out[id] = mine.length > 0 && mine.every((it) => { const r = results[`${id}:${it.ex.id}`]; return r && r.correct && r.support === 'independent'; });
      actions.completeReview(id, out[id]);
    }
    setFinished(out);
  };

  return (
    <div class="page" style={{ maxWidth: '52rem' }}>
      <header class="page-head"><span class="eyebrow">Spaced review</span><h1>Mixed review</h1>
        <p class="small muted">Items from different lessons are mixed together, because retrieving under mixed conditions is closer to how knowledge is used. Passing a lesson’s review (every one of its review items correct without hints) moves it up one box; missing any sends it back to box 1. Intervals: {INTERVALS_DAYS.join(', ')} days.</p></header>
      {due.length === 0 && !finished && <div class="notice"><strong>No reviews are due.</strong><span class="small">Reviews begin one day after an item is provisionally mastered.</span></div>}
      {due.length > 0 && !finished && (
        <>
          <p>{due.length} item{due.length > 1 ? 's' : ''} due: {due.map((d, i) => <span key={d}>{i ? ', ' : ''}{getNode(d)?.title}</span>)}.</p>
          {items.map((it, i) => (
            <ExerciseCard key={`${round}-${it.node}-${it.ex.id}`} node={it.node} nodeTitle={getNode(it.node)?.title ?? it.node} version={(getNode(it.node) as { version: number }).version} ex={it.ex} index={i} mode="review" single
              onResult={(r) => setResults((s) => ({ ...s, [`${it.node}:${it.ex.id}`]: r }))} />
          ))}
          <div class="btn-row"><button class="btn" type="button" onClick={finish} disabled={Object.keys(results).length === 0}>Finish review</button></div>
        </>
      )}
      {finished && (
        <div class="card stack">
          <h2 style={{ fontSize: 'var(--step-1)' }}>Review recorded</h2>
          {Object.entries(finished).map(([id, ok]) => <p key={id}>{ok ? '✓' : '↺'} {getNode(id)?.title}: {ok ? 'passed — next review later' : 'not passed — back to box 1 (due tomorrow)'}</p>)}
          <div class="btn-row"><button class="btn secondary" type="button" onClick={() => { setFinished(null); setResults({}); setRound(round + 1); }}>Done</button></div>
        </div>
      )}
      {upcoming.length > 0 && (
        <section class="stack"><h2 style={{ fontSize: 'var(--step-1)' }}>Upcoming reviews</h2>
          <table class="data"><thead><tr><th>Item</th><th>Box</th><th>Due</th></tr></thead><tbody>{upcoming.map(([id, r]) => <tr key={id}><td><NodeLink id={id}>{getNode(id)?.title}</NodeLink></td><td class="num">{r.box + 1}</td><td class="num">{new Date(r.due).toLocaleDateString('en-GB')}</td></tr>)}</tbody></table>
        </section>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- notebook

export function NotebookPage() {
  const data = useData();
  const [text, setText] = useState('');
  const open = data.difficulties.filter((d) => !d.resolved);
  const resolved = data.difficulties.filter((d) => d.resolved);
  const tagCounts = open.reduce<Record<string, number>>((m, d) => { if (d.tag) m[d.tag] = (m[d.tag] ?? 0) + 1; return m; }, {});
  return (
    <div class="page" style={{ maxWidth: '56rem' }}>
      <header class="page-head"><span class="eyebrow">Notebook</span><h1>Bookmarks, notes and difficulties</h1></header>
      <section class="card stack"><h2 style={{ fontSize: 'var(--step-1)' }}>Bookmarks</h2>
        {data.bookmarks.length ? <ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{data.bookmarks.map((b) => <li key={b} class="row" style={{ justifyContent: 'space-between' }}><NodeRow id={b} /><button class="btn quiet" type="button" onClick={() => actions.toggleBookmark(b)}>Remove</button></li>)}</ul> : <p class="small muted">No bookmarks yet. Use “☆ Bookmark” on any lesson.</p>}
      </section>
      <section class="card stack"><h2 style={{ fontSize: 'var(--step-1)' }}>Notes</h2>
        {Object.keys(data.notes).length ? Object.entries(data.notes).map(([id, n]) => <div key={id} class="stack" style={{ gap: '4px' }}><NodeRow id={id} /><p style={{ whiteSpace: 'pre-wrap' }}>{n.text}</p><span class="small muted">Updated {new Date(n.updated).toLocaleString('en-GB')}</span></div>) : <p class="small muted">No notes yet. Each lesson has a notes box at the end.</p>}
      </section>
      <section class="card stack"><h2 style={{ fontSize: 'var(--step-1)' }}>Recurring difficulties</h2>
        <p class="small muted">Entries marked “auto” were added when an answer matched a known misconception for that exercise. They are suggestions about what happened, based on the number you entered, not a verdict.</p>
        {Object.keys(tagCounts).length > 0 && <p class="small">Open by category: {Object.entries(tagCounts).map(([t, c]) => `${t} × ${c}`).join(' · ')}</p>}
        <form class="answer-row" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { actions.addDifficulty(text.trim()); setText(''); } }}>
          <label for="nd" class="sr-only">New difficulty</label>
          <input id="nd" type="text" value={text} onInput={(e) => setText((e.target as HTMLInputElement).value)} placeholder="Describe something you keep getting wrong" style={{ width: 'min(30rem,100%)' }} /><button class="btn secondary" type="submit" disabled={!text.trim()}>Add</button>
        </form>
        <ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {open.map((d) => (
            <li key={d.id} class="notice">
              <span class="row" style={{ gap: '6px' }}>{d.auto && <span class="chip">auto</span>}{d.tag && <span class="chip">{d.tag}</span>}{d.node && <NodeLink id={d.node}>{getNode(d.node)?.title}</NodeLink>}<span class="small muted">{new Date(d.created).toLocaleDateString('en-GB')}</span></span>
              <span>{d.text}</span>
              <div class="btn-row"><button class="btn quiet" type="button" onClick={() => actions.resolveDifficulty(d.id, true)}>Mark resolved</button><button class="btn quiet" type="button" onClick={() => actions.deleteDifficulty(d.id)}>Delete</button></div>
            </li>
          ))}
        </ul>
        {resolved.length > 0 && <details><summary>{resolved.length} resolved</summary><ul>{resolved.map((d) => <li key={d.id}>{d.text} <button class="btn quiet" type="button" onClick={() => actions.resolveDifficulty(d.id, false)}>Reopen</button></li>)}</ul></details>}
      </section>
    </div>
  );
}

// ---------------------------------------------------------------- diagnostic

export function DiagnosticPage() {
  const data = useData();
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<Record<string, ExerciseResult>>({});
  const [done, setDone] = useState(false);
  const prev = data.diagnostic;
  const answered = Object.keys(results).length;
  const finish = () => {
    const out: Record<string, 'correct' | 'incorrect' | 'dontknow'> = {};
    for (const it of DIAGNOSTIC) { const r = results[it.ex.id]; if (r) out[it.ex.id] = r.dontKnow ? 'dontknow' : r.correct ? 'correct' : 'incorrect'; }
    actions.saveDiagnostic(out);
    setDone(true);
  };
  const res = done ? data.diagnostic?.results ?? {} : prev && !answered ? prev.results : null;
  const gaps = (area: 'math' | 'physics') => DIAGNOSTIC.filter((d) => d.area === area && res && res[d.ex.id] && res[d.ex.id] !== 'correct');
  return (
    <div class="page" style={{ maxWidth: '52rem' }}>
      <header class="page-head"><span class="eyebrow">Optional</span><h1>Starting diagnostic</h1>
        <p class="small muted">{DIAGNOSTIC.length} short items: {DIAGNOSTIC.filter((d) => d.area === 'math').length} on mathematics and {DIAGNOSTIC.filter((d) => d.area === 'physics').length} on physics ideas. There is an “I do not know” button on every item; using it is more useful than guessing. Results are reported separately for mathematics gaps and physics misunderstandings. Nothing here counts towards mastery.</p></header>
      {res && (
        <section class="card stack">
          <h2 style={{ fontSize: 'var(--step-1)' }}>Results {prev && !done ? `from ${new Date(prev.ts).toLocaleDateString('en-GB')}` : ''}</h2>
          <h3>Mathematics to refresh</h3>
          {gaps('math').length ? gaps('math').map((g) => <div key={g.ex.id} class="stack" style={{ gap: '2px' }}><NodeRow id={g.target} /><span class="small muted">Probe: {g.probes} — {res[g.ex.id] === 'dontknow' ? 'you said you did not know' : 'answer was not correct'}.</span></div>) : <p class="small">No mathematics gaps detected by these items.</p>}
          <h3>Physics ideas to revisit</h3>
          {gaps('physics').length ? gaps('physics').map((g) => <div key={g.ex.id} class="stack" style={{ gap: '2px' }}><NodeRow id={g.target} /><span class="small muted">Probe: {g.probes}.</span></div>) : <p class="small">No physics misunderstandings detected by these items.</p>}
          <p class="small muted">One item per skill is a rough screen, not a test. A wrong answer may be a slip; a right answer may be a lucky guess.</p>
          <div class="btn-row"><a class="btn" href="#dashboard">Go to the dashboard</a><button type="button" class="btn quiet" onClick={() => { setDone(false); setResults({}); setRound(round + 1); actions.saveDiagnostic({}); }}>Take it again</button></div>
        </section>
      )}
      {!done && (
        <>
          {DIAGNOSTIC.map((d, i) => (
            <div key={`${round}-${d.ex.id}`} class="stack" style={{ gap: '4px' }}>
              <span class="small muted">{d.area === 'math' ? 'Mathematics' : 'Physics'} · {d.probes}</span>
              <ExerciseCard node="diagnostic" nodeTitle="Starting diagnostic" version={1} ex={d.ex} index={i} mode="diagnostic" single allowDontKnow showFeedback={false} onResult={(r) => setResults((s) => ({ ...s, [d.ex.id]: r }))} />
            </div>
          ))}
          <div class="card btn-row"><span>{answered} of {DIAGNOSTIC.length} answered.</span><button class="btn" type="button" disabled={answered === 0} onClick={finish}>See my results</button></div>
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- syllabus mapping

export function SyllabusPage() {
  const data = useData();
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const elNodes = NODES.filter((n) => nodeTrack(n) === 'el' || ['hs-electrical-quantities', 'hs-measurement', 'hs-work-energy-power'].includes(n.id));
  const update = (id: string, patch: Partial<(typeof data.syllabus)[number]>) => actions.setSyllabus(data.syllabus.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  return (
    <div class="page" style={{ maxWidth: '56rem' }}>
      <header class="page-head"><span class="row"><TrackBadge track="el" /><span class="eyebrow">Track B</span></span><h1>Map your electrician-course syllabus</h1>
        <p class="small">Track B is preparatory. Below is the general national standard for the profession, mapped to this app. When you choose a course, add its own topics in “Your syllabus” and link them to lessons. Your syllabus is saved with your progress and included in exports.</p></header>
      <GeneralSyllabus />
      <h2 style={{ fontSize: 'var(--step-1)' }}>Your syllabus</h2>
      <form class="card stack" onSubmit={(e) => { e.preventDefault(); if (title.trim()) { actions.setSyllabus([...data.syllabus, { id: uid('s-'), code: code.trim(), title: title.trim(), notes: '', links: [] }]); setCode(''); setTitle(''); } }}>
        <div class="row">
          <div class="control"><label for="sc">Code (optional)</label><input id="sc" type="text" value={code} onInput={(e) => setCode((e.target as HTMLInputElement).value)} style={{ padding: '6px 8px', border: '1px solid var(--line)', borderRadius: '6px', background: 'var(--bg)' }} /></div>
          <div class="control" style={{ flex: 1, minWidth: '14rem' }}><label for="st">Syllabus topic</label><input id="st" type="text" value={title} onInput={(e) => setTitle((e.target as HTMLInputElement).value)} placeholder="e.g. Тема 3: Закон на Ом" style={{ padding: '6px 8px', border: '1px solid var(--line)', borderRadius: '6px', background: 'var(--bg)' }} /></div>
        </div>
        <div><button class="btn" type="submit" disabled={!title.trim()}>Add topic</button></div>
      </form>
      {data.syllabus.length === 0 && <p class="small muted">No syllabus topics yet.</p>}
      {data.syllabus.map((s) => (
        <div key={s.id} class="card stack">
          <div class="row" style={{ justifyContent: 'space-between' }}><strong>{s.code ? `${s.code} · ` : ''}{s.title}</strong><button class="btn quiet" type="button" onClick={() => actions.setSyllabus(data.syllabus.filter((x) => x.id !== s.id))}>Remove</button></div>
          <div class="control"><label for={`sl-${s.id}`}>Link a lesson</label>
            <select id={`sl-${s.id}`} value="" onChange={(e) => { const v = (e.target as HTMLSelectElement).value; if (v && !s.links.includes(v)) update(s.id, { links: [...s.links, v] }); }} style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)' }}>
              <option value="">Choose…</option>{elNodes.map((n) => <option key={n.id} value={n.id}>{n.title}{n.kind === 'planned' ? ' (planned)' : ''}</option>)}
            </select></div>
          {s.links.length > 0 && <ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{s.links.map((l) => <li key={l} class="row" style={{ justifyContent: 'space-between' }}><NodeRow id={l} /><button class="btn quiet" type="button" onClick={() => update(s.id, { links: s.links.filter((x) => x !== l) })}>Unlink</button></li>)}</ul>}
          <label class="small" for={`sn-${s.id}`}>Notes (e.g. what the course covers that the app does not)</label>
          <textarea id={`sn-${s.id}`} value={s.notes} onChange={(e) => update(s.id, { notes: (e.target as HTMLTextAreaElement).value })} />
        </div>
      ))}
    </div>
  );
}
