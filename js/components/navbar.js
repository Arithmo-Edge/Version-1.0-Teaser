/**
 * Global Persistent Navbar
 * Features:
 * - Glass blur on scroll (backdrop-blur-2xl bg-[#03050C]/80 border-b border-white/10)
 * - Animated active indicator pill on desktop links
 * - Sleek Hamburger Menu Drawer below 768px (md:hidden) with min-h-[44px] touch targets
 * - Glowing V1.0 launch badge with live ping indicator
 */

import { ROUTES, navigateTo } from '../router.js';
import { store } from '../store.js';

const NAV_ORDER = ['home', 'portals', 'bdmo', 'roadmap', 'governance'];

export function createNavbar() {
  const header = document.createElement('header');
  header.className =
    'fixed top-0 left-0 right-0 z-40 w-full border-b border-white/10 bg-[#03050C]/80 backdrop-blur-2xl transition-shadow duration-300';

  let mobileOpen = false;

  function syncScrollShadow() {
    if (window.scrollY > 12) {
      header.classList.add('shadow-[0_10px_35px_-12px_rgba(0,240,255,0.22)]');
    } else {
      header.classList.remove('shadow-[0_10px_35px_-12px_rgba(0,240,255,0.22)]');
    }
  }
  window.addEventListener('scroll', syncScrollShadow, { passive: true });

  function render() {
    const { route } = store.getState();

    header.innerHTML = `
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <!-- Zone 1: Brand Wordmark -->
        <a
          href="#/"
          data-nav="home"
          class="font-display group flex items-center gap-2.5 text-sm sm:text-base font-bold tracking-tight text-slate-100 transition-colors duration-200 hover:text-[#00F0FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            class="shrink-0 text-[#00F0FF] transition-transform duration-300 group-hover:rotate-12"
          >
            <polygon
              points="12,2 21,7.2 21,16.8 12,22 3,16.8 3,7.2"
              stroke="currentColor"
              stroke-width="1.75"
              fill="rgba(0,240,255,0.1)"
            />
            <path
              d="M8.5 15.5L12 7.5L15.5 15.5M9.8 13H14.2"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Arithmo-Edge · V1.0 Teaser</span>
        </a>

        <!-- Zone 2: 5 SPA Route Links (Desktop >= 768px) -->
        <nav aria-label="Primary Navigation" class="hidden md:flex items-center gap-1 lg:gap-2">
          ${NAV_ORDER.map((id) => {
            const item = ROUTES[id];
            const active = route === id;
            return `
              <a
                href="${item.path}"
                data-nav="${id}"
                aria-current="${active ? 'page' : 'false'}"
                class="relative rounded-xl px-3 py-2 text-xs lg:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                  active
                    ? 'bg-cyan-400/12 text-[#00F0FF] border border-cyan-400/35 shadow-[0_0_20px_-6px_rgba(0,240,255,0.5)]'
                    : 'text-slate-300 border border-transparent hover:text-white hover:bg-white/5'
                }"
              >
                ${item.label}
              </a>
            `;
          }).join('')}
        </nav>

        <!-- Zone 3: Glowing V1.0 Launch Badge + Hamburger Drawer Toggle (< 768px) -->
        <div class="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            id="nav-launch-badge"
            class="hidden lg:inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-400/10 px-3.5 py-2 font-mono text-xs font-semibold text-[#00F0FF] shadow-[0_0_24px_-6px_rgba(0,240,255,0.45)] transition-all duration-200 hover:scale-[1.03] hover:border-cyan-300 hover:bg-cyan-400/20 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]"></span>
            </span>
            <span>V1.0 Launches Dec 16, 2026</span>
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-expanded="${mobileOpen ? 'true' : 'false'}"
            aria-label="Toggle navigation menu"
            class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/70 text-slate-100 transition-all duration-200 hover:border-cyan-400/50 hover:text-[#00F0FF] active:scale-95 md:hidden cursor-pointer"
          >
            ${
              mobileOpen
                ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`
                : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`
            }
          </button>
        </div>
      </div>

      <!-- Mobile Hamburger Drawer (< 768px) -->
      ${
        mobileOpen
          ? `
        <div class="ae-drawer-open border-t border-white/10 bg-[#03050C]/95 backdrop-blur-2xl px-4 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" class="flex flex-col gap-2">
            ${NAV_ORDER.map((id) => {
              const item = ROUTES[id];
              const active = route === id;
              return `
                <a
                  href="${item.path}"
                  data-nav="${id}"
                  class="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-cyan-400/15 text-[#00F0FF] border border-cyan-400/40 shadow-[0_0_20px_-8px_rgba(0,240,255,0.45)]'
                      : 'text-slate-200 border border-white/5 bg-slate-900/40 hover:bg-slate-800/70 hover:text-white'
                  }"
                >
                  <span>${item.label}</span>
                  <span class="font-mono text-xs text-slate-400">${item.path}</span>
                </a>
              `;
            }).join('')}
          </nav>
          <div class="mt-3 pt-3 border-t border-white/10">
            <button
              type="button"
              id="mobile-launch-badge"
              class="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-400/12 px-4 py-2.5 font-mono text-xs font-semibold text-[#00F0FF] ae-glow-cyan cursor-pointer"
            >
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]"></span>
              </span>
              <span>V1.0 Launches Dec 16, 2026</span>
            </button>
          </div>
        </div>
      `
          : ''
      }
    `;

    header.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const targetRoute = el.getAttribute('data-nav');
        mobileOpen = false;
        navigateTo(targetRoute);
      });
    });

    header.querySelector('#mobile-menu-toggle')?.addEventListener('click', () => {
      mobileOpen = !mobileOpen;
      render();
    });

    ['#nav-launch-badge', '#mobile-launch-badge'].forEach((selector) => {
      header.querySelector(selector)?.addEventListener('click', () => {
        mobileOpen = false;
        navigateTo('home', 'genesis-cohort-section');
      });
    });
  }

  store.subscribe(() => render());
  render();
  syncScrollShadow();

  return header;
}
