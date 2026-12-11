/**
 * Hash-Router ohne Bibliothek.
 *
 * Hash statt Pfad, weil die Seite als statische Dateien hinter nginx liegt und
 * jede tiefe Route ohne Serverregel funktionieren muss. Ein Pfad-Router würde
 * beim Neuladen 404 liefern.
 */

export type Route =
  | { name: 'start' }
  | { name: 'projekte' }
  | { name: 'projekt'; id: string }
  | { name: 'ueber' }
  | { name: 'skills' }
  | { name: 'lebenslauf' }
  | { name: 'kontakt' }
  | { name: 'impressum' }
  | { name: 'datenschutz' };

const einfach: Record<string, Route> = {
  '': { name: 'start' },
  '/': { name: 'start' },
  '/projekte': { name: 'projekte' },
  '/ueber-mich': { name: 'ueber' },
  '/skills': { name: 'skills' },
  '/lebenslauf': { name: 'lebenslauf' },
  '/kontakt': { name: 'kontakt' },
  '/impressum': { name: 'impressum' },
  '/datenschutz': { name: 'datenschutz' },
};

export function parseRoute(hash: string = window.location.hash): Route {
  const pfad = hash.replace(/^#/, '').replace(/\/+$/, '');
  const detail = pfad.match(/^\/projekte\/([a-z0-9-]+)$/);
  if (detail) return { name: 'projekt', id: detail[1] };
  return einfach[pfad] ?? { name: 'start' };
}

export function routeHref(route: Route): string {
  switch (route.name) {
    case 'start':
      return '#/';
    case 'projekt':
      return `#/projekte/${route.id}`;
    case 'projekte':
      return '#/projekte';
    case 'ueber':
      return '#/ueber-mich';
    case 'skills':
      return '#/skills';
    case 'lebenslauf':
      return '#/lebenslauf';
    case 'kontakt':
      return '#/kontakt';
    case 'impressum':
      return '#/impressum';
    case 'datenschutz':
      return '#/datenschutz';
  }
}

export function gehe(route: Route) {
  const href = routeHref(route);
  if (window.location.hash === href) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = href;
}

/**
 * Zurück wie der Browser es meint: echter Verlauf, wenn es einen gibt.
 * Ein fester Link würde bei Direktaufrufen einer Detailseite ins Leere führen.
 */
export function zurueck(ziel: string) {
  if (window.history.length > 2) {
    window.history.back();
    return;
  }
  window.location.hash = ziel;
}

/** Reiter, der zu einer Route gehört — Detailseiten zählen zu „Projekte". */
export function reiterFuer(route: Route): string {
  if (route.name === 'projekt' || route.name === 'projekte') return 'projekte';
  return route.name;
}
