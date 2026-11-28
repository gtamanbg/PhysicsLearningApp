import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lesson, MathUnit, PlannedNode, Section } from '../../content/types';
import { getNode, NODES, MODULE_MAP, TRACK_MAP, dependents } from '../../content';
import { actions, useData } from '../../app/state';
import { navigate, scrollToId } from '../../app/router';
import { Blocks } from '../components/Blocks';
import { Inline, LinkContext, NodeLink } from '../components/Markup';
import { BookmarkButton, Breadcrumb, ContentChip, DifficultyForm, EvidencePanel, Notes, NodeRow, PracticeSet, PrereqWarning, ProgressChip, ReadinessCheck, Sources, TrackBadge, prereqSatisfied } from '../components/NodeParts';
import { CopyContext } from '../components/CopyContext';
import { plain } from '../components/Exercise';

/** set by the "Return to lesson" button, consumed by the lesson page */
let pendingSection: string | null = null;
export function returnToLesson(node: string, section: string) {
  pendingSection = section;
  actions.clearReturnTo();
  navigate(node);
}

function useSectionTracking(node: string, ids: string[]) {
  const [current, setCurrent] = useState(ids[0]);
  const lastSaved = useRef<string | null>(null);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setCurrent(vis[0].target.id);
    }, { rootMargin: '-80px 0px -60% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [node]);
  useEffect(() => {
    const t = setTimeout(() => {
      if (current && current !== lastSaved.current) { lastSaved.current = current; actions.visit(node, current); }
    }, 1200);
    return () => clearTimeout(t);
  }, [current, node]);
  return current;
}

function Toc({ items, current }: { items: { id: string; title: string }[]; current: string }) {
  return (
    <nav aria-label="On this page" class="card">
      <span class="eyebrow">On this page</span>
      <ol>{items.map((s) => <li key={s.id}><a href={`#${s.id}`} data-noroute aria-current={s.id === current ? 'true' : undefined} onClick={(e) => { e.preventDefault(); scrollToId(s.id); }}>{s.title}</a></li>)}</ol>
    </nav>
  );
}

function SectionView({ s, node, label }: { s: Section; node: string; label: string }) {
  return (
    <LinkContext.Provider value={{ fromNode: node, section: s.id, label }}>
      <section id={s.id} class="section" tabIndex={-1} aria-labelledby={`${s.id}-h`}>
        <h2 id={`${s.id}-h`}><Inline text={s.title} /></h2>
        <div class="prose"><Blocks blocks={s.blocks} /></div>
      </section>
    </LinkContext.Provider>
  );
}

function ResumeOrReturn({ node, sectionIds }: { node: string; sectionIds: string[] }) {
  const data = useData();
  const last = data.visits[node]?.lastSection;
  const [shown, setShown] = useState(true);
  useEffect(() => {
    if (pendingSection) { const s = pendingSection; pendingSection = null; setShown(false); scrollToId(s); }
  }, [node]);
  if (!shown || !last || last === sectionIds[0] || !sectionIds.includes(last)) return null;
  return (
    <div class="notice"><span class="small">You were last reading “{document.getElementById(last)?.querySelector('h2')?.textContent ?? last}”.</span>
      <div class="btn-row"><button type="button" class="btn secondary" onClick={() => { setShown(false); scrollToId(last); }}>Resume there</button><button type="button" class="btn quiet" onClick={() => setShown(false)}>Dismiss</button></div></div>
  );
}

