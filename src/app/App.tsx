import { useEffect, useState } from 'preact/hooks';
import { useRoute } from './router';
import { useData, useStorageStatus } from './state';
import { TRACKS, getNode, TRACK_MAP } from '../content';
import { Dashboard } from '../ui/pages/Dashboard';
import { LessonPage, MathUnitPage, PlannedPage } from '../ui/pages/NodePages';
import { MapPage, TrackPage } from '../ui/pages/TrackPages';
import { FormulasPage, GlossaryPage, SearchPage, SourcesPage } from '../ui/pages/Reference';
import { DiagnosticPage, NotebookPage, ReviewPage, SyllabusPage } from '../ui/pages/Learner';
import { AboutPage, DataPage, PreferencesPage, RulesPage } from '../ui/pages/DataPages';
import { TrackBadge } from '../ui/components/NodeParts';
import { dueNodes } from '../progress/review';
import { setDisplayComma } from '../ui/interactives/common';

const NAV: [string, string][] = [
  ['dashboard', 'Dashboard'], ['map', 'Curriculum map'], ['search', 'Search'], ['glossary', 'Glossary'], ['formulas', 'Formulas'], ['review', 'Review'], ['notebook', 'Notebook'], ['my-data', 'My data'],
];

const PAGES: Record<string, () => preact.JSX.Element> = {
  dashboard: Dashboard, map: MapPage, search: SearchPage, glossary: GlossaryPage, formulas: FormulasPage, review: ReviewPage, notebook: NotebookPage,
  'my-data': DataPage, preferences: PreferencesPage, 'progress-rules': RulesPage, about: AboutPage, sources: SourcesPage, diagnostic: DiagnosticPage, syllabus: SyllabusPage,
};

const TITLES: Record<string, string> = { dashboard: 'Dashboard', map: 'Curriculum map', search: 'Search', glossary: 'Glossary', formulas: 'Formulas', review: 'Review', notebook: 'Notebook', 'my-data': 'My data', preferences: 'Preferences', 'progress-rules': 'How progress works', about: 'About', sources: 'Sources', diagnostic: 'Diagnostic', syllabus: 'Syllabus mapping' };

function Brand() {
  return (
    <a class="brand" href="#dashboard">
      <svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true">
        <rect x="1" y="1" width="28" height="28" rx="6" style={{ fill: 'var(--accent)' }} />
        <path d="M5 15 C 8 6, 11 6, 15 15 S 22 24, 25 15" style={{ fill: 'none', stroke: 'var(--accent-ink)', strokeWidth: 2.4, strokeLinecap: 'round' }} />
      </svg>
      <span>Physics Workbench<small>Fizika · Физика — private study site</small></span>
    </a>
  );
}

function StoragePill() {
  const s = useStorageStatus();
  const label = ({ starting: 'Loading…', memory: 'Not saved', local: 'Saved in this browser', account: 'Saved to account', 'account-error': 'Browser only' } as Record<string, string>)[s.mode];
  return <a class="storage-pill" data-mode={s.mode} href="#my-data" title={s.detail}>● {label}</a>;
}

export function App() {
  const route = useRoute();
  const data = useData();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [route]);
  useEffect(() => {
    const root = document.documentElement;
    if (data.prefs.theme === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', data.prefs.theme);
    root.setAttribute('data-text', data.prefs.textSize);
    if (data.prefs.reducedMotion === 'on') root.setAttribute('data-motion', 'reduce'); else root.removeAttribute('data-motion');
    setDisplayComma(data.prefs.decimalComma);
  }, [data.prefs.theme, data.prefs.textSize, data.prefs.reducedMotion, data.prefs.decimalComma]);

  const node = getNode(route);
  const track = route.startsWith('track-') ? TRACK_MAP.get(route.slice(6)) : undefined;
  let page: preact.JSX.Element;
  let title: string;
  if (node) {
    title = node.title;
    page = node.kind === 'lesson' ? <LessonPage key={node.id} lesson={node} /> : node.kind === 'math' ? <MathUnitPage key={node.id} unit={node} /> : <PlannedPage key={node.id} node={node} />;
  } else if (track) {
    title = track.title;
    page = <TrackPage key={track.id} track={track} />;
  } else if (PAGES[route]) {
    const P = PAGES[route];
    title = TITLES[route];
    page = <P />;
  } else {
    title = 'Not found';
    page = <div class="page"><h1>Page not found</h1><p>No page called “{route}”. <a href="#dashboard">Go to the dashboard</a>.</p></div>;
  }
  useEffect(() => { document.title = `${title} · Physics Workbench`; }, [title]);
  const due = dueNodes(data).length;

  return (
    <>
      <a class="skip-link" href="#main" data-noroute onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <header class="topbar">
        <div class="topbar-inner">
          <Brand />
          <button class="menu-btn" type="button" aria-expanded={menu} aria-controls="topnav" onClick={() => setMenu(!menu)}>Menu</button>
          <nav id="topnav" class={`topnav${menu ? ' open' : ''}`} aria-label="Main">
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={route === id ? 'page' : undefined}>{label}{id === 'review' && due ? ` (${due})` : ''}</a>)}
          </nav>
          <StoragePill />
        </div>
      </header>
      <div class="layout">
        <aside class="rail" aria-label="Tracks">
          <div><h2>Tracks</h2><ul>{TRACKS.map((t) => <li key={t.id}><a href={`#track-${t.id}`} aria-current={route === `track-${t.id}` ? 'page' : undefined}><TrackBadge track={t.id} />{t.title}</a></li>)}</ul></div>
          <div><h2>Study</h2><ul>
            <li><a href="#diagnostic" aria-current={route === 'diagnostic' ? 'page' : undefined}>Starting diagnostic</a></li>
            <li><a href="#review" aria-current={route === 'review' ? 'page' : undefined}>Spaced review{due ? ` (${due})` : ''}</a></li>
            <li><a href="#syllabus" aria-current={route === 'syllabus' ? 'page' : undefined}>Syllabus mapping</a></li>
          </ul></div>
          <div><h2>About</h2><ul>
            <li><a href="#progress-rules">How progress works</a></li>
            <li><a href="#sources">Source registry</a></li>
            <li><a href="#preferences">Preferences</a></li>
            <li><a href="#about">About &amp; safety</a></li>
          </ul></div>
        </aside>
        <main id="main" tabIndex={-1}>
          {page}
          <footer class="footer">
            Physics Workbench · content v0.1 · simulations only, no live electrical work · <a href="#about">About &amp; safety</a> · <a href="#progress-rules">How progress works</a> · <a href="#preferences">Preferences</a>
          </footer>
        </main>
      </div>
    </>
  );
}
