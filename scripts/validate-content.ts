/**
 * Content validator — run with `npm run validate` (also runs before every build).
 * Fails (exit 1) on: broken prerequisite / link references, prerequisite
 * cycles, missing required lesson sections, invalid exercise data, unit
 * inconsistencies, unparseable TeX, unknown figure / interactive / glossary
 * ids, and parameterised exercises that generate invalid values.
 */
import { readFileSync } from 'node:fs';
import { NODES, NODE_MAP, MODULES, TRACKS, ROUTES, GLOSSARY_MAP, FORMULAS, SOURCE_MAP, isDelivered } from '../src/content/index';
import type { Block, Exercise, Lesson, MathUnit, NumericAnswerSpec } from '../src/content/types';
import { parseUnit, sameDims } from '../src/grading/units';
import { texError } from '../src/lib/texcheck';
import { drawParams } from '../src/lib/rng';
import { DIAGNOSTIC } from '../src/content/diagnostic';
import { DOS_071302 } from '../src/content/syllabus-dos-071302';

const errors: string[] = [];
const warnings: string[] = [];
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);

function registryIds(file: string): Set<string> {
  const src = readFileSync(new URL(file, import.meta.url), 'utf8');
  return new Set([...src.matchAll(/^\s*'([a-z0-9-]+)':/gm)].map((m) => m[1]));
}
const FIG = registryIds('../src/ui/figures/registry.tsx');
const INT = registryIds('../src/ui/interactives/registry.tsx');

