/**
 * Page 4: Decimal Rollout Roadmap & 14-ELO Matrix (JS-Driven)
 * Route: #roadmap / #/roadmap
 * Sections:
 * 1. Interactive Decimal Rollout Timeline (V1.0 Dec 16, 2026 -> V3.0 Feb 6, 2027)
 * 2. Interactive 14-ELO Architecture Explorer (Strict No-Mixed Policy)
 * 3. 14-Portal Visual Unlock Status Matrix (#00 through #13)
 */

import { navigateTo } from '../router.js';

const ROADMAP_MILESTONES = [
  {
    id: 'v1-0',
    version: 'V1.0',
    date: 'December 16, 2026',
    title: 'Genesis Core Launch on arithmoedge.com',
    accent: 'cyan',
    portalsUnlocked: ['Portal #00 Core', 'Portal #06 Contest Arena', 'Portal #07 Public Standings'],
    summary:
      'Launches the 3 essential foundation portals plus the Genesis Early-Bird Cohort (first 50 Founding Singularity + next 100 Founding Pro verified @handle signups).',
    bullets: [
      'Portal #00 Core: Dual-stage Gmail verification + @handle & password auth, 60s Guest Duel, Profile, Changelog, Issue Report',
      'Portal #06 Contest Arena: Toph-style 3-column live workspace, 2-min Upload Grace Window, Community Hacking & 2-Tier Appeals',
      'Portal #07 Public Standings: 100% no-login Championship ELO leaderboard with smart filters',
    ],
    ctaRoute: 'portals',
    ctaLabel: 'Inspect V1.0 Portals →',
  },
  {
    id: 'v1-1',
    version: 'V1.1',
    date: 'December 20, 2026',
    title: 'The Forge Authoring Engine',
    accent: 'amber',
    portalsUnlocked: ['Portal #10 Forge Studio'],
    summary:
      'Unlocks collaborative problemsetting and custom contest creation ahead of the inaugural national championship.',
    bullets: [
      'Default 4-Segment & Custom Contest Builders with multi-select hybrid answer toggles',
      'Per-problem difficulty point calibration, max submission caps, and hacking timer controls',
      '3-Stage Approval Pipeline: Authoring Team → Test & Audit Team → Prime Sovereign Final Ratification',
    ],
    ctaRoute: 'portals',
    ctaLabel: 'Preview Forge Studio (#10) →',
  },
  {
    id: 'v1-2',
    version: 'V1.2',
    date: 'December 21–22, 2026',
    title: 'Inaugural Championship & Dynamic ELO Calibration',
    accent: 'amber',
    portalsUnlocked: ['BdMO Warm-Up Championship (4 Standalone Contests)'],
    summary:
      'Executes 4 human-authored BdMO Warm-Up Championship rounds across Primary, Junior, Secondary, and Higher Secondary divisions.',
    bullets: [
      'Dec 21: Primary (60m auto-graded numeric) & Junior (75m Dual-Mode 10 pts numeric vs 5 pts MCQ)',
      'Dec 22: Secondary (100m) & Higher Secondary (120m) Hybrid Checkpoints + Handwritten Proof Upload + 2-Min Grace',
      'Live Championship ELO settlement calibrated via 500 backend expectation seed after All Papers Passed',
    ],
    ctaRoute: 'bdmo',
    ctaLabel: 'Open BdMO Warm-Up Schedule →',
  },
  {
    id: 'v2-0',
    version: 'V2.0',
    date: 'January 2027',
    title: '5 Core Arenas & 4-Segment Official Calendar',
    accent: 'violet',
    portalsUnlocked: ['Subsites #01–#05 (NT, ALG, GEO, COMB, MIX)'],
    summary:
      'Opens the five dedicated domain arenas, live 1v1 ranked duels, calibrated shadow bots, and the weekly championship rhythm.',
    bullets: [
      'Subsites #01–#05: Number Theory, Algebra, Geometry, Combinatorics, and Mixed Olympiad arenas',
      '1v1 Ranked Duels paired with 12 Calibrated Shadow Bots across Velocity & Deductive Proof ladders',
      '7-Day Codeforces-style 4-Segment Daily & Sunday Mega Contests feeding Overall All-Rounder ELO',
    ],
    ctaRoute: null,
    ctaLabel: null,
  },
  {
    id: 'v3-0',
    version: 'V3.0',
    date: 'By February 6, 2027',
    title: 'Full 14-Portal Mega-Ecosystem Completion',
    accent: 'cyan',
    portalsUnlocked: ['Subsites #08, #09, #11, #12, #13'],
    summary:
      'Completes the full 14-portal, 14-ELO competitive mathematics architecture across AI proof verification, school leagues, socials, HQ governance, and archives.',
    bullets: [
      'Subsite #08: 42-Engine Hybrid AI ProofGrader & SymPy Symbolic Verification Sandbox',
      'Subsite #09: Academy & School League Arena for institutional championships',
      'Subsite #11: Socials, Blogs & Guidebooks powered by Contribution ELO',
      'Subsite #12: HQ Governance Portal (HQ ELO) & Subsite #13: Arithmo Problem Database & Virtual Gym',
    ],
    ctaRoute: 'governance',
    ctaLabel: 'View Governance Charter →',
  },
];

