/**
 * Clean Modular Placeholder Views for Routes 2–5
 * Ready to be populated in Prompts 2–5 while providing immediate functional navigation & context.
 */

import { navigateTo } from '../router.js';
import { PORTAL_PREVIEWS } from '../store.js';

const PLACEHOLDER_META = {
  portals: {
    kicker: 'V1.0 Ecosystem Architecture · Prompt 2 Module',
    title: 'V1.0 Portals Blueprint',
    accent: 'cyan',
    summary:
      'Detailed interactive specifications for Portal #00 Core Identity & ELO Engine, Portal #06 Rated Contest Arenas, Portal #07 Championship Standings, and Portal #10 Forge Studio.',
    highlights: PORTAL_PREVIEWS.slice(0, 4).map((p) => ({
      title: `${p.code} — ${p.name}`,
      meta: `${p.releaseDate} · ${p.phase}`,
      body: p.summary,
    })),
  },
  bdmo: {
    kicker: 'Inaugural National Simulation · Prompt 3 Module',
    title: 'BdMO Warm-Up Championship',
    accent: 'amber',
    summary:
      'Hosted December 21–22, 2026 across a 48-hour competitive window. Designed to calibrate speed, rigor, and ELO seeding ahead of the Bangladesh Mathematical Olympiad cycle.',
    highlights: [
      {
        title: 'Four Official Competitive Tiers',
        meta: 'Primary · Junior · Secondary · Higher Secondary',
        body: 'Divisional problem sets calibrated to BdMO regional and national progression thresholds.',
      },
      {
        title: 'Live ELO Rating Seeding',
        meta: 'Dec 21–22, 2026 · GMT+0600',
        body: 'Inaugural championship participants establish their verified baseline Arithmo-Edge ELO rating.',
      },
      {
        title: 'Genesis Cohort Integration',
        meta: 'Priority Seeding',
        body: 'Early-Bird Founding Singularity and Founding Pro @handles receive priority bracket placement.',
      },
    ],
  },
  roadmap: {
    kicker: 'Rollout Timeline · Prompt 4 Module',
    title: 'V1.0 Launch Roadmap & Milestones',
    accent: 'violet',
    summary:
      'Phased December 2026 deployment schedule from the V1.0 Genesis Core launch on December 16 through Forge Studio and the BdMO Warm-Up Championship.',
    highlights: [
      {
        title: 'Phase 1 · December 16, 2026',
        meta: '00:00:00 GMT+0600 · arithmoedge.com',
        body: 'Global launch of Portal #00 Core, Portal #06 Contests, and Portal #07 Championship Standings.',
      },
      {
        title: 'Phase 2 · December 20, 2026',
        meta: 'Creator Studio Unlock',
        body: 'Portal #10 Forge Studio opens for verified Olympiad setters and collaborative LaTeX problem authoring.',
      },
      {
        title: 'Phase 3 · December 21–22, 2026',
        meta: '48-Hour Championship',
        body: 'Inaugural BdMO Warm-Up Championship with live standings and post-contest proof editorials.',
      },
    ],
  },
  governance: {
    kicker: 'Charter & Leadership · Prompt 5 Module',
    title: 'Governance, Integrity & Founders',
    accent: 'cyan',
    summary:
      'Powered by Olympiad Edge and founded by Rayaan Tasnim and Jalees Habib. Built on transparent rating math, strict fair-play auditing, and community problem governance.',
    highlights: [
      {
        title: 'Co-Founders & Architecture',
        meta: 'Rayaan Tasnim · Jalees Habib',
        body: 'Directed by Olympiad Edge leadership to establish an enduring competitive mathematics standard.',
      },
      {
        title: 'ELO & Rating Integrity',
        meta: 'Deterministic Ledger',
        body: 'Transparent K-factor scaling, anti-collusion telemetry, and reproducible post-round rating audits.',
      },
      {
        title: 'Verified @handle Namespace',
        meta: 'Permanent Academic Identity',
        body: 'Every competitor competes under a single verified @handle linked to contest history and Forge contributions.',
      },
    ],
  },
};

export function renderPlaceholderPage(routeId) {
  const data = PLACEHOLDER_META[routeId] || PLACEHOLDER_META.portals;
  const accentColor =
    data.accent === 'amber'
      ? 'text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/10'
      : data.accent === 'violet'
      ? 'text-[#8B5CF6] border-[#8B5CF6]/30 bg-[#8B5CF6]/10'
      : 'text-[#00F0FF] border-[#00F0FF]/30 bg-[#00F0FF]/10';

  const container = document.createElement('section');
  container.className = 'mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8';

  container.innerHTML = `
    <div class="ae-glass rounded-2xl p-8 sm:p-10">
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div class="space-y-2">
          <div class="font-mono text-xs font-medium text-slate-400">${data.kicker}</div>
          <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl ae-text-balance">
            ${data.title}
          </h1>
        </div>
        <span class="inline-flex items-center rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${accentColor} whitespace-nowrap">
          Scheduled Module Ready
        </span>
      </div>

      <p class="mt-6 max-w-3xl text-base leading-relaxed text-slate-300">
        ${data.summary}
      </p>

      <div class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        ${data.highlights
          .map(
            (item) => `
          <div class="rounded-xl border border-slate-800/90 bg-slate-950/60 p-5 space-y-2.5">
            <div class="font-mono text-xs text-slate-400">${item.meta}</div>
            <h2 class="font-display text-lg font-semibold text-white">${item.title}</h2>
            <p class="text-sm leading-relaxed text-slate-400">${item.body}</p>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="mt-10 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-6">
        <button
          type="button"
          data-back-home
          class="rounded-lg bg-[#00F0FF] px-5 py-2.5 text-sm font-semibold text-[#060913] transition-opacity hover:opacity-90 cursor-pointer"
        >
          Return to Home Overview
        </button>
        <button
          type="button"
          data-goto-preview
          class="rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] cursor-pointer"
        >
          Try 60s Guest Math Preview
        </button>
      </div>
    </div>
  `;

  container.querySelector('[data-back-home]').addEventListener('click', () => {
    navigateTo('home');
  });

  container.querySelector('[data-goto-preview]').addEventListener('click', () => {
    navigateTo('home', 'guest-math-preview');
  });

  return container;
}
