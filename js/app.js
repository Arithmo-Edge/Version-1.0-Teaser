/**
 * Arithmo-Edge V1.0 Teaser SPA Entrypoint
 * Dynamically mounts global layout shell, background canvas, navbar, active page view, and footer.
 */

import '../src/index.css';
import { initMathCanvas } from './mathCanvas.js';
import { initRouter } from './router.js';
import { store } from './store.js';
import { createNavbar } from './components/navbar.js';
import { createFooter } from './components/footer.js';
import { renderHomePage } from './pages/home.js';
import { renderPortalsPage } from './pages/portals.js';
import { renderWarmupPage } from './pages/warmup.js';
import { renderRoadmapPage } from './pages/roadmap.js';
import { renderGovernancePage } from './pages/governance.js';

function bootstrap() {
  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  // 1. Mount subtle mathematical grid/particle background canvas
  initMathCanvas('math-canvas');

  // 2. Construct core SPA shell
  appRoot.className = 'relative z-10 flex min-h-screen flex-col';

  const navbar = createNavbar();
  const main = document.createElement('main');
  main.id = 'main-content';
  main.className = 'flex-1 pt-16';
  const footer = createFooter();

  appRoot.innerHTML = '';
  appRoot.appendChild(navbar);
  appRoot.appendChild(main);
  appRoot.appendChild(footer);

  let currentView = null;
  let lastRoute = null;

  function renderCurrentRoute(route) {
    if (route === lastRoute && currentView) return;
    lastRoute = route;

    if (currentView && typeof currentView._cleanup === 'function') {
      currentView._cleanup();
    }

    main.innerHTML = '';
    if (route === 'home') {
      currentView = renderHomePage();
    } else if (route === 'portals') {
      currentView = renderPortalsPage();
    } else if (route === 'bdmo') {
      currentView = renderWarmupPage();
    } else if (route === 'roadmap') {
      currentView = renderRoadmapPage();
    } else if (route === 'governance') {
      currentView = renderGovernancePage();
    } else {
      currentView = renderHomePage();
    }
    if (currentView) {
      currentView.classList.add('ae-fade-up');
      main.appendChild(currentView);
    }
  }

  // 3. Subscribe to route changes and initialize hash router
  store.subscribe((state) => {
    renderCurrentRoute(state.route);
  });

  initRouter();
  renderCurrentRoute(store.getState().route);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
