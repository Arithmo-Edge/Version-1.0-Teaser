/**
 * Page 3: BdMO Warm-Up Championship (JS-Driven)
 * Enriched with Division Syllabus & Problem Style Guides inside the 4 contest cards,
 * concrete 6-contest numerical Championship ELO progression, and Pre-Contest Checklist & Contract Box.
 */

import { store } from '../store.js';
import { renderMathInto } from '../katexHelper.js';
import { navigateTo } from '../router.js';

const WARMUP_CONTESTS = [
  {
    id: 'bdmo-primary',
    code: 'Contest 01',
    date: 'Dec 21, 2026',
    time: 'Day 1 · Standalone Contest',
    title: 'BdMO Warm-Up Contest : Primary Category',
    grades: 'Grades 3–5',
    duration: '60 Mins',
    problems: '8 Problems',
    format: '100% Auto-Graded Numeric Input',
    accent: 'cyan',
    detail:
      'Pure integer-answer speed & arithmetic precision round. Instant automated grading with zero manual paper wait.',
    syllabus: 'Parity, integer division tricks, perimeter & area counting, magic grids, pigeonhole basics.',
    rubric: '100% Auto-Graded Numeric Input only · Unsolved Time Penalty applies on wrong submissions.',
  },
  {
    id: 'bdmo-junior',
    code: 'Contest 02',
    date: 'Dec 21, 2026',
    time: 'Day 1 · Standalone Contest',
    title: 'BdMO Warm-Up Contest : Junior Category',
    grades: 'Grades 6–8',
    duration: '75 Mins',
    problems: '8 Problems',
    format: 'Dual-Mode: Direct Numeric 10 pts vs. Unlock MCQ 5 pts',
    accent: 'violet',
    detail:
      'Strategic risk-reward format. Solve directly for 10 points or permanently lock numeric entry to reveal 4 shuffled MCQ options for 5 points.',
    syllabus: 'Modular arithmetic, linear Diophantine equations, triangle angle chasing, basic bijections.',
    rubric: '10 pts direct numeric or 5 pts unlocked MCQ · Permanent mode lock upon MCQ reveal.',
  },
  {
    id: 'bdmo-secondary',
    code: 'Contest 03',
    date: 'Dec 22, 2026',
    time: 'Day 2 · Standalone Contest',
    title: 'BdMO Warm-Up Contest : Secondary Category',
    grades: 'Grades 9–10',
    duration: '100 Mins',
    problems: '6 Problems',
    format: 'Hybrid Checkpoints + Handwritten Proof Photo Upload + 2-Min Grace Window',
    accent: 'amber',
    detail:
      'Hybrid Checkpoints (5 pts numeric / 3 pts MCQ) paired with handwritten proof sheets bearing your @handle written on paper and a chess-style 2-Minute Upload Grace window.',
    syllabus: 'Fermat/Euler congruences, Vieta jumping intro, cyclic quadrilaterals, recurrences & invariants.',
    rubric: 'Hybrid Checkpoints (5 pts numeric / 3 pts MCQ) + Handwritten @handle Proof Upload + 2-Min Grace.',
  },
  {
    id: 'bdmo-hs',
    code: 'Contest 04',
    date: 'Dec 22, 2026',
    time: 'Day 2 · Standalone Contest',
    title: 'BdMO Warm-Up Contest : Higher Secondary Category',
    grades: 'Grades 11–12',
    duration: '120 Mins',
    problems: '6 Problems',
    format: 'Hybrid Checkpoints + Handwritten Proof Photo Upload + 2-Min Grace Window',
    accent: 'cyan',
    detail:
      'National-caliber Hybrid Checkpoints (5 pts numeric / 3 pts MCQ) + handwritten proof photo upload with Community Hacking, 2-Tier Appeals, and Championship ELO seeding after All Papers Passed.',
    syllabus: 'Lifting the Exponent (LTE), functional equations, radical axis & inversion, generating functions.',
    rubric: 'Hybrid Checkpoints (5/3 pts) + Handwritten Proof Upload + 2-Min Grace + All Papers Passed gate.',
  },
];