// ------------------------------------------------------------- text checks
function checkText(where: string, s: string | undefined) {
  if (s === undefined) return;
  for (const m of s.matchAll(/\$([^$]+)\$/g)) {
    const e = texError(m[1]);
    if (e) err(where, `TeX error in "$${m[1]}$": ${e}`);
  }
  if ((s.match(/\$/g) ?? []).length % 2) err(where, `odd number of $ in "${s.slice(0, 60)}…"`);
  for (const m of s.matchAll(/\{g:([A-Za-z0-9-]+)\|/g)) if (!GLOSSARY_MAP.has(m[1])) err(where, `unknown glossary term "${m[1]}"`);
  for (const m of s.matchAll(/\{l:([A-Za-z0-9-]+)\|/g)) if (!NODE_MAP.has(m[1])) err(where, `link to unknown node "${m[1]}"`);
  if (/undefined|NaN/.test(s)) err(where, `text contains "undefined" or "NaN"`);
}
function checkTex(where: string, tex: string) {
  const e = texError(tex);
  if (e) err(where, `TeX error in display "${tex.slice(0, 50)}": ${e}`);
}

function checkFigure(where: string, f: { fig: string; caption: string; alt: string }) {
  if (!FIG.has(f.fig)) err(where, `unknown figure "${f.fig}"`);
  if (!f.alt || f.alt.length < 30) err(where, `figure "${f.fig}" needs a full text description (alt)`);
  if (!f.caption) err(where, `figure "${f.fig}" needs a caption`);
  checkText(where, f.caption); checkText(where, f.alt);
}

function walkBlocks(where: string, blocks: Block[], counts: { examples: number; visuals: number; interactives: number }) {
  for (const b of blocks) {
    switch (b.t) {
      case 'p': case 'h': checkText(where, b.text); break;
      case 'list': b.items.forEach((x) => checkText(where, x)); break;
      case 'eq':
        checkTex(where, b.tex);
        b.symbols?.forEach((s) => { checkTex(where, s.s); if (s.unit !== '1') checkTex(where, s.unit); });
        checkText(where, b.conditions);
        if (b.kind !== 'identity' && !b.conditions && !b.formula) warnings.push(`${where}: equation without stated conditions: ${b.tex.slice(0, 40)}`);
        break;
      case 'callout': checkText(where, b.title); b.body.forEach((x) => checkText(where, x)); break;
      case 'figure': counts.visuals++; checkFigure(where, b.figure); break;
      case 'interactive': counts.visuals++; counts.interactives++; if (!INT.has(b.id)) err(where, `unknown interactive "${b.id}"`); checkText(where, b.intro); break;
      case 'example': {
        counts.examples++;
        const e = b.example;
        for (const k of ['situation', 'model', 'interpret', 'check', 'unknown'] as const) { if (!e[k]) err(where, `worked example "${e.title}" missing "${k}"`); checkText(where, e[k]); }
        if (!e.known.length) err(where, `worked example "${e.title}" has no known quantities`);
        e.known.forEach((x) => checkText(where, x));
        [...e.relations, ...(e.rearrange ?? []), ...e.substitute, e.result].forEach((t) => checkTex(where, t));
        e.commonMistakes?.forEach((x) => checkText(where, x));
        if (e.diagram) { counts.visuals++; checkFigure(where, e.diagram); }
        break;
      }
      case 'derivation': walkBlocks(where, b.blocks, counts); break;
      case 'table': b.head.forEach((x) => checkText(where, x)); b.rows.flat().forEach((x) => checkText(where, x)); break;
      case 'external': if (!b.url.startsWith('https://')) err(where, 'external link must be https'); if (!b.license) err(where, 'external activity needs licence/attribution'); break;
    }
  }
}

// ------------------------------------------------------------- exercises
function checkSpec(where: string, spec: NumericAnswerSpec, mis: { value: number; unit?: string; message: string }[] = []) {
  const pu = parseUnit(spec.unit);
  if (!pu.ok) { err(where, `answer unit "${spec.unit}" does not parse: ${pu.error}`); return; }
  if (!Number.isFinite(spec.value)) err(where, `answer value is not finite (${spec.value})`);
  if (spec.expressIn) {
    const pe = parseUnit(spec.expressIn);
    if (!pe.ok) err(where, `expressIn "${spec.expressIn}" does not parse`);
    else if (!sameDims(pe.unit.dims, pu.unit.dims)) err(where, `expressIn "${spec.expressIn}" has different dimensions from answer unit "${spec.unit}"`);
  }
  if (spec.relTol !== undefined && (spec.relTol < 0 || spec.relTol > 0.2)) err(where, `relTol ${spec.relTol} outside [0, 0.2]`);
  for (const m of mis) {
    const mu = parseUnit(m.unit ?? spec.unit);
    if (!mu.ok) err(where, `misconception unit "${m.unit}" does not parse`);
    else if (!sameDims(mu.unit.dims, pu.unit.dims)) err(where, `misconception unit "${m.unit}" inconsistent with answer unit "${spec.unit}"`);
    if (!Number.isFinite(m.value)) err(where, `misconception value not finite`);
    const eSI = spec.value * pu.unit.factor, mSI = m.value * (mu.ok ? mu.unit.factor : 1);
    if (Math.abs(eSI - mSI) <= Math.abs(eSI) * (spec.relTol ?? 0.01)) err(where, `misconception value ${m.value} is within tolerance of the correct answer`);
    checkText(where, m.message);
  }
}

function checkExercise(where: string, ex: Exercise, opts: { needHints: boolean; needExplain: boolean }) {
  const w = `${where} › ${ex.id}`;
  checkText(w, ex.prompt);
  if (ex.figure) checkFigure(w, ex.figure);
  if (opts.needHints) {
    for (const k of ['concept', 'relation', 'partial', 'solution'] as const) { if (!ex.hints[k]) err(w, `missing hint "${k}"`); checkText(w, ex.hints[k]); }
  }
  switch (ex.kind) {
    case 'mcq':
      if (ex.options.length < 2) err(w, 'mcq needs at least 2 options');
      if (!ex.options.some((o) => o.correct)) err(w, 'mcq has no correct option');
      if (!ex.multi && ex.options.filter((o) => o.correct).length > 1) err(w, 'single-answer mcq has several correct options');
      if (new Set(ex.options.map((o) => o.id)).size !== ex.options.length) err(w, 'duplicate option ids');
      ex.options.forEach((o) => { checkText(w, o.text); if (opts.needExplain && !o.explain) err(w, `option ${o.id} lacks an explanation`); checkText(w, o.explain); });
      break;
    case 'numeric': checkSpec(w, ex.answer, ex.misconceptions); break;
    case 'multistep':
      if (ex.steps.length < 2) err(w, 'multistep needs at least 2 steps');
      ex.steps.forEach((s) => { checkText(w, s.prompt); checkSpec(`${w}.${s.id}`, s.answer, s.misconceptions); });
      break;
    case 'open':
      if (ex.rubric.length < 2) err(w, 'open item needs a rubric of at least 2 criteria');
      if (!ex.modelAnswer) err(w, 'open item needs a model answer');
      ex.rubric.forEach((x) => checkText(w, x)); checkText(w, ex.modelAnswer);
      break;
    case 'param': {
      for (const [k, p] of Object.entries(ex.params)) if (!(p.max > p.min) || !(p.step > 0)) err(w, `param ${k} has invalid range`);
      for (let seed = 1; seed <= 300; seed++) {
        const vals = drawParams(ex.params, seed * 7919);
        for (const [k, v] of Object.entries(vals)) if (v < ex.params[k].min - 1e-9 || v > ex.params[k].max + 1e-9) err(w, `seed ${seed}: ${k}=${v} outside range`);
        const g = ex.generate(vals);
        if (!g.valid) { err(w, `seed ${seed}: generated values fail the physical validity check (${JSON.stringify(vals)})`); break; }
        checkSpec(`${w} seed ${seed}`, g.answer, g.misconceptions);
        if (seed <= 3) { checkText(`${w} seed ${seed}`, g.prompt); Object.values(g.hints).forEach((h) => checkText(`${w} seed ${seed}`, h)); }
        else if (/undefined|NaN/.test(g.prompt)) err(w, `seed ${seed}: prompt contains undefined/NaN`);
      }
      // reproducibility
      const a = ex.generate(drawParams(ex.params, 42)), b = ex.generate(drawParams(ex.params, 42));
      if (a.prompt !== b.prompt || a.answer.value !== b.answer.value) err(w, 'not reproducible from the same seed');
      break;
    }
  }
}

// ------------------------------------------------------------- structure
const ids = new Set<string>();
for (const n of NODES) { if (ids.has(n.id)) err(n.id, 'duplicate node id'); ids.add(n.id); if (!/^[a-z0-9-]+$/.test(n.id)) err(n.id, 'id must be lowercase letters, digits, hyphens'); }
const RESERVED = ['settings', 'sidebar', 'customize', 'upgrade', 'downloads', 'dashboard', 'map', 'search', 'glossary', 'formulas', 'review', 'notebook', 'my-data', 'preferences', 'progress-rules', 'about', 'sources', 'diagnostic', 'syllabus'];
for (const n of NODES) if (RESERVED.includes(n.id) || n.id.startsWith('comment-') || n.id.startsWith('track-')) err(n.id, 'id collides with a page route or reserved name');

const moduleIds = new Set(MODULES.map((m) => m.id));
for (const t of TRACKS) { for (const m of t.modules) if (!moduleIds.has(m)) err(`track ${t.id}`, `unknown module ${m}`); t.mathOverview.forEach((u) => { if (NODE_MAP.get(u)?.kind !== 'math' && NODE_MAP.get(u)?.kind !== 'planned') err(`track ${t.id}`, `mathOverview ${u} is not a math unit`); }); }
for (const m of MODULES) for (const id of m.nodes) if (!NODE_MAP.has(id)) err(`module ${m.id}`, `unknown node ${id}`);
for (const n of NODES) {
  const mod = MODULES.find((m) => m.id === n.module);
  if (!mod) err(n.id, `unknown module ${n.module}`);
  else if (!mod.nodes.includes(n.id)) err(n.id, `not listed in its own module ${n.module}`);
  for (const p of [...n.prerequisites.required, ...n.prerequisites.optional]) if (!NODE_MAP.has(p)) err(n.id, `unknown prerequisite ${p}`);
  if (n.kind !== 'planned') for (const p of n.prerequisites.required) if (NODE_MAP.get(p)?.kind === 'planned') err(n.id, `written item has a PLANNED required prerequisite ${p}`);
  if (n.kind === 'math') for (const p of n.prerequisites.required) if (NODE_MAP.get(p)?.kind === 'lesson') err(n.id, `math unit requires a physics lesson ${p}`);
}
for (const r of ROUTES) for (const id of r.nodes) if (!NODE_MAP.has(id)) err(`route ${r.id}`, `unknown node ${id}`);
for (const r of ROUTES) {
  // a route must not place an item before its required, written prerequisites
  r.nodes.forEach((id, i) => {
    const n = NODE_MAP.get(id);
    if (!n) return;
    for (const p of n.prerequisites.required) { const j = r.nodes.indexOf(p); if (j > i) err(`route ${r.id}`, `${id} appears before its prerequisite ${p}`); }
  });
}

// cycle detection over required + optional prerequisite edges
const state = new Map<string, number>();
const stack: string[] = [];
function dfs(id: string) {
  state.set(id, 1); stack.push(id);
  const n = NODE_MAP.get(id);
  for (const p of n ? [...n.prerequisites.required, ...n.prerequisites.optional] : []) {
    if (state.get(p) === 1) err('prerequisite graph', `cycle: ${[...stack.slice(stack.indexOf(p)), p].join(' → ')}`);
    else if (!state.get(p)) dfs(p);
  }
  stack.pop(); state.set(id, 2);
}
for (const n of NODES) if (!state.get(n.id)) dfs(n.id);

// ------------------------------------------------------------- lessons & units
let readyLessons = 0, readyMath = 0;
for (const n of NODES) {
  if (n.kind === 'lesson') {
    const L = n as Lesson;
    const w = `lesson ${L.id}`;
    const c = { examples: 0, visuals: 0, interactives: 0 };
    if (!L.objectives.length) err(w, 'no objectives');
    L.objectives.forEach((o) => checkText(w, o));
    if (!L.math.length) err(w, 'missing "Mathematics for this lesson"');
    L.math.forEach((m) => { if (NODE_MAP.get(m.unit)?.kind !== 'math') err(w, `math need points to non-math node ${m.unit}`); checkText(w, m.skill); checkText(w, m.why); });
    if (!L.opening.question) err(w, 'no opening question'); checkText(w, L.opening.question); L.opening.body.forEach((x) => checkText(w, x));
    if (!L.sections.length) err(w, 'no sections');
    const secIds = new Set<string>();
    L.sections.forEach((s) => { if (secIds.has(s.id)) err(w, `duplicate section id ${s.id}`); secIds.add(s.id); if (['math-prep', 'opening', 'practice', 'review', 'connections'].includes(s.id)) err(w, `section id ${s.id} is reserved`); checkText(w, s.title); walkBlocks(`${w} § ${s.id}`, s.blocks, c); });
    if (c.examples < 2 && !L.structureNote) err(w, `only ${c.examples} worked examples (need 2 or a structureNote)`);
    if (L.practice.length < 6 && !L.structureNote) err(w, `only ${L.practice.length} practice items (need 6 or a structureNote)`);
    if (c.visuals < 1) err(w, 'no explanatory visual (figure or interactive)');
    const formats = new Set(L.practice.map((e) => e.kind));
    if (formats.size < 2) err(w, 'practice is not varied (only one exercise kind)');
    if (![...formats].some((k) => k !== 'mcq')) err(w, 'practice is only multiple choice');
    const exIds = new Set<string>();
    L.practice.forEach((e) => { if (exIds.has(e.id)) err(w, `duplicate exercise id ${e.id}`); exIds.add(e.id); checkExercise(w, e, { needHints: true, needExplain: true }); });
    if (!L.review.points.length) err(w, 'no review points'); L.review.points.forEach((x) => checkText(w, x));
    if (!L.connections.length) err(w, 'no connections to other tracks');
    L.connections.forEach((cn) => {
      if (!NODE_MAP.has(cn.id)) err(w, `connection to unknown node ${cn.id}`);
      else if (/^Planned\b/i.test(cn.note) && isDelivered(NODE_MAP.get(cn.id))) err(w, `connection note calls ${cn.id} “planned”, but it is written`);
      checkText(w, cn.note);
    });
    if (!L.sources.length) err(w, 'no sources');
    L.sources.forEach((s) => { if (!SOURCE_MAP.has(s.source)) err(w, `unknown source ${s.source}`); if (!s.locator) err(w, 'source without locator'); });
    L.glossary.forEach((g) => { if (!GLOSSARY_MAP.has(g)) err(w, `unknown glossary term ${g}`); });
    L.formulas.forEach((f) => { if (!FORMULAS.some((x) => x.id === f)) err(w, `unknown formula ${f}`); });
    checkText(w, L.scopeNote);
    if (L.status === 'learner-ready') readyLessons++;
  } else if (n.kind === 'math') {
    const U = n as MathUnit;
    const w = `math ${U.id}`;
    const c = { examples: 0, visuals: 0, interactives: 0 };
    U.sections.forEach((s) => { checkText(w, s.title); walkBlocks(`${w} § ${s.id}`, s.blocks, c); });
    if (c.examples < 1) err(w, 'needs at least one worked example');
    if (c.visuals < 1) err(w, 'needs a meaningful visual');
    if (U.practice.length < 4) err(w, `only ${U.practice.length} practice items (need 4)`);
    if (U.readiness.length < 3) err(w, `readiness check has ${U.readiness.length} items (need 3)`);
    const exIds = new Set<string>();
    [...U.practice, ...U.readiness].forEach((e) => { if (exIds.has(e.id)) err(w, `duplicate exercise id ${e.id}`); exIds.add(e.id); });
    U.practice.forEach((e) => checkExercise(w, e, { needHints: true, needExplain: true }));
    U.readiness.forEach((e) => checkExercise(w, e, { needHints: false, needExplain: false }));
    U.usedBy.forEach((u) => { if (!NODE_MAP.has(u)) err(w, `usedBy unknown node ${u}`); });
    U.sources.forEach((s) => { if (!SOURCE_MAP.has(s.source)) err(w, `unknown source ${s.source}`); });
    U.glossary.forEach((g) => { if (!GLOSSARY_MAP.has(g)) err(w, `unknown glossary term ${g}`); });
    if (U.status === 'learner-ready') readyMath++;
  }
}
for (const f of FORMULAS) { checkTex(`formula ${f.id}`, f.tex); f.symbols.forEach((s) => { checkTex(`formula ${f.id}`, s.s); if (s.unit !== '1') checkTex(`formula ${f.id}`, s.unit); }); f.where.forEach((x) => { if (!NODE_MAP.has(x)) err(`formula ${f.id}`, `unknown node ${x}`); }); if (!f.validity) err(`formula ${f.id}`, 'no validity statement'); }
for (const g of GLOSSARY_MAP.values()) { (g.where ?? []).forEach((x) => { if (!NODE_MAP.has(x)) err(`glossary ${g.id}`, `unknown node ${x}`); }); if (!g.bg) err(`glossary ${g.id}`, 'no Bulgarian term'); }
const seenCodes = new Set<string>();
for (const u of DOS_071302.units) for (const o of u.outcomes) {
  if (seenCodes.has(o.code)) err('syllabus', `duplicate outcome ${o.code}`); seenCodes.add(o.code);
  for (const l of o.links) if (!NODE_MAP.has(l)) err('syllabus', `${o.code} links to unknown node ${l}`);
  if (o.coverage === 'covered' && !o.links.some((l) => NODE_MAP.get(l)?.kind === 'lesson')) err('syllabus', `${o.code} marked covered without a written lesson`);
  if (o.coverage === 'planned' && !o.links.some((l) => NODE_MAP.get(l)?.kind === 'planned')) err('syllabus', `${o.code} marked planned without a planned item`);
}
for (const d of DIAGNOSTIC) { if (!NODE_MAP.has(d.target)) err(`diagnostic ${d.ex.id}`, `unknown target ${d.target}`); checkExercise('diagnostic', d.ex, { needHints: false, needExplain: false }); }

const planned = NODES.filter((n) => n.kind === 'planned').length;
console.log(`Content: ${NODES.length - planned} written items (${readyLessons} learner-ready lessons, ${readyMath} learner-ready maths units), ${planned} planned.`);
if (warnings.length) console.log(`${warnings.length} warning(s):\n  ` + warnings.slice(0, 40).join('\n  '));
if (errors.length) {
  console.error(`\n${errors.length} validation error(s):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('Content validation passed.');
