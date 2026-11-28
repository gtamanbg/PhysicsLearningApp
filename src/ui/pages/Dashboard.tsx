import { ROUTES, TRACKS, MODULE_MAP, getNode, isDelivered, DELIVERED_LESSONS, DELIVERED_MATH, PLANNED } from '../../content';
import { actions, nodeEvidence, useData, useStorageStatus } from '../../app/state';
import { attentionPrereqs, continueWhere, nextOnRoute, reviewsDue } from '../../app/recommend';
import { NodeRow, TrackBadge } from '../components/NodeParts';
import { NodeLink } from '../components/Markup';

export function Dashboard() {
  const data = useData();
  const status = useStorageStatus();
  const route = data.prefs.route;
  const { next, before } = nextOnRoute(data, route);
  const cont = continueWhere(data);
  const attention = attentionPrereqs(data);
  const due = reviewsDue(data);
  const isNew = data.attempts.length === 0 && Object.keys(data.visits).length === 0;

  return (
    <div class="page">
      <header class="page-head">
        <span class="eyebrow">Dashboard</span>
        <h1>Physics, from units to calculus</h1>
        <p class="muted" style={{ maxWidth: '48rem' }}>Three connected physics tracks and a Mathematics Workshop. Follow a recommended route or browse freely — prerequisites produce warnings, never locks.</p>
      </header>

      {(status.mode === 'local' || status.mode === 'memory' || status.mode === 'account-error') && (
        <div class={`notice ${status.mode === 'local' ? '' : 'warn'}`}>
          <strong>{status.mode === 'local' ? 'Progress is stored in this browser only' : 'Progress may not be kept'}</strong>
          <span class="small">{status.detail} <a href="#my-data">Export, import and storage details</a></span>
        </div>
      )}

      {isNew && (
        <div class="card stack">
          <h2>Where to start</h2>
          <p>If you are unsure how much school mathematics you remember, take the optional diagnostic first (about 10 minutes, with an “I do not know” option on every item). It separates mathematics gaps from physics misunderstandings and suggests where to begin. Or simply pick a route below.</p>
          <div class="btn-row"><a class="btn" href="#diagnostic">Take the optional diagnostic</a><a class="btn secondary" href="#map">Browse the curriculum map</a></div>
        </div>
      )}

      <div class="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <section class="card stack" aria-labelledby="rec-h">
          <h2 id="rec-h" style={{ fontSize: 'var(--step-1)' }}>Recommended next</h2>
          <div class="control">
            <label for="route-pick" class="small">Route</label>
            <select id="route-pick" value={route} onChange={(e) => actions.setPref('route', (e.target as HTMLSelectElement).value)} style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid var(--line)', background: 'var(--bg)' }}>
              {ROUTES.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
            </select>
            <span class="small muted">{ROUTES.find((r) => r.id === route)?.summary}</span>
          </div>
          {next ? (
            <>
              <NodeRow id={next.node} />
              <p class="small muted">{next.reason}</p>
              {before.length > 0 && (
                <div class="notice">
                  <span class="small"><strong>Consider first</strong> (rule R2 — or go straight in and use the maths links when needed):</span>
                  {before.map((b) => <NodeRow key={b.node} id={b.node} />)}
                </div>
              )}
              <div class="btn-row"><NodeLink id={next.node} class="btn">Open {getNode(next.node)?.kind === 'math' ? 'refresher' : 'lesson'}</NodeLink><a class="btn quiet" href="#map">Choose something else</a></div>
            </>
          ) : <p>Everything delivered on this route is provisionally mastered. Reviews will keep it fresh; new lessons will appear as the curriculum grows.</p>}
        </section>

        <section class="card stack" aria-labelledby="cont-h">
          <h2 id="cont-h" style={{ fontSize: 'var(--step-1)' }}>Current position</h2>
          {cont ? <><NodeRow id={cont.node} /><p class="small muted">{cont.reason}</p><NodeLink id={cont.node} class="btn secondary">Continue</NodeLink></> : <p class="small muted">Nothing opened yet.</p>}
          {data.returnTo && <div class="notice ok"><span class="small">Saved return point: {getNode(data.returnTo.node)?.title}</span><NodeLink id={data.returnTo.node} class="btn quiet">Go back to it</NodeLink></div>}
        </section>

        <section class="card stack" aria-labelledby="due-h">
          <h2 id="due-h" style={{ fontSize: 'var(--step-1)' }}>Reviews due</h2>
          {due.length ? <>{due.slice(0, 6).map((d) => <NodeRow key={d.node} id={d.node} />)}<a class="btn" href="#review">Start a mixed review ({due.length})</a></> : <p class="small muted">No reviews due. Reviews start one day after an item becomes provisionally mastered, then space out (1, 3, 7, 16, 35, 80 days).</p>}
        </section>

        <section class="card stack" aria-labelledby="att-h">
          <h2 id="att-h" style={{ fontSize: 'var(--step-1)' }}>Prerequisites needing attention</h2>
          {attention.length ? attention.map((a) => <div key={a.node} class="stack" style={{ gap: '2px' }}><NodeRow id={a.node} /><span class="small muted">{a.reason}</span></div>) : <p class="small muted">None for the lessons you are working on.</p>}
        </section>
      </div>

      <section class="stack" aria-labelledby="tracks-h">
        <h2 id="tracks-h">Tracks</h2>
        <div class="grid">
          {TRACKS.map((t) => {
            const nodes = t.modules.flatMap((m) => MODULE_MAP.get(m)?.nodes ?? []).filter((id, i, a) => a.indexOf(id) === i);
            const own = nodes.filter((id) => isDelivered(getNode(id)));
            const mastered = own.filter((id) => ['mastered', 'due'].includes(nodeEvidence(data, id).status)).length;
            const planned = nodes.filter((id) => getNode(id)?.kind === 'planned').length;
            return (
              <a key={t.id} href={`#track-${t.id}`} class="card stack" style={{ textDecoration: 'none', color: 'inherit' }}>
                <span class="row"><TrackBadge track={t.id} /><strong>{t.title}</strong></span>
                <span class="small muted">{t.summary}</span>
                <span class="small"><span class="num">{own.length}</span> written · <span class="num">{planned}</span> planned · <span class="num">{mastered}</span> provisionally mastered</span>
                <div class="progress-bar" aria-hidden="true"><span style={{ width: `${own.length ? (mastered / own.length) * 100 : 0}%` }} /></div>
              </a>
            );
          })}
        </div>
        <p class="small muted">Written content in this release: {DELIVERED_LESSONS.length} physics lessons and {DELIVERED_MATH.length} mathematics units. {PLANNED.length} further items are planned and shown in the map, excluded from all completion counts.</p>
      </section>
    </div>
  );
}
