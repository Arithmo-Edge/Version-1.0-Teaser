/**
 * Page 4: Decimal Rollout Roadmap & 14-ELO Matrix (JS-Driven)
 * Enriched with Deliverables / Engineering Goals / Ecosystem Impact per milestone
 * and a dedicated Strict No-Mixed ELO Policy & Calibration explainer.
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
    deliverables: [
      'Portal #00 Core: Dual-stage Gmail verification + @handle & password auth, 60s Guest Duel, Profile, Changelog, Issue Report',
      'Portal #06 Contest Arena: Toph-style live workspace, 2-min Upload Grace Window, Community Hacking & 2-Tier Appeals',
      'Portal #07 Public Standings: 100% no-login Championship ELO leaderboard with Category, Institution, Query & Friends filters',
    ],
    engineeringGoals:
      'Deploy federated subdomain SSO, deterministic @handle problem shuffling, and low-latency KaTeX caching ready for national contest concurrency.',
    ecosystemImpact:
      'Establishes immutable @handle identities on arithmoedge.com and opens zero-cost competitive Olympiad rounds ahead of BdMO Warm-Up.',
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
    deliverables: [
      'Default 4-Segment & Custom Contest Builders with multi-select hybrid answer toggles (Integer, Proof Upload, MCQ)',
      'Per-problem difficulty point calibration, max submission caps (1–5), and 12h peer hacking timer controls',
      '3-Stage Approval Pipeline: Authoring Team → Test & Audit Team → Prime Sovereign Final Ratification',
    ],
    engineeringGoals:
      'Enforce cryptographic Conflict-of-Interest (COI) locks across author and auditor inspection logs before any contest payload publishes.',
    ecosystemImpact:
      'Allows HQ teams and scoped guest setters to ship leak-free human-authored rounds in a repeatable, auditable studio.',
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
    deliverables: [
      'Dec 21: Primary (60m auto-graded numeric) & Junior (75m Dual-Mode 10 pts numeric vs 5 pts MCQ)',
      'Dec 22: Secondary (100m) & Higher Secondary (120m) Hybrid Checkpoints + Handwritten Proof Upload + 2-Min Grace',
      'Live Championship ELO settlement calibrated via 500 backend expectation seed after All Papers Passed',
    ],
    engineeringGoals:
      'Validate client-side proof photo compression, 120s chess-style grace synchronization, and 2-tier appeal state machines under peak traffic.',
    ecosystemImpact:
      'Seeds the first verified Championship ELO cohort and awards cryptographically signed national division certificates.',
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
    deliverables: [
      'Subsites #01–#05: Number Theory, Algebra, Geometry, Combinatorics, and Mixed Olympiad arenas',
      '1v1 Ranked Duels paired with 12 Calibrated Shadow Bots across Velocity & Deductive Proof ladders',
      '7-Day Codeforces-style 4-Segment Daily & Sunday Mega Contests feeding Overall All-Rounder ELO',
    ],
    engineeringGoals:
      'Isolate 10 domain ELO pipelines (5 General Velocity at 200 start + 5 Expert Proof at 0 start) into separate rating ledgers.',
    ecosystemImpact:
      'Transforms daily Olympiad practice into structured rated progression toward Top 128 World Cup qualification.',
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
    deliverables: [
      'Subsite #08: 42-Engine Hybrid AI ProofGrader & SymPy Symbolic Verification Sandbox (Paid Tier & Deferred Cohort Timer Activation)',
      'Subsite #09: Academy & School League Arena for institutional team championships',
      'Subsite #11: Socials, Blogs & Guidebooks powered by Contribution ELO',
      'Subsite #12: HQ Governance Portal (HQ ELO) & Subsite #13: Arithmo Problem Database & Virtual Gym',
    ],
    engineeringGoals:
      'Unify symbolic SymPy verification with 42-engine rubric auditing while preserving human Prime Sovereign oversight on official rounds.',
    ecosystemImpact:
      'Completes the self-sustaining competitive math economy—and officially triggers the 3-month free timer for V1.0 Founding Pioneers.',
    ctaRoute: 'governance',
    ctaLabel: 'View Governance Charter →',
  },
];

const ELO_TRACKS = [
  { id: 'gen-nt', group: 'general', name: 'Number Theory · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy (Isolated from Proof rating)', accent: 'cyan' },
  { id: 'gen-alg', group: 'general', name: 'Algebra · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy (Isolated from Proof rating)', accent: 'cyan' },
  { id: 'gen-geo', group: 'general', name: 'Geometry · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy (Isolated from Proof rating)', accent: 'cyan' },
  { id: 'gen-comb', group: 'general', name: 'Combinatorics · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy (Isolated from Proof rating)', accent: 'cyan' },
  { id: 'gen-mix', group: 'general', name: 'Mixed Olympiad · General', track: 'Velocity Track', start: 200, formula: 'Speed & Exact Answer Accuracy (Isolated from Proof rating)', accent: 'cyan' },
  { id: 'exp-nt', group: 'expert', name: 'Number Theory · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit (No speed inflation)', accent: 'violet' },
  { id: 'exp-alg', group: 'expert', name: 'Algebra · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit (No speed inflation)', accent: 'violet' },
  { id: 'exp-geo', group: 'expert', name: 'Geometry · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit (No speed inflation)', accent: 'violet' },
  { id: 'exp-comb', group: 'expert', name: 'Combinatorics · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit (No speed inflation)', accent: 'violet' },
  { id: 'exp-mix', group: 'expert', name: 'Mixed Olympiad · Expert', track: 'Deductive Proof Track', start: 0, formula: 'Full Written Proof & Rigor Audit (No speed inflation)', accent: 'violet' },
  { id: 'comp-allrounder', group: 'special', name: 'Overall All-Rounder ELO', track: 'Composite World Cup Seed', start: 100, formula: '(200 + 0) / 2 composite average across all 5 arenas for Top 128 World Cup seeding', accent: 'cyan' },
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
  page.className = 'mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-16 sm:space-y-20';

  let activeMilestoneId = 'v1-0';
  let eloFilter = 'all';
  let matrixFilter = 'all';

  function render() {
    const filteredElos =
      eloFilter === 'all' ? ELO_TRACKS : ELO_TRACKS.filter((e) => e.group === eloFilter);
    const filteredPortals =
      matrixFilter === 'all' ? PORTAL_MATRIX : PORTAL_MATRIX.filter((p) => p.phase === matrixFilter);

    page.innerHTML = `
      <!-- Header & Decimal Versioning Policy -->
      <section class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="font-mono text-xs font-medium text-[#8B5CF6]">
              Dec 16, 2026 → Feb 6, 2027 · 14-Portal Mega-Ecosystem Evolution
            </div>
            <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl ae-text-balance">
              Decimal Rollout Roadmap &amp; 14-ELO Matrix
            </h1>
          </div>
          <button
            type="button"
            id="roadmap-back-home"
            class="ae-btn-secondary min-h-[44px] self-start rounded-xl px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
          >
            ← Back to Home
          </button>
        </div>

        <div class="ae-glass rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div class="space-y-2 max-w-3xl">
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
      <section class="space-y-8">
        <div class="space-y-1.5">
          <div class="font-mono text-xs font-medium text-[#00F0FF]">01. Architectural Rollout Schedule</div>
          <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Interactive Decimal Rollout Timeline</h2>
        </div>

        <div class="relative pl-6 sm:pl-8 space-y-6">
          <div aria-hidden="true" class="absolute bottom-4 left-2.5 top-4 w-[2px] bg-gradient-to-b from-[#00F0FF] via-[#8B5CF6] to-[#F59E0B] opacity-45 sm:left-3.5"></div>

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
                <span aria-hidden="true" class="absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#03050C] ${dotColor} sm:-left-[26px]"></span>

                <div class="ae-glass ae-glass-hover rounded-2xl ${
                  expanded ? 'border-cyan-400/55 bg-slate-900/80' : ''
                }">
                  <button
                    type="button"
                    data-milestone-toggle="${m.id}"
                    aria-expanded="${expanded ? 'true' : 'false'}"
                    class="w-full p-6 sm:p-8 text-left flex flex-col justify-between gap-3 sm:flex-row sm:items-center cursor-pointer"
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
                    <div class="ae-fade-up border-t border-white/10 px-6 pb-8 pt-6 sm:px-8 space-y-6">
                      <p class="text-sm leading-relaxed text-slate-300">${m.summary}</p>

                      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                        <div class="rounded-xl border border-white/10 bg-[#03050C]/80 p-5 space-y-3">
                          <div class="font-mono text-xs font-semibold ${accentText}">Production Deliverables</div>
                          <ul class="space-y-2.5 text-xs leading-relaxed text-slate-300">
                            ${m.deliverables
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
                        </div>

                        <div class="rounded-xl border border-white/10 bg-[#03050C]/80 p-5 space-y-4">
                          <div class="space-y-1.5">
                            <div class="font-mono text-xs font-semibold text-white">Engineering Goals</div>
                            <p class="text-xs leading-relaxed text-slate-400">${m.engineeringGoals}</p>
                          </div>
                          <div class="border-t border-white/10 pt-3 space-y-1.5">
                            <div class="font-mono text-xs font-semibold text-[#8B5CF6]">Ecosystem Impact</div>
                            <p class="text-xs leading-relaxed text-slate-300">${m.ecosystemImpact}</p>
                          </div>
                        </div>
                      </div>

                      ${
                        m.ctaRoute
                          ? `<div>
                              <button
                                type="button"
                                data-milestone-route="${m.ctaRoute}"
                                class="ae-btn-secondary min-h-[40px] rounded-xl px-4 py-2 font-mono text-xs font-semibold text-[#00F0FF] cursor-pointer"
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

      <!-- 2. INTERACTIVE 14-ELO ARCHITECTURE EXPLORER + NO-MIXED POLICY -->
      <section class="space-y-8">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-medium text-[#F59E0B]">02. Strict No-Mixed Rating Isolation</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">14-ELO Architecture Explorer</h2>
            <p class="max-w-2xl text-xs leading-relaxed text-slate-400">
              Velocity (General) ELOs start at <span class="font-mono text-[#00F0FF]">200</span> and Deductive Proof (Expert) ELOs start at
              <span class="font-mono text-[#8B5CF6]">0</span> — kept strictly isolated so fast guessing never inflates formal proof ratings.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#03050C] p-1 self-start">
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
                class="min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  eloFilter === f.id ? 'bg-[#00F0FF] text-[#03050C]' : 'text-slate-300 hover:text-white'
                }"
              >
                ${f.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Dedicated Strict No-Mixed ELO Policy & Rating Calibration Panel (2 Columns) -->
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-3">
            <div class="font-mono text-xs font-semibold text-[#00F0FF]">Strict No-Mixed ELO Policy</div>
            <h3 class="font-display text-xl font-bold text-white">Why Speed &amp; Proof Never Share One Ledger</h3>
            <p class="text-sm leading-relaxed text-slate-300">
              In traditional math platforms, fast MCQ/integer drills artificially boost the same ranking used for Olympiad proof writers.
              Arithmo-Edge splits every core subject (<span class="font-mono text-white">NT, ALG, GEO, COMB, MIX</span>) into
              two zero-crossover tracks: <span class="font-mono text-[#00F0FF]">General (200)</span> for rapid answer accuracy and
              <span class="font-mono text-[#8B5CF6]">Expert (0)</span> for full multi-step deductive rigor.
            </p>
          </div>

          <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-3">
            <div class="font-mono text-xs font-semibold text-[#F59E0B]">Starting Seeds &amp; Composite Integrity</div>
            <h3 class="font-display text-xl font-bold text-white">Calibration Across 14 Distinct Tracks</h3>
            <p class="text-sm leading-relaxed text-slate-300">
              Composite <span class="font-mono text-white">Overall All-Rounder (100)</span> computes the exact
              <span class="font-mono text-[#00F0FF]">(200 + 0) / 2</span> baseline across all 5 arenas to seed the Top 128 World Cup.
              Meanwhile, <span class="font-mono text-[#F59E0B]">Championship ELO (0)</span> calibrates against a hidden 500 seed,
              <span class="font-mono text-[#8B5CF6]">Contribution ELO (0)</span> tracks community impact, and
              <span class="font-mono text-[#00F0FF]">HQ ELO (100)</span> governs staff merit.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          ${filteredElos
            .map((elo) => {
              const accentText =
                elo.accent === 'amber'
                  ? 'text-[#F59E0B]'
                  : elo.accent === 'violet'
                  ? 'text-[#8B5CF6]'
                  : 'text-[#00F0FF]';
              return `
              <div class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between font-mono text-xs">
                    <span class="${accentText} font-semibold">${elo.track}</span>
                    <span class="text-slate-400">Isolated</span>
                  </div>
                  <h3 class="font-display text-lg font-bold text-white">${elo.name}</h3>
                  <p class="text-sm leading-relaxed text-slate-400">${elo.formula}</p>
                </div>
                <div class="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs">
                  <span class="text-slate-400">Starting Rating</span>
                  <span class="text-xl font-bold ${accentText} tabular-nums">${elo.start}</span>
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      </section>

      <!-- 3. 14-PORTAL VISUAL UNLOCK STATUS MATRIX (Compact Pills: 2 cols mobile, 4 cols desktop) -->
      <section class="space-y-8">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">03. Complete Portal Inventory (#00 – #13)</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">14-Portal Visual Unlock Status Matrix</h2>
          </div>

          <div class="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#03050C] p-1 self-start">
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
                class="min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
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

        <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
          ${filteredPortals
            .map((p) => {
              const statusColor =
                p.phase === 'dec16'
                  ? 'text-[#00F0FF]'
                  : p.phase === 'dec20'
                  ? 'text-[#F59E0B]'
                  : 'text-[#8B5CF6]';
              return `
              <div class="ae-glass ae-glass-hover rounded-2xl p-4 sm:p-5 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-1 font-mono text-[11px]">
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