const ELO_PROGRESSION_STEPS = [
  { round: 'Pre-Round', visible: '0', seed: '500', note: 'Displays 0 visibly while backend anchors System Expectation at 500.' },
  { round: 'Contest #1 (Example)', visible: '118', seed: '500', note: 'Illustrative settlement after All Papers Passed against the 500 backend seed.' },
  { round: 'Contest #2 (Example)', visible: '245', seed: '500', note: 'Illustrative calibration step after second verified round.' },
  { round: 'Contest #3 (Example)', visible: '362', seed: '500', note: 'Backend expectation dynamically refines as match history builds.' },
  { round: 'Contest #4 (Example)', visible: '448', seed: '500', note: 'Rating converges smoothly toward true competitive performance.' },
  { round: 'Contest #6 (Example)', visible: '564', seed: 'Calibrated', note: '5–6 contest calibration window completes; rating stabilizes.' },
];

const JUNIOR_SAMPLE = {
  codeHidden: '[CODE: P4A HIDDEN]',
  latex: '\\text{Find the smallest } n \\in \\mathbb{Z}^+ \\text{ such that } 18n \\text{ is a perfect cube.}',
  expected: '12',
  options: [
    { key: 'A', val: '6' },
    { key: 'B', val: '12' },
    { key: 'C', val: '18' },
    { key: 'D', val: '36' },
  ],
};

const HYBRID_SAMPLE = {
  codeHidden: '[CODE: 7B HIDDEN]',
  latex: '\\text{Let } f:\\mathbb{Z}\\to\\mathbb{Z} \\text{ satisfy } f(a+b) + f(a-b) = 2f(a) + 2b^2 \\text{ with } f(0)=1.',
  checkpoints: [
    {
      id: 'cp1',
      label: 'Checkpoint 1',
      prompt: 'Compute f(1) if f(2) = 5.',
      expected: '2',
      options: ['1', '2', '3', '4'],
    },
    {
      id: 'cp2',
      label: 'Checkpoint 2',
      prompt: 'Determine the exact value of f(5).',
      expected: '26',
      options: ['24', '25', '26', '28'],
    },
  ],
};

const ANTI_CHEAT_LAYERS = [
  {
    num: '01',
    title: 'Deterministic @handle Shuffling',
    body: 'Problem sequence and MCQ option permutations are seeded uniquely per @handle so no two nearby competitors share identical option keys.',
  },
  {
    num: '02',
    title: 'Hidden Problem Codes (P4A, 7B)',
    body: 'Internal archive & competition codes such as P4A or 7B stay concealed throughout live and virtual play, unlocking only in public Standings.',
  },
  {
    num: '03',
    title: 'Copy-Paste & Tab-Switch Telemetry',
    body: 'Arena editor logs clipboard paste attempts and focus-loss tab transitions, issuing instant in-arena warnings to preserve round integrity.',
  },
  {
    num: '04',
    title: 'Handwritten @handle Watermark',
    body: 'Every uploaded Secondary and Higher Secondary proof photo must display the solver’s @handle written clearly in ink at the top of the sheet.',
  },
  {
    num: '05',
    title: 'Community Hacking + 2-Tier Appeals',
    body: 'Post-contest peer hacking flags flawed proofs, backed by a Tier-1 Appeal and a binding Prime Sovereign Escalation (Re-Appeal) review.',
  },
];

