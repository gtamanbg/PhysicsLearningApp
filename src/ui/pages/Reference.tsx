import { useEffect, useMemo, useState } from 'preact/hooks';
import { FORMULAS, GLOSSARY, NODES, SOURCES, getNode, nodeTrack } from '../../content';
import { TeX } from '../../lib/tex';
import { Inline, NodeLink } from '../components/Markup';
import { ContentChip, TrackBadge } from '../components/NodeParts';

export function norm(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\$[^$]*\$/g, ' ').replace(/[{}|*_]/g, ' ');
}

interface Hit { kind: 'node' | 'term' | 'formula'; id: string; title: string; sub: string; score: number; track?: string; status?: string; target: string }

export function search(q: string): Hit[] {
  const tokens = norm(q).split(/\s+/).filter((t) => t.length > 1);
  if (!tokens.length) return [];
  const hits: Hit[] = [];
  const score = (title: string, body: string) => {
    let s = 0;
    const T = norm(title), B = norm(body);
    for (const t of tokens) {
      if (T.includes(t)) s += 5;
      else if (B.includes(t)) s += 1;
      else return 0;
    }
    return s;
  };
  for (const n of NODES) {
    const body = [n.bgTitle ?? '', n.summary, n.id, ...(n.kind !== 'planned' ? [...n.objectives, ...n.sections.map((s) => s.title)] : [])].join(' ');
    const s = score(n.title, body);
    if (s) hits.push({ kind: 'node', id: n.id, title: n.title, sub: n.summary, score: s + (n.kind === 'planned' ? 0 : 2), track: nodeTrack(n), status: n.status, target: n.id });
  }
  for (const g of GLOSSARY) {
    const s = score(`${g.en} ${g.bg} ${(g.bgAlt ?? []).join(' ')}`, g.def);
    if (s) hits.push({ kind: 'term', id: g.id, title: `${g.en} — ${g.bg}`, sub: g.def, score: s, target: 'glossary' });
  }
  for (const f of FORMULAS) {
    const s = score(f.name, f.validity + ' ' + f.symbols.map((x) => x.name).join(' '));
    if (s) hits.push({ kind: 'formula', id: f.id, title: f.name, sub: f.validity, score: s, target: 'formulas' });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 60);
}

