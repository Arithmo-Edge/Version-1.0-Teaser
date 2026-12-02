/**
 * Page 2: V1.0 Portals & Features Showcase (JS-Driven)
 * Enriched with 3-Step User Journeys & Key Architectural Highlights per portal,
 * maintaining max-w-6xl, 2-column content grids, p-6 sm:p-8 cards, and spacious Toph-style Arena preview.
 */

import { store } from '../store.js';
import { renderMathInto } from '../katexHelper.js';
import { navigateTo } from '../router.js';

const PORTAL_TABS = [
  {
    id: 'portal-00',
    code: 'Portal #00',
    title: 'Genesis Core',
    domain: 'arithmoedge.com',
    release: 'Dec 16, 2026',
    version: 'V1.0 Core',
    accent: 'cyan',
  },
  {
    id: 'portal-06',
    code: 'Portal #06',
    title: 'Contest Portal',
    domain: 'contests.arithmoedge.com',
    release: 'Dec 16, 2026',
    version: 'V1.0 Core',
    accent: 'cyan',
  },
  {
    id: 'portal-07',
    code: 'Portal #07',
    title: 'Public Standings',
    domain: 'standings.arithmoedge.com',
    release: 'Dec 16, 2026',
    version: 'V1.0 Core',
    accent: 'violet',
  },
  {
    id: 'portal-10',
    code: 'Portal #10',
    title: 'Forge Studio',
    domain: 'forge.arithmoedge.com',
    release: 'Dec 20, 2026',
    version: 'V1.1 Expansion',
    accent: 'amber',
  },
];

const PORTAL_DEEP_DIVES = {
  'portal-00': {
    journeyTitle: 'Portal #00 · 3-Step Identity & SSO Journey',
    steps: [
      {
        step: 'Step 01',
        title: 'Gmail Verification & Permanent @handle Mint',
        detail:
          'New competitors onboard exclusively on arithmoedge.com by verifying Gmail, locking a permanent @handle, setting a hashed password, and binding their school or college.',
      },
      {
        step: 'Step 02',
        title: 'Cross-Portal @handle + Password SSO',
        detail:
          'Once minted, every sibling subdomain (#06 Contests, #07 Standings, #10 Forge Studio) authenticates seamlessly via @handle + Password without repeat onboarding.',
      },
      {
        step: 'Step 03',
        title: 'Unified Telemetry, Changelog & Issue Diagnostics',
        detail:
          'Inspect Championship ELO (starts at 0) alongside Overall All-Rounder (starts at 100), track daily engineering patches in Changelog, or file bug diagnostics.',
      },
    ],
    highlightsTitle: 'Key Architectural Highlights (#00 Core)',
    highlights: [
      {
        title: 'Immutable Launch Handle & Scheduled Rename Windows',
        detail:
          'Handles lock at V1.0 launch to prevent leaderboard spoofing. Free changes open strictly for 7 days post-registration and annually Jan 1–7; off-window edits carry a $1 anti-spam fee.',
      },
      {
        title: '5-Tab Persistent Core Shell & Dual-ELO Profile',
        detail:
          'Clean 5-tab navigation (Home, Active Portals, Changelog, Profile, Issue Report) surfaces verified cohort badges, 60-second Guest Duel access, and real-time ELO separation.',
      },
    ],
  },
  'portal-06': {
    journeyTitle: 'Portal #06 · 3-Step Live Contest Journey',
    steps: [
      {
        step: 'Step 01',
        title: 'Login-Free Discovery & Integrity Contract',
        detail:
          'Inspect upcoming national schedules and problem formats with zero login friction. Authenticate via @handle + Password only when entering a contest.',
      },
      {
        step: 'Step 02',
        title: 'Shuffled Live Arena & 2-Minute Upload Grace',
        detail:
          'Solve deterministically shuffled problems with hidden codes (P4A) during live & virtual play. At main cutoff, a 120-second chess-style grace clock opens strictly for proof photo uploads.',
      },
      {
        step: 'Step 03',
        title: 'Crowdsourced Hacking & 2-Tier Appeal Resolution',
        detail:
          'After round close, Community Hacking flags flawed proofs. Owners can Appeal to any non-competing HQ member across all 5 tiers, and Re-Appeal (Escalate) to top arbiters.',
      },
    ],
    highlightsTitle: 'Key Architectural Highlights (#06 Contest Portal)',
    highlights: [
      {
        title: 'Unsolved Time Penalty & Hidden Problem Codes',
        detail:
          'Wrong attempts never subtract raw points (0 minimum) but attach a Time Penalty to break ties even if the problem remains unsolved. Source codes (P4A) stay hidden during live & virtual play, appearing only in Standings.',
      },
      {
        title: 'Toph-Style Contract & Multi-Pane Workspace',
        detail:
          'Dedicated pre-round Integrity Contract gate flows cleanly into a responsive workspace combining problem switcher, KaTeX renderer, clarifications, and announcements.',
      },
    ],
  },
  'portal-07': {
    journeyTitle: 'Portal #07 · 3-Step Public Standings Journey',
    steps: [
      {
        step: 'Step 01',
        title: 'Zero-Login Open Spectator & Rank Access',
        detail:
          'Parents, coaches, and competitors open standings.arithmoedge.com directly with no account gate to inspect provisional ranks, settled tables, and revealed problem codes (P4A).',
      },
      {
        step: 'Step 02',
        title: 'Multi-Axis Category, Institution & Friends Filtering',
        detail:
          'Slice results simultaneously by Olympiad category, institution name, @handle search query, or your Friends filter.',
      },
      {
        step: 'Step 03',
        title: 'All Papers Passed Gate & ELO Settlement',
        detail:
          'Track paper verification status in real time: Championship ELO updates strictly only after All Papers Passed clears.',
      },
    ],
    highlightsTitle: 'Key Architectural Highlights (#07 Public Standings)',
    highlights: [
      {
        title: '500 System Expectation Seed Calibration',
        detail:
          'Championship ELO is a single unified track (not split into General/Expert). It displays 0 at start while the backend calibrates expectation against a 500 seed over the first 5–6 contests.',
      },
      {
        title: 'Cryptographic Paper-Gate Transparency',
        detail:
          'Every scoreboard row surfaces explicit Paper Gate status (Provisional vs. All Papers Passed) and reveals hidden problem codes only after contest completion.',
      },
    ],
  },
  'portal-10': {
    journeyTitle: 'Portal #10 · 3-Step Forge Authoring Journey',
    steps: [
      {
        step: 'Step 01',
        title: 'Select Default 4-Segment or Custom Builder Mode',
        detail:
          'Choose Default 4-Segment presets or configure custom contests with per-problem difficulty points, custom max submissions, and post-round hacking duration.',
      },
      {
        step: 'Step 02',
        title: 'Toggle Multi-Select Hybrid & Difficulty Points',
        detail:
          'Enable any combination of MCQ, Numeric, and Proof Upload per round—selecting 2+ answer modes automatically configures Hybrid contest behavior.',
      },
      {
        step: 'Step 03',
        title: 'Clear the 3-Stage Ratification & COI Pipeline',
        detail:
          'Drafts pass Authoring Team → Test & Audit Team → Prime Sovereign 3-stage approval while COI locks bar any @handle who authored, tested, audited, or viewed problems beforehand.',
      },
    ],
    highlightsTitle: 'Key Architectural Highlights (#10 Forge Studio)',
    highlights: [
      {
        title: 'Automatic Hybrid Detection & Per-Problem Weights',
        detail:
          'Builders calibrate per-problem difficulty points, custom maximum submission caps, and post-contest hacking windows without manual JSON authoring.',
      },
      {
        title: 'Scoped Guest Invitations & Zero-Leak COI Locks',
        detail:
          'Chief Arbiters can invite external guest setters scoped strictly to a single contest (earning Contribution ELO). Every HQ or guest @handle who viewed problems beforehand is barred from that round.',
      },
    ],
  },
};

