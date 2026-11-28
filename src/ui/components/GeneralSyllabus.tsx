import { useState } from 'preact/hooks';
import { DOS_071302, type Coverage } from '../../content/syllabus-dos-071302';
import { actions, useData, uid } from '../../app/state';
import { NodeRow } from './NodeParts';

const COV: Record<Coverage, { label: string; status: string; help: string }> = {
  covered: { label: 'Covered', status: 'learner-ready', help: 'The app’s written lessons teach the physics this outcome needs.' },
  partial: { label: 'Partly covered', status: 'source-checked', help: 'The physics is covered; the rest is practical or regulatory training.' },
  planned: { label: 'Planned', status: 'planned', help: 'Linked lessons are on the roadmap, not written yet.' },
  outside: { label: 'Training provider only', status: 'outside', help: 'Practical, regulatory or non-physics: not something this app can teach.' },
};

export function GeneralSyllabus() {
  const data = useData();
  const [msg, setMsg] = useState('');
  const [level, setLevel] = useState<'II' | 'III'>('III');
  const units = DOS_071302.units.filter((u) => u.levels.includes(level));
  const outcomes = units.flatMap((u) => u.outcomes);
  const count = (c: Coverage) => outcomes.filter((o) => o.coverage === c).length;
  const already = data.syllabus.some((s) => s.code.startsWith('РУ '));

  const copy = () => {
    const items = DOS_071302.units.flatMap((u) => u.outcomes.map((o) => ({ id: uid('s-'), code: o.code, title: `${o.bg} (${o.en})`, notes: `ЕРУ ${u.eru} — ${u.bg}. Levels: ${u.levels.join(', ')}. App coverage: ${COV[o.coverage].label}. ${o.note}`, links: o.links })));
    const kept = data.syllabus.filter((s) => !s.code.startsWith('РУ '));
    actions.setSyllabus([...kept, ...items]);
    setMsg(`${items.length} outcomes copied into your syllabus below. Your own topics were kept; you can edit, link or remove any item.`);
  };

  return (
    <section class="card stack" aria-labelledby="gs-h">
      <h2 id="gs-h" style={{ fontSize: 'var(--step-1)' }}>General electrician syllabus: ДОС „Електрически инсталации“ (071302)</h2>
      <p class="small">Until you choose a course, the app uses the national state educational standard for the profession as a general syllabus. Every licensed provider’s curriculum for this profession must be built on it. Source: <a href={DOS_071302.url} target="_blank" rel="noopener noreferrer">{DOS_071302.legal}</a> (downloaded from НАПОО on 2026-11-28). Bulgarian titles are quoted from the standard; English glosses and coverage ratings are this app’s own.</p>
      <ul class="small" style={{ margin: 0, paddingLeft: '1.1em' }}>{DOS_071302.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      <div class="row">
        <div class="mode-switch" role="group" aria-label="Qualification level">
          <button type="button" aria-pressed={level === 'II'} onClick={() => setLevel('II')}>Level II (ЕРУ 1–11)</button>
          <button type="button" aria-pressed={level === 'III'} onClick={() => setLevel('III')}>Level III (ЕРУ 1–14)</button>
        </div>
        <span class="small">{outcomes.length} outcomes: <strong>{count('covered')}</strong> covered · <strong>{count('partial')}</strong> partly · <strong>{count('planned')}</strong> planned · <strong>{count('outside')}</strong> training provider only</span>
      </div>
      <div class="notice small"><strong>What “coverage” means</strong><span>It rates only whether the app teaches the physics behind an outcome. Most outcomes also need supervised practical training, safety qualification and assessment by a licensed provider. No rating here means you meet the outcome.</span></div>
      <div class="btn-row">
        <button class="btn" type="button" onClick={copy}>{already ? 'Copy again (replaces earlier copied outcomes)' : 'Use as my syllabus'}</button>
        {msg && <span class="small" role="status">{msg}</span>}
      </div>
      {units.map((u) => (
        <details key={u.eru} open={u.kind !== 'обща'}>
          <summary><strong>ЕРУ {u.eru}. {u.bg}</strong> <span class="muted">— {u.en} · {u.kind === 'обща' ? 'general' : u.kind === 'отраслова' ? 'sector' : 'profession-specific'} · level {u.levels.join('/')}</span></summary>
          <div class="table-wrap">
            <table class="data">
              <thead><tr><th scope="col">Outcome</th><th scope="col">App coverage</th><th scope="col">Where in the app</th></tr></thead>
              <tbody>{u.outcomes.map((o) => (
                <tr key={o.code}>
                  <td><span class="mono">{o.code}</span> <span lang="bg">{o.bg}</span><br /><span class="small muted">{o.en}</span></td>
                  <td><span class="chip" data-status={COV[o.coverage].status} title={COV[o.coverage].help}>{COV[o.coverage].label}</span><br /><span class="small muted">{o.note}</span></td>
                  <td class="small">{o.links.length ? o.links.map((l) => <div key={l}><NodeRow id={l} /></div>) : '—'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </details>
      ))}
    </section>
  );
}
