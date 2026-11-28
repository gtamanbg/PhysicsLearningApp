import { useEffect, useState } from 'preact/hooks';

/**
 * Hash routing with plain names only (letters, digits, hyphens), which is
 * what survives in a claude.ai Artifact link. A route is either a page name
 * ("dashboard", "glossary") or a curriculum node id ("hs-measurement").
 * Browser back/forward works because every navigation changes location.hash.
 * Scroll position is restored on back/forward and reset on new navigation.
 */

let programmatic = false;
const scrollMemory = new Map<string, number>();
let current = readHash();

export function readHash(): string {
  const h = (typeof location !== 'undefined' ? location.hash : '').replace(/^#/, '');
  return /^[A-Za-z0-9-]*$/.test(h) && h ? h : 'dashboard';
}

export function navigate(route: string) {
  programmatic = true;
  if (readHash() === route && location.hash) {
    window.scrollTo(0, 0);
    programmatic = false;
    return;
  }
  location.hash = route;
}

if (typeof window !== 'undefined') {
  // internal <a href="#..."> clicks count as new navigation (scroll to top)
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]:not([data-noroute])');
    if (a && a.getAttribute('href') !== `#${current}`) {
      scrollMemory.set(current, window.scrollY);
      programmatic = true;
    }
  }, true);
}

export function useRoute(): string {
  const [route, setRoute] = useState(readHash());
  useEffect(() => {
    const onChange = () => {
      const next = readHash();
      if (!programmatic) scrollMemory.set(current, window.scrollY);
      const wasProgrammatic = programmatic;
      programmatic = false;
      current = next;
      setRoute(next);
      requestAnimationFrame(() => {
        const y = !wasProgrammatic ? scrollMemory.get(next) : undefined;
        window.scrollTo(0, y ?? 0);
        const main = document.getElementById('main');
        if (wasProgrammatic && main) main.focus({ preventScroll: true });
      });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

/** Scroll to an element id inside the current page after render. */
export function scrollToId(id: string, tries = 20) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ block: 'start' });
    (el as HTMLElement).focus?.({ preventScroll: true });
    return;
  }
  if (tries > 0) setTimeout(() => scrollToId(id, tries - 1), 50);
}
