/**
 * Arithmo-Edge Client-Side Hash/History SPA Router
 * Routes: home, portals, bdmo, roadmap, governance
 */

import { store } from './store.js';

export const ROUTES = {
  home: {
    id: 'home',
    path: '#/',
    label: 'Home',
    title: 'Arithmo-Edge · V1.0 Teaser — Real-Time ELO Competitive Mathematics',
    description:
      'Official V1.0 pre-launch showcase for Arithmo-Edge, the real-time ELO-rated competitive mathematics and Olympiad ecosystem launching December 16, 2026.',
  },
  portals: {
    id: 'portals',
    path: '#/portals',
    label: 'V1.0 Portals',
    title: 'V1.0 Portals Architecture — Arithmo-Edge',
    description:
      'Explore Portal #00 Core Engine, Portal #06 Contests, Portal #07 Championship Standings, and Portal #10 Forge Studio.',
  },
  bdmo: {
    id: 'bdmo',
    path: '#/bdmo',
    label: 'BdMO Warm-Up',
    title: 'BdMO Warm-Up Championship (Dec 21–22, 2026) — Arithmo-Edge',
    description:
      'Details and registration overview for the inaugural 2-day, 4-contest BdMO Warm-Up Championship hosted on Arithmo-Edge.',
  },
  roadmap: {
    id: 'roadmap',
    path: '#/roadmap',
    label: 'Roadmap',
    title: 'Launch Roadmap & Milestones — Arithmo-Edge V1.0',
    description:
      'Timeline covering December 16 V1.0 Genesis Launch, December 20 Forge Studio, and December 21–22 BdMO Warm-Up Championship.',
  },
  governance: {
    id: 'governance',
    path: '#/governance',
    label: 'Governance',
    title: 'Governance, Integrity & Founders — Arithmo-Edge',
    description:
      'Olympiad Edge governance charter, competitive anti-cheat integrity standards, and co-founders Rayaan Tasnim & Jalees Habib.',
  },
};

const HASH_TO_ROUTE = {
  '': 'home',
  '#': 'home',
  '#/': 'home',
  '#home': 'home',
  '#/home': 'home',
  '#portals': 'portals',
  '#/portals': 'portals',
  '#bdmo': 'bdmo',
  '#/bdmo': 'bdmo',
  '#warmup': 'bdmo',
  '#/warmup': 'bdmo',
  '#roadmap': 'roadmap',
  '#/roadmap': 'roadmap',
  '#governance': 'governance',
  '#/governance': 'governance',
};

export function resolveRouteFromHash() {
  const rawHash = window.location.hash || '#/';
  const normalized = rawHash.split('?')[0].replace(/\/+$/, '').toLowerCase();
  return HASH_TO_ROUTE[normalized] || HASH_TO_ROUTE[rawHash] || 'home';
}

export function navigateTo(routeId, scrollTargetId = null) {
  const target = ROUTES[routeId] || ROUTES.home;
  if (window.location.hash !== target.path) {
    window.location.hash = target.path;
  } else {
    store.setState({ route: target.id });
  }

  updateSeoHead(target);

  if (scrollTargetId) {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(scrollTargetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function updateSeoHead(routeMeta) {
  document.title = routeMeta.title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', routeMeta.description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', routeMeta.title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', routeMeta.description);
}

export function initRouter() {
  const sync = () => {
    const routeId = resolveRouteFromHash();
    const meta = ROUTES[routeId] || ROUTES.home;
    updateSeoHead(meta);
    store.setState({ route: meta.id });
  };

  window.addEventListener('hashchange', sync);
  sync();
}