export function renderWarmupPage() {
  const page = document.createElement('div');
  page.className = 'mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-16 sm:space-y-20';

  const registeredContests = new Set();
  let sandboxTab = 'junior';
  let juniorConfirmUnlock = false;
  let juniorMcqUnlocked = false;
  let juniorSelectedMcq = null;
  let juniorResult = null;

  const cpMcqUnlocked = { cp1: false, cp2: false };
  const cpSelectedMcq = { cp1: null, cp2: null };
  const cpResults = { cp1: null, cp2: null };
  let proofWatermarkChecked = true;
  let proofFileName = '';
  let graceSeconds = 120;
  let graceRunning = false;
  let graceTimerId = null;

  function stopGrace() {
    if (graceTimerId !== null) {
      window.clearInterval(graceTimerId);
      graceTimerId = null;
    }
    graceRunning = false;
  }

  function render() {
    stopGrace();
    const st = store.getState();
    const activeHandle = st.claimedHandle ? `@${st.claimedHandle}` : '@guest_olympian';

    page.innerHTML = `
      <!-- Header -->
      <section class="space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="font-mono text-xs font-medium text-[#F59E0B]">
              Inaugural Human-Authored Championship · December 21–22, 2026 (GMT+0600)
            </div>
            <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl ae-text-balance">
              Bangladesh Mathematical Olympiad (BdMO) Warm-Up Championship
            </h1>
          </div>
          <button
            type="button"
            id="warmup-back-home"
            class="ae-btn-secondary min-h-[44px] self-start rounded-xl px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
          >
            ← Back to Home
          </button>
        </div>
        <p class="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Four standalone national categories spanning two days on
          <span class="font-mono text-[#00F0FF]">contests.arithmoedge.com</span>.
          Register directly for your category below, review division syllabi, and test our dual-mode and hybrid checkpoint scoring engines.
        </p>
      </section>

      <!-- 1. 4 SEPARATE CONTEST CARDS (2-Column Spacious Grid + Division Syllabus & Style Guide) -->
      <section class="space-y-8">
        <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">01. Direct 1-Click Contest Schedule &amp; Syllabi</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">2 Days · 4 Standalone Contests</h2>
          </div>
          <div class="font-mono text-xs text-slate-400">
            Active Identity: <span class="text-white font-semibold">${activeHandle}</span>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          ${WARMUP_CONTESTS.map((c) => {
            const isRegistered = registeredContests.has(c.id);
            const accentText =
              c.accent === 'amber'
                ? 'text-[#F59E0B]'
                : c.accent === 'violet'
                ? 'text-[#8B5CF6]'
                : 'text-[#00F0FF]';

            return `
              <article class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div class="space-y-4">
                  <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span class="${accentText} font-semibold">${c.code} · ${c.date}</span>
                    <span class="text-slate-400">${c.time}</span>
                  </div>
                  <h3 class="font-display text-xl font-bold text-white">${c.title}</h3>
                  <div class="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
                    <span>${c.grades}</span>
                    <span aria-hidden="true">·</span>
                    <span>${c.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>${c.problems}</span>
                  </div>
                  <p class="text-sm leading-relaxed text-slate-300">${c.detail}</p>

                  <!-- Division Syllabus & Marking Guide -->
                  <div class="rounded-xl border border-white/10 bg-[#03050C]/80 p-4 space-y-2.5 text-xs">
                    <div>
                      <span class="font-mono font-semibold ${accentText}">Syllabus Focus:</span>
                      <span class="text-slate-300 ml-1">${c.syllabus}</span>
                    </div>
                    <div class="border-t border-white/10 pt-2">
                      <span class="font-mono font-semibold text-slate-200">Marking Rubric:</span>
                      <span class="text-slate-400 ml-1">${c.rubric}</span>
                    </div>
                  </div>
                </div>

                <div class="space-y-4 border-t border-white/10 pt-5">
                  <div class="font-mono text-xs text-slate-200">${c.format}</div>
                  <button
                    type="button"
                    data-register-contest="${c.id}"
                    class="min-h-[44px] w-full rounded-xl px-4 py-2.5 font-mono text-xs font-bold transition-all cursor-pointer ${
                      isRegistered
                        ? 'border border-[#00F0FF]/60 bg-cyan-400/15 text-[#00F0FF]'
                        : 'ae-btn-primary'
                    }"
                  >
                    ${
                      isRegistered
                        ? `✓ Registered as ${activeHandle} (Click to Cancel)`
                        : `1-Click Register · ${c.grades}`
                    }
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>

      <!-- 2. INTERACTIVE SCORING & RISK-REWARD SANDBOX -->
      <section class="space-y-8">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-medium text-[#8B5CF6]">02. Interactive Scoring &amp; Risk-Reward Sandbox</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Test Junior Dual-Mode &amp; Hybrid Proof Mechanics</h2>
          </div>

          <div class="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#03050C] p-1 self-start">
            <button
              type="button"
              data-sandbox-tab="junior"
              class="min-h-[38px] rounded-lg px-3.5 py-2 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                sandboxTab === 'junior' ? 'bg-[#8B5CF6] text-white' : 'text-slate-300 hover:text-white'
              }"
            >
              Junior Dual-Mode (10 vs 5 pts)
            </button>
            <button
              type="button"
              data-sandbox-tab="hybrid"
              class="min-h-[38px] rounded-lg px-3.5 py-2 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                sandboxTab === 'hybrid' ? 'bg-[#F59E0B] text-[#03050C]' : 'text-slate-300 hover:text-white'
              }"
            >
              Secondary / HS Hybrid + Proof
            </button>
          </div>
        </div>

        <div class="ae-glass ae-fade-up rounded-2xl p-6 sm:p-8">
          ${sandboxTab === 'junior' ? renderJuniorSandboxHtml() : renderHybridSandboxHtml(activeHandle)}
        </div>
      </section>

      <!-- 3. PENALTY, 5-LAYER ANTI-CHEAT & CHAMPIONSHIP ELO BREAKDOWN -->
      <section class="space-y-8">
        <div class="space-y-1.5">
          <div class="font-mono text-xs font-medium text-[#00F0FF]">03. Rules, Integrity &amp; Rating Mechanics</div>
          <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Penalty, Anti-Cheat &amp; Championship ELO</h2>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 space-y-3">
            <div class="font-mono text-xs font-semibold text-[#F59E0B]">Unsolved Time Penalty Rule</div>
            <h3 class="font-display text-xl font-bold text-white">Zero Negative Points · Tie-Break Time Penalty</h3>
            <p class="text-sm leading-relaxed text-slate-300">
              Points are awarded strictly for accuracy (<span class="font-mono text-white">0</span> for wrong answers,
              never negative scores). However, every incorrect submission adds a
              <span class="font-mono text-[#F59E0B]">Time Penalty</span> to break leaderboard ties —
              <strong class="text-white">even if the problem remains unsolved at the end of the round</strong>.
            </p>
          </div>

          <div class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 space-y-3">
            <div class="font-mono text-xs font-semibold text-[#00F0FF]">14th ELO Track · Championship ELO</div>
            <h3 class="font-display text-xl font-bold text-white">Starts at 0 · 500 System Expectation Seed</h3>
            <p class="text-sm leading-relaxed text-slate-300">
              Public <span class="font-mono text-[#00F0FF]">Championship ELO</span> starts visibly at
              <span class="font-mono text-white font-semibold">0</span> while the backend engine calculates dynamic
              <strong class="text-white">System Expectation</strong> using a <span class="font-mono text-[#8B5CF6]">500</span>
              seed across your first 5–6 contests. Official standings update only after
              <span class="font-mono text-[#00F0FF]">All Papers Passed</span>.
            </p>
          </div>
        </div>

        <!-- Concrete 6-Contest Numerical Progression Walkthrough -->
        <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <div class="font-mono text-xs text-[#8B5CF6]">Illustrative Trajectory · 500 Expectation Calibration</div>
              <h3 class="font-display text-xl font-bold text-white">How Championship ELO Calibrates Across Contests #1–#6</h3>
            </div>
            <span class="font-mono text-xs text-slate-400">Single Track (Not Split General/Expert)</span>
          </div>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
            ${ELO_PROGRESSION_STEPS.map(
              (step) => `
              <div class="rounded-xl border border-white/10 bg-[#03050C]/80 p-5 flex items-start justify-between gap-4">
                <div class="space-y-1">
                  <div class="font-mono text-xs font-bold text-[#00F0FF]">${step.round} · Backend Seed: ${step.seed}</div>
                  <p class="text-xs leading-relaxed text-slate-400">${step.note}</p>
                </div>
                <div class="text-right shrink-0">
                  <div class="font-mono text-[10px] text-slate-500">Displayed ELO</div>
                  <div class="font-mono text-2xl font-bold text-white tabular-nums">${step.visible}</div>
                </div>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- 5-Layer Anti-Cheat Contract (Max 2-Column Content Grid) -->
        <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <h3 class="font-display text-xl font-bold text-white">5-Layer Anti-Cheat Contract</h3>
            <span class="font-mono text-xs text-slate-400">Enforced Across All 4 BdMO Warm-Up Divisions</span>
          </div>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            ${ANTI_CHEAT_LAYERS.map(
              (layer, idx) => `
              <div class="${idx === ANTI_CHEAT_LAYERS.length - 1 ? 'md:col-span-2' : ''} rounded-2xl border border-white/10 bg-[#03050C]/80 p-6 space-y-2 ae-glass-hover">
                <div class="font-mono text-xs font-bold text-[#00F0FF]">Layer ${layer.num}</div>
                <div class="font-display text-base font-bold text-white">${layer.title}</div>
                <p class="text-sm leading-relaxed text-slate-400">${layer.body}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 4. COMPETITOR PRE-CONTEST CHECKLIST & INTEGRITY CONTRACT -->
      <section class="space-y-8">
        <div class="space-y-1.5">
          <div class="font-mono text-xs font-medium text-[#F59E0B]">04. Matchday Readiness &amp; Verified Standings</div>
          <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Competitor Pre-Contest Checklist &amp; Contract</h2>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-4">
            <div class="font-mono text-xs font-semibold text-[#00F0FF]">Pre-Round Preparation Checklist</div>
            <h3 class="font-display text-xl font-bold text-white">Before the Arena Clock Starts</h3>
            <ul class="space-y-3 text-sm text-slate-300">
              <li class="flex items-start gap-2.5">
                <span class="font-mono text-[#00F0FF] font-bold">1.</span>
                <span>Mint your permanent <span class="font-mono text-white">@handle</span> via Gmail verification on <span class="font-mono text-[#00F0FF]">arithmoedge.com</span> starting Dec 16, 2026, then log in to Portal #06 with <span class="font-mono text-white">@handle + Password</span>.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="font-mono text-[#00F0FF] font-bold">2.</span>
                <span>Prepare blank A4 sheets for Secondary/HS divisions with your <span class="font-mono text-white">@handle</span> written clearly in ink at the top of every sheet.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="font-mono text-[#00F0FF] font-bold">3.</span>
                <span>Keep your camera ready for the chess-style <strong class="text-white">2-Minute Upload Grace Window</strong> immediately following the main round timer.</span>
              </li>
            </ul>
          </div>

          <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-4">
            <div class="font-mono text-xs font-semibold text-[#8B5CF6]">Integrity Telemetry &amp; Standings Settlement</div>
            <h3 class="font-display text-xl font-bold text-white">Fair-Play Enforcement &amp; Official Ranks</h3>
            <ul class="space-y-3 text-sm text-slate-300">
              <li class="flex items-start gap-2.5">
                <span class="font-mono text-[#8B5CF6] font-bold">•</span>
                <span><strong class="text-white">Tab-Switch &amp; Copy-Paste Warnings:</strong> Leaving the arena tab or attempting clipboard pastes triggers real-time in-arena integrity warnings and telemetry logging.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="font-mono text-[#8B5CF6] font-bold">•</span>
                <span><strong class="text-white">Community Hacking &amp; 2-Tier Appeals:</strong> Flawed proofs flagged post-contest can be Appealed to any non-competing HQ member across all 5 tiers, and Re-Appealed (Escalated) to top arbiters.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="font-mono text-[#8B5CF6] font-bold">•</span>
                <span><strong class="text-white">All Papers Passed Gate:</strong> Official Championship ELO updates on Portal #07 Standings (<span class="font-mono text-white">standings.arithmoedge.com</span>) ONLY after <span class="font-mono text-[#00F0FF]">All Papers Passed</span>, where hidden codes (<span class="font-mono text-white">P4A</span>) are finally revealed.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    `;

    if (sandboxTab === 'junior') {
      renderMathInto(page.querySelector('#junior-math-box'), JUNIOR_SAMPLE.latex, true);
    } else {
      renderMathInto(page.querySelector('#hybrid-math-box'), HYBRID_SAMPLE.latex, true);
    }

    page.querySelector('#warmup-back-home').addEventListener('click', () => navigateTo('home'));

    page.querySelectorAll('[data-register-contest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-register-contest');
        if (registeredContests.has(cid)) {
          registeredContests.delete(cid);
        } else {
          registeredContests.add(cid);
        }
        render();
      });
    });

    page.querySelectorAll('[data-sandbox-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sandboxTab = btn.getAttribute('data-sandbox-tab');
        render();
      });
    });

    bindJuniorEvents();
    bindHybridEvents();
  }

  function renderJuniorSandboxHtml() {
    return `
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        <div class="space-y-4">
          <div class="flex items-center justify-between font-mono text-xs">
            <span class="text-[#8B5CF6] font-semibold">Junior Category · Dual-Mode Problem</span>
            <span class="text-slate-400">${JUNIOR_SAMPLE.codeHidden}</span>
          </div>
          <div id="junior-math-box" class="rounded-xl border border-white/10 bg-[#03050C] p-6 text-center"></div>
          <p class="text-xs leading-relaxed text-slate-400">
            Attempt the exact integer for full <span class="font-mono text-[#00F0FF]">10 points</span>, or unlock
            4 shuffled MCQ options to reduce risk for a maximum of <span class="font-mono text-[#F59E0B]">5 points</span>.
          </p>
        </div>

        <div class="rounded-2xl border border-white/10 bg-[#03050C]/90 p-6 space-y-5">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between font-mono text-xs">
              <span class="text-white font-semibold">Direct Numeric Input</span>
              <span class="text-[#00F0FF]">${juniorMcqUnlocked ? 'LOCKED (MCQ Mode Active)' : '10 Points Max'}</span>
            </div>
            <form id="junior-numeric-form" class="flex flex-col sm:flex-row gap-2.5">
              <input
                id="junior-numeric-input"
                type="text"
                ${juniorMcqUnlocked ? 'disabled' : ''}
                placeholder="${juniorMcqUnlocked ? 'Locked after MCQ unlock' : 'Enter integer (e.g. 12)'}"
                class="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-500 disabled:opacity-45 focus:border-[#00F0FF] focus:outline-none"
              />
              <button
                type="submit"
                ${juniorMcqUnlocked ? 'disabled' : ''}
                class="ae-btn-primary min-h-[44px] rounded-xl px-4 py-2.5 text-xs font-bold disabled:opacity-35 cursor-pointer whitespace-nowrap"
              >
                Submit (10 pts)
              </button>
            </form>
          </div>

          <div class="border-t border-white/10 pt-4 space-y-3">
            ${
              !juniorMcqUnlocked
                ? !juniorConfirmUnlock
                  ? `
                <button
                  type="button"
                  id="junior-unlock-btn"
                  class="min-h-[44px] w-full rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#F59E0B] hover:bg-[#F59E0B]/20 cursor-pointer"
                >
                  Unlock MCQ Options (Max 5 Points)
                </button>
              `
                  : `
                <div class="rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/10 p-4 space-y-3">
                  <div class="font-mono text-xs text-[#F59E0B]">
                    Confirm: Unlocking MCQ permanently locks the 10-point numeric box.
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <button type="button" id="junior-confirm-unlock" class="min-h-[40px] rounded-lg bg-[#F59E0B] px-3.5 py-1.5 font-mono text-xs font-bold text-[#03050C] cursor-pointer">
                      Confirm Unlock (5 pts max)
                    </button>
                    <button type="button" id="junior-cancel-unlock" class="min-h-[40px] rounded-lg border border-white/15 px-3.5 py-1.5 font-mono text-xs text-slate-300 cursor-pointer">
                      Cancel
                    </button>
                  </div>
                </div>
              `
                : `
              <div class="space-y-3">
                <div class="flex items-center justify-between font-mono text-xs">
                  <span class="text-[#8B5CF6] font-semibold">Shuffled MCQ Options (5 Points Max)</span>
                  <button type="button" id="junior-reset-btn" class="text-slate-400 hover:text-white cursor-pointer">Reset Demo</button>
                </div>
                <div class="grid grid-cols-2 gap-2.5">
                  ${JUNIOR_SAMPLE.options
                    .map(
                      (opt) => `
                    <button
                      type="button"
                      data-junior-mcq="${opt.val}"
                      class="min-h-[44px] rounded-xl border px-3.5 py-2 text-left font-mono text-xs cursor-pointer ${
                        juniorSelectedMcq === opt.val
                          ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-white'
                          : 'border-white/10 bg-slate-950 text-slate-300 hover:border-white/25'
                      }"
                    >
                      ${opt.key}) ${opt.val}
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `
            }
          </div>

          ${
            juniorResult
              ? `<div class="rounded-xl border ${
                  juniorResult.score > 0
                    ? 'border-cyan-400/45 bg-cyan-400/10 text-[#00F0FF]'
                    : 'border-[#F59E0B]/45 bg-[#F59E0B]/10 text-[#F59E0B]'
                } p-3.5 font-mono text-xs flex items-center justify-between gap-2">
                  <span>${juniorResult.msg}</span>
                  <button type="button" id="junior-reset-result" class="underline shrink-0 cursor-pointer">Reset</button>
                </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function renderHybridSandboxHtml(activeHandle) {
    return `
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        <div class="space-y-5">
          <div class="flex items-center justify-between font-mono text-xs">
            <span class="text-[#F59E0B] font-semibold">Secondary &amp; HS · Multi-Checkpoint Hybrid</span>
            <span class="text-slate-400">${HYBRID_SAMPLE.codeHidden}</span>
          </div>
          <div id="hybrid-math-box" class="rounded-xl border border-white/10 bg-[#03050C] p-5 text-center"></div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            ${HYBRID_SAMPLE.checkpoints
              .map((cp) => {
                const unlocked = cpMcqUnlocked[cp.id];
                const res = cpResults[cp.id];
                return `
                <div class="rounded-xl border border-white/10 bg-[#03050C] p-4 space-y-3">
                  <div class="flex items-center justify-between font-mono text-xs">
                    <span class="font-bold text-white">${cp.label}</span>
                    <span class="text-[#00F0FF]">${unlocked ? 'MCQ: 3 pts' : 'Numeric: 5 pts'}</span>
                  </div>
                  <p class="text-xs text-slate-300">${cp.prompt}</p>
                  ${
                    !unlocked
                      ? `
                    <form data-cp-form="${cp.id}" class="flex gap-1.5">
                      <input
                        type="text"
                        data-cp-input="${cp.id}"
                        placeholder="Ans (${cp.expected})"
                        class="min-h-[38px] w-full rounded-lg border border-white/15 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-white focus:border-[#00F0FF] focus:outline-none"
                      />
                      <button type="submit" class="min-h-[38px] rounded-lg bg-[#00F0FF] px-3 py-1.5 font-mono text-xs font-bold text-[#03050C] cursor-pointer">
                        5pt
                      </button>
                    </form>
                    <button
                      type="button"
                      data-cp-unlock="${cp.id}"
                      class="min-h-[36px] w-full rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 py-1.5 font-mono text-[11px] text-[#F59E0B] cursor-pointer"
                    >
                      Unlock MCQ (Max 3 pts)
                    </button>
                  `
                      : `
                    <div class="grid grid-cols-2 gap-1.5">
                      ${cp.options
                        .map(
                          (opt) => `
                        <button
                          type="button"
                          data-cp-mcq="${cp.id}:${opt}"
                          class="min-h-[36px] rounded-lg border px-2 py-1.5 font-mono text-xs cursor-pointer ${
                            cpSelectedMcq[cp.id] === opt
                              ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-white'
                              : 'border-white/10 bg-slate-950 text-slate-300'
                          }"
                        >${opt}</button>
                      `
                        )
                        .join('')}
                    </div>
                  `
                  }
                  ${
                    res
                      ? `<div class="font-mono text-[11px] ${res.ok ? 'text-[#00F0FF]' : 'text-[#F59E0B]'}">${res.text}</div>`
                      : ''
                  }
                </div>
              `;
              })
              .join('')}
          </div>
        </div>

        <div class="rounded-2xl border border-white/10 bg-[#03050C]/90 p-6 flex flex-col justify-between space-y-5">
          <div class="space-y-4">
            <div class="flex items-center justify-between font-mono text-xs">
              <span class="text-[#00F0FF] font-semibold">Handwritten Proof Upload</span>
              <span id="warmup-grace-readout" class="font-bold tabular-nums ${
                graceRunning ? 'text-[#F59E0B]' : 'text-slate-300'
              }">Grace: 02:${String(graceSeconds % 60).padStart(2, '0')}</span>
            </div>

            <div class="rounded-xl border border-dashed border-white/20 bg-slate-950/80 p-5 text-center space-y-3">
              <div class="font-mono text-xs text-slate-300">
                Required Watermark on Paper: <span class="text-[#00F0FF] font-bold">${activeHandle}</span>
              </div>
              <label class="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-slate-900 px-4 py-2 font-mono text-xs text-slate-200 hover:border-[#00F0FF] cursor-pointer">
                <input type="file" id="proof-file-input" accept="image/*" class="sr-only" />
                ${proofFileName ? `Selected: ${proofFileName}` : 'Simulate Select Proof Photo'}
              </label>
            </div>

            <label class="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
              <input type="checkbox" id="proof-watermark-check" ${proofWatermarkChecked ? 'checked' : ''} class="mt-0.5 accent-[#00F0FF]" />
              <span>I confirm my handwritten <span class="font-mono text-white">${activeHandle}</span> is visible in ink on every uploaded page.</span>
            </label>
          </div>

          <div class="space-y-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              id="warmup-grace-toggle"
              class="min-h-[44px] w-full rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#F59E0B] cursor-pointer"
            >
              ${graceRunning ? 'Pause 2-Minute Grace Countdown' : 'Start 2-Minute Upload Grace Countdown'}
            </button>
            <div class="font-mono text-[11px] text-slate-400 text-center">
              Main problem submissions lock at T-00:00; only proof image uploads stay active during the 120s grace.
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindJuniorEvents() {
    page.querySelector('#junior-numeric-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (juniorMcqUnlocked) return;
      const val = (page.querySelector('#junior-numeric-input')?.value || '').trim();
      if (!val) return;
      juniorResult =
        val === JUNIOR_SAMPLE.expected
          ? { score: 10, msg: 'Exact Numeric Accepted: +10 Points (0 Time Penalty)' }
          : { score: 0, msg: 'Wrong Answer: 0 Points + Time Penalty logged.' };
      render();
    });

    page.querySelector('#junior-unlock-btn')?.addEventListener('click', () => {
      juniorConfirmUnlock = true;
      render();
    });
    page.querySelector('#junior-cancel-unlock')?.addEventListener('click', () => {
      juniorConfirmUnlock = false;
      render();
    });
    page.querySelector('#junior-confirm-unlock')?.addEventListener('click', () => {
      juniorConfirmUnlock = false;
      juniorMcqUnlocked = true;
      juniorResult = null;
      render();
    });

    page.querySelectorAll('[data-junior-mcq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-junior-mcq');
        juniorSelectedMcq = chosen;
        juniorResult =
          chosen === JUNIOR_SAMPLE.expected
            ? { score: 5, msg: 'MCQ Accepted: +5 Points (Risk-Reduced Mode)' }
            : { score: 0, msg: 'Wrong MCQ Choice: 0 Points + Time Penalty logged.' };
        render();
      });
    });

    const resetFn = () => {
      juniorConfirmUnlock = false;
      juniorMcqUnlocked = false;
      juniorSelectedMcq = null;
      juniorResult = null;
      render();
    };
    page.querySelector('#junior-reset-btn')?.addEventListener('click', resetFn);
    page.querySelector('#junior-reset-result')?.addEventListener('click', resetFn);
  }

  function bindHybridEvents() {
    page.querySelectorAll('[data-cp-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const cpId = form.getAttribute('data-cp-form');
        const cp = HYBRID_SAMPLE.checkpoints.find((c) => c.id === cpId);
        const val = (form.querySelector(`[data-cp-input="${cpId}"]`)?.value || '').trim();
        if (!val || !cp) return;
        cpResults[cpId] =
          val === cp.expected
            ? { ok: true, text: 'Accepted: +5 pts (Direct Numeric)' }
            : { ok: false, text: 'Wrong Answer: 0 pts + Time Penalty' };
        render();
      });
    });

    page.querySelectorAll('[data-cp-unlock]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cpId = btn.getAttribute('data-cp-unlock');
        cpMcqUnlocked[cpId] = true;
        cpResults[cpId] = null;
        render();
      });
    });

    page.querySelectorAll('[data-cp-mcq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cpId, val] = btn.getAttribute('data-cp-mcq').split(':');
        const cp = HYBRID_SAMPLE.checkpoints.find((c) => c.id === cpId);
        cpSelectedMcq[cpId] = val;
        cpResults[cpId] =
          val === cp.expected
            ? { ok: true, text: 'Accepted: +3 pts (MCQ Mode)' }
            : { ok: false, text: 'Wrong MCQ: 0 pts + Time Penalty' };
        render();
      });
    });

    page.querySelector('#proof-file-input')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      proofFileName = f ? f.name : 'proof_sheet_01.jpg';
      render();
    });

    page.querySelector('#proof-watermark-check')?.addEventListener('change', (e) => {
      proofWatermarkChecked = Boolean(e.target.checked);
    });

    const graceBtn = page.querySelector('#warmup-grace-toggle');
    if (graceBtn) {
      graceBtn.addEventListener('click', () => {
        if (graceRunning) {
          stopGrace();
          render();
          return;
        }
        graceRunning = true;
        graceBtn.textContent = 'Pause 2-Minute Grace Countdown';
        graceTimerId = window.setInterval(() => {
          graceSeconds = graceSeconds <= 1 ? 120 : graceSeconds - 1;
          const readout = page.querySelector('#warmup-grace-readout');
          if (readout) {
            const m = String(Math.floor(graceSeconds / 60)).padStart(2, '0');
            const s = String(graceSeconds % 60).padStart(2, '0');
            readout.textContent = `Grace: ${m}:${s}`;
            readout.classList.add('text-[#F59E0B]');
            readout.classList.remove('text-slate-300');
          }
        }, 1000);
      });
    }
  }

  render();
  page._cleanup = () => stopGrace();
  return page;
}