const ELO_TRACKS = [
  // 5 Core General ELOs (Start at 200)
  { id: 'gen-nt', group: 'general', name: 'Number Theory · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy', accent: 'cyan' },
  { id: 'gen-alg', group: 'general', name: 'Algebra · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy', accent: 'cyan' },
  { id: 'gen-geo', group: 'general', name: 'Geometry · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy', accent: 'cyan' },
  { id: 'gen-comb', group: 'general', name: 'Combinatorics · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy', accent: 'cyan' },
  { id: 'gen-mix', group: 'general', name: 'Mixed Olympiad · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy', accent: 'cyan' },
  // 5 Core Expert ELOs (Start at 0)
  { id: 'exp-nt', group: 'expert', name: 'Number Theory · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit', accent: 'violet' },
  { id: 'exp-alg', group: 'expert', name: 'Algebra · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit', accent: 'violet' },
  { id: 'exp-geo', group: 'expert', name: 'Geometry · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit', accent: 'violet' },
  { id: 'exp-comb', group: 'expert', name: 'Combinatorics · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit', accent: 'violet' },
  { id: 'exp-mix', group: 'expert', name: 'Mixed Olympiad · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit', accent: 'violet' },
  // 4 Composite & Ecosystem ELOs
  { id: 'comp-allrounder', group: 'special', name: 'Overall All-Rounder ELO', track: 'Composite World Cup Seed', start: 100, formula: '(200 + 0) / 2 average across 5 arenas for Top 128 World Cup seeding', accent: 'cyan' },
  { id: 'comp-championship', group: 'special', name: 'Championship ELO (14th)', track: 'Custom & Seasonal Rounds', start: 0, formula: 'Displays 0 at start · 500 backend expectation seed over first 5–6 contests', accent: 'amber' },
  { id: 'comp-contribution', group: 'special', name: 'Contribution ELO', track: 'Socials Portal #11', start: 0, formula: 'Blogs, guidebooks, invited problemsetting & verified community hacks', accent: 'violet' },
  { id: 'comp-hq', group: 'special', name: 'HQ ELO', track: '5-Tier Governance Ladder', start: 100, formula: 'Starts at 100 upon induction into Core Sentinel judging & governance tier', accent: 'amber' },
];