const CONTEST_SCHEDULE = [
  {
    id: 'bdmo-primary-2026',
    name: 'BdMO Warm-Up Contest : Primary Category',
    schedule: 'Dec 21, 2026 · 60 Mins',
    category: 'Grades 3–5 · 8 Problems',
    format: '100% Auto-Graded Numeric Input',
  },
  {
    id: 'bdmo-junior-2026',
    name: 'BdMO Warm-Up Contest : Junior Category',
    schedule: 'Dec 21, 2026 · 75 Mins',
    category: 'Grades 6–8 · 8 Problems',
    format: 'Dual-Mode: Direct Numeric 10 pts vs. Unlock MCQ 5 pts',
  },
  {
    id: 'bdmo-secondary-2026',
    name: 'BdMO Warm-Up Contest : Secondary & HS Categories',
    schedule: 'Dec 22, 2026 · 100m (Sec) / 120m (HS)',
    category: 'Grades 9–12 · 6 Problems Each',
    format: 'Hybrid Checkpoints (5/3 pts) + Handwritten @handle Proof Upload + 2-Min Grace',
  },
];

const SHUFFLED_PROBLEMS_BY_HANDLE = {
  '@euler_2026': [
    { slot: 'P1', hiddenCode: '[CODE HIDDEN]', domain: 'Number Theory', pts: 100, latex: '\\text{Find } x \\in \\mathbb{Z}^+ : \\; x^3 \\equiv 4 \\pmod{11}', expected: '5' },
    { slot: 'P2', hiddenCode: '[CODE HIDDEN]', domain: 'Combinatorics', pts: 150, latex: '\\sum_{k=0}^{6} \\binom{6}{k} 2^k = \\;?', expected: '729' },
    { slot: 'P3', hiddenCode: '[CODE HIDDEN]', domain: 'Algebra', pts: 200, latex: 'a+b=10,\\; ab=21 \\implies a^3+b^3 = \\;?', expected: '370' },
  ],
  '@gauss_bd': [
    { slot: 'P1', hiddenCode: '[CODE HIDDEN]', domain: 'Algebra', pts: 200, latex: 'a+b=10,\\; ab=21 \\implies a^3+b^3 = \\;?', expected: '370' },
    { slot: 'P2', hiddenCode: '[CODE HIDDEN]', domain: 'Number Theory', pts: 100, latex: '\\text{Find } x \\in \\mathbb{Z}^+ : \\; x^3 \\equiv 4 \\pmod{11}', expected: '5' },
    { slot: 'P3', hiddenCode: '[CODE HIDDEN]', domain: 'Combinatorics', pts: 150, latex: '\\sum_{k=0}^{6} \\binom{6}{k} 2^k = \\;?', expected: '729' },
  ],
};

const STANDINGS_DATA = [
  { rank: 1, handle: '@tasnim_nt', category: 'Higher Secondary', institution: 'Notre Dame College', friend: true, paperState: 'All Papers Passed', elo: 642 },
  { rank: 2, handle: '@habib_geo', category: 'Higher Secondary', institution: 'Dhaka Residential', friend: true, paperState: 'All Papers Passed', elo: 618 },
  { rank: 3, handle: '@farhan_comb', category: 'Secondary', institution: 'Rajuk Uttara', friend: false, paperState: 'All Papers Passed', elo: 574 },
  { rank: 4, handle: '@nabila_alg', category: 'Secondary', institution: 'Viqarunnisa Noon', friend: true, paperState: 'All Papers Passed', elo: 548 },
  { rank: 5, handle: '@siam_euler', category: 'Junior', institution: 'Dhaka Residential', friend: false, paperState: 'Provisional · Grading', elo: 0 },
  { rank: 6, handle: '@araf_mod', category: 'Higher Secondary', institution: 'Notre Dame College', friend: false, paperState: 'All Papers Passed', elo: 512 },
  { rank: 7, handle: '@mehnaz_pi', category: 'Junior', institution: 'Viqarunnisa Noon', friend: true, paperState: 'All Papers Passed', elo: 486 },
];