export function LessonPage({ lesson }: { lesson: Lesson }) {
  const data = useData();
  useEffect(() => { actions.visit(lesson.id); }, [lesson.id]);
  const toc = [
    { id: 'math-prep', title: 'Mathematics for this lesson' },
    { id: 'opening', title: 'Opening question' },
    ...lesson.sections.map((s) => ({ id: s.id, title: s.title.replace(/\$[^$]*\$/g, '…') })),
    { id: 'practice', title: 'Practice' },
    { id: 'review', title: 'Review' },
    { id: 'connections', title: 'Connections and sources' },
  ];
  const current = useSectionTracking(lesson.id, toc.map((t) => t.id));
  const track = TRACK_MAP.get(lesson.track)!;
  return (
    <div class="lesson">
      <div class="lesson-main">
        <header class="page-head">
          <Breadcrumb node={lesson} />
          <div class="row"><TrackBadge track={lesson.track} /><ContentChip status={lesson.status} /><ProgressChip id={lesson.id} /><span class="small muted">≈ {lesson.minutes} min</span></div>
          <h1><Inline text={lesson.title} /></h1>
          <p class="muted" lang="bg">{lesson.bgTitle}</p>
          <p><Inline text={lesson.summary} /></p>
          <div class="btn-row"><BookmarkButton id={lesson.id} /><CopyContext label="Copy lesson context" text={() => `Lesson: ${lesson.title} (${track.title})\nObjectives:\n- ${lesson.objectives.map(plain).join('\n- ')}\nKey points:\n- ${lesson.review.points.map(plain).join('\n- ')}`} /></div>
        </header>
        <PrereqWarning node={lesson} />
        <ResumeOrReturn node={lesson.id} sectionIds={toc.map((t) => t.id)} />
        <section class="stack" aria-labelledby="obj-h">
          <h2 id="obj-h" class="eyebrow">Objectives — after this lesson you can</h2>
          <ul class="objectives">{lesson.objectives.map((o, i) => <li key={i}><Inline text={o} /></li>)}</ul>
          {lesson.prerequisites.optional.length > 0 && <p class="small muted">Optional background: {lesson.prerequisites.optional.map((p, i) => <span key={p}>{i ? ', ' : ''}<NodeLink id={p}>{getNode(p)?.title ?? p}</NodeLink></span>)}</p>}
        </section>

        <LinkContext.Provider value={{ fromNode: lesson.id, section: 'math-prep', label: lesson.title }}>
          <section id="math-prep" class="math-box section" tabIndex={-1} aria-labelledby="math-prep-h">
            <h2 id="math-prep-h" style={{ border: 'none', padding: 0, fontSize: 'var(--step-1)' }}>Mathematics for this lesson</h2>
            <p class="small">These are the exact skills the lesson uses. Open a refresher if a skill feels rusty — the app remembers this spot and brings you back here. Or take its two-minute readiness check to skip it with evidence.</p>
            <ul>
              {lesson.math.map((m) => {
                const ok = prereqSatisfied(data, m.unit);
                return (
                  <li key={m.skill}>
                    <div><strong><Inline text={m.skill} /></strong><br /><span class="small muted"><Inline text={m.why} /></span></div>
                    <div class="row" style={{ gap: '6px' }}><NodeLink id={m.unit} class="btn secondary">{ok ? 'Review' : 'Prepare'}: {getNode(m.unit)?.title ?? m.unit}</NodeLink><ProgressChip id={m.unit} /></div>
                  </li>
                );
              })}
            </ul>
          </section>
        </LinkContext.Provider>

        <section id="opening" class="section" tabIndex={-1}>
          <h2>Opening question</h2>
          <div class="callout" data-kind="note"><p style={{ fontWeight: 600 }}><Inline text={lesson.opening.question} /></p></div>
          <div class="prose">{lesson.opening.body.map((b, i) => <p key={i}><Inline text={b} /></p>)}</div>
        </section>

        {lesson.sections.map((s) => <SectionView key={s.id} s={s} node={lesson.id} label={lesson.title} />)}

        <section id="practice" class="section" tabIndex={-1}>
          <h2>Practice</h2>
          <p class="small muted">Items progress from recognition to independent multi-step work. Only answers given without hints count as independent evidence.</p>
          <PracticeSet node={lesson.id} title={lesson.title} version={lesson.version} items={lesson.practice} />
        </section>

        <section id="review" class="section" tabIndex={-1}>
          <h2>Review</h2>
          <ul class="prose" style={{ paddingLeft: '1.2em' }}>{lesson.review.points.map((p, i) => <li key={i}><Inline text={p} /></li>)}</ul>
          {lesson.scopeNote && <div class="callout" data-kind="limits"><p><Inline text={lesson.scopeNote} /></p></div>}
        </section>

        <section id="connections" class="section" tabIndex={-1}>
          <h2>Connections and sources</h2>
          <h3>Connections to other tracks and lessons</h3>
          <ul class="stack" style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
            {lesson.connections.map((c) => (
              <li key={c.id} class="stack" style={{ gap: '2px' }}><span class="row" style={{ gap: '8px' }}><span class="chip">{c.relation}</span><NodeRow id={c.id} /></span><span class="small muted"><Inline text={c.note} /></span></li>
            ))}
          </ul>
          <p class="small muted">Transferable knowledge is recorded by these links only. Mastering this lesson does not mark the connected lessons as mastered.</p>
          <h3>Sources</h3>
          <Sources sources={lesson.sources} />
          <h3>Notes</h3>
          <Notes node={lesson.id} />
          <DifficultyForm node={lesson.id} />
        </section>
      </div>
      <aside class="lesson-aside">
        <Toc items={toc} current={current} />
        <EvidencePanel id={lesson.id} />
      </aside>
    </div>
  );
}