const PORTAL_MATRIX = [
  { code: '#00', name: 'Genesis Core', subdomain: 'arithmoedge.com', phase: 'dec16', label: 'Dec 16 · V1.0' },
  { code: '#01', name: 'Number Theory Arena', subdomain: 'nt.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#02', name: 'Algebra Arena', subdomain: 'alg.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#03', name: 'Geometry Arena', subdomain: 'geo.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#04', name: 'Combinatorics Arena', subdomain: 'comb.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#05', name: 'Mixed Olympiad Arena', subdomain: 'mix.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#06', name: 'Contest Portal', subdomain: 'contests.arithmoedge.com', phase: 'dec16', label: 'Dec 16 · V1.0' },
  { code: '#07', name: 'Public Standings', subdomain: 'standings.arithmoedge.com', phase: 'dec16', label: 'Dec 16 · V1.0' },
  { code: '#08', name: '42-Engine AI ProofGrader', subdomain: 'grader.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#09', name: 'Academy & School League', subdomain: 'league.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#10', name: 'Forge Studio', subdomain: 'forge.arithmoedge.com', phase: 'dec20', label: 'Dec 20 · V1.1' },
  { code: '#11', name: 'Socials, Blogs & Guides', subdomain: 'socials.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#12', name: 'HQ Governance Portal', subdomain: 'hq.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
  { code: '#13', name: 'Problem Database & Gym', subdomain: 'archive.arithmoedge.com', phase: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
];

export function renderRoadmapPage() {
  const page = document.createElement('div');
  page.className = 'mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8 space-y-16';

  let activeMilestoneId = 'v1-0';
  let eloFilter = 'all'; // 'all' | 'general' | 'expert' | 'special'
  let matrixFilter = 'all'; // 'all' | 'dec16' | 'dec20' | 'janfeb'

  function render() {
    const filteredElos =
      eloFilter === 'all' ? ELO_TRACKS : ELO_TRACKS.filter((e) => e.group === eloFilter);
    const filteredPortals =
      matrixFilter === 'all' ? PORTAL_MATRIX : PORTAL_MATRIX.filter((p) => p.phase === matrixFilter);

    page.innerHTML = `
      <!-- Header & Decimal Versioning Policy -->
      <section class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="font-mono text-xs font-medium text-[#8B5CF6]">
              Dec 16, 2026 → Feb 6, 2027 · 14-Portal Mega-Ecosystem Evolution
            </div>
            <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl ae-text-balance">
              Decimal Rollout Roadmap &amp; 14-ELO Matrix
            </h1>
          </div>
          <button
            type="button"
            id="roadmap-back-home"
            class="rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] cursor-pointer whitespace-nowrap"
          >
            ← Back to Home
          </button>
        </div>

        <div class="ae-glass rounded-2xl p-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div class="space-y-1.5 max-w-3xl">
            <div class="font-mono text-xs font-semibold text-[#00F0FF]">Decimal Versioning Policy</div>
            <p class="text-sm leading-relaxed text-slate-300">
              Daily bug fixes, KaTeX refinements, and security patches are logged continuously inside Portal #00
              <span class="font-mono text-white">Changelog</span>. Decimal version numbers
              (<span class="font-mono text-[#00F0FF]">V1.0 → V1.1 → V1.2 → V2.0 → V3.0</span>) increment
              exclusively upon major architectural portal unlocks.
            </p>
          </div>
          <div class="font-mono text-xs text-slate-400 shrink-0 text-left md:text-right">
            <div>Genesis Launch: <span class="text-[#00F0FF]">Dec 16, 2026</span></div>
            <div>Full 14-Portal Target: <span class="text-white">Feb 6, 2027</span></div>
          </div>
        </div>
      </section>

      <!-- 1. INTERACTIVE DECIMAL ROLLOUT TIMELINE -->
      <section class="space-y-6">
        <div class="space-y-1">
          <div class="font-mono text-xs font-medium text-[#00F0FF]">01. Architectural Rollout Schedule</div>
          <h2 class="font-display text-2xl font-bold text-white">Interactive Decimal Rollout Timeline</h2>
        </div>

        <div class="relative pl-6 sm:pl-8 space-y-5">
          <!-- Vertical Timeline Spine -->
          <div aria-hidden="true" class="absolute bottom-4 left-2.5 top-4 w-[2px] bg-gradient-to-b from-[#00F0FF] via-[#8B5CF6] to-[#F59E0B] opacity-40 sm:left-3.5"></div>

          ${ROADMAP_MILESTONES.map((m) => {
            const expanded = m.id === activeMilestoneId;
            const accentText =
              m.accent === 'amber'
                ? 'text-[#F59E0B]'
                : m.accent === 'violet'
                ? 'text-[#8B5CF6]'
                : 'text-[#00F0FF]';
            const dotColor =
              m.accent === 'amber'
                ? 'bg-[#F59E0B]'
                : m.accent === 'violet'
                ? 'bg-[#8B5CF6]'
                : 'bg-[#00F0FF]';

            return `
              <div class="relative">
                <!-- Timeline Node -->
                <span aria-hidden="true" class="absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#060913] ${dotColor} sm:-left-[26px]"></span>

                <div class="ae-glass rounded-2xl transition-colors ${
                  expanded ? 'border-[#00F0FF]/55 bg-slate-900/85' : 'hover:border-slate-600'
                }">
                  <button
                    type="button"
                    data-milestone-toggle="${m.id}"
                    aria-expanded="${expanded ? 'true' : 'false'}"
                    class="w-full p-5 sm:p-6 text-left flex flex-col justify-between gap-3 sm:flex-row sm:items-center cursor-pointer"
                  >
                    <div class="space-y-1.5">
                      <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span class="${accentText} font-bold">${m.version}</span>
                        <span aria-hidden="true" class="text-slate-600">·</span>
                        <span class="text-slate-300">${m.date}</span>
                        <span aria-hidden="true" class="text-slate-600">·</span>
                        <span class="text-slate-400">${m.portalsUnlocked.join(', ')}</span>
                      </div>
                      <h3 class="font-display text-lg font-bold text-white sm:text-xl">${m.title}</h3>
                    </div>
                    <span class="font-mono text-xs ${accentText} shrink-0">
                      ${expanded ? 'Collapse −' : 'Expand +'}
                    </span>
                  </button>

                  ${
                    expanded
                      ? `
                    <div class="border-t border-slate-800/80 px-5 pb-6 pt-4 sm:px-6 space-y-4">
                      <p class="text-sm leading-relaxed text-slate-300">${m.summary}</p>
                      <ul class="space-y-2 text-xs leading-relaxed text-slate-300">
                        ${m.bullets
                          .map(
                            (b) => `
                          <li class="flex items-start gap-2.5">
                            <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}"></span>
                            <span>${b}</span>
                          </li>
                        `
                          )
                          .join('')}
                      </ul>
                      ${
                        m.ctaRoute
                          ? `<div class="pt-1">
                              <button
                                type="button"
                                data-milestone-route="${m.ctaRoute}"
                                class="rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-4 py-2 font-mono text-xs font-semibold text-[#00F0FF] hover:bg-[#00F0FF]/20 cursor-pointer"
                              >
                                ${m.ctaLabel}
                              </button>
                            </div>`
                          : ''
                      }
                    </div>
                  `
                      : ''
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- 2. INTERACTIVE 14-ELO ARCHITECTURE EXPLORER -->
      <section class="space-y-6">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-medium text-[#F59E0B]">02. Strict No-Mixed Rating Isolation</div>
            <h2 class="font-display text-2xl font-bold text-white">14-ELO Architecture Explorer</h2>
            <p class="max-w-2xl text-xs leading-relaxed text-slate-400">
              Velocity (General) ELOs start at <span class="font-mono text-[#00F0FF]">200</span> and Deductive Proof (Expert) ELOs start at
              <span class="font-mono text-[#8B5CF6]">0</span> — kept strictly isolated so fast guessing never inflates formal proof ratings.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#050811] p-1">
            ${[
              { id: 'all', label: 'All 14 Tracks' },
              { id: 'general', label: '5 Core General (200)' },
              { id: 'expert', label: '5 Core Expert (0)' },
              { id: 'special', label: '4 Composite & Special' },
            ]
              .map(
                (f) => `
              <button
                type="button"
                data-elo-filter="${f.id}"
                class="rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  eloFilter === f.id ? 'bg-[#00F0FF] text-[#060913]' : 'text-slate-300 hover:text-white'
                }"
              >
                ${f.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          ${filteredElos
            .map((elo) => {
              const accentText =
                elo.accent === 'amber'
                  ? 'text-[#F59E0B]'
                  : elo.accent === 'violet'
                  ? 'text-[#8B5CF6]'
                  : 'text-[#00F0FF]';
              return `
              <div class="ae-glass rounded-xl p-5 flex flex-col justify-between gap-4">
                <div class="space-y-2">
                  <div class="flex items-center justify-between font-mono text-xs">
                    <span class="${accentText} font-semibold">${elo.track}</span>
                    <span class="text-slate-400">Isolated</span>
                  </div>
                  <h3 class="font-display text-base font-bold text-white">${elo.name}</h3>
                  <p class="text-xs leading-relaxed text-slate-400">${elo.formula}</p>
                </div>
                <div class="flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-xs">
                  <span class="text-slate-400">Starting Rating</span>
                  <span class="text-lg font-bold ${accentText} tabular-nums">${elo.start}</span>
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      </section>

      <!-- 3. 14-PORTAL VISUAL UNLOCK STATUS MATRIX -->
      <section class="space-y-6">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="space-y-1">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">03. Complete Portal Inventory (#00 – #13)</div>
            <h2 class="font-display text-2xl font-bold text-white">14-Portal Visual Unlock Status Matrix</h2>
          </div>

          <div class="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#050811] p-1">
            ${[
              { id: 'all', label: 'All 14 Portals' },
              { id: 'dec16', label: 'Dec 16 · V1.0' },
              { id: 'dec20', label: 'Dec 20 · V1.1' },
              { id: 'janfeb', label: 'Jan–Feb 6 · Full Ecosystem' },
            ]
              .map(
                (f) => `
              <button
                type="button"
                data-matrix-filter="${f.id}"
                class="rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  matrixFilter === f.id ? 'bg-[#8B5CF6] text-white' : 'text-slate-300 hover:text-white'
                }"
              >
                ${f.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          ${filteredPortals
            .map((p) => {
              const statusColor =
                p.phase === 'dec16'
                  ? 'text-[#00F0FF]'
                  : p.phase === 'dec20'
                  ? 'text-[#F59E0B]'
                  : 'text-[#8B5CF6]';
              return `
              <div class="ae-glass rounded-xl p-4 space-y-2">
                <div class="flex items-center justify-between font-mono text-xs">
                  <span class="font-bold text-white tabular-nums">Portal ${p.code}</span>
                  <span class="${statusColor} font-semibold">${p.label}</span>
                </div>
                <div class="font-display text-sm font-bold text-slate-100">${p.name}</div>
                <div class="font-mono text-[11px] text-slate-400 truncate">${p.subdomain}</div>
              </div>
            `;
            })
            .join('')}
        </div>
      </section>
    `;

    page.querySelector('#roadmap-back-home').addEventListener('click', () => navigateTo('home'));

    page.querySelectorAll('[data-milestone-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-milestone-toggle');
        activeMilestoneId = activeMilestoneId === id ? null : id;
        render();
      });
    });

    page.querySelectorAll('[data-milestone-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateTo(btn.getAttribute('data-milestone-route'));
      });
    });

    page.querySelectorAll('[data-elo-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        eloFilter = btn.getAttribute('data-elo-filter');
        render();
      });
    });

    page.querySelectorAll('[data-matrix-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        matrixFilter = btn.getAttribute('data-matrix-filter');
        render();
      });
    });
  }

  render();
  return page;
}