export function renderPortalsPage() {
  const page = document.createElement('div');
  page.className = 'mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12 sm:space-y-16';

  let activePortal = 'portal-00';

  // Portal #00 state
  let coreAuthStage = 1;
  let coreNavTab = 'Profile';

  // Portal #06 state
  let selectedContestId = CONTEST_SCHEDULE[0].id;
  let arenaViewMode = 'contract'; // 'contract' | 'arena' | 'hacking'
  let arenaHandle = '@euler_2026';
  let arenaProblemIdx = 0;
  let arenaLeftTab = 'problems'; // 'problems' | 'clarifications' | 'standings' | 'announcements'
  let arenaSubmitMsg = '';
  let arenaAttempts = 1;
  let graceSeconds = 120;
  let graceRunning = false;
  let graceTimerId = null;
  let hackStatus = 'open';

  // Portal #07 state
  let filterCategory = 'All';
  let filterInstitution = 'All';
  let filterFriendsOnly = false;
  let filterQuery = '';

  // Portal #10 state
  let forgeMode = 'custom';
  let forgeAnswerModes = new Set(['Integer', 'Proof Upload']);
  let forgeHackingEnabled = true;
  let forgeMaxSubs = 3;
  let forgePipelineStage = 1;

  function clearGraceTimer() {
    if (graceTimerId !== null) {
      window.clearInterval(graceTimerId);
      graceTimerId = null;
    }
    graceRunning = false;
  }

  function renderPortalDeepDiveHtml(portalId) {
    const info = PORTAL_DEEP_DIVES[portalId];
    if (!info) return '';

    return `
      <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-8">
        <div class="space-y-2 border-b border-white/10 pb-5">
          <div class="font-mono text-xs text-[#00F0FF]">3-Step Competitor &amp; System Walkthrough</div>
          <h3 class="font-display text-xl font-bold text-white sm:text-2xl">${info.journeyTitle}</h3>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          ${info.steps
            .map(
              (s, idx) => `
            <div class="${idx === info.steps.length - 1 ? 'md:col-span-2' : ''} rounded-2xl border border-white/10 bg-[#03050C]/80 p-6 space-y-2.5 ae-glass-hover">
              <div class="font-mono text-xs font-bold text-[#00F0FF]">${s.step}</div>
              <div class="font-display text-lg font-bold text-white">${s.title}</div>
              <p class="text-sm leading-relaxed text-slate-300">${s.detail}</p>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="space-y-4 border-t border-white/10 pt-6">
          <div class="font-mono text-xs font-semibold text-[#8B5CF6]">${info.highlightsTitle}</div>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            ${info.highlights
              .map(
                (h) => `
              <div class="rounded-2xl border border-white/10 bg-slate-950/75 p-6 space-y-2">
                <h4 class="font-display text-base font-bold text-white">${h.title}</h4>
                <p class="text-sm leading-relaxed text-slate-400">${h.detail}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    clearGraceTimer();
    const globalState = store.getState();
    const userDisplayHandle = globalState.claimedHandle ? `@${globalState.claimedHandle}` : '@rayaan_ae';

    page.innerHTML = `
      <!-- Page Header -->
      <section class="space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">
              V1.0 Architecture &amp; Interactive Portals Explorer
            </div>
            <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl ae-text-balance">
              Four Specialized Portals. One Unified @handle.
            </h1>
          </div>
          <button
            type="button"
            id="portals-back-home"
            class="ae-btn-secondary min-h-[44px] self-start rounded-xl px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
          >
            ← Back to Home
          </button>
        </div>
        <p class="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Inspect the exact Dec 16, 2026 V1.0 Genesis rollout (<span class="font-mono text-[#00F0FF]">#00</span>,
          <span class="font-mono text-[#00F0FF]">#06</span>, <span class="font-mono text-[#8B5CF6]">#07</span>)
          and the Dec 20, 2026 V1.1 creator studio (<span class="font-mono text-[#F59E0B]">#10</span>).
          Each portal runs as an isolated micro-frontend bound together by your permanent <span class="font-mono text-white">@handle</span>.
        </p>
      </section>

      <!-- Compact Portal Selector Matrix (2 cols mobile, 4 cols desktop) -->
      <nav aria-label="Portal Explorer Tabs" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        ${PORTAL_TABS.map((tab) => {
          const active = tab.id === activePortal;
          const activeClasses =
            tab.accent === 'amber'
              ? 'border-[#F59E0B]/70 bg-[#F59E0B]/12 shadow-[0_12px_36px_-12px_rgba(245,158,11,0.3)]'
              : tab.accent === 'violet'
              ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/12 shadow-[0_12px_36px_-12px_rgba(139,92,246,0.3)]'
              : 'border-cyan-400/70 bg-cyan-400/12 shadow-[0_12px_36px_-12px_rgba(0,240,255,0.3)]';
          const accentText =
            tab.accent === 'amber'
              ? 'text-[#F59E0B]'
              : tab.accent === 'violet'
              ? 'text-[#8B5CF6]'
              : 'text-[#00F0FF]';

          return `
            <button
              type="button"
              data-portal-tab="${tab.id}"
              aria-pressed="${active ? 'true' : 'false'}"
              class="ae-glass ae-glass-hover text-left rounded-2xl p-5 min-h-[44px] cursor-pointer ${
                active ? activeClasses : ''
              }"
            >
              <div class="flex items-center justify-between font-mono text-xs">
                <span class="${accentText} font-semibold">${tab.code}</span>
                <span class="text-slate-400">${tab.release}</span>
              </div>
              <div class="mt-2 font-display text-lg font-bold text-white">${tab.title}</div>
              <div class="mt-1 font-mono text-xs text-slate-400 truncate">${tab.domain} · ${tab.version}</div>
            </button>
          `;
        }).join('')}
      </nav>

      <!-- Active Portal Showcase Stage -->
      <div id="portal-stage" class="ae-fade-up space-y-8"></div>
    `;

    page.querySelector('#portals-back-home').addEventListener('click', () => navigateTo('home'));

    page.querySelectorAll('[data-portal-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePortal = btn.getAttribute('data-portal-tab');
        render();
      });
    });

    const stage = page.querySelector('#portal-stage');
    if (activePortal === 'portal-00') renderPortal00(stage, userDisplayHandle);
    if (activePortal === 'portal-06') renderPortal06(stage, userDisplayHandle);
    if (activePortal === 'portal-07') renderPortal07(stage);
    if (activePortal === 'portal-10') renderPortal10(stage);
  }

  // ---------------------------------------------------------------------------
  // PORTAL #00 · GENESIS CORE
  // ---------------------------------------------------------------------------
  function renderPortal00(stage, userDisplayHandle) {
    stage.innerHTML = `
      <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div class="space-y-2">
            <div class="font-mono text-xs text-[#00F0FF]">Portal #00 · arithmoedge.com · Launches Dec 16, 2026</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Genesis Core &amp; Identity Ledger</h2>
            <p class="max-w-2xl text-sm text-slate-300 leading-relaxed">
              Central authentication, permanent @handle minting, dual-ELO profile telemetry, and ecosystem release changelogs.
            </p>
          </div>
          <div class="font-mono text-xs text-slate-400 sm:text-right shrink-0">
            <div>Primary Route: <span class="text-slate-200">https://arithmoedge.com</span></div>
            <div>SSO Scope: <span class="text-[#00F0FF]">#00 · #06 · #07 · #10</span></div>
          </div>
        </div>

        <!-- Max 2-Column Content Grid: Auth Flow + Handle Policy -->
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div class="rounded-2xl border border-white/10 bg-[#03050C]/75 p-6 sm:p-8 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h3 class="font-display text-lg font-bold text-white">Dual-Stage Authentication</h3>
              <div class="flex items-center gap-1 rounded-xl bg-slate-900/90 p-1 border border-white/10">
                <button
                  type="button"
                  data-auth-stage="1"
                  class="min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                    coreAuthStage === 1 ? 'bg-[#00F0FF] text-[#03050C]' : 'text-slate-300 hover:text-white'
                  }"
                >
                  Stage 1: Gmail Mint
                </button>
                <button
                  type="button"
                  data-auth-stage="2"
                  class="min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                    coreAuthStage === 2 ? 'bg-[#00F0FF] text-[#03050C]' : 'text-slate-300 hover:text-white'
                  }"
                >
                  Stage 2: Portal Login
                </button>
              </div>
            </div>

            ${
              coreAuthStage === 1
                ? `
              <div class="ae-fade-up space-y-4">
                <p class="text-xs leading-relaxed text-slate-300">
                  Initial onboarding occurs strictly on Core Portal (<span class="font-mono text-[#00F0FF]">arithmoedge.com</span>).
                  Competitors verify Gmail, mint a permanent <span class="font-mono text-white">@handle</span>, set a password, and register their institution.
                </p>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 font-mono text-xs">
                  <div class="rounded-xl border border-white/10 bg-slate-950/80 p-3.5">
                    <div class="text-slate-400">1. Verified Email</div>
                    <div class="mt-1 text-slate-100">competitor@gmail.com ✓</div>
                  </div>
                  <div class="rounded-xl border border-cyan-400/40 bg-cyan-400/10 p-3.5">
                    <div class="text-[#00F0FF]">2. Minted Identity</div>
                    <div class="mt-1 text-white font-semibold">${userDisplayHandle}</div>
                  </div>
                  <div class="rounded-xl border border-white/10 bg-slate-950/80 p-3.5">
                    <div class="text-slate-400">3. Credential Hash</div>
                    <div class="mt-1 text-slate-100">••••••••••••••</div>
                  </div>
                  <div class="rounded-xl border border-white/10 bg-slate-950/80 p-3.5">
                    <div class="text-slate-400">4. Institution</div>
                    <div class="mt-1 text-slate-100">Notre Dame College</div>
                  </div>
                </div>
              </div>
            `
                : `
              <div class="ae-fade-up space-y-4">
                <p class="text-xs leading-relaxed text-slate-300">
                  Subsequent logins across sibling subdomains (<span class="font-mono text-[#00F0FF]">contests</span>,
                  <span class="font-mono text-[#8B5CF6]">standings</span>, <span class="font-mono text-[#F59E0B]">forge</span>)
                  authenticate cleanly via <span class="font-mono text-white">@handle + Password</span>.
                </p>
                <div class="rounded-xl border border-white/10 bg-slate-950/80 p-4 space-y-3 font-mono text-xs">
                  <div class="flex items-center justify-between text-slate-400">
                    <span>Target Subdomain</span>
                    <span class="text-[#00F0FF]">contests.arithmoedge.com</span>
                  </div>
                  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div class="rounded-lg border border-white/10 bg-[#03050C] px-3 py-2 text-white">
                      Handle: ${userDisplayHandle}
                    </div>
                    <div class="rounded-lg border border-white/10 bg-[#03050C] px-3 py-2 text-slate-400">
                      Password: ••••••••••••
                    </div>
                  </div>
                  <div class="text-[#00F0FF]">Session Token Issued → Subdomain SSO Active</div>
                </div>
              </div>
            `
            }
          </div>

          <div class="rounded-2xl border border-white/10 bg-[#03050C]/75 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div class="space-y-2.5">
              <div class="font-mono text-xs font-semibold text-[#F59E0B]">Handle Governance Policy</div>
              <h3 class="font-display text-lg font-bold text-white">Immutable at Launch · Predictable Windows</h3>
              <p class="text-xs leading-relaxed text-slate-400">
                Handles remain locked at V1.0 launch to preserve rating integrity, opening during explicit scheduled windows:
              </p>
            </div>
            <div class="space-y-3 text-xs">
              <div class="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span class="text-slate-300">First 7 days after registration</span>
                <span class="font-mono font-semibold text-[#00F0FF]">Free Change</span>
              </div>
              <div class="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span class="text-slate-300">Annual New Year Window (Jan 1–7)</span>
                <span class="font-mono font-semibold text-[#00F0FF]">Free Change</span>
              </div>
              <div class="flex items-center justify-between pb-1">
                <span class="text-slate-300">Outside scheduled windows</span>
                <span class="font-mono font-semibold text-[#F59E0B]">$1 Anti-Spam Fee</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Interactive 5-Tab Core Navbar Preview -->
        <div class="rounded-2xl border border-white/10 bg-[#03050C]/90 overflow-hidden">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4 bg-slate-950/80">
            <div class="font-mono text-xs font-semibold text-white">Portal #00 Live Shell Preview</div>
            <div class="flex flex-wrap items-center gap-1.5" role="tablist">
              ${['Home', 'Active Portals', 'Changelog', 'Profile', 'Issue Report']
                .map(
                  (tab) => `
                <button
                  type="button"
                  data-core-nav="${tab}"
                  class="min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    coreNavTab === tab
                      ? 'bg-[#00F0FF] text-[#03050C] font-semibold'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }"
                >
                  ${tab}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
          <div class="p-6 sm:p-8 ae-fade-up">
            ${renderCoreTabBody(coreNavTab, userDisplayHandle)}
          </div>
        </div>
      </div>

      ${renderPortalDeepDiveHtml('portal-00')}
    `;

    stage.querySelectorAll('[data-auth-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        coreAuthStage = Number(btn.getAttribute('data-auth-stage'));
        render();
      });
    });

    stage.querySelectorAll('[data-core-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        coreNavTab = btn.getAttribute('data-core-nav');
        render();
      });
    });

    stage.querySelector('#core-issue-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const statusEl = stage.querySelector('#core-issue-status');
      if (statusEl) {
        statusEl.textContent = 'Ticket #AE-1042 logged to Core engineering queue.';
        statusEl.classList.remove('hidden');
      }
    });
  }

  function renderCoreTabBody(tab, handle) {
    if (tab === 'Profile') {
      return `
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div class="space-y-3">
            <div class="font-mono text-xs text-[#00F0FF]">Verified Identity</div>
            <div class="font-display text-2xl font-bold text-white">${handle}</div>
            <div class="text-xs text-slate-400">Notre Dame College · Cohort Genesis</div>
            <div class="pt-2 flex flex-wrap gap-2 font-mono text-xs">
              <span class="border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-1 rounded-lg text-[#00F0FF]">Founding Singularity</span>
              <span class="border border-violet-400/40 bg-violet-400/10 px-2.5 py-1 rounded-lg text-[#8B5CF6]">Verified Solver</span>
            </div>
          </div>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div class="rounded-xl border border-white/10 bg-slate-950/80 p-5">
              <div class="font-mono text-xs text-slate-400">Championship ELO (Starts at 0)</div>
              <div class="mt-2 font-mono text-3xl font-bold text-[#00F0FF] tabular-nums">0</div>
              <div class="mt-1 text-xs text-slate-400">Settles after All Papers Passed against the 500 seed.</div>
            </div>
            <div class="rounded-xl border border-white/10 bg-slate-950/80 p-5">
              <div class="font-mono text-xs text-slate-400">Overall All-Rounder (Starts at 100)</div>
              <div class="mt-2 font-mono text-3xl font-bold text-[#8B5CF6] tabular-nums">100</div>
              <div class="mt-1 text-xs text-slate-400">Composite rating across all 5 core domain arenas.</div>
            </div>
          </div>
        </div>
      `;
    }
    if (tab === 'Changelog') {
      return `
        <div class="space-y-4 font-mono text-xs">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <span class="text-[#F59E0B] font-semibold">V1.1 · Dec 20, 2026 (Scheduled)</span>
              <div class="mt-1 font-sans text-sm text-slate-200">Forge Studio (#10) Default 4-Segment &amp; Custom Builder deployment.</div>
            </div>
            <span class="text-slate-400 shrink-0">Decimal Milestone</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div>
              <span class="text-[#00F0FF] font-semibold">Changelog Entry · Continuous Patches</span>
              <div class="mt-1 font-sans text-sm text-slate-200">Daily fixes and UX improvements log here without bumping the decimal version.</div>
            </div>
            <span class="text-slate-400 shrink-0">Daily Changelog</span>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span class="text-[#00F0FF] font-semibold">V1.0 · Dec 16, 2026 (Genesis)</span>
              <div class="mt-1 font-sans text-sm text-slate-200">Genesis Core (#00), Contest Portal (#06), and Public Standings (#07) live.</div>
            </div>
            <span class="text-slate-400 shrink-0">Genesis Release</span>
          </div>
        </div>
      `;
    }
    if (tab === 'Active Portals') {
      return `
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 font-mono text-xs">
          ${PORTAL_TABS.map(
            (p) => `
            <div class="rounded-xl border border-white/10 bg-slate-950/80 p-4 space-y-1">
              <div class="flex justify-between text-[#00F0FF] font-semibold">
                <span>${p.code}</span>
                <span class="text-slate-400">${p.release}</span>
              </div>
              <div class="font-sans text-sm font-semibold text-white">${p.title}</div>
              <div class="text-slate-400">${p.domain}</div>
            </div>
          `
          ).join('')}
        </div>
      `;
    }
    if (tab === 'Issue Report') {
      return `
        <form id="core-issue-form" class="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            placeholder="Report KaTeX rendering glitch, contest bug, or portal issue..."
            class="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00F0FF] focus:outline-none"
          />
          <button
            type="submit"
            class="ae-btn-primary min-h-[44px] rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            Submit Diagnostic
          </button>
        </form>
        <div id="core-issue-status" class="mt-3 hidden font-mono text-xs text-[#00F0FF]"></div>
      `;
    }
    return `
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div class="space-y-1">
          <div class="font-display text-lg font-bold text-white">Welcome back, ${handle}</div>
          <p class="text-xs text-slate-400">Your Genesis Core identity is synchronized across Contest Portal (#06) and Public Standings (#07).</p>
        </div>
        <div class="font-mono text-xs text-[#00F0FF]">BdMO Warm-Up Registration: Opens Dec 16 on arithmoedge.com</div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // PORTAL #06 · CONTEST PORTAL + SPACIOUS TOPH-STYLE ARENA PREVIEW
  // ---------------------------------------------------------------------------
  function renderPortal06(stage, userDisplayHandle) {
    const contest = CONTEST_SCHEDULE.find((c) => c.id === selectedContestId) || CONTEST_SCHEDULE[0];
    const problemSet =
      SHUFFLED_PROBLEMS_BY_HANDLE[arenaHandle] || SHUFFLED_PROBLEMS_BY_HANDLE['@euler_2026'];
    const currentProblem = problemSet[arenaProblemIdx] || problemSet[0];

    stage.innerHTML = `
      <div class="space-y-8">
        <!-- Login-Free Contest Directory (Max 2 Columns) -->
        <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div class="space-y-1.5">
              <div class="font-mono text-xs text-[#00F0FF]">Portal #06 · contests.arithmoedge.com · Launches Dec 16, 2026</div>
              <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">100% Login-Free Contest Portal &amp; Live Arena</h2>
              <p class="max-w-2xl text-sm text-slate-300">
                Browse upcoming Olympiad schedules without logging in. Authenticate via <span class="font-mono text-white">@handle</span> only when registering for a round.
              </p>
            </div>
            <span class="font-mono text-xs text-slate-300 border border-white/15 rounded-xl px-3.5 py-2">
              No Login Required to Browse
            </span>
          </div>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            ${CONTEST_SCHEDULE.map((c, idx) => {
              const active = c.id === selectedContestId;
              const fullSpan = idx === CONTEST_SCHEDULE.length - 1 ? 'md:col-span-2' : '';
              return `
                <button
                  type="button"
                  data-contest-pick="${c.id}"
                  class="${fullSpan} ae-glass-hover text-left rounded-2xl border p-6 transition-all cursor-pointer ${
                    active
                      ? 'border-cyan-400/60 bg-cyan-400/10 shadow-[0_12px_36px_-10px_rgba(0,240,255,0.22)]'
                      : 'border-white/10 bg-[#03050C]/75 hover:border-cyan-400/40'
                  }"
                >
                  <div class="font-mono text-xs text-[#00F0FF]">${c.schedule}</div>
                  <div class="mt-1.5 font-display text-lg font-bold text-white">${c.name}</div>
                  <div class="mt-1.5 text-xs text-slate-400">${c.format}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Spacious Toph-Style Arena Preview -->
        <div class="ae-glass rounded-2xl overflow-hidden">
          <div class="flex flex-col justify-between gap-4 border-b border-white/10 bg-slate-950/80 px-6 py-5 lg:flex-row lg:items-center">
            <div>
              <div class="font-mono text-xs text-[#F59E0B]">Interactive Preview · ${contest.name}</div>
              <h3 class="font-display text-xl font-bold text-white">Toph-Style Contest Contract &amp; Live Arena</h3>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#03050C] p-1 border border-white/10">
              <button
                type="button"
                data-arena-mode="contract"
                class="min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  arenaViewMode === 'contract' ? 'bg-[#00F0FF] text-[#03050C]' : 'text-slate-300 hover:text-white'
                }"
              >
                1. Contract
              </button>
              <button
                type="button"
                data-arena-mode="arena"
                class="min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  arenaViewMode === 'arena' ? 'bg-[#00F0FF] text-[#03050C]' : 'text-slate-300 hover:text-white'
                }"
              >
                2. Live Arena
              </button>
              <button
                type="button"
                data-arena-mode="hacking"
                class="min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  arenaViewMode === 'hacking' ? 'bg-[#8B5CF6] text-white' : 'text-slate-300 hover:text-white'
                }"
              >
                3. Hacking &amp; Appeals
              </button>
            </div>
          </div>

          <div class="p-6 sm:p-8 ae-fade-up">
            ${
              arenaViewMode === 'contract'
                ? `
              <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                <div class="space-y-4">
                  <div class="font-mono text-xs text-[#00F0FF]">Contest Landing &amp; Integrity Contract</div>
                  <h4 class="font-display text-2xl font-bold text-white">${contest.name}</h4>
                  <p class="text-sm text-slate-300">${contest.schedule} · ${contest.category}</p>
                  <div class="rounded-xl border border-white/10 bg-[#03050C] p-5 space-y-2.5 text-xs leading-relaxed text-slate-300">
                    <div class="font-mono font-semibold text-white">Mandatory Anti-Cheat &amp; Arena Terms:</div>
                    <p>1. Problem order and variant codes are deterministically shuffled per <span class="font-mono text-[#00F0FF]">@handle</span> and remain hidden during live/virtual play.</p>
                    <p>2. Each problem caps submissions with incremental time penalties on unsolved wrong attempts.</p>
                    <p>3. A 2-minute chess-style grace window opens after main time strictly for proof photo uploads.</p>
                  </div>
                </div>
                <div class="rounded-2xl border border-white/10 bg-[#03050C]/85 p-6 flex flex-col justify-between space-y-6">
                  <div class="space-y-2">
                    <div class="font-mono text-xs text-slate-400">Instant @handle Eligibility Check</div>
                    <div class="font-mono text-lg font-bold text-white">${userDisplayHandle}</div>
                    <div class="text-xs text-[#00F0FF]">Verified Core Identity · Eligible for ${contest.category}</div>
                  </div>
                  <button
                    type="button"
                    id="enter-live-arena-btn"
                    class="ae-btn-primary min-h-[44px] w-full rounded-xl px-5 py-3 text-sm font-bold cursor-pointer"
                  >
                    Accept Contract &amp; Launch Live Arena →
                  </button>
                </div>
              </div>
            `
                : arenaViewMode === 'arena'
                ? `
              <div class="space-y-6">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#03050C] px-4 py-3 text-xs">
                  <div class="flex flex-wrap items-center gap-2 font-mono">
                    <span class="text-slate-400">Shuffled for:</span>
                    <button
                      type="button"
                      data-shuffle-handle="@euler_2026"
                      class="min-h-[34px] rounded-lg px-2.5 py-1 cursor-pointer ${
                        arenaHandle === '@euler_2026' ? 'bg-cyan-400/20 text-[#00F0FF]' : 'text-slate-400 hover:text-white'
                      }"
                    >@euler_2026</button>
                    <button
                      type="button"
                      data-shuffle-handle="@gauss_bd"
                      class="min-h-[34px] rounded-lg px-2.5 py-1 cursor-pointer ${
                        arenaHandle === '@gauss_bd' ? 'bg-cyan-400/20 text-[#00F0FF]' : 'text-slate-400 hover:text-white'
                      }"
                    >@gauss_bd</button>
                  </div>
                  <div class="flex flex-wrap items-center gap-3 font-mono">
                    <span class="text-slate-400">2-Min Upload Grace:</span>
                    <span id="grace-clock-readout" class="font-bold tabular-nums ${
                      graceRunning ? 'text-[#F59E0B]' : 'text-white'
                    }">02:${String(graceSeconds % 60).padStart(2, '0')} (${graceSeconds}s)</span>
                    <button
                      type="button"
                      id="toggle-grace-demo"
                      class="min-h-[34px] rounded-lg border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-3 py-1 text-[#F59E0B] cursor-pointer"
                    >
                      ${graceRunning ? 'Pause Grace' : 'Simulate 2m Grace'}
                    </button>
                  </div>
                </div>

                <!-- Wide 2-Column Arena Workspace -->
                <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div class="lg:col-span-5 rounded-2xl border border-white/10 bg-[#03050C] p-5 space-y-5">
                    <div class="flex items-center justify-between border-b border-white/10 pb-4">
                      <div>
                        <div class="font-mono text-[11px] text-slate-400">Main Arena Clock</div>
                        <div class="font-mono text-2xl font-bold text-[#00F0FF] tabular-nums">01:42:18</div>
                      </div>
                      <span class="inline-flex items-center gap-1.5 font-mono text-xs text-[#00F0FF]">
                        <span class="relative flex h-2 w-2">
                          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
                          <span class="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]"></span>
                        </span>
                        LIVE
                      </span>
                    </div>

                    <div class="flex flex-wrap gap-1.5 border-b border-white/10 pb-3 font-mono text-xs">
                      ${['problems', 'clarifications', 'standings', 'announcements']
                        .map(
                          (t) => `
                        <button
                          type="button"
                          data-left-tab="${t}"
                          class="min-h-[34px] px-2.5 py-1 rounded-lg capitalize cursor-pointer ${
                            arenaLeftTab === t ? 'bg-[#00F0FF] text-[#03050C] font-semibold' : 'text-slate-400 hover:text-white'
                          }"
                        >${t}</button>
                      `
                        )
                        .join('')}
                    </div>

                    ${
                      arenaLeftTab === 'problems'
                        ? `
                      <div class="space-y-2.5">
                        ${problemSet
                          .map(
                            (prob, idx) => `
                          <button
                            type="button"
                            data-arena-prob="${idx}"
                            class="w-full text-left rounded-xl border p-3.5 text-xs cursor-pointer transition-all ${
                              idx === arenaProblemIdx
                                ? 'border-cyan-400/60 bg-cyan-400/10 text-white'
                                : 'border-white/10 bg-slate-950/70 text-slate-300 hover:border-white/25'
                            }"
                          >
                            <div class="flex justify-between font-mono text-[11px]">
                              <span class="font-bold text-[#00F0FF]">${prob.slot} · ${prob.pts} pts</span>
                              <span class="text-slate-500">${prob.hiddenCode}</span>
                            </div>
                            <div class="mt-1 font-medium text-sm">${prob.domain}</div>
                          </button>
                        `
                          )
                          .join('')}
                      </div>
                    `
                        : arenaLeftTab === 'clarifications'
                        ? `<div class="text-xs text-slate-300 space-y-2.5">
                            <div class="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
                              <span class="font-mono text-[#00F0FF] font-semibold">Q:</span> Are negative integers excluded in P1?
                              <div class="mt-1.5 text-slate-400">A: Yes, x ∈ Z⁺ strictly.</div>
                            </div>
                          </div>`
                        : arenaLeftTab === 'announcements'
                        ? `<div class="space-y-2.5 text-xs text-slate-300">
                            <div class="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
                              <div class="font-mono text-[11px] text-[#00F0FF]">14:15 GMT+0600</div>
                              <div class="mt-1">Upload Grace window (120s) armed automatically at T-00:00.</div>
                            </div>
                            <div class="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
                              <div class="font-mono text-[11px] text-slate-400">14:00 GMT+0600</div>
                              <div class="mt-1">Problem codes masked and shuffled per @handle.</div>
                            </div>
                          </div>`
                        : `<div class="text-xs font-mono space-y-2 text-slate-300">
                            <div class="flex justify-between border-b border-white/10 pb-2"><span>1. @tasnim_nt</span><span class="text-[#00F0FF]">450</span></div>
                            <div class="flex justify-between border-b border-white/10 pb-2"><span>2. @habib_geo</span><span class="text-[#00F0FF]">350</span></div>
                            <div class="flex justify-between"><span>3. ${arenaHandle}</span><span class="text-slate-400">150</span></div>
                          </div>`
                    }
                  </div>

                  <!-- Wide Center Problem & Submission Workspace -->
                  <div class="lg:col-span-7 rounded-2xl border border-white/10 bg-[#03050C] p-6 space-y-5 flex flex-col justify-between">
                    <div class="space-y-4">
                      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5 font-mono text-xs">
                        <span class="text-white font-bold">${currentProblem.slot} · ${currentProblem.domain}</span>
                        <span class="text-slate-400">Code: ${currentProblem.hiddenCode} · Attempts: ${arenaAttempts}/3</span>
                      </div>

                      <div id="arena-katex-box" class="rounded-xl border border-white/10 bg-slate-950/80 p-5 text-center"></div>
                    </div>

                    <form id="arena-submit-form" class="space-y-3">
                      <div class="flex flex-col gap-2.5 sm:flex-row">
                        <input
                          id="arena-answer-input"
                          type="text"
                          placeholder="Integer answer (e.g. ${currentProblem.expected})"
                          class="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-slate-950 px-4 py-2.5 font-mono text-sm text-white focus:border-[#00F0FF] focus:outline-none"
                        />
                        <button
                          type="submit"
                          class="ae-btn-primary min-h-[44px] rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer whitespace-nowrap"
                        >
                          Submit Answer
                        </button>
                      </div>
                      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                        <span>Unsolved Time Penalty applies to wrong attempts</span>
                        <span class="text-[#F59E0B]">Proof upload unlocks during final 2m grace</span>
                      </div>
                    </form>
                    ${
                      arenaSubmitMsg
                        ? `<div class="rounded-xl border border-cyan-400/40 bg-cyan-400/10 p-3.5 font-mono text-xs text-[#00F0FF]">${arenaSubmitMsg}</div>`
                        : ''
                    }
                  </div>
                </div>

                <!-- Stacked Live Announcements Strip Below Workspace -->
                <div class="rounded-2xl border border-white/10 bg-[#03050C] p-5 space-y-3">
                  <div class="flex items-center justify-between font-mono text-xs">
                    <span class="font-semibold text-[#8B5CF6]">Live Contest Announcements Feed</span>
                    <span class="text-slate-500">Synchronized GMT+0600</span>
                  </div>
                  <div class="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs text-slate-300">
                    <div class="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
                      <div class="font-mono text-[11px] text-[#00F0FF]">Upload Grace Policy</div>
                      <div class="mt-1">2-Minute chess-style Upload Grace window (120s) opens automatically at round cutoff for proof sheets.</div>
                    </div>
                    <div class="rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
                      <div class="font-mono text-[11px] text-slate-400">Anti-Cheat Masking</div>
                      <div class="mt-1">Problem codes (P4A) stay hidden during live &amp; virtual play, unlocking only in Standings.</div>
                    </div>
                  </div>
                </div>
              </div>
            `
                : `
              <!-- 3. Community Hacking & 2-Tier Appeals Flow -->
              <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                <div class="rounded-2xl border border-white/10 bg-[#03050C] p-6 space-y-4">
                  <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span class="text-[#8B5CF6] font-semibold">Post-Contest Peer Hacking Room</span>
                    <span class="text-slate-400">Sample Proof · @sample_solver</span>
                  </div>
                  <div class="rounded-xl border border-white/10 bg-slate-950/80 p-4 text-xs leading-relaxed text-slate-300 space-y-2">
                    <div class="font-mono text-slate-400">Submitted Proof Excerpt (Problem P2):</div>
                    <p>"Since 6 divides ab, we immediately conclude 6 divides a without checking gcd(6, b) = 1..."</p>
                  </div>
                  <div class="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      data-hack-action="flagged"
                      class="min-h-[40px] rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-4 py-2 font-mono text-xs font-semibold text-[#F59E0B] cursor-pointer"
                    >
                      1. Flag Flawed Proof
                    </button>
                    <button
                      type="button"
                      data-hack-action="appealed"
                      class="min-h-[40px] rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/10 px-4 py-2 font-mono text-xs font-semibold text-[#8B5CF6] cursor-pointer"
                    >
                      2. Appeal (5-Tier HQ)
                    </button>
                    <button
                      type="button"
                      data-hack-action="escalated"
                      class="min-h-[40px] rounded-xl border border-[#00F0FF]/50 bg-[#00F0FF]/10 px-4 py-2 font-mono text-xs font-semibold text-[#00F0FF] cursor-pointer"
                    >
                      3. Re-Appeal (Escalate)
                    </button>
                  </div>
                </div>

                <div class="rounded-2xl border border-white/10 bg-[#03050C] p-6 space-y-3 flex flex-col justify-center">
                  <div class="font-mono text-xs text-slate-400">2-Tier Appeal Resolution Ledger</div>
                  <div class="font-display text-xl font-bold text-white">
                    Current State: <span class="text-[#00F0FF] capitalize">${hackStatus}</span>
                  </div>
                  <p class="text-sm leading-relaxed text-slate-300">
                    ${
                      hackStatus === 'open'
                        ? 'Select "Flag Flawed Proof" to test community peer-hacking and watch the 2-tier appeal state machine advance.'
                        : hackStatus === 'flagged'
                        ? 'Proof flagged by Community Hacking. Owner can submit an Appeal to any non-competing HQ member across all 5 tiers.'
                        : hackStatus === 'appealed'
                        ? 'Appeal reviewed by non-competing HQ judge. If contested, owner may Re-Appeal (Escalate) to top arbiters.'
                        : 'Re-Appeal (Escalated) routed to top arbiters for binding final ruling before All Papers Passed settlement.'
                    }
                  </p>
                </div>
              </div>
            `
            }
          </div>
        </div>
      </div>

      ${renderPortalDeepDiveHtml('portal-06')}
    `;

    if (arenaViewMode === 'arena') {
      renderMathInto(stage.querySelector('#arena-katex-box'), currentProblem.latex, true);
    }

    stage.querySelectorAll('[data-contest-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedContestId = btn.getAttribute('data-contest-pick');
        render();
      });
    });

    stage.querySelectorAll('[data-arena-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        arenaViewMode = btn.getAttribute('data-arena-mode');
        render();
      });
    });

    stage.querySelector('#enter-live-arena-btn')?.addEventListener('click', () => {
      arenaViewMode = 'arena';
      render();
    });

    stage.querySelectorAll('[data-shuffle-handle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        arenaHandle = btn.getAttribute('data-shuffle-handle');
        arenaProblemIdx = 0;
        arenaSubmitMsg = '';
        render();
      });
    });

    stage.querySelectorAll('[data-left-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        arenaLeftTab = btn.getAttribute('data-left-tab');
        render();
      });
    });

    stage.querySelectorAll('[data-arena-prob]').forEach((btn) => {
      btn.addEventListener('click', () => {
        arenaProblemIdx = Number(btn.getAttribute('data-arena-prob'));
        arenaSubmitMsg = '';
        render();
      });
    });

    stage.querySelector('#arena-submit-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (stage.querySelector('#arena-answer-input')?.value || '').trim();
      if (!val) return;
      if (val === currentProblem.expected) {
        arenaSubmitMsg = `Accepted (+${currentProblem.pts} pts) for ${arenaHandle}.`;
      } else {
        arenaAttempts = Math.min(3, arenaAttempts + 1);
        arenaSubmitMsg = `Wrong Answer on ${currentProblem.slot}. Unsolved attempt penalty applied.`;
      }
      render();
    });

    const graceBtn = stage.querySelector('#toggle-grace-demo');
    if (graceBtn) {
      graceBtn.addEventListener('click', () => {
        if (graceRunning) {
          clearGraceTimer();
          render();
          return;
        }
        graceRunning = true;
        graceBtn.textContent = 'Pause Grace';
        graceTimerId = window.setInterval(() => {
          graceSeconds = graceSeconds <= 1 ? 120 : graceSeconds - 1;
          const readout = stage.querySelector('#grace-clock-readout');
          if (readout) {
            const mins = String(Math.floor(graceSeconds / 60)).padStart(2, '0');
            const secs = String(graceSeconds % 60).padStart(2, '0');
            readout.textContent = `${mins}:${secs} (${graceSeconds}s)`;
            readout.classList.add('text-[#F59E0B]');
          }
        }, 1000);
      });
    }

    stage.querySelectorAll('[data-hack-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hackStatus = btn.getAttribute('data-hack-action');
        render();
      });
    });
  }

  // ---------------------------------------------------------------------------
  // PORTAL #07 · PUBLIC STANDINGS
  // ---------------------------------------------------------------------------
  function renderPortal07(stage) {
    const filtered = STANDINGS_DATA.filter((row) => {
      if (filterCategory !== 'All' && row.category !== filterCategory) return false;
      if (filterInstitution !== 'All' && row.institution !== filterInstitution) return false;
      if (filterFriendsOnly && !row.friend) return false;
      if (filterQuery && !row.handle.toLowerCase().includes(filterQuery.toLowerCase())) return false;
      return true;
    });

    stage.innerHTML = `
      <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div class="space-y-1.5">
            <div class="font-mono text-xs text-[#8B5CF6]">Portal #07 · standings.arithmoedge.com · Launches Dec 16, 2026</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">100% Public No-Login Championship Standings</h2>
            <p class="max-w-2xl text-sm text-slate-300 leading-relaxed">
              Dedicated strictly to <strong class="text-white">Championship ELO</strong> (begins at <span class="font-mono text-[#00F0FF]">0</span>,
              calculated dynamically against a <span class="font-mono text-[#8B5CF6]">500</span> backend system expectation seed, and finalized only when
              <span class="font-mono text-white">All Papers Passed</span>).
            </p>
          </div>
          <div class="rounded-xl border border-white/10 bg-[#03050C] px-4 py-3 font-mono text-xs space-y-1 shrink-0">
            <div class="text-slate-400">System Expectation Seed</div>
            <div class="text-lg font-bold text-[#8B5CF6] tabular-nums">500 Baseline</div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label for="st-cat-filter" class="block font-mono text-[11px] text-slate-400 mb-1.5">Category</label>
            <select id="st-cat-filter" class="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#03050C] px-3 py-2 text-xs text-white focus:border-[#00F0FF] focus:outline-none">
              ${['All', 'Higher Secondary', 'Secondary', 'Junior']
                .map((c) => `<option value="${c}" ${filterCategory === c ? 'selected' : ''}>${c}</option>`)
                .join('')}
            </select>
          </div>
          <div>
            <label for="st-inst-filter" class="block font-mono text-[11px] text-slate-400 mb-1.5">Institution</label>
            <select id="st-inst-filter" class="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#03050C] px-3 py-2 text-xs text-white focus:border-[#00F0FF] focus:outline-none">
              ${['All', 'Notre Dame College', 'Dhaka Residential', 'Rajuk Uttara', 'Viqarunnisa Noon']
                .map((i) => `<option value="${i}" ${filterInstitution === i ? 'selected' : ''}>${i}</option>`)
                .join('')}
            </select>
          </div>
          <div>
            <label for="st-query-filter" class="block font-mono text-[11px] text-slate-400 mb-1.5">Search @handle</label>
            <input
              id="st-query-filter"
              type="text"
              value="${filterQuery}"
              placeholder="@handle..."
              class="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#03050C] px-3 py-2 font-mono text-xs text-white placeholder-slate-500 focus:border-[#00F0FF] focus:outline-none"
            />
          </div>
          <div class="flex items-end">
            <button
              type="button"
              id="st-friends-toggle"
              class="min-h-[44px] w-full rounded-xl border px-3 py-2 font-mono text-xs font-semibold cursor-pointer transition-colors ${
                filterFriendsOnly
                  ? 'border-[#00F0FF] bg-cyan-400/15 text-[#00F0FF]'
                  : 'border-white/15 bg-slate-900/80 text-slate-300 hover:text-white'
              }"
            >
              ${filterFriendsOnly ? 'Friends Filter: ON' : 'Filter: Friends Only'}
            </button>
          </div>
        </div>

        <div class="overflow-x-auto rounded-2xl border border-white/10 bg-[#03050C]/90">
          <table class="w-full min-w-[640px] text-left text-xs">
            <thead class="border-b border-white/10 bg-slate-950/90 font-mono text-slate-400">
              <tr>
                <th class="px-4 py-3.5">Rank</th>
                <th class="px-4 py-3.5">@handle</th>
                <th class="px-4 py-3.5">Category</th>
                <th class="px-4 py-3.5">Institution</th>
                <th class="px-4 py-3.5">Paper Gate</th>
                <th class="px-4 py-3.5 text-right">Championship ELO</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/10">
              ${
                filtered.length === 0
                  ? `<tr><td colspan="6" class="px-4 py-8 text-center text-slate-400">No competitors match active filters.</td></tr>`
                  : filtered
                      .map(
                        (r) => `
                <tr class="hover:bg-slate-900/50 transition-colors">
                  <td class="px-4 py-3.5 font-mono font-bold text-slate-300 tabular-nums">#${r.rank}</td>
                  <td class="px-4 py-3.5 font-mono font-semibold text-white">
                    ${r.handle} ${r.friend ? '<span class="text-[#00F0FF] ml-1">· Friend</span>' : ''}
                  </td>
                  <td class="px-4 py-3.5 text-slate-300">${r.category}</td>
                  <td class="px-4 py-3.5 text-slate-400">${r.institution}</td>
                  <td class="px-4 py-3.5 font-mono ${
                    r.paperState === 'All Papers Passed' ? 'text-[#00F0FF]' : 'text-[#F59E0B]'
                  }">${r.paperState}</td>
                  <td class="px-4 py-3.5 text-right font-mono text-sm font-bold text-white tabular-nums">${r.elo}</td>
                </tr>
              `
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>
      </div>

      ${renderPortalDeepDiveHtml('portal-07')}
    `;

    stage.querySelector('#st-cat-filter').addEventListener('change', (e) => {
      filterCategory = e.target.value;
      render();
    });
    stage.querySelector('#st-inst-filter').addEventListener('change', (e) => {
      filterInstitution = e.target.value;
      render();
    });
    stage.querySelector('#st-query-filter').addEventListener('input', (e) => {
      filterQuery = e.target.value;
      render();
    });
    stage.querySelector('#st-friends-toggle').addEventListener('click', () => {
      filterFriendsOnly = !filterFriendsOnly;
      render();
    });
  }

  // ---------------------------------------------------------------------------
  // PORTAL #10 · FORGE STUDIO
  // ---------------------------------------------------------------------------
  function renderPortal10(stage) {
    const isHybrid = forgeAnswerModes.size >= 2;
    const resolvedType = isHybrid ? 'Hybrid Contest (Auto-Configured)' : `${Array.from(forgeAnswerModes)[0] || 'Integer'} Only`;

    stage.innerHTML = `
      <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-8">
        <div class="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div class="space-y-1.5">
            <div class="font-mono text-xs text-[#F59E0B]">Portal #10 · forge.arithmoedge.com · Launches Dec 20, 2026 (V1.1)</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Forge Studio — Authoring &amp; Ratification Engine</h2>
            <p class="max-w-2xl text-sm text-slate-300 leading-relaxed">
              Two authoring modes, automatic Hybrid contest detection, a 3-stage audit pipeline, and cryptographic conflict-of-interest locks.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-1 rounded-xl bg-[#03050C] p-1 border border-white/10 self-start">
            <button
              type="button"
              data-forge-mode="default"
              class="min-h-[38px] rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                forgeMode === 'default' ? 'bg-[#F59E0B] text-[#03050C]' : 'text-slate-300 hover:text-white'
              }"
            >
              Default 4-Segment
            </button>
            <button
              type="button"
              data-forge-mode="custom"
              class="min-h-[38px] rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                forgeMode === 'custom' ? 'bg-[#F59E0B] text-[#03050C]' : 'text-slate-300 hover:text-white'
              }"
            >
              Custom Builder
            </button>
          </div>
        </div>

        <!-- Max 2-Column Content Grid -->
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div class="rounded-2xl border border-white/10 bg-[#03050C]/85 p-6 space-y-5">
            ${
              forgeMode === 'default'
                ? `
              <div class="font-mono text-xs text-[#F59E0B]">Preset Template · Standard Championship Round</div>
              <h3 class="font-display text-lg font-bold text-white">Default 4-Segment Olympiad Format</h3>
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 font-mono text-xs">
                <div class="rounded-xl border border-white/10 bg-slate-950 p-3.5">Segment 1 · Warm-Up (Integer)</div>
                <div class="rounded-xl border border-white/10 bg-slate-950 p-3.5">Segment 2 · Core Sprint (Integer)</div>
                <div class="rounded-xl border border-white/10 bg-slate-950 p-3.5">Segment 3 · Formal Proof (Upload)</div>
                <div class="rounded-xl border border-white/10 bg-slate-950 p-3.5">Segment 4 · Tie-Breaker</div>
              </div>
            `
                : `
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="font-mono text-xs text-[#F59E0B]">Custom Contest Builder</div>
                <div class="font-mono text-xs font-semibold ${isHybrid ? 'text-[#00F0FF]' : 'text-slate-300'}">
                  ${resolvedType}
                </div>
              </div>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                <div class="rounded-xl border border-white/10 bg-slate-950 p-4 space-y-2">
                  <div class="text-slate-400 font-mono">Max Submissions / Problem</div>
                  <div class="flex items-center gap-2">
                    ${[1, 3, 5]
                      .map(
                        (n) => `
                      <button
                        type="button"
                        data-forge-subs="${n}"
                        class="min-h-[34px] min-w-[34px] rounded-lg px-2.5 py-1 font-mono cursor-pointer ${
                          forgeMaxSubs === n ? 'bg-[#00F0FF] text-[#03050C] font-bold' : 'bg-slate-900 text-slate-300'
                        }"
                      >${n}</button>
                    `
                      )
                      .join('')}
                  </div>
                </div>
                <div class="rounded-xl border border-white/10 bg-slate-950 p-4 space-y-2">
                  <div class="text-slate-400 font-mono">Post-Contest Hacking Timer</div>
                  <button
                    type="button"
                    id="forge-hack-toggle"
                    class="min-h-[34px] rounded-lg px-3 py-1 font-mono font-semibold cursor-pointer ${
                      forgeHackingEnabled ? 'bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/50' : 'bg-slate-900 text-slate-400 border border-white/10'
                    }"
                  >
                    ${forgeHackingEnabled ? 'Enabled (Custom Hacking Window)' : 'Disabled'}
                  </button>
                </div>
              </div>

              <div class="space-y-2.5">
                <div class="font-mono text-xs text-slate-400">
                  Multi-Select Answer Modes (2+ auto-configures <span class="text-[#00F0FF]">Hybrid</span>):
                </div>
                <div class="flex flex-wrap gap-2">
                  ${['Integer', 'Proof Upload', 'MCQ']
                    .map((mode) => {
                      const on = forgeAnswerModes.has(mode);
                      return `
                      <button
                        type="button"
                        data-answer-mode="${mode}"
                        class="min-h-[40px] rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold cursor-pointer ${
                          on
                            ? 'border-[#00F0FF] bg-cyan-400/15 text-[#00F0FF]'
                            : 'border-white/10 bg-slate-950 text-slate-400 hover:text-white'
                        }"
                      >
                        ${on ? '✓ ' : ''}${mode}
                      </button>
                    `;
                    })
                    .join('')}
                </div>
              </div>
            `
            }
          </div>

          <div class="rounded-2xl border border-white/10 bg-[#03050C]/85 p-6 space-y-4">
            <div class="font-mono text-xs font-semibold text-white">3-Stage Approval Pipeline</div>
            <div class="space-y-2.5">
              ${[
                { step: 1, label: 'Authoring Team Final Submit', detail: 'LaTeX, difficulty points, and official proof locked.' },
                { step: 2, label: 'Test & Audit Team Verification', detail: 'Independent test-solve verifies edge cases and ambiguity.' },
                { step: 3, label: 'Prime Sovereign Final Ratification', detail: 'Cryptographic sign-off publishes round to Portal #06.' },
              ]
                .map((s) => {
                  const active = forgePipelineStage === s.step;
                  return `
                  <button
                    type="button"
                    data-pipeline-step="${s.step}"
                    class="w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                      active ? 'border-[#F59E0B]/60 bg-[#F59E0B]/10' : 'border-white/10 bg-slate-950/70 hover:border-white/25'
                    }"
                  >
                    <div class="font-mono text-xs font-semibold ${active ? 'text-[#F59E0B]' : 'text-slate-300'}">
                      Stage 0${s.step} · ${s.label}
                    </div>
                    <div class="mt-0.5 text-xs text-slate-400">${s.detail}</div>
                  </button>
                `;
                })
                .join('')}
            </div>

            <div class="rounded-xl border border-white/10 bg-slate-950/80 p-4 text-xs text-slate-300 leading-relaxed">
              <span class="font-mono font-semibold text-[#00F0FF] block mb-1">Conflict-of-Interest Lock Enforced</span>
              Any <span class="font-mono text-white">@handle</span> recorded in Authoring or Test &amp; Audit inspection logs is automatically blocked from competing in that contest.
            </div>
          </div>
        </div>
      </div>

      ${renderPortalDeepDiveHtml('portal-10')}
    `;

    stage.querySelectorAll('[data-forge-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        forgeMode = btn.getAttribute('data-forge-mode');
        render();
      });
    });

    stage.querySelectorAll('[data-forge-subs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        forgeMaxSubs = Number(btn.getAttribute('data-forge-subs'));
        render();
      });
    });

    stage.querySelector('#forge-hack-toggle')?.addEventListener('click', () => {
      forgeHackingEnabled = !forgeHackingEnabled;
      render();
    });

    stage.querySelectorAll('[data-answer-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-answer-mode');
        if (forgeAnswerModes.has(mode) && forgeAnswerModes.size > 1) {
          forgeAnswerModes.delete(mode);
        } else {
          forgeAnswerModes.add(mode);
        }
        render();
      });
    });

    stage.querySelectorAll('[data-pipeline-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        forgePipelineStage = Number(btn.getAttribute('data-pipeline-step'));
        render();
      });
    });
  }

  render();

  page._cleanup = () => clearGraceTimer();
  return page;
}