export function MathUnitPage({ unit }: { unit: MathUnit }) {
  const data = useData();
  useEffect(() => { actions.visit(unit.id); }, [unit.id]);
  const ret = data.returnTo && data.returnTo.node !== unit.id ? data.returnTo : undefined;
  const toc = [...unit.sections.map((s) => ({ id: s.id, title: s.title })), { id: 'practice', title: 'Practice' }, { id: 'readiness', title: 'Readiness check' }];
  const current = useSectionTracking(unit.id, toc.map((t) => t.id));
  const users = dependents(unit.id).filter((n) => n.kind !== 'planned');
  return (
    <div class="lesson">
      <div class="lesson-main">
        {ret && (
          <div class="notice ok return-banner" role="region" aria-label="Return to lesson">
            <span><strong>You came here from a physics lesson.</strong> Your place in “{getNode(ret.node)?.title ?? ret.label}” is saved.</span>
            <div class="btn-row">
              <button type="button" class="btn" onClick={() => returnToLesson(ret.node, ret.section)}>Return to the lesson</button>
              <button type="button" class="btn quiet" onClick={() => { actions.skipMathWithWarning(unit.id); returnToLesson(ret.node, ret.section); }}>Skip this refresher and return (with a warning)</button>
            </div>
          </div>
        )}
        <header class="page-head">
          <Breadcrumb node={unit} />
          <div class="row"><TrackBadge track="math" /><ContentChip status={unit.status} /><ProgressChip id={unit.id} /><span class="small muted">≈ {unit.minutes} min</span></div>
          <h1>{unit.title}</h1>
          <p class="muted" lang="bg">{unit.bgTitle}</p>
          <p><Inline text={unit.summary} /></p>
          <div class="btn-row"><BookmarkButton id={unit.id} /><a class="btn secondary" href="#readiness" data-noroute onClick={(e) => { e.preventDefault(); scrollToId('readiness'); }}>Already know this? Take the readiness check</a></div>
          {data.math[unit.id]?.skippedWithWarning && !data.math[unit.id]?.readinessPassed && <p class="small notice warn">You skipped this refresher on {new Date(data.math[unit.id]!.skippedWithWarning!).toLocaleDateString('en-GB')}. Lessons will not warn about it, but it is not counted as mastered.</p>}
        </header>
        <PrereqWarning node={unit} />
        <section class="stack"><h2 class="eyebrow">Objectives</h2><ul class="objectives">{unit.objectives.map((o, i) => <li key={i}><Inline text={o} /></li>)}</ul></section>
        {unit.sections.map((s) => <SectionView key={s.id} s={s} node={unit.id} label={unit.title} />)}
        <section id="practice" class="section" tabIndex={-1}><h2>Practice</h2><PracticeSet node={unit.id} title={unit.title} version={unit.version} items={unit.practice} /></section>
        <section id="readiness" class="section" tabIndex={-1}><h2>Readiness check</h2><ReadinessCheck node={unit.id} title={unit.title} version={unit.version} items={unit.readiness} /></section>
        <section class="section" id="unit-links"><h2>Where this is used</h2>
          <ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{users.map((n) => <li key={n.id}><NodeRow id={n.id} /></li>)}</ul>
          <h3>Sources</h3><Sources sources={unit.sources} />
          <h3>Notes</h3><Notes node={unit.id} />
        </section>
      </div>
      <aside class="lesson-aside"><Toc items={toc} current={current} /><EvidencePanel id={unit.id} /></aside>
    </div>
  );
}

export function PlannedPage({ node }: { node: PlannedNode }) {
  const mod = MODULE_MAP.get(node.module);
  const siblings = (mod?.nodes ?? []).filter((id) => id !== node.id);
  const users = NODES.filter((n) => n.prerequisites.required.includes(node.id) || n.prerequisites.optional.includes(node.id));
  return (
    <div class="page" style={{ maxWidth: 'var(--read)' }}>
      <header class="page-head">
        <Breadcrumb node={node} />
        <div class="row"><TrackBadge track={node.track} /><ContentChip status="planned" />{node.optional && <span class="chip">Optional extension</span>}</div>
        <h1>{node.title}</h1>
        <p>{node.summary}</p>
      </header>
      <div class="notice"><strong>This lesson is planned, not written.</strong><p class="small">It appears in the map so you can see where it will fit. It is excluded from completion counts and has no exercises yet.</p></div>
      <section class="stack"><h2 class="eyebrow">Prerequisites (planned)</h2>
        {node.prerequisites.required.length ? <ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{node.prerequisites.required.map((p) => <li key={p}><NodeRow id={p} /></li>)}</ul> : <p class="small muted">None.</p>}
      </section>
      {users.length > 0 && <section class="stack"><h2 class="eyebrow">Later items that will build on it</h2><ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{users.map((n) => <li key={n.id}><NodeRow id={n.id} /></li>)}</ul></section>}
      <section class="stack"><h2 class="eyebrow">Elsewhere in this module</h2><ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{siblings.map((s) => <li key={s}><NodeRow id={s} /></li>)}</ul></section>
    </div>
  );
}