export function SearchPage() {
  const [q, setQ] = useState('');
  const hits = useMemo(() => search(q), [q]);
  return (
    <div class="page" style={{ maxWidth: '52rem' }}>
      <header class="page-head"><span class="eyebrow">Search</span><h1>Search the curriculum</h1><p class="small muted">Searches lessons (written and planned), maths units, glossary terms in English and Bulgarian, and formulas. Try “напрежение”, “RMS” or “slope”.</p></header>
      <label for="q" class="sr-only">Search</label>
      <input id="q" class="search-box" type="search" value={q} autoFocus onInput={(e) => setQ((e.target as HTMLInputElement).value)} placeholder="Search…" />
      <p class="small muted" role="status">{q.trim().length > 1 ? `${hits.length} result${hits.length === 1 ? '' : 's'}` : 'Type at least two characters.'}</p>
      <ul class="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {hits.map((h) => (
          <li key={`${h.kind}-${h.id}`} class="card stack" style={{ gap: '4px', padding: '10px 14px' }}>
            <span class="row" style={{ gap: '8px' }}>
              {h.track && <TrackBadge track={h.track} />}
              <span class="chip">{h.kind === 'node' ? (getNode(h.id)?.kind === 'math' ? 'Maths unit' : 'Lesson') : h.kind === 'term' ? 'Glossary' : 'Formula'}</span>
              {h.status && <ContentChip status={h.status} />}
              {h.kind === 'node' ? <NodeLink id={h.id}>{h.title}</NodeLink> : <a href={`#${h.target}`} onClick={() => { (window as unknown as Record<string, string>)[h.kind === 'term' ? '__glossaryFocus' : '__formulaFocus'] = h.id; }}>{h.title}</a>}
            </span>
            <span class="small muted"><Inline text={h.sub} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GlossaryPage() {
  const [q, setQ] = useState('');
  const [focus] = useState(() => { const w = window as unknown as Record<string, string | undefined>; const f = w.__glossaryFocus; w.__glossaryFocus = undefined; return f; });
  useEffect(() => { if (focus) setTimeout(() => document.getElementById(`g-${focus}`)?.scrollIntoView({ block: 'center' }), 50); }, [focus]);
  const list = GLOSSARY.filter((g) => !q || norm(`${g.en} ${g.bg} ${(g.bgAlt ?? []).join(' ')} ${g.def}`).includes(norm(q))).sort((a, b) => a.en.localeCompare(b.en));
  return (
    <div class="page" style={{ maxWidth: '60rem' }}>
      <header class="page-head"><span class="eyebrow">Glossary · Речник</span><h1>English–Bulgarian glossary</h1>
        <p class="small muted">{GLOSSARY.length} terms. Bulgarian equivalents reflect standard physics and electrotechnical usage as known to the author; they have not been reviewed by a native-speaking subject specialist. Where Bulgarian usage differs from English (for example “скорост” for both speed and velocity), the definition says so.</p></header>
      <label for="gq" class="small">Filter (English or Bulgarian)</label>
      <input id="gq" class="search-box" type="search" value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} placeholder="e.g. current, ток, RMS" />
      <div class="table-wrap">
        <table class="data">
          <thead><tr><th scope="col">English</th><th scope="col" lang="bg">Български</th><th scope="col">Meaning</th><th scope="col">Taught in</th></tr></thead>
          <tbody>
            {list.map((g) => (
              <tr key={g.id} id={`g-${g.id}`} style={focus === g.id ? { background: 'var(--accent-weak)' } : undefined}>
                <td><strong>{g.en}</strong>{g.symbol && <><br /><span class="mono small">{g.symbol}</span></>}{g.unit && <span class="small muted"> · {g.unit}</span>}</td>
                <td lang="bg">{g.bg}{g.bgAlt && <><br /><span class="small muted">also: {g.bgAlt.join('; ')}</span></>}</td>
                <td>{g.def}</td>
                <td class="small">{(g.where ?? []).map((w, i) => <span key={w}>{i ? ', ' : ''}<NodeLink id={w}>{getNode(w)?.title ?? w}</NodeLink></span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FormulasPage() {
  const [focus] = useState(() => { const w = window as unknown as Record<string, string | undefined>; const f = w.__formulaFocus; w.__formulaFocus = undefined; return f; });
  useEffect(() => { if (focus) setTimeout(() => document.getElementById(`f-${focus}`)?.scrollIntoView({ block: 'center' }), 50); }, [focus]);
  return (
    <div class="page" style={{ maxWidth: '56rem' }}>
      <header class="page-head"><span class="eyebrow">Formula reference</span><h1>Formulas with their conditions</h1>
        <p class="small muted">A formula is only as good as the conditions under which it holds. Each entry states what kind of statement it is (definition, empirical law, model, approximation or mathematical consequence) and when it applies.</p></header>
      <div class="stack">
        {FORMULAS.map((f) => (
          <div key={f.id} id={`f-${f.id}`} class="eq" style={focus === f.id ? { outline: '2px solid var(--accent)' } : undefined}>
            <div class="row" style={{ justifyContent: 'space-between' }}><strong>{f.name}</strong><span class="eq-kind">{f.kind}</span></div>
            <TeX tex={f.tex} display />
            <div class="symbols">{f.symbols.map((s) => <div key={s.s} style={{ display: 'contents' }}><span><TeX tex={s.s} /></span><span>{s.name}</span><span class="u">{s.unit === '1' ? 'no unit' : <TeX tex={s.unit} />}</span></div>)}</div>
            <p class="conditions"><strong>Validity:</strong> {f.validity}</p>
            <p class="small">Taught in: {f.where.map((w, i) => <span key={w}>{i ? ', ' : ''}<NodeLink id={w}>{getNode(w)?.title ?? w}</NodeLink></span>)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SourcesPage() {
  return (
    <div class="page" style={{ maxWidth: '60rem' }}>
      <header class="page-head"><span class="eyebrow">Source registry</span><h1>Sources and their status</h1>
        <div class="notice small"><strong>Verification status (2026-11-28)</strong><span>OpenStax chapter and section locators and licences were checked against OpenStax’s own catalogue and tables of contents. Note that most OpenStax books cited here are CC BY-NC-SA, not CC BY. PhET simulation links work, but PhET’s licence page could not be read. mon.bg refused automated access, so no school-curriculum alignment is claimed. The national electrician standard (ДОС 071302) was read and is mapped on the Syllabus page. All explanations, examples and exercises in this app are original; nothing was copied from these sources.</span></div>
      </header>
      <div class="table-wrap">
        <table class="data">
          <thead><tr><th scope="col">Source</th><th scope="col">Edition</th><th scope="col">Licence / reuse</th><th scope="col">Verification</th></tr></thead>
          <tbody>{SOURCES.map((s) => (
            <tr key={s.id} id={`src-${s.id}`}><td><strong>{s.title}</strong><br /><span class="small">{s.author}</span><br /><a class="small" href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a><br /><span class="small muted mono">{s.id}</span></td><td class="small">{s.edition ?? '—'}<br /><span class="muted">Accessed: {s.accessed}</span></td><td class="small">{s.license}</td><td class="small">{s.verification}</td></tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
