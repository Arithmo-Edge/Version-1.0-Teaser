/**
 * Global Persistent Footer
 * Displays Olympiad Edge attribution, Co-Founders, route links, and V1.0 schedule summary.
 */

import { ROUTES, navigateTo } from '../router.js';

const NAV_ORDER = ['home', 'portals', 'bdmo', 'roadmap', 'governance'];

export function createFooter() {
  const footer = document.createElement('footer');
  footer.className = 'relative z-10 mt-20 border-t border-slate-800/80 bg-[#050811]/90';

  footer.innerHTML = `
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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
            Domain: <span class="text-[#00F0FF]">arithmoedge.com</span> · Co-Founders: Rayaan Tasnim &amp; Jalees Habib
          </div>
        </div>

        <div class="md:col-span-3 space-y-3">
          <div class="text-xs font-semibold tracking-wider text-slate-300">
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
                    class="text-slate-400 transition-colors hover:text-[#00F0FF]"
                  >
                    ${item.label}
                  </a>
                </li>
              `;
            }).join('')}
          </ul>
        </div>

        <div class="md:col-span-4 space-y-3">
          <div class="text-xs font-semibold tracking-wider text-slate-300">
            V1.0 Rollout Windows (GMT+0600)
          </div>
          <div class="space-y-2.5 text-xs text-slate-400">
            <div class="flex items-center justify-between border-b border-slate-800/70 pb-2">
              <span class="text-slate-200">Genesis Core &amp; Contests (#00, #06, #07)</span>
              <span class="font-mono text-[#00F0FF]">Dec 16, 2026</span>
            </div>
            <div class="flex items-center justify-between border-b border-slate-800/70 pb-2">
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

      <div class="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
        <div>© 2026 Arithmo-Edge · Powered by Olympiad Edge. All rights reserved.</div>
        <div class="font-mono text-slate-400">V1.0 Pre-Launch Showcase · GMT+0600</div>
      </div>
    </div>
  `;

  footer.querySelectorAll('[data-footer-nav]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.getAttribute('data-footer-nav'));
    });
  });

  return footer;
}
