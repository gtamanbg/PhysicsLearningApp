import katex from 'katex';
import 'katex/dist/katex.min.css';

const cache = new Map<string, string>();

/** Render TeX with KaTeX. trust:false means no \href, \url, \includegraphics or HTML extensions. */
export function texToHtml(tex: string, display = false): string {
  const key = (display ? 'D' : 'I') + tex;
  const hit = cache.get(key);
  if (hit) return hit;
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: false, trust: false, strict: 'ignore', output: 'htmlAndMathml' });
  cache.set(key, html);
  return html;
}

export function TeX({ tex, display = false }: { tex: string; display?: boolean }) {
  // KaTeX output is generated markup with all input escaped (trust disabled).
  return display
    ? <div class="tex-display" dangerouslySetInnerHTML={{ __html: texToHtml(tex, true) }} />
    : <span class="tex-inline" dangerouslySetInnerHTML={{ __html: texToHtml(tex, false) }} />;
}
