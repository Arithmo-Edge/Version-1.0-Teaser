/**
 * Global Persistent Navbar
 * 3-zone layout: Brand Logo -> 5 SPA Route Links -> Glowing V1.0 Launch Badge
 */

import { ROUTES, navigateTo } from '../router.js';
import { store } from '../store.js';

const NAV_ORDER = ['home', 'portals', 'bdmo', 'roadmap', 'governance'];

export function createNavbar() {
  const header = document.createElement('header');
  header.className =
    'sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#060913]/85 backdrop-blur-xl';

  let mobileOpen = false;

  function render() {
    const { route } = store.getState();

    header.innerHTML = `
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <!-- Zone 1: Brand Wordmark -->
        <a
          href="#/"
          data-nav="home"
          class="font-display flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-100 transition-colors hover:text-[#00F0FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            class="shrink-0 text-[#00F0FF]"
          >
            <polygon
              points="12,2 21,7.2 21,16.8 12,22 3,16.8 3,7.2"
              stroke="currentColor"
              stroke-width="1.75"
              fill="rgba(0,240,255,0.08)"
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

        <!-- Zone 2: 5 SPA Route Links (Desktop) -->
        <nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-6">
          ${NAV_ORDER.map((id) => {
            const item = ROUTES[id];
            const active = route === id;
            return `
              <a
                href="${item.path}"
                data-nav="${id}"
                aria-current="${active ? 'page' : 'false'}"
                class="relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF] ${
                  active
                    ? 'text-[#00F0FF]'
                    : 'text-slate-300 hover:text-white'
                }"
              >
                ${item.label}
                ${
                  active
                    ? '<span class="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#00F0FF]"></span>'
                    : ''
                }
              </a>
            `;
          }).join('')}
        </nav>

        <!-- Zone 3: Glowing V1.0 Launch Badge + Mobile Drawer Toggle -->
        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            id="nav-launch-badge"
            class="hidden sm:inline-flex items-center justify-center rounded-lg border border-[#00F0FF]/45 bg-[#00F0FF]/10 px-3.5 py-2 font-mono text-xs font-semibold text-[#00F0FF] ae-glow-cyan transition-all duration-150 hover:border-[#00F0FF] hover:bg-[#00F0FF]/18 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
          >
            V1.0 Launches Dec 16, 2026
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-expanded="${mobileOpen ? 'true' : 'false'}"
            aria-label="Toggle navigation menu"
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] lg:hidden cursor-pointer"
          >
            ${
              mobileOpen
                ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`
                : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`
            }
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      ${
        mobileOpen
          ? `
        <div class="border-t border-slate-800/80 bg-[#060913]/95 px-4 py-4 lg:hidden">
          <nav aria-label="Mobile Navigation" class="flex flex-col gap-1.5">
            ${NAV_ORDER.map((id) => {
              const item = ROUTES[id];
              const active = route === id;
              return `
                <a
                  href="${item.path}"
                  data-nav="${id}"
                  class="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#00F0FF]/12 text-[#00F0FF] border border-[#00F0FF]/30'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }"
                >
                  <span>${item.label}</span>
                  <span class="font-mono text-xs text-slate-500">${item.path}</span>
                </a>
              `;
            }).join('')}
          </nav>
          <div class="mt-3 pt-3 border-t border-slate-800/80">
            <button
              type="button"
              id="mobile-launch-badge"
              class="w-full rounded-lg border border-[#00F0FF]/45 bg-[#00F0FF]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#00F0FF] ae-glow-cyan cursor-pointer"
            >
              V1.0 Launches Dec 16, 2026
            </button>
          </div>
        </div>
      `
          : ''
      }
    `;

    // Bind navigation events
    header.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const targetRoute = el.getAttribute('data-nav');
        mobileOpen = false;
        navigateTo(targetRoute);
      });
    });

    const toggleBtn = header.querySelector('#mobile-menu-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        mobileOpen = !mobileOpen;
        render();
      });
    }

    const bindBadge = (selector) => {
      const btn = header.querySelector(selector);
      if (btn) {
        btn.addEventListener('click', () => {
          mobileOpen = false;
          navigateTo('home', 'genesis-cohort-section');
        });
      }
    };
    bindBadge('#nav-launch-badge');
    bindBadge('#mobile-launch-badge');
  }

  store.subscribe(() => render());
  render();

  return header;
}
