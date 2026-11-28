/**
 * Turns the Vite build (dist/) into a single self-contained page fragment for
 * a claude.ai Artifact: the host wraps the file in its own <html>/<head>/<body>
 * skeleton, so we emit only <title>, meta, font link, <style> and <script>.
 * All JS, CSS and KaTeX fonts are inlined (the Artifact CSP blocks other hosts
 * except Google Fonts). Output: dist-artifact/physics-workbench.html
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const out = new URL('../dist-artifact/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const assets = readdirSync(join(dist, 'assets'));
const js = assets.filter((f) => f.endsWith('.js')).map((f) => readFileSync(join(dist, 'assets', f), 'utf8')).join('\n');
const css = assets.filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dist, 'assets', f), 'utf8')).join('\n');
if (!js || !css) throw new Error('Run `npm run build` first: dist/assets is missing JS or CSS.');

const safeJs = js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const safeCss = css.replace(/<\/style/gi, '<\\/style');

const html = `<title>Physics Workbench</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap&subset=cyrillic">
<style>${safeCss}</style>
<div id="app"></div>
<noscript>This learning site needs JavaScript.</noscript>
<script type="module">${safeJs}</script>
`;
writeFileSync(join(out, 'physics-workbench.html'), html);
console.log(`dist-artifact/physics-workbench.html written (${(html.length / 1024 / 1024).toFixed(2)} MB)`);
