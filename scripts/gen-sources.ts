/**
 * Regenerates the Registry and Lesson-level citations sections of CONTENT_SOURCES.md
 * from the content data, keeping the hand-written text above "## Registry".
 *   npx tsx scripts/gen-sources.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { SOURCES } from '../src/content/sources';
import { LESSONS } from '../src/content/lessons/index';
import { MATH_UNITS } from '../src/content/math/index';

const file = new URL('../CONTENT_SOURCES.md', import.meta.url);
const old = readFileSync(file, 'utf8');
const head = old.slice(0, old.indexOf('## Registry'));
const cell = (s: string | undefined) => (s ?? '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const out: string[] = [head.trimEnd(), '', '## Registry', '', '| id | title | author / organisation | edition | URL | accessed | licence / reuse | verification |', '|---|---|---|---|---|---|---|---|'];
for (const s of SOURCES) out.push(`| \`${s.id}\` | ${cell(s.title)} | ${cell(s.author)} | ${cell(s.edition)} | ${cell(s.url)} | ${cell(s.accessed)} | ${cell(s.license)} | ${cell(s.verification)} |`);
out.push('', '## Lesson-level citations', '');
for (const n of [...LESSONS, ...MATH_UNITS]) {
  out.push(`### ${n.title} (\`${n.id}\`)`);
  for (const c of n.sources) out.push(`- \`${c.source}\` — ${c.locator}. *Used for:* ${c.usedFor}`);
  out.push('');
}
writeFileSync(file, out.join('\n'));
console.log(`CONTENT_SOURCES.md: ${SOURCES.length} sources, ${LESSONS.length + MATH_UNITS.length} items`);
