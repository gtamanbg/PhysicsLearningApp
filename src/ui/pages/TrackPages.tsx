import { useMemo, useState } from 'preact/hooks';
import { TRACKS, MODULE_MAP, getNode, isDelivered, NODES } from '../../content';
import type { Exercise, Track } from '../../content/types';
import { actions, useData } from '../../app/state';
import { ContentChip, NodeRow, ProgressChip, TrackBadge, prereqSatisfied } from '../components/NodeParts';
import { NodeLink, Inline } from '../components/Markup';
import { ExerciseCard, type ExerciseResult } from '../components/Exercise';

export function TrackPage({ track }: { track: Track }) {
  const data = useData();
  return (
    <div class="page">
      <header class="page-head">
        <span class="row"><TrackBadge track={track.id} /><span class="eyebrow">Track {track.letter}</span></span>
        <h1>{track.title}</h1>
        <p class="muted" lang="bg">{track.bgTitle}</p>
        <p style={{ maxWidth: '48rem' }}>{track.summary}</p>
        <ul class="small stack" style={{ margin: 0, paddingLeft: '1.1em', gap: '4px', maxWidth: '52rem' }}>{track.scope.map((s) => <li key={s}><Inline text={s} /></li>)}</ul>
        {track.id === 'el' && <div class="btn-row"><a class="btn quiet" href="#syllabus">Map your electrician-course syllabus</a></div>}
      </header>

      {track.mathOverview.length > 0 && (
        <section class="card stack" aria-labelledby="mo-h">
          <h2 id="mo-h" style={{ fontSize: 'var(--step-1)' }}>Mathematics prerequisites for this track</h2>
          <p class="small">The units below are used somewhere in this track. You do not need all of them before you start: each lesson lists its own maths at the top. An optional readiness check samples them so you can see what to refresh.</p>
          <ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0, gap: '6px' }}>{track.mathOverview.map((m) => <li key={m}><NodeRow id={m} showTrack={false} /></li>)}</ul>
          <GroupReadiness keyId={`track-${track.id}`} units={track.mathOverview} />
        </section>
      )}

      {track.modules.map((mid) => {
        const m = MODULE_MAP.get(mid)!;
        const mathNeeded = [...new Set(m.nodes.flatMap((id) => { const n = getNode(id); return n && n.kind === 'lesson' ? n.math.map((x) => x.unit) : []; }))];
        return (
          <section key={mid} class="map-module" aria-labelledby={`${mid}-h`}>
            <header>
              <div class="stack" style={{ gap: '2px' }}><h2 id={`${mid}-h`} style={{ fontSize: 'var(--step-1)' }}>{m.title}{m.optional ? ' (optional)' : ''}</h2><span class="small muted">{m.summary}</span></div>
              {mathNeeded.length > 0 && <span class="small">Maths: {mathNeeded.map((u, i) => <span key={u}>{i ? ', ' : ''}<NodeLink id={u}>{getNode(u)?.title}</NodeLink>{prereqSatisfied(data, u) ? ' ✓' : ''}</span>)}</span>}
            </header>
            <ol>
              {m.nodes.map((id) => {
                const n = getNode(id);
                if (!n) return <li key={id} class="muted">Missing: {id}</li>;
                const crossListed = n.kind !== 'math' && n.kind !== 'planned' && n.track !== track.id;
                return (
                  <li key={id}>
                    <a href={`#${id}`}>
                      <span class="stack" style={{ gap: '2px' }}>
                        <span class="node-title" data-planned={n.kind === 'planned' ? 'true' : undefined}>{n.title}{n.kind === 'planned' && n.optional ? ' (optional)' : ''}</span>
                        <span class="small muted">{n.summary}{crossListed ? ' — shared with Track A.' : ''}</span>
                      </span>
                      <span class="row" style={{ gap: '6px', alignSelf: 'start' }}><ContentChip status={n.status} />{isDelivered(n) && <ProgressChip id={id} />}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

/** Optional readiness check that samples one readiness item from each unit. */
export function GroupReadiness({ keyId, units }: { keyId: string; units: string[] }) {
  const data = useData();
  const [open, setOpen] = useState(false);
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<Record<string, ExerciseResult>>({});
  const [done, setDone] = useState(false);
  const items = useMemo(() => units.flatMap((u) => { const n = getNode(u); return n && n.kind === 'math' && n.readiness.length ? [{ unit: u, ex: n.readiness[round % n.readiness.length] as Exercise, title: n.title, version: n.version }] : []; }), [units.join(','), round]);
  const prev = data.readinessChecks[keyId];
  if (!open) return <div class="btn-row"><button class="btn secondary" type="button" onClick={() => setOpen(true)}>Take the optional readiness check ({items.length} items)</button>{prev && <span class="small muted">Last: {prev.score}/{prev.total} on {new Date(prev.ts).toLocaleDateString('en-GB')}</span>}</div>;
  const weak = items.filter((it) => results[`${it.unit}:${it.ex.id}`] && !results[`${it.unit}:${it.ex.id}`].correct);
  return (
    <div class="stack">
      <p class="small">One item per unit, no hints, results at the end. “I do not know” is a fine answer.</p>
      {items.map((it, i) => <ExerciseCard key={`${round}-${it.unit}-${it.ex.id}`} node={it.unit} nodeTitle={`${it.title} (track readiness)`} version={it.version} ex={it.ex} index={i} mode="readiness" single allowDontKnow showFeedback={done} onResult={(r) => setResults((s) => ({ ...s, [`${it.unit}:${it.ex.id}`]: r }))} />)}
      {!done ? <div class="btn-row"><button class="btn" type="button" onClick={() => { setDone(true); actions.groupReadiness(keyId, Object.values(results).filter((r) => r.correct).length, items.length); }}>Finish</button></div> : (
        <div class="notice">
          <strong>{Object.values(results).filter((r) => r.correct).length} of {items.length} correct.</strong>
          {weak.length ? <><span class="small">Suggested refreshers:</span>{weak.map((w) => <NodeRow key={w.unit} id={w.unit} showTrack={false} />)}</> : <span class="small">No gaps found in this sample. A single item per unit is only a rough check.</span>}
          <div><button class="btn quiet" type="button" onClick={() => { setRound(round + 1); setResults({}); setDone(false); }}>Take another sample</button></div>
        </div>
      )}
    </div>
  );
}

export function MapPage() {
  const [filter, setFilter] = useState<'all' | 'written' | 'planned'>('all');
  const counts = { written: NODES.filter(isDelivered).length, planned: NODES.filter((n) => n.kind === 'planned').length };
  return (
    <div class="page">
      <header class="page-head">
        <span class="eyebrow">Curriculum map</span>
        <h1>The whole curriculum</h1>
        <p style={{ maxWidth: '52rem' }}>Every track, module and lesson with a stable identifier. Written content is marked with its status; planned items show only their place, summary and prerequisites, and are excluded from completion counts.</p>
        <div class="notice small">
          <strong>Content states</strong>
          <span><strong>Planned</strong> — title, place and prerequisites only. <strong>Draft</strong> — written, not yet passing the checks. <strong>Source-checked</strong> — passes the structural validator, its numbers are checked by independent test fixtures, and its explanations were written against the cited references. <strong>Learner-ready</strong> — source-checked and its visuals and interactives pass the end-to-end tests. None of this is review by a qualified human educator or electrician, which has not taken place.</span>
        </div>
        <div class="mode-switch" role="group" aria-label="Filter">
          {(['all', 'written', 'planned'] as const).map((f) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === 'all' ? `All (${counts.written + counts.planned})` : f === 'written' ? `Written (${counts.written})` : `Planned (${counts.planned})`}</button>)}
        </div>
      </header>
      {TRACKS.map((t) => (
        <section key={t.id} class="map-track" aria-labelledby={`map-${t.id}`}>
          <h2 id={`map-${t.id}`} class="row"><TrackBadge track={t.id} /> <a href={`#track-${t.id}`}>{t.title}</a></h2>
          {t.modules.map((mid) => {
            const m = MODULE_MAP.get(mid)!;
            const ids = m.nodes.filter((id) => { const n = getNode(id); return filter === 'all' || (filter === 'written' ? isDelivered(n) : n?.kind === 'planned'); });
            if (!ids.length) return null;
            return (
              <div key={mid} class="map-module">
                <header><strong>{m.title}</strong><span class="small muted mono">{mid}</span></header>
                <ol>{ids.map((id) => { const n = getNode(id)!; return (
                  <li key={id}><a href={`#${id}`}><span class="stack" style={{ gap: '2px' }}><span class="node-title" data-planned={n.kind === 'planned' ? 'true' : undefined}>{n.title}</span><span class="small muted mono">{id}{n.prerequisites.required.length ? ` · requires ${n.prerequisites.required.join(', ')}` : ''}</span></span><span class="row" style={{ gap: '6px', alignSelf: 'start' }}><ContentChip status={n.status} />{isDelivered(n) && <ProgressChip id={id} />}</span></a></li>
                ); })}</ol>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
