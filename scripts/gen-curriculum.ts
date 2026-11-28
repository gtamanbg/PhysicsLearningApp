/** Generates the curriculum-map section of CURRICULUM.md from the content data: `npx tsx scripts/gen-curriculum.ts > docs/curriculum-map.generated.md` */
import { TRACKS, MODULE_MAP, getNode, ROUTES, DELIVERED_LESSONS, DELIVERED_MATH, PLANNED } from '../src/content/index';

const lines: string[] = [];
lines.push(`Written: ${DELIVERED_LESSONS.length} physics lessons, ${DELIVERED_MATH.length} mathematics units. Planned: ${PLANNED.length} items.`, '');
for (const t of TRACKS) {
  lines.push(`### Track ${t.letter}: ${t.title} (${t.bgTitle})`, '');
  for (const mid of t.modules) {
    const m = MODULE_MAP.get(mid)!;
    lines.push(`**${m.title}** \`${m.id}\`${m.optional ? ' (optional)' : ''}`, '', '| id | title | status | required prerequisites | optional |', '|---|---|---|---|---|');
    for (const id of m.nodes) {
      const n = getNode(id)!;
      const opt = n.kind === 'planned' && n.optional ? ' (optional extension)' : '';
      const cross = n.kind !== 'math' && n.kind !== 'planned' && n.track !== t.id ? ' (shared with Track A)' : '';
      lines.push(`| \`${id}\` | ${n.title}${opt}${cross} | ${n.status} | ${n.prerequisites.required.join(', ') || '—'} | ${n.prerequisites.optional.join(', ') || '—'} |`);
    }
    lines.push('');
  }
}
lines.push('### Recommended routes', '');
for (const r of ROUTES) lines.push(`- **${r.title}** (\`${r.id}\`): ${r.nodes.join(' → ')}`);
console.log(lines.join('\n'));
