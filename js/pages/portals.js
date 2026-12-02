/**
 * Page 2: V1.0 Portals & Features Showcase (JS-Driven)
 * Covers:
 * - Portal #00: Genesis Core (arithmoedge.com — Dec 16)
 * - Portal #06: Contest Portal (contests.arithmoedge.com — Dec 16) + Interactive Toph-Style 3-Col Arena Preview
 * - Portal #07: Public Standings (standings.arithmoedge.com — Dec 16) + Live Smart Filters
 * - Portal #10: Forge Studio (forge.arithmoedge.com — Dec 20 · V1.1) + Custom Builder & 3-Stage Pipeline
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

const CONTEST_SCHEDULE = [
  {
    id: 'bdmo-warmup-2026',
    name: 'BdMO Warm-Up Championship 2026',
    schedule: 'Dec 21–22, 2026 · 48h Window',
    category: 'All 4 National Divisions',
    format: '4-Segment Hybrid (Short Answer + Proof Upload)',
    status: 'Upcoming Championship',
  },
  {
    id: 'genesis-sprint-01',
    name: 'Genesis Rated Sprint #01',
    schedule: 'Dec 16, 2026 · 20:00 GMT+0600',
    category: 'Open Rated Division',
    format: '90 Min · 5 Shuffled Problems + 2m Upload Grace',
    status: 'Launch Day Round',
  },
  {
    id: 'nt-blitz-02',
    name: 'Modular Arithmetic Night Blitz',
    schedule: 'Dec 18, 2026 · 21:30 GMT+0600',
    category: 'Secondary & Higher Secondary',
    format: '60 Min · Speed-Weighted ELO',
    status: 'Scheduled',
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
  { rank: 1, handle: '@tasnim_nt', category: 'Higher Secondary', institution: 'Notre Dame College', friend: true, paperState: 'All Papers Passed', elo: 642, seed: 500 },
  { rank: 2, handle: '@habib_geo', category: 'Higher Secondary', institution: 'Dhaka Residential', friend: true, paperState: 'All Papers Passed', elo: 618, seed: 500 },
  { rank: 3, handle: '@farhan_comb', category: 'Secondary', institution: 'Rajuk Uttara', friend: false, paperState: 'All Papers Passed', elo: 574, seed: 500 },
  { rank: 4, handle: '@nabila_alg', category: 'Secondary', institution: 'Viqarunnisa Noon', friend: true, paperState: 'All Papers Passed', elo: 548, seed: 500 },
  { rank: 5, handle: '@siam_euler', category: 'Junior', institution: 'Dhaka Residential', friend: false, paperState: 'Provisional · Grading', elo: 0, seed: 500 },
  { rank: 6, handle: '@araf_mod', category: 'Higher Secondary', institution: 'Notre Dame College', friend: false, paperState: 'All Papers Passed', elo: 512, seed: 500 },
  { rank: 7, handle: '@mehnaz_pi', category: 'Junior', institution: 'Viqarunnisa Noon', friend: true, paperState: 'All Papers Passed', elo: 486, seed: 500 },
];

export function renderPortalsPage() {
  const page = document.createElement('div');
  page.className = 'mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8 space-y-10';

  let activePortal = 'portal-00';
  let cleanupIntervals = [];

  // Portal #00 local interactive state
  let coreAuthStage = 1; // 1 | 2
  let coreNavTab = 'Profile';

  // Portal #06 local interactive state
  let selectedContestId = CONTEST_SCHEDULE[0].id;
  let arenaViewMode = 'contract'; // 'contract' | 'arena' | 'hacking'
  let arenaHandle = '@euler_2026';
  let arenaProblemIdx = 0;
  let arenaLeftTab = 'problems'; // 'problems' | 'clarifications' | 'standings'
  let arenaSubmitMsg = '';
  let arenaAttempts = 1;
  let graceSeconds = 120;
  let graceRunning = false;
  let graceTimerId = null;
  let hackStatus = 'open'; // 'open' | 'flagged' | 'appealed' | 'escalated'

  // Portal #07 local filter state
  let filterCategory = 'All';
  let filterInstitution = 'All';
  let filterFriendsOnly = false;
  let filterQuery = '';

  // Portal #10 local Forge Studio state
  let forgeMode = 'custom'; // 'default' | 'custom'
  let forgeAnswerModes = new Set(['Integer', 'Proof Upload']);
  let forgeHackingEnabled = true;
  let forgeMaxSubs = 3;
  let forgePipelineStage = 1; // 1 | 2 | 3

  function clearGraceTimer() {
    if (graceTimerId !== null) {
      window.clearInterval(graceTimerId);
      graceTimerId = null;
    }
    graceRunning = false;
  }

  function render() {
    clearGraceTimer();
    const globalState = store.getState();
    const userDisplayHandle = globalState.claimedHandle ? `@${globalState.claimedHandle}` : '@rayaan_ae';

    page.innerHTML = `
      <!-- Page Header -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">
              V1.0 Architecture &amp; Interactive Portals Explorer
            </div>
            <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl ae-text-balance">
              Four Specialized Portals. One Unified @handle.
            </h1>
          </div>
          <button
            type="button"
            id="portals-back-home"
            class="rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] cursor-pointer whitespace-nowrap"
          >
            ← Back to Home
          </button>
        </div>
        <p class="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Inspect the exact Dec 16, 2026 V1.0 Genesis rollout (<span class="font-mono text-[#00F0FF]">#00</span>,
          <span class="font-mono text-[#00F0FF]">#06</span>, <span class="font-mono text-[#8B5CF6]">#07</span>)
          and the Dec 20, 2026 V1.1 creator studio (<span class="font-mono text-[#F59E0B]">#10</span>).
          Select any portal below to interact with its live UI workflow.
        </p>
      </section>

      <!-- Interactive Portal Switcher Tabs -->
      <nav aria-label="Portal Explorer Tabs" class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        ${PORTAL_TABS.map((tab) => {
          const active = tab.id === activePortal;
          const accentBorder =
            tab.accent === 'amber'
              ? 'border-[#F59E0B]/70 bg-[#F59E0B]/10'
              : tab.accent === 'violet'
              ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/10'
              : 'border-[#00F0FF]/70 bg-[#00F0FF]/10';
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
              class="ae-glass text-left rounded-xl p-4 transition-all duration-150 cursor-pointer ${
                active ? accentBorder : 'hover:border-slate-600'
              }"
            >
              <div class="flex items-center justify-between font-mono text-xs">
                <span class="${accentText} font-semibold">${tab.code}</span>
                <span class="text-slate-400">${tab.release}</span>
              </div>
              <div class="mt-1.5 font-display text-lg font-bold text-white">${tab.title}</div>
              <div class="mt-1 font-mono text-xs text-slate-400 truncate">${tab.domain} · ${tab.version}</div>
            </button>
          `;
        }).join('')}
      </nav>

      <!-- Active Portal Showcase Container -->
      <div id="portal-stage"></div>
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
  // PORTAL #00 · GENESIS CORE (arithmoedge.com — Dec 16)
  // ---------------------------------------------------------------------------
  function renderPortal00(stage, userDisplayHandle) {
    stage.innerHTML = `
      <div class="space-y-8">
        <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
            <div class="space-y-1.5">
              <div class="font-mono text-xs text-[#00F0FF]">Portal #00 · arithmoedge.com · Launches Dec 16, 2026</div>
              <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Genesis Core &amp; Identity Ledger</h2>
              <p class="max-w-2xl text-sm text-slate-300">
                Central authentication, permanent @handle minting, dual-ELO profile telemetry, and ecosystem release changelogs.
              </p>
            </div>
            <div class="font-mono text-xs text-slate-400 text-right">
              <div>Primary Route: <span class="text-slate-200">https://arithmoedge.com</span></div>
              <div>SSO Scope: <span class="text-[#00F0FF]">#00 · #06 · #07 · #10</span></div>
            </div>
          </div>

          <!-- Dual-Stage Auth Flow + Handle Policy -->
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="lg:col-span-7 rounded-xl border border-slate-800/90 bg-[#050811]/85 p-5 sm:p-6 space-y-5">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <h3 class="font-display text-lg font-bold text-white">Dual-Stage Authentication Architecture</h3>
                <div class="flex items-center gap-1 rounded-lg bg-slate-900 p-1 border border-slate-800">
                  <button
                    type="button"
                    data-auth-stage="1"
                    class="rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                      coreAuthStage === 1 ? 'bg-[#00F0FF] text-[#060913]' : 'text-slate-400 hover:text-white'
                    }"
                  >
                    Stage 1: Gmail Mint
                  </button>
                  <button
                    type="button"
                    data-auth-stage="2"
                    class="rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                      coreAuthStage === 2 ? 'bg-[#00F0FF] text-[#060913]' : 'text-slate-400 hover:text-white'
                    }"
                  >
                    Stage 2: Cross-Portal Login
                  </button>
                </div>
              </div>

              ${
                coreAuthStage === 1
                  ? `
                <div class="space-y-4">
                  <p class="text-xs leading-relaxed text-slate-300">
                    First-time onboarding occurs strictly on Core Portal (<span class="font-mono text-[#00F0FF]">arithmoedge.com</span>).
                    Competitors verify a real Gmail address, mint a permanent <span class="font-mono text-white">@handle</span>,
                    configure a password, and bind their academic school/institution.
                  </p>
                  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 font-mono text-xs">
                    <div class="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
                      <div class="text-slate-400">1. Verified Email</div>
                      <div class="mt-1 text-slate-100">competitor@gmail.com ✓</div>
                    </div>
                    <div class="rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/5 p-3">
                      <div class="text-[#00F0FF]">2. Minted Identity</div>
                      <div class="mt-1 text-white font-semibold">${userDisplayHandle}</div>
                    </div>
                    <div class="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
                      <div class="text-slate-400">3. Credential Hash</div>
                      <div class="mt-1 text-slate-100">•••••••••••••• (Argon2id)</div>
                    </div>
                    <div class="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
                      <div class="text-slate-400">4. Registered Institution</div>
                      <div class="mt-1 text-slate-100">Notre Dame College, Dhaka</div>
                    </div>
                  </div>
                </div>
              `
                  : `
                <div class="space-y-4">
                  <p class="text-xs leading-relaxed text-slate-300">
                    After initial minting, every sibling subdomain (<span class="font-mono text-[#00F0FF]">contests</span>,
                    <span class="font-mono text-[#8B5CF6]">standings</span>, <span class="font-mono text-[#F59E0B]">forge</span>)
                    authenticates seamlessly via <span class="font-mono text-white">@handle + Password</span> without exposing Gmail addresses.
                  </p>
                  <div class="rounded-lg border border-slate-800 bg-slate-950/80 p-4 space-y-3 font-mono text-xs">
                    <div class="flex items-center justify-between text-slate-400">
                      <span>Target Subdomain</span>
                      <span class="text-[#00F0FF]">contests.arithmoedge.com</span>
                    </div>
                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div class="rounded border border-slate-800 bg-[#060913] px-3 py-2 text-white">
                        Handle: ${userDisplayHandle}
                      </div>
                      <div class="rounded border border-slate-800 bg-[#060913] px-3 py-2 text-slate-400">
                        Password: ••••••••••••
                      </div>
                    </div>
                    <div class="text-[#00F0FF]">Session Token Issued → Subdomain SSO Active</div>
                  </div>
                </div>
              `
              }
            </div>

            <!-- Handle Change Policy -->
            <div class="lg:col-span-5 rounded-xl border border-slate-800/90 bg-slate-950/70 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <div class="font-mono text-xs font-semibold text-[#F59E0B]">Handle Governance Policy</div>
                <h3 class="font-display text-lg font-bold text-white">Immutable at Launch · Predictable Windows</h3>
                <p class="text-xs leading-relaxed text-slate-400">
                  To protect live ELO ledgers and contest audit trails, handles remain locked at V1.0 launch with explicit grace windows later:
                </p>
              </div>
              <div class="space-y-2.5 text-xs">
                <div class="flex items-center justify-between border-b border-slate-800/80 pb-2">
                  <span class="text-slate-300">First 7 days after registration</span>
                  <span class="font-mono font-semibold text-[#00F0FF]">Free Change</span>
                </div>
                <div class="flex items-center justify-between border-b border-slate-800/80 pb-2">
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
          <div class="rounded-xl border border-slate-800 bg-[#050811]/95 overflow-hidden">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5 bg-slate-950/80">
              <div class="font-mono text-xs font-semibold text-white">Portal #00 Live Shell Preview</div>
              <div class="flex flex-wrap items-center gap-1.5" role="tablist">
                ${['Home', 'Active Portals', 'Changelog', 'Profile', 'Issue Report']
                  .map(
                    (tab) => `
                  <button
                    type="button"
                    data-core-nav="${tab}"
                    class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      coreNavTab === tab
                        ? 'bg-[#00F0FF] text-[#060913] font-semibold'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }"
                  >
                    ${tab}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
            <div class="p-5 sm:p-6">
              ${renderCoreTabBody(coreNavTab, userDisplayHandle)}
            </div>
          </div>
        </div>
      </div>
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

    const issueForm = stage.querySelector('#core-issue-form');
    if (issueForm) {
      issueForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const statusEl = stage.querySelector('#core-issue-status');
        if (statusEl) {
          statusEl.textContent = 'Ticket #AE-1042 logged to Core engineering queue.';
          statusEl.classList.remove('hidden');
        }
      });
    }
  }

  function renderCoreTabBody(tab, handle) {
    if (tab === 'Profile') {
      return `
        <div class="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div class="md:col-span-5 space-y-3">
            <div class="font-mono text-xs text-[#00F0FF]">Verified Identity</div>
            <div class="font-display text-2xl font-bold text-white">${handle}</div>
            <div class="text-xs text-slate-400">Notre Dame College · Cohort Genesis</div>
            <div class="pt-2 flex flex-wrap gap-2 font-mono text-xs">
              <span class="border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-2.5 py-1 rounded text-[#00F0FF]">Founding Singularity</span>
              <span class="border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2.5 py-1 rounded text-[#8B5CF6]">Verified Solver</span>
            </div>
          </div>
          <div class="md:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div class="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
              <div class="font-mono text-xs text-slate-400">Championship ELO (Starts at 0)</div>
              <div class="mt-2 font-mono text-3xl font-bold text-[#00F0FF] tabular-nums">0</div>
              <div class="mt-1 text-xs text-slate-400">Advances upon passing official papers against the 500 system seed.</div>
            </div>
            <div class="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
              <div class="font-mono text-xs text-slate-400">Overall All-Rounder ELO (Starts at 100)</div>
              <div class="mt-2 font-mono text-3xl font-bold text-[#8B5CF6] tabular-nums">100</div>
              <div class="mt-1 text-xs text-slate-400">Tracks practice drills, Forge sets, and daily Olympiad sprints.</div>
            </div>
          </div>
        </div>
      `;
    }
    if (tab === 'Changelog') {
      return `
        <div class="space-y-3 font-mono text-xs">
          <div class="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-3">
            <div>
              <span class="text-[#F59E0B] font-semibold">v1.1.0 · Dec 20, 2026</span>
              <div class="mt-1 font-sans text-sm text-slate-200">Forge Studio (#10) Custom Builder &amp; Hybrid auto-detection deployed.</div>
            </div>
            <span class="text-slate-400 shrink-0">Major Decimal Milestone</span>
          </div>
          <div class="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-3">
            <div>
              <span class="text-[#00F0FF] font-semibold">v1.0.2 · Dec 17, 2026</span>
              <div class="mt-1 font-sans text-sm text-slate-200">KaTeX equation caching and 2-minute proof upload queue hardening.</div>
            </div>
            <span class="text-slate-400 shrink-0">Daily Patch Log</span>
          </div>
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="text-[#00F0FF] font-semibold">v1.0.0 · Dec 16, 2026</span>
              <div class="mt-1 font-sans text-sm text-slate-200">Genesis Core (#00), Contest Portal (#06), and Public Standings (#07) live.</div>
            </div>
            <span class="text-slate-400 shrink-0">Genesis Release</span>
          </div>
        </div>
      `;
    }
    if (tab === 'Active Portals') {
      return `
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
          ${PORTAL_TABS.map(
            (p) => `
            <div class="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5 space-y-1">
              <div class="text-[#00F0FF] font-semibold">${p.code}</div>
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
            class="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00F0FF] focus:outline-none"
          />
          <button
            type="submit"
            class="rounded-lg bg-[#00F0FF] px-4 py-2 text-xs font-bold text-[#060913] cursor-pointer whitespace-nowrap"
          >
            Submit Diagnostic
          </button>
        </form>
        <div id="core-issue-status" class="mt-2 hidden font-mono text-xs text-[#00F0FF]"></div>
      `;
    }
    return `
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div class="space-y-1">
          <div class="font-display text-lg font-bold text-white">Welcome back, ${handle}</div>
          <p class="text-xs text-slate-400">Your Genesis Core identity is synchronized across Contest Portal (#06) and Public Standings (#07).</p>
        </div>
        <div class="font-mono text-xs text-[#00F0FF]">BdMO Warm-Up Registration: Open</div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // PORTAL #06 · CONTEST PORTAL + TOPH-STYLE 3-COLUMN ARENA MINI-PREVIEW
  // ---------------------------------------------------------------------------
  function renderPortal06(stage, userDisplayHandle) {
    const contest = CONTEST_SCHEDULE.find((c) => c.id === selectedContestId) || CONTEST_SCHEDULE[0];
    const problemSet =
      SHUFFLED_PROBLEMS_BY_HANDLE[arenaHandle] || SHUFFLED_PROBLEMS_BY_HANDLE['@euler_2026'];
    const currentProblem = problemSet[arenaProblemIdx] || problemSet[0];

    stage.innerHTML = `
      <div class="space-y-8">
        <!-- Login-Free Contest Directory -->
        <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
            <div class="space-y-1.5">
              <div class="font-mono text-xs text-[#00F0FF]">Portal #06 · contests.arithmoedge.com · Launches Dec 16, 2026</div>
              <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">100% Login-Free Contest Portal &amp; Live Arena</h2>
              <p class="max-w-2xl text-sm text-slate-300">
                Browse upcoming Olympiad schedules without logging in. Authenticate via <span class="font-mono text-white">@handle</span> only when registering for a round.
              </p>
            </div>
            <span class="font-mono text-xs text-slate-300 border border-slate-700 rounded-lg px-3 py-1.5">
              No Login Required to Browse
            </span>
          </div>

          <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
            ${CONTEST_SCHEDULE.map((c) => {
              const active = c.id === selectedContestId;
              return `
                <button
                  type="button"
                  data-contest-pick="${c.id}"
                  class="text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#00F0FF]/60 bg-[#00F0FF]/10'
                      : 'border-slate-800 bg-slate-950/70 hover:border-slate-600'
                  }"
                >
                  <div class="font-mono text-xs text-[#00F0FF]">${c.schedule}</div>
                  <div class="mt-1 font-display text-base font-bold text-white">${c.name}</div>
                  <div class="mt-1.5 text-xs text-slate-400">${c.format}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Interactive Toph-Style 3-Column Arena Mini-Preview Widget -->
        <div class="ae-glass rounded-2xl overflow-hidden">
          <div class="flex flex-col justify-between gap-4 border-b border-slate-800 bg-slate-950/80 px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <div class="font-mono text-xs text-[#F59E0B]">Interactive Preview · ${contest.name}</div>
              <h3 class="font-display text-lg font-bold text-white">Toph-Style Contest Contract &amp; 3-Column Arena</h3>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#050811] p-1 border border-slate-800">
              <button
                type="button"
                data-arena-mode="contract"
                class="rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  arenaViewMode === 'contract' ? 'bg-[#00F0FF] text-[#060913]' : 'text-slate-300 hover:text-white'
                }"
              >
                1. Contract &amp; Registration
              </button>
              <button
                type="button"
                data-arena-mode="arena"
                class="rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  arenaViewMode === 'arena' ? 'bg-[#00F0FF] text-[#060913]' : 'text-slate-300 hover:text-white'
                }"
              >
                2. 3-Column Live Arena
              </button>
              <button
                type="button"
                data-arena-mode="hacking"
                class="rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  arenaViewMode === 'hacking' ? 'bg-[#8B5CF6] text-white' : 'text-slate-300 hover:text-white'
                }"
              >
                3. Hacking &amp; Appeals
              </button>
            </div>
          </div>

          <div class="p-6">
            ${
              arenaViewMode === 'contract'
                ? `
              <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div class="lg:col-span-7 space-y-4">
                  <div class="font-mono text-xs text-[#00F0FF]">Contest Landing &amp; Integrity Contract</div>
                  <h4 class="font-display text-2xl font-bold text-white">${contest.name}</h4>
                  <p class="text-sm text-slate-300">${contest.schedule} · ${contest.category}</p>
                  <div class="rounded-xl border border-slate-800 bg-[#050811] p-4 space-y-2.5 text-xs text-slate-300">
                    <div class="font-mono font-semibold text-white">Mandatory Anti-Cheat &amp; Arena Terms:</div>
                    <p>1. Problem order and variant codes are deterministically shuffled per <span class="font-mono text-[#00F0FF]">@handle</span> and remain hidden during live/virtual play.</p>
                    <p>2. Each problem caps submissions with incremental time penalties on unsolved wrong attempts.</p>
                    <p>3. A 2-minute chess-style grace window opens after main time strictly for proof photo uploads.</p>
                  </div>
                </div>
                <div class="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-950/80 p-5 flex flex-col justify-between space-y-4">
                  <div class="space-y-2">
                    <div class="font-mono text-xs text-slate-400">Instant @handle Eligibility Check</div>
                    <div class="font-mono text-base font-bold text-white">${userDisplayHandle}</div>
                    <div class="text-xs text-[#00F0FF]">Verified Core Identity · Eligible for ${contest.category}</div>
                  </div>
                  <button
                    type="button"
                    id="enter-live-arena-btn"
                    class="w-full rounded-xl bg-[#00F0FF] px-5 py-3 text-sm font-bold text-[#060913] cursor-pointer"
                  >
                    Accept Contract &amp; Launch 3-Column Arena →
                  </button>
                </div>
              </div>
            `
                : arenaViewMode === 'arena'
                ? `
              <div class="space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#050811] px-4 py-2.5 text-xs">
                  <div class="flex items-center gap-2 font-mono">
                    <span class="text-slate-400">Shuffled for:</span>
                    <button
                      type="button"
                      data-shuffle-handle="@euler_2026"
                      class="rounded px-2 py-1 cursor-pointer ${
                        arenaHandle === '@euler_2026' ? 'bg-[#00F0FF]/20 text-[#00F0FF]' : 'text-slate-400 hover:text-white'
                      }"
                    >@euler_2026</button>
                    <button
                      type="button"
                      data-shuffle-handle="@gauss_bd"
                      class="rounded px-2 py-1 cursor-pointer ${
                        arenaHandle === '@gauss_bd' ? 'bg-[#00F0FF]/20 text-[#00F0FF]' : 'text-slate-400 hover:text-white'
                      }"
                    >@gauss_bd</button>
                  </div>
                  <div class="flex items-center gap-3 font-mono">
                    <span class="text-slate-400">2-Min Upload Grace Demo:</span>
                    <span id="grace-clock-readout" class="font-bold tabular-nums ${
                      graceRunning ? 'text-[#F59E0B]' : 'text-white'
                    }">02:${String(graceSeconds % 60).padStart(2, '0')} (${graceSeconds}s)</span>
                    <button
                      type="button"
                      id="toggle-grace-demo"
                      class="rounded border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-2.5 py-1 text-[#F59E0B] cursor-pointer"
                    >
                      ${graceRunning ? 'Pause Grace' : 'Simulate 2m Grace'}
                    </button>
                  </div>
                </div>

                <!-- 3-Column Toph-Style Arena -->
                <div class="grid grid-cols-1 gap-4 lg:grid-cols-12">
                  <!-- Left Column -->
                  <div class="lg:col-span-3 rounded-xl border border-slate-800 bg-[#050811] p-4 space-y-4">
                    <div class="border-b border-slate-800 pb-3">
                      <div class="font-mono text-[11px] text-slate-400">Main Arena Clock</div>
                      <div class="font-mono text-2xl font-bold text-[#00F0FF] tabular-nums">01:42:18</div>
                    </div>

                    <div class="flex gap-1 border-b border-slate-800 pb-2 font-mono text-[11px]">
                      ${['problems', 'clarifications', 'standings']
                        .map(
                          (t) => `
                        <button
                          type="button"
                          data-left-tab="${t}"
                          class="px-2 py-1 rounded capitalize cursor-pointer ${
                            arenaLeftTab === t ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                          }"
                        >${t}</button>
                      `
                        )
                        .join('')}
                    </div>

                    ${
                      arenaLeftTab === 'problems'
                        ? `
                      <div class="space-y-2">
                        ${problemSet
                          .map(
                            (prob, idx) => `
                          <button
                            type="button"
                            data-arena-prob="${idx}"
                            class="w-full text-left rounded-lg border p-2.5 text-xs cursor-pointer ${
                              idx === arenaProblemIdx
                                ? 'border-[#00F0FF]/60 bg-[#00F0FF]/10 text-white'
                                : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                            }"
                          >
                            <div class="flex justify-between font-mono text-[11px]">
                              <span class="font-bold text-[#00F0FF]">${prob.slot} · ${prob.pts}pt</span>
                              <span class="text-slate-500">${prob.hiddenCode}</span>
                            </div>
                            <div class="mt-1 font-medium">${prob.domain}</div>
                          </button>
                        `
                          )
                          .join('')}
                      </div>
                    `
                        : arenaLeftTab === 'clarifications'
                        ? `<div class="text-xs text-slate-300 space-y-2">
                            <div class="rounded border border-slate-800 p-2.5"><span class="font-mono text-[#00F0FF]">Q:</span> Are negative integers excluded in P1? <br/><span class="text-slate-400">A: Yes, x ∈ Z⁺ strictly.</span></div>
                          </div>`
                        : `<div class="text-xs font-mono space-y-1.5 text-slate-300">
                            <div class="flex justify-between"><span>1. @tasnim_nt</span><span class="text-[#00F0FF]">450</span></div>
                            <div class="flex justify-between"><span>2. @habib_geo</span><span class="text-[#00F0FF]">350</span></div>
                            <div class="flex justify-between"><span>3. ${arenaHandle}</span><span class="text-slate-400">150</span></div>
                          </div>`
                    }
                  </div>

                  <!-- Center Column: KaTeX Problem & Submission Engine -->
                  <div class="lg:col-span-6 rounded-xl border border-slate-800 bg-[#050811] p-5 space-y-4">
                    <div class="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-xs">
                      <span class="text-white font-bold">${currentProblem.slot} · ${currentProblem.domain}</span>
                      <span class="text-slate-400">Code: ${currentProblem.hiddenCode} · Attempts: ${arenaAttempts}/3</span>
                    </div>

                    <div id="arena-katex-box" class="rounded-lg border border-slate-800/80 bg-slate-950/80 p-4 text-center"></div>

                    <form id="arena-submit-form" class="space-y-3">
                      <div class="flex flex-col gap-2 sm:flex-row">
                        <input
                          id="arena-answer-input"
                          type="text"
                          placeholder="Integer answer (e.g. ${currentProblem.expected})"
                          class="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 font-mono text-sm text-white focus:border-[#00F0FF] focus:outline-none"
                        />
                        <button
                          type="submit"
                          class="rounded-lg bg-[#00F0FF] px-4 py-2 text-xs font-bold text-[#060913] cursor-pointer whitespace-nowrap"
                        >
                          Submit Answer
                        </button>
                      </div>
                      <div class="flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>Penalty: +10m per wrong attempt</span>
                        <span class="text-[#F59E0B]">Proof upload unlocks during final 2m grace</span>
                      </div>
                    </form>
                    ${
                      arenaSubmitMsg
                        ? `<div class="rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 p-3 font-mono text-xs text-[#00F0FF]">${arenaSubmitMsg}</div>`
                        : ''
                    }
                  </div>

                  <!-- Right Column: Live Announcements -->
                  <div class="lg:col-span-3 rounded-xl border border-slate-800 bg-[#050811] p-4 space-y-3">
                    <div class="font-mono text-xs font-semibold text-[#8B5CF6] border-b border-slate-800 pb-2">
                      Live Announcements
                    </div>
                    <div class="space-y-2.5 text-xs text-slate-300">
                      <div class="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5">
                        <div class="font-mono text-[11px] text-[#00F0FF]">14:15 GMT+0600</div>
                        <div class="mt-1">Upload Grace window (120s) armed automatically at T-00:00.</div>
                      </div>
                      <div class="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5">
                        <div class="font-mono text-[11px] text-slate-400">14:00 GMT+0600</div>
                        <div class="mt-1">Problem codes masked and shuffled per @handle.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            `
                : `
              <!-- 3. Community Hacking & 2-Tier Appeals Flow -->
              <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div class="lg:col-span-7 rounded-xl border border-slate-800 bg-[#050811] p-5 space-y-4">
                  <div class="flex items-center justify-between font-mono text-xs">
                    <span class="text-[#8B5CF6] font-semibold">Post-Contest Peer Hacking Room</span>
                    <span class="text-slate-400">Submission #SUB-892 · @sample_solver</span>
                  </div>
                  <div class="rounded-lg border border-slate-800 bg-slate-950/80 p-4 text-xs leading-relaxed text-slate-300 space-y-2">
                    <div class="font-mono text-slate-400">Submitted Proof Excerpt (Problem P2):</div>
                    <p>"Since 6 divides ab, we immediately conclude 6 divides a without checking gcd(6, b) = 1..."</p>
                  </div>
                  <div class="flex flex-wrap gap-3">
                    <button
                      type="button"
                      data-hack-action="flagged"
                      class="rounded-lg border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-4 py-2 font-mono text-xs font-semibold text-[#F59E0B] cursor-pointer"
                    >
                      1. Flag Flawed Proof (Hack)
                    </button>
                    <button
                      type="button"
                      data-hack-action="appealed"
                      class="rounded-lg border border-[#8B5CF6]/50 bg-[#8B5CF6]/10 px-4 py-2 font-mono text-xs font-semibold text-[#8B5CF6] cursor-pointer"
                    >
                      2. File Tier-1 Appeal
                    </button>
                    <button
                      type="button"
                      data-hack-action="escalated"
                      class="rounded-lg border border-[#00F0FF]/50 bg-[#00F0FF]/10 px-4 py-2 font-mono text-xs font-semibold text-[#00F0FF] cursor-pointer"
                    >
                      3. Escalate (Re-Appeal)
                    </button>
                  </div>
                </div>

                <div class="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-950/80 p-5 space-y-3">
                  <div class="font-mono text-xs text-slate-400">2-Tier Appeal Resolution Ledger</div>
                  <div class="font-display text-lg font-bold text-white">
                    Current State: <span class="text-[#00F0FF] capitalize">${hackStatus}</span>
                  </div>
                  <p class="text-xs leading-relaxed text-slate-300">
                    ${
                      hackStatus === 'open'
                        ? 'Select "Flag Flawed Proof" to test community peer-hacking and watch the 2-tier appeal state machine advance.'
                        : hackStatus === 'flagged'
                        ? 'Proof flagged with counterexample. Solver has 12 hours to submit a Tier-1 Appeal defending their lemma.'
                        : hackStatus === 'appealed'
                        ? 'Tier-1 Appeal queued for Test & Audit Team review. If contested, solver may trigger a final Escalation.'
                        : 'Escalated (Re-Appeal) routed to Prime Sovereign panel for binding final Championship ELO verdict.'
                    }
                  </p>
                </div>
              </div>
            `
            }
          </div>
        </div>
      </div>
    `;

    // KaTeX render inside Arena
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

    const enterBtn = stage.querySelector('#enter-live-arena-btn');
    if (enterBtn) {
      enterBtn.addEventListener('click', () => {
        arenaViewMode = 'arena';
        render();
      });
    }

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

    const arenaForm = stage.querySelector('#arena-submit-form');
    if (arenaForm) {
      arenaForm.addEventListener('submit', (e) => {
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
    }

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
  // PORTAL #07 · PUBLIC STANDINGS (standings.arithmoedge.com — Dec 16)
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
        <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div class="space-y-1.5">
            <div class="font-mono text-xs text-[#8B5CF6]">Portal #07 · standings.arithmoedge.com · Launches Dec 16, 2026</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">100% Public No-Login Championship Standings</h2>
            <p class="max-w-2xl text-sm text-slate-300">
              Dedicated strictly to <strong class="text-white">Championship ELO</strong> (begins at <span class="font-mono text-[#00F0FF]">0</span>,
              computed dynamically against a <span class="font-mono text-[#8B5CF6]">500</span> backend system expectation seed, and finalized only when
              <span class="font-mono text-white">All Papers Passed</span>).
            </p>
          </div>
          <div class="rounded-xl border border-slate-800 bg-[#050811] px-4 py-3 font-mono text-xs space-y-1">
            <div class="text-slate-400">System Expectation Seed</div>
            <div class="text-lg font-bold text-[#8B5CF6] tabular-nums">500 Baseline</div>
          </div>
        </div>

        <!-- Smart Filters -->
        <div class="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div class="md:col-span-3">
            <label for="st-cat-filter" class="block font-mono text-[11px] text-slate-400 mb-1">Category</label>
            <select id="st-cat-filter" class="w-full rounded-lg border border-slate-700 bg-[#050811] px-3 py-2 text-xs text-white focus:border-[#00F0FF] focus:outline-none">
              ${['All', 'Higher Secondary', 'Secondary', 'Junior']
                .map((c) => `<option value="${c}" ${filterCategory === c ? 'selected' : ''}>${c}</option>`)
                .join('')}
            </select>
          </div>
          <div class="md:col-span-4">
            <label for="st-inst-filter" class="block font-mono text-[11px] text-slate-400 mb-1">Institution</label>
            <select id="st-inst-filter" class="w-full rounded-lg border border-slate-700 bg-[#050811] px-3 py-2 text-xs text-white focus:border-[#00F0FF] focus:outline-none">
              ${['All', 'Notre Dame College', 'Dhaka Residential', 'Rajuk Uttara', 'Viqarunnisa Noon']
                .map((i) => `<option value="${i}" ${filterInstitution === i ? 'selected' : ''}>${i}</option>`)
                .join('')}
            </select>
          </div>
          <div class="md:col-span-3">
            <label for="st-query-filter" class="block font-mono text-[11px] text-slate-400 mb-1">Search @handle</label>
            <input
              id="st-query-filter"
              type="text"
              value="${filterQuery}"
              placeholder="@handle..."
              class="w-full rounded-lg border border-slate-700 bg-[#050811] px-3 py-2 font-mono text-xs text-white placeholder-slate-500 focus:border-[#00F0FF] focus:outline-none"
            />
          </div>
          <div class="md:col-span-2 flex items-end">
            <button
              type="button"
              id="st-friends-toggle"
              class="w-full rounded-lg border px-3 py-2 font-mono text-xs font-semibold cursor-pointer ${
                filterFriendsOnly
                  ? 'border-[#00F0FF] bg-[#00F0FF]/15 text-[#00F0FF]'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
              }"
            >
              ${filterFriendsOnly ? 'Friends: ON' : 'Friends Only'}
            </button>
          </div>
        </div>

        <!-- Standings Table -->
        <div class="overflow-x-auto rounded-xl border border-slate-800 bg-[#050811]/90">
          <table class="w-full text-left text-xs">
            <thead class="border-b border-slate-800 bg-slate-950/90 font-mono text-slate-400">
              <tr>
                <th class="px-4 py-3">Rank</th>
                <th class="px-4 py-3">@handle</th>
                <th class="px-4 py-3">Category</th>
                <th class="px-4 py-3">Institution</th>
                <th class="px-4 py-3">Paper Gate</th>
                <th class="px-4 py-3 text-right">Championship ELO</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/70">
              ${
                filtered.length === 0
                  ? `<tr><td colspan="6" class="px-4 py-8 text-center text-slate-400">No competitors match active filters.</td></tr>`
                  : filtered
                      .map(
                        (r) => `
                <tr class="hover:bg-slate-900/50">
                  <td class="px-4 py-3 font-mono font-bold text-slate-300 tabular-nums">#${r.rank}</td>
                  <td class="px-4 py-3 font-mono font-semibold text-white">
                    ${r.handle} ${r.friend ? '<span class="text-[#00F0FF] ml-1">· Friend</span>' : ''}
                  </td>
                  <td class="px-4 py-3 text-slate-300">${r.category}</td>
                  <td class="px-4 py-3 text-slate-400">${r.institution}</td>
                  <td class="px-4 py-3 font-mono ${
                    r.paperState === 'All Papers Passed' ? 'text-[#00F0FF]' : 'text-[#F59E0B]'
                  }">${r.paperState}</td>
                  <td class="px-4 py-3 text-right font-mono text-sm font-bold text-white tabular-nums">${r.elo}</td>
                </tr>
              `
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>
      </div>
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
  // PORTAL #10 · FORGE STUDIO (forge.arithmoedge.com — Dec 20 · V1.1)
  // ---------------------------------------------------------------------------
  function renderPortal10(stage) {
    const isHybrid = forgeAnswerModes.size >= 2;
    const resolvedType = isHybrid ? 'Hybrid Contest (Auto-Configured)' : `${Array.from(forgeAnswerModes)[0] || 'Integer'} Only`;

    stage.innerHTML = `
      <div class="space-y-8">
        <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
            <div class="space-y-1.5">
              <div class="font-mono text-xs text-[#F59E0B]">Portal #10 · forge.arithmoedge.com · Launches Dec 20, 2026 (V1.1)</div>
              <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Forge Studio — Authoring &amp; Ratification Engine</h2>
              <p class="max-w-2xl text-sm text-slate-300">
                Two authoring modes, automatic Hybrid contest detection, a 3-stage audit pipeline, and cryptographic conflict-of-interest locks.
              </p>
            </div>

            <div class="flex items-center gap-1 rounded-lg bg-[#050811] p-1 border border-slate-800">
              <button
                type="button"
                data-forge-mode="default"
                class="rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                  forgeMode === 'default' ? 'bg-[#F59E0B] text-[#060913]' : 'text-slate-300 hover:text-white'
                }"
              >
                Default 4-Segment Round
              </button>
              <button
                type="button"
                data-forge-mode="custom"
                class="rounded-md px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                  forgeMode === 'custom' ? 'bg-[#F59E0B] text-[#060913]' : 'text-slate-300 hover:text-white'
                }"
              >
                Custom Contest Builder
              </button>
            </div>
          </div>

          <!-- Interactive Authoring Workspace -->
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="lg:col-span-7 rounded-xl border border-slate-800 bg-[#050811] p-5 space-y-4">
              ${
                forgeMode === 'default'
                  ? `
                <div class="font-mono text-xs text-[#F59E0B]">Preset Template · Standard Championship Round</div>
                <h3 class="font-display text-lg font-bold text-white">Default 4-Segment Olympiad Format</h3>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 font-mono text-xs">
                  <div class="rounded-lg border border-slate-800 bg-slate-950 p-3">Segment 1 · Warm-Up (Integer)</div>
                  <div class="rounded-lg border border-slate-800 bg-slate-950 p-3">Segment 2 · Core Sprint (Integer)</div>
                  <div class="rounded-lg border border-slate-800 bg-slate-950 p-3">Segment 3 · Formal Proof (Upload)</div>
                  <div class="rounded-lg border border-slate-800 bg-slate-950 p-3">Segment 4 · Tie-Breaker Challenge</div>
                </div>
              `
                  : `
                <div class="flex items-center justify-between">
                  <div class="font-mono text-xs text-[#F59E0B]">Custom Contest Builder</div>
                  <div class="font-mono text-xs font-semibold ${isHybrid ? 'text-[#00F0FF]' : 'text-slate-300'}">
                    Format: ${resolvedType}
                  </div>
                </div>

                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                  <div class="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-1">
                    <div class="text-slate-400 font-mono">Max Submissions / Problem</div>
                    <div class="flex items-center gap-2 pt-1">
                      ${[1, 3, 5]
                        .map(
                          (n) => `
                        <button
                          type="button"
                          data-forge-subs="${n}"
                          class="rounded px-2.5 py-1 font-mono cursor-pointer ${
                            forgeMaxSubs === n ? 'bg-[#00F0FF] text-[#060913] font-bold' : 'bg-slate-900 text-slate-300'
                          }"
                        >${n}</button>
                      `
                        )
                        .join('')}
                    </div>
                  </div>
                  <div class="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-1">
                    <div class="text-slate-400 font-mono">Post-Contest Hacking Timer</div>
                    <button
                      type="button"
                      id="forge-hack-toggle"
                      class="mt-1 rounded px-3 py-1 font-mono font-semibold cursor-pointer ${
                        forgeHackingEnabled ? 'bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/50' : 'bg-slate-900 text-slate-400 border border-slate-700'
                      }"
                    >
                      ${forgeHackingEnabled ? 'Enabled (12h Window)' : 'Disabled'}
                    </button>
                  </div>
                </div>

                <div class="space-y-2">
                  <div class="font-mono text-xs text-slate-400">
                    Multi-Select Answer Modes (Selecting 2+ auto-configures <span class="text-[#00F0FF]">Hybrid</span>):
                  </div>
                  <div class="flex flex-wrap gap-2">
                    ${['Integer', 'Proof Upload', 'MCQ']
                      .map((mode) => {
                        const on = forgeAnswerModes.has(mode);
                        return `
                        <button
                          type="button"
                          data-answer-mode="${mode}"
                          class="rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold cursor-pointer ${
                            on
                              ? 'border-[#00F0FF] bg-[#00F0FF]/15 text-[#00F0FF]'
                              : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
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

            <!-- 3-Stage Approval Pipeline + COI Locks -->
            <div class="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-950/80 p-5 space-y-4">
              <div class="font-mono text-xs font-semibold text-white">3-Stage Approval Pipeline</div>
              <div class="space-y-2">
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
                      class="w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                        active ? 'border-[#F59E0B]/60 bg-[#F59E0B]/10' : 'border-slate-800 bg-[#050811] hover:border-slate-700'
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

              <div class="rounded-lg border border-slate-800 bg-[#050811] p-3.5 text-xs text-slate-300">
                <span class="font-mono font-semibold text-[#00F0FF] block mb-1">Conflict-of-Interest Lock Enforced</span>
                Any <span class="font-mono text-white">@handle</span> recorded in Authoring or Test &amp; Audit inspection logs is automatically blocked from registering or scoring in that contest.
              </div>
            </div>
          </div>
        </div>
      </div>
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

    const hackToggle = stage.querySelector('#forge-hack-toggle');
    if (hackToggle) {
      hackToggle.addEventListener('click', () => {
        forgeHackingEnabled = !forgeHackingEnabled;
        render();
      });
    }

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

  page._cleanup = () => {
    clearGraceTimer();
    cleanupIntervals.forEach((id) => window.clearInterval(id));
  };

  return page;
}
