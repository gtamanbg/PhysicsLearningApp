import { createContext, type ComponentChildren } from 'preact';
import { useContext, useState } from 'preact/hooks';
import { TeX } from '../../lib/tex';
import { GLOSSARY_MAP, getNode } from '../../content';
import { actions } from '../../app/state';

/**
 * Safe inline renderer for content strings. Supported markup:
 *   $tex$  **bold**  _em_  {g:term|text}  {l:node|text}
 * All other characters are rendered as text (Preact escapes them). No HTML
 * from content is ever injected; only KaTeX output (trust disabled) is.
 */

export interface LinkCtx { fromNode?: string; section?: string; label?: string }
export const LinkContext = createContext<LinkCtx>({});

const TOKEN_SRC = /\$([^$]+)\$|\*\*(.+?)\*\*|\{([gl]):([A-Za-z0-9-]+)\|([^}]+)\}|(?<![A-Za-z0-9\\])_([^_\n]+?)_(?![A-Za-z0-9])/g;

export function Inline({ text }: { text: string }) {
  return <>{parse(text)}</>;
}

function parse(text: string): ComponentChildren[] {
  const out: ComponentChildren[] = [];
  let last = 0;
  // a fresh RegExp per call: parse() recurses for bold/emphasis, and a shared
  // global regex would have its lastIndex reset by the inner call
  const TOKEN = new RegExp(TOKEN_SRC.source, 'g');
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<TeX key={k++} tex={m[1]} />);
    else if (m[2] !== undefined) out.push(<strong key={k++}>{parse(m[2])}</strong>);
    else if (m[3] === 'g') out.push(<Term key={k++} id={m[4]} text={m[5]} />);
    else if (m[3] === 'l') out.push(<NodeLink key={k++} id={m[4]}>{parse(m[5])}</NodeLink>);
    else if (m[6] !== undefined) out.push(<em key={k++}>{parse(m[6])}</em>);
    last = TOKEN.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Term({ id, text }: { id: string; text: string }) {
  const [open, setOpen] = useState(false);
  const g = GLOSSARY_MAP.get(id);
  if (!g) return <>{text}</>;
  return (
    <>
      <button type="button" class="term" aria-expanded={open} onClick={() => setOpen(!open)} title={`${g.en} — ${g.bg}`}>{text}</button>
      {open && (
        <span class="term-pop" role="note">
          <strong>{g.en}</strong> · <span lang="bg" class="bg">{g.bg}</span>
          {g.symbol && <> · symbol <span class="mono">{g.symbol}</span></>}{g.unit && <> · unit <span class="mono">{g.unit}</span></>}
          <br />{g.def} <a href="#glossary" onClick={() => { (window as unknown as { __glossaryFocus?: string }).__glossaryFocus = id; }}>Glossary →</a>
        </span>
      )}
    </>
  );
}

/** Link to a node. From inside a lesson, links to math units remember where to return. */
export function NodeLink({ id, children, class: cls }: { id: string; children: ComponentChildren; class?: string }) {
  const ctx = useContext(LinkContext);
  const n = getNode(id);
  const onClick = () => {
    if (n && n.kind === 'math' && ctx.fromNode && ctx.fromNode !== id && ctx.section) {
      actions.setReturnTo(ctx.fromNode, ctx.section, ctx.label ?? ctx.fromNode);
    }
  };
  return <a href={`#${id}`} class={cls} onClick={onClick} data-planned={n?.kind === 'planned' ? 'true' : undefined}>{children}</a>;
}
