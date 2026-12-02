/**
 * Global Persistent Footer & Launch Call-to-Action Banner
 * Displays V1.0 Genesis Pioneer CTA banner, Olympiad Edge attribution, Co-Founders, and route links.
 */

import { ROUTES, navigateTo } from '../router.js';

const NAV_ORDER = ['home', 'portals', 'bdmo', 'roadmap', 'governance'];

export function createFooter() {
  const wrapper = document.createElement('div');
  wrapper.className = 'relative z-10 mt-16 sm:mt-20 space-y-14';

  wrapper.innerHTML = `
    <!-- Global Launch Call-to-Action Banner -->
    <section class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div class="space-y-2.5 max-w-2xl">
          <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#00F0FF]">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]"></span>
            </span>
            <span>December 16, 2026 · Official V1.0 Genesis Launch on arithmoedge.com</span>
          </div>
          <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl ae-text-balance">
            First 150 Founding Pioneer Slots Open Dec 16, 2026
          </h2>
          <p class="text-sm leading-relaxed text-slate-300">
            Registrations are currently closed. First 150 verified signups on Dec 16, 2026 automatically unlock Genesis Pioneer status
            (<span class="font-mono text-[#00F0FF]">Founding Singularity #01–#50</span> or
            <span class="font-mono text-[#8B5CF6]">Founding Pro #51–#150</span> badges, Closed Beta access, and 3 months free starting Feb 2027).
          </p>
        </div>
        <div class="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
          <button
            type="button"
            id="cta-banner-claim"
            class="ae-btn-primary inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm font-bold cursor-pointer whitespace-nowrap"
          >
            View Early-Bird Rules →
          </button>
          <button
            type="button"
            id="cta-banner-roadmap"
            class="ae-btn-secondary inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
          >
            View Rollout Roadmap
          </button>
        </div>
      </div>
    </section>

    <footer class="border-t border-white/10 bg-[#03050C]/90 backdrop-blur-xl">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div class="md:col-span-5 space-y-3">
            <div class="font-display text-lg font-bold tracking-tight text-white">
              Arithmo-Edge
            </div>
            <p class="max-w-md text-sm leading-relaxed text-slate-400">
              The world's first real-time ELO-rated competitive mathematics and Olympiad ecosystem.
              Powered by Olympiad Edge and built for rigorous problem solvers worldwide.
            </p>
            <div class="pt-1 font-mono text-xs text-slate-400">
              Launch Domain: <span class="text-[#00F0FF]">arithmoedge.com</span> · Co-Founders: Rayaan Tasnim &amp; Jalees Habib
            </div>
          </div>

          <div class="md:col-span-3 space-y-3">
            <div class="font-mono text-xs font-semibold text-slate-300">
              Ecosystem Routes
            </div>
            <ul class="space-y-2 text-sm">
              ${NAV_ORDER.map((id) => {
                const item = ROUTES[id];
                return `
                  <li>
                    <a
                      href="${item.path}"
                      data-footer-nav="${id}"
                      class="inline-block py-0.5 text-slate-400 transition-colors hover:text-[#00F0FF]"
                    >
                      ${item.label}
                    </a>
                  </li>
                `;
              }).join('')}
            </ul>
          </div>

          <div class="md:col-span-4 space-y-3">
            <div class="font-mono text-xs font-semibold text-slate-300">
              V1.0 Rollout Windows (GMT+0600)
            </div>
            <div class="space-y-2.5 text-xs text-slate-400">
              <div class="flex items-center justify-between border-b border-white/10 pb-2">
                <span class="text-slate-200">Genesis Core &amp; Contests (#00, #06, #07)</span>
                <span class="font-mono text-[#00F0FF]">Dec 16, 2026</span>
              </div>
              <div class="flex items-center justify-between border-b border-white/10 pb-2">
                <span class="text-slate-200">Forge Studio Authoring (#10)</span>
                <span class="font-mono text-[#8B5CF6]">Dec 20, 2026</span>
              </div>
              <div class="flex items-center justify-between pb-1">
                <span class="text-slate-200">BdMO Warm-Up Championship</span>
                <span class="font-mono text-[#F59E0B]">Dec 21–22, 2026</span>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>© 2026 Arithmo-Edge · Powered by Olympiad Edge. All rights reserved.</div>
          <div class="font-mono text-slate-400">V1.0 Pre-Launch Showcase · GMT+0600</div>
        </div>
      </div>
    </footer>
  `;

  wrapper.querySelectorAll('[data-footer-nav]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.getAttribute('data-footer-nav'));
    });
  });

  wrapper.querySelector('#cta-banner-claim')?.addEventListener('click', () => {
    navigateTo('home', 'genesis-cohort-section');
  });

  wrapper.querySelector('#cta-banner-roadmap')?.addEventListener('click', () => {
    navigateTo('roadmap');
  });

  return wrapper;
}
