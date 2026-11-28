import type { Block, FigureRef, WorkedExample, CalloutKind } from '../../content/types';
import { Inline } from './Markup';
import { TeX } from '../../lib/tex';
import { FIGURES } from '../figures/registry';
import { INTERACTIVES } from '../interactives/registry';

const CALLOUT_LABEL: Record<CalloutKind, string> = {
  definition: 'Definition', law: 'Empirical law', approximation: 'Approximation', consequence: 'Mathematical consequence', analogy: 'Analogy',
  misconception: 'Common confusion', safety: 'Safety', note: 'Note', limits: 'Limits of validity', jurisdiction: 'Jurisdiction-dependent', supervised: 'Requires supervised practical training',
};

const EQ_LABEL: Record<string, string> = { definition: 'Definition', law: 'Empirical law', model: 'Model', approximation: 'Approximation', consequence: 'Mathematical consequence', identity: 'Identity / conversion' };

export function Blocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => <BlockView key={i} b={b} />)}</>;
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'p': return <p><Inline text={b.text} /></p>;
    case 'h': return <h3><Inline text={b.text} /></h3>;
    case 'list': {
      const items = b.items.map((it, i) => <li key={i}><Inline text={it} /></li>);
      return b.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
    }
    case 'eq': return (
      <div class="eq">
        <span class="eq-kind">{EQ_LABEL[b.kind]}</span>
        <TeX tex={b.tex} display />
        {b.symbols && b.symbols.length > 0 && (
          <div class="symbols" role="table" aria-label="Symbols">
            {b.symbols.map((s) => (
              <div key={s.s} role="row" style={{ display: 'contents' }}>
                <span role="cell"><TeX tex={s.s} /></span><span role="cell">{s.name}</span><span role="cell" class="u">{s.unit === '1' ? 'no unit' : <TeX tex={s.unit} />}</span>
              </div>
            ))}
          </div>
        )}
        {b.conditions && <p class="conditions"><strong>When it applies:</strong> <Inline text={b.conditions} /></p>}
      </div>
    );
    case 'callout': return (
      <aside class="callout" data-kind={b.kind}>
        <div class="callout-title"><span class="callout-kind">{CALLOUT_LABEL[b.kind]}</span><span><Inline text={b.title} /></span></div>
        {b.body.map((x, i) => <p key={i}><Inline text={x} /></p>)}
      </aside>
    );
    case 'figure': return <Figure f={b.figure} />;
    case 'interactive': {
      const C = INTERACTIVES[b.id];
      return (
        <div class="stack">
          {b.intro && <p class="small"><Inline text={b.intro} /></p>}
          {C ? <C {...(b.props ?? {})} /> : <div class="notice warn">Interactive “{b.id}” is not available.</div>}
        </div>
      );
    }
    case 'example': return <Example ex={b.example} />;
    case 'derivation': return (
      <details class="derivation">
        <summary><Inline text={b.title} /></summary>
        <div class="prose"><Blocks blocks={b.blocks} /></div>
      </details>
    );
    case 'table': return (
      <div class="table-wrap">
        <table class="data">
          {b.caption && <caption class="small muted" style={{ textAlign: 'left', paddingBottom: '6px' }}><Inline text={b.caption} /></caption>}
          <thead><tr>{b.head.map((h) => <th key={h} scope="col"><Inline text={h} /></th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    case 'external': return (
      <div class="external">
        <span class="eyebrow">Optional external activity · {b.provider}</span>
        <a href={b.url} target="_blank" rel="noopener noreferrer">{b.title} ↗</a>
        <span><Inline text={b.note} /></span>
        <span class="small muted">{b.license}. Opens in a new tab. The lesson does not depend on it; if the site is unavailable, use this lesson’s own interactive.</span>
      </div>
    );
  }
}

export function Figure({ f }: { f: FigureRef }) {
  const C = FIGURES[f.fig];
  return (
    <figure class="figure">
      <div class="figure-body">{C ? <C {...(f.props ?? {})} /> : <div class="notice warn">Figure “{f.fig}” is missing.</div>}</div>
      <figcaption><Inline text={f.caption} /></figcaption>
      <details><summary>Text description of the figure</summary><p><Inline text={f.alt} /></p></details>
    </figure>
  );
}

const STEP_LABELS: [keyof WorkedExample, string, boolean][] = [
  ['situation', 'Situation', true], ['known', 'Known', true], ['unknown', 'Unknown', false], ['model', 'Model', true], ['diagram', 'Diagram', true], ['relations', 'Relationships', true],
  ['rearrange', 'Rearrange', true], ['substitute', 'Substitute', true], ['result', 'Calculate', true], ['interpret', 'Interpret', true], ['check', 'Check', false], ['commonMistakes', 'Common mistakes', false],
];

export function Example({ ex }: { ex: WorkedExample }) {
  const faded = ex.style === 'faded';
  return (
    <section class="example" aria-label={ex.title}>
      <header><strong><Inline text={ex.title} /></strong>{faded && <span class="chip">Try the last steps first</span>}</header>
      <ol class="steps">
        {STEP_LABELS.filter(([k]) => { const v = ex[k]; return !(v === undefined || (Array.isArray(v) && v.length === 0)); }).map(([k, name, numbered], _i, arr) => {
          const v = ex[k];
          const label = numbered ? `${arr.filter((x) => x[2]).findIndex((x) => x[0] === k) + 1} · ${name}` : name;
          let body;
          if (k === 'diagram') body = <Figure f={v as FigureRef} />;
          else if (k === 'relations' || k === 'rearrange' || k === 'substitute') body = <div>{(v as string[]).map((t, i) => <TeX key={i} tex={t} display />)}</div>;
          else if (k === 'result') body = faded ? <details><summary>Show the result (try it first)</summary><TeX tex={v as string} display /></details> : <TeX tex={v as string} display />;
          else if (k === 'known' || k === 'commonMistakes') body = <ul style={{ margin: 0, paddingLeft: '1.1em' }}>{(v as string[]).map((t, i) => <li key={i}><Inline text={t} /></li>)}</ul>;
          else body = <p><Inline text={v as string} /></p>;
          if (faded && (k === 'interpret' || k === 'check')) body = <details><summary>Show</summary>{body}</details>;
          return <li key={k}><span class="step-label">{label}</span><div>{body}</div></li>;
        })}
      </ol>
    </section>
  );
}
