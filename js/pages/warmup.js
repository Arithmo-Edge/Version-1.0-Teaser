/**
 * Page 3: BdMO Warm-Up Championship (JS-Driven)
 * Route: #bdmo / #warmup
 * Features:
 * 1. 4 Separate Contest Cards (Dec 21 & 22, 2026) with 1-click registration
 * 2. Interactive Scoring & Risk-Reward Sandbox Widget (Junior Dual-Mode + Secondary/HS Hybrid Checkpoints & Proof Upload)
 * 3. Penalty, 5-Layer Anti-Cheat Contract & 14th ELO Track (Championship ELO) Breakdown
 */

import { store } from '../store.js';
import { renderMathInto } from '../katexHelper.js';
import { navigateTo } from '../router.js';

const WARMUP_CONTESTS = [
  {
    id: 'bdmo-primary',
    code: 'Contest 01',
    date: 'Dec 21, 2026',
    time: '15:00 – 16:00 GMT+0600',
    title: 'BdMO Warm-Up Contest : Primary Category',
    grades: 'Grades 3–5',
    duration: '60 Mins',
    problems: '8 Problems',
    format: '100% Auto-Graded Numeric Input',
    accent: 'cyan',
    detail:
      'Pure integer-answer speed & arithmetic precision round. Instant automated grading with zero manual paper wait.',
  },
  {
    id: 'bdmo-junior',
    code: 'Contest 02',
    date: 'Dec 21, 2026',
    time: '19:30 – 20:45 GMT+0600',
    title: 'BdMO Warm-Up Contest : Junior Category',
    grades: 'Grades 6–8',
    duration: '75 Mins',
    problems: '8 Problems',
    format: 'Dual-Mode: Direct Numeric 10 pts vs. Unlock MCQ 5 pts',
    accent: 'violet',
    detail:
      'Strategic risk-reward format. Solve directly for 10 points or permanently lock numeric entry to reveal 4 shuffled MCQ options for 5 points.',
  },
  {
    id: 'bdmo-secondary',
    code: 'Contest 03',
    date: 'Dec 22, 2026',
    time: '15:00 – 16:40 GMT+0600',
    title: 'BdMO Warm-Up Contest : Secondary Category',
    grades: 'Grades 9–10',
    duration: '100 Mins',
    problems: '6 Problems',
    format: 'Hybrid Checkpoints + Handwritten Proof Photo Upload + 2-Min Grace Window',
    accent: 'amber',
    detail:
      'Multi-checkpoint computational anchors paired with handwritten proof sheets bearing your @handle watermark and 2-minute post-round upload grace.',
  },
  {
    id: 'bdmo-hs',
    code: 'Contest 04',
    date: 'Dec 22, 2026',
    time: '19:30 – 21:30 GMT+0600',
    title: 'BdMO Warm-Up Contest : Higher Secondary Category',
    grades: 'Grades 11–12',
    duration: '120 Mins',
    problems: '6 Problems',
    format: 'Hybrid Checkpoints + Handwritten Proof Photo Upload + 2-Min Grace Window',
    accent: 'cyan',
    detail:
      'National-caliber proof & checkpoint marathon with Community Hacking, 2-Tier Appeals, and Championship ELO seeding after All Papers Passed.',
  },
];

const JUNIOR_SAMPLE = {
  codeHidden: '[CODE: 4ক HIDDEN]',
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
  codeHidden: '[CODE: 7খ HIDDEN]',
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
    title: 'Hidden Problem Codes (4ক, 7খ)',
    body: 'Internal archive & BdMO-style codes such as 4ক or 7খ stay concealed throughout live and virtual play, unlocking only in public Standings.',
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
  page.className = 'mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8 space-y-14';

  // Local interactive state
  const registeredContests = new Set();
  let sandboxTab = 'junior'; // 'junior' | 'hybrid'

  // Junior Demo state
  let juniorConfirmUnlock = false;
  let juniorMcqUnlocked = false;
  let juniorSelectedMcq = null;
  let juniorResult = null; // { score, penaltyAdded, msg }

  // Hybrid Demo state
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
      <!-- Page Header -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="font-mono text-xs font-medium text-[#F59E0B]">
              Inaugural Human-Authored Championship · December 21–22, 2026 (GMT+0600)
            </div>
            <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl ae-text-balance">
              Bangladesh Mathematical Olympiad (BdMO) Warm-Up Championship
            </h1>
          </div>
          <button
            type="button"
            id="warmup-back-home"
            class="rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] cursor-pointer whitespace-nowrap"
          >
            ← Back to Home
          </button>
        </div>
        <p class="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Four standalone national categories spanning two days on
          <span class="font-mono text-[#00F0FF]">contests.arithmoedge.com</span>.
          Register directly for your category below and test our dual-mode and hybrid checkpoint scoring engines.
        </p>
      </section>

      <!-- 1. 4 SEPARATE CONTEST CARDS (2 DAYS, 4 CONTESTS) -->
      <section class="space-y-5">
        <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div class="space-y-1">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">01. Direct 1-Click Contest Schedule</div>
            <h2 class="font-display text-2xl font-bold text-white">2 Days · 4 Standalone Contests</h2>
          </div>
          <div class="font-mono text-xs text-slate-400">
            Active Identity: <span class="text-white font-semibold">${activeHandle}</span>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
          ${WARMUP_CONTESTS.map((c) => {
            const isRegistered = registeredContests.has(c.id);
            const accentText =
              c.accent === 'amber'
                ? 'text-[#F59E0B]'
                : c.accent === 'violet'
                ? 'text-[#8B5CF6]'
                : 'text-[#00F0FF]';

            return `
              <article class="ae-glass rounded-2xl p-6 flex flex-col justify-between gap-5">
                <div class="space-y-3">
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
                  <p class="text-xs leading-relaxed text-slate-400">${c.detail}</p>
                </div>

                <div class="space-y-3 border-t border-slate-800/80 pt-4">
                  <div class="font-mono text-xs text-slate-200">${c.format}</div>
                  <button
                    type="button"
                    data-register-contest="${c.id}"
                    class="w-full rounded-xl px-4 py-2.5 font-mono text-xs font-bold transition-all cursor-pointer ${
                      isRegistered
                        ? 'border border-[#00F0FF]/60 bg-[#00F0FF]/15 text-[#00F0FF]'
                        : 'bg-[#00F0FF] text-[#060913] hover:opacity-90'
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

      <!-- 2. INTERACTIVE SCORING & RISK-REWARD SANDBOX WIDGET -->
      <section class="space-y-5">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div class="space-y-1">
            <div class="font-mono text-xs font-medium text-[#8B5CF6]">02. Interactive Scoring &amp; Risk-Reward Sandbox</div>
            <h2 class="font-display text-2xl font-bold text-white">Test Junior Dual-Mode &amp; Hybrid Proof Mechanics</h2>
          </div>

          <div class="flex items-center gap-1 rounded-xl border border-slate-800 bg-[#050811] p-1">
            <button
              type="button"
              data-sandbox-tab="junior"
              class="rounded-lg px-3.5 py-2 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                sandboxTab === 'junior' ? 'bg-[#8B5CF6] text-white' : 'text-slate-300 hover:text-white'
              }"
            >
              Junior Dual-Mode (10 vs 5 pts)
            </button>
            <button
              type="button"
              data-sandbox-tab="hybrid"
              class="rounded-lg px-3.5 py-2 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                sandboxTab === 'hybrid' ? 'bg-[#F59E0B] text-[#060913]' : 'text-slate-300 hover:text-white'
              }"
            >
              Secondary / HS Hybrid + Proof
            </button>
          </div>
        </div>

        <div class="ae-glass rounded-2xl p-6 sm:p-8">
          ${sandboxTab === 'junior' ? renderJuniorSandboxHtml() : renderHybridSandboxHtml(activeHandle)}
        </div>
      </section>

      <!-- 3. PENALTY, 5-LAYER ANTI-CHEAT & 14TH ELO TRACK BREAKDOWN -->
      <section class="space-y-6">
        <div class="space-y-1">
          <div class="font-mono text-xs font-medium text-[#00F0FF]">03. Rules, Integrity &amp; Rating Mechanics</div>
          <h2 class="font-display text-2xl font-bold text-white">Penalty, Anti-Cheat &amp; Championship ELO</h2>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Unsolved Time Penalty Rule -->
          <div class="lg:col-span-6 ae-glass rounded-2xl p-6 space-y-3">
            <div class="font-mono text-xs font-semibold text-[#F59E0B]">Unsolved Time Penalty Rule</div>
            <h3 class="font-display text-xl font-bold text-white">Zero Negative Points · Tie-Break Time Penalty</h3>
            <p class="text-sm leading-relaxed text-slate-300">
              Points are awarded strictly for accuracy (<span class="font-mono text-white">0</span> for wrong answers,
              never negative scores). However, every incorrect submission adds a
              <span class="font-mono text-[#F59E0B]">Time Penalty</span> to break leaderboard ties —
              <strong class="text-white">even if the problem remains unsolved at the end of the round</strong>.
            </p>
          </div>

          <!-- 14th ELO Track (Championship ELO) -->
          <div class="lg:col-span-6 ae-glass rounded-2xl p-6 space-y-3">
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

        <!-- 5-Layer Anti-Cheat Contract -->
        <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
            <h3 class="font-display text-xl font-bold text-white">5-Layer Anti-Cheat Contract</h3>
            <span class="font-mono text-xs text-slate-400">Enforced Across All 4 BdMO Warm-Up Divisions</span>
          </div>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            ${ANTI_CHEAT_LAYERS.map(
              (layer) => `
              <div class="rounded-xl border border-slate-800/90 bg-[#050811]/85 p-4 space-y-2">
                <div class="font-mono text-xs font-bold text-[#00F0FF]">Layer ${layer.num}</div>
                <div class="font-display text-sm font-bold text-white">${layer.title}</div>
                <p class="text-xs leading-relaxed text-slate-400">${layer.body}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>
    `;

    // Hydrate KaTeX inside active sandbox
    if (sandboxTab === 'junior') {
      renderMathInto(page.querySelector('#junior-math-box'), JUNIOR_SAMPLE.latex, true);
    } else {
      renderMathInto(page.querySelector('#hybrid-math-box'), HYBRID_SAMPLE.latex, true);
    }

    // Bind navigation
    page.querySelector('#warmup-back-home').addEventListener('click', () => navigateTo('home'));

    // Bind 1-click contest registration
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

    // Bind Sandbox Tabs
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
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="lg:col-span-6 space-y-4">
          <div class="flex items-center justify-between font-mono text-xs">
            <span class="text-[#8B5CF6] font-semibold">Junior Category · Dual-Mode Problem</span>
            <span class="text-slate-400">${JUNIOR_SAMPLE.codeHidden}</span>
          </div>
          <div id="junior-math-box" class="rounded-xl border border-slate-800 bg-[#050811] p-5 text-center"></div>
          <p class="text-xs leading-relaxed text-slate-400">
            Attempt the exact integer for full <span class="font-mono text-[#00F0FF]">10 points</span>, or unlock
            4 shuffled MCQ options to reduce risk for a maximum of <span class="font-mono text-[#F59E0B]">5 points</span>.
          </p>
        </div>

        <div class="lg:col-span-6 rounded-xl border border-slate-800 bg-[#050811]/90 p-5 space-y-4">
          <div class="space-y-2">
            <div class="flex items-center justify-between font-mono text-xs">
              <span class="text-white font-semibold">Direct Numeric Input</span>
              <span class="text-[#00F0FF]">${juniorMcqUnlocked ? 'LOCKED (MCQ Mode Active)' : '10 Points Max'}</span>
            </div>
            <form id="junior-numeric-form" class="flex gap-2">
              <input
                id="junior-numeric-input"
                type="text"
                ${juniorMcqUnlocked ? 'disabled' : ''}
                placeholder="${juniorMcqUnlocked ? 'Locked after MCQ unlock' : 'Enter integer (e.g. 12)'}"
                class="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-500 disabled:opacity-45 focus:border-[#00F0FF] focus:outline-none"
              />
              <button
                type="submit"
                ${juniorMcqUnlocked ? 'disabled' : ''}
                class="rounded-lg bg-[#00F0FF] px-4 py-2.5 text-xs font-bold text-[#060913] disabled:opacity-35 cursor-pointer whitespace-nowrap"
              >
                Submit (10 pts)
              </button>
            </form>
          </div>

          <div class="border-t border-slate-800 pt-4 space-y-3">
            ${
              !juniorMcqUnlocked
                ? !juniorConfirmUnlock
                  ? `
                <button
                  type="button"
                  id="junior-unlock-btn"
                  class="w-full rounded-lg border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#F59E0B] hover:bg-[#F59E0B]/20 cursor-pointer"
                >
                  Unlock MCQ Options (Max 5 Points)
                </button>
              `
                  : `
                <div class="rounded-lg border border-[#F59E0B]/50 bg-[#F59E0B]/10 p-3 space-y-2.5">
                  <div class="font-mono text-xs text-[#F59E0B]">
                    Confirm: Unlocking MCQ permanently locks the 10-point numeric box.
                  </div>
                  <div class="flex gap-2">
                    <button type="button" id="junior-confirm-unlock" class="rounded bg-[#F59E0B] px-3 py-1.5 font-mono text-xs font-bold text-[#060913] cursor-pointer">
                      Confirm Unlock (5 pts max)
                    </button>
                    <button type="button" id="junior-cancel-unlock" class="rounded border border-slate-700 px-3 py-1.5 font-mono text-xs text-slate-300 cursor-pointer">
                      Cancel
                    </button>
                  </div>
                </div>
              `
                : `
              <div class="space-y-2">
                <div class="flex items-center justify-between font-mono text-xs">
                  <span class="text-[#8B5CF6] font-semibold">Shuffled MCQ Options (5 Points Max)</span>
                  <button type="button" id="junior-reset-btn" class="text-slate-400 hover:text-white cursor-pointer">Reset Demo</button>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  ${JUNIOR_SAMPLE.options
                    .map(
                      (opt) => `
                    <button
                      type="button"
                      data-junior-mcq="${opt.val}"
                      class="rounded-lg border px-3 py-2 text-left font-mono text-xs cursor-pointer ${
                        juniorSelectedMcq === opt.val
                          ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-white'
                          : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-600'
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
              ? `<div class="rounded-lg border ${
                  juniorResult.score > 0
                    ? 'border-[#00F0FF]/45 bg-[#00F0FF]/10 text-[#00F0FF]'
                    : 'border-[#F59E0B]/45 bg-[#F59E0B]/10 text-[#F59E0B]'
                } p-3 font-mono text-xs flex items-center justify-between gap-2">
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
      <div class="space-y-6">
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Checkpoints -->
          <div class="lg:col-span-7 space-y-4">
            <div class="flex items-center justify-between font-mono text-xs">
              <span class="text-[#F59E0B] font-semibold">Secondary &amp; HS · Multi-Checkpoint Hybrid</span>
              <span class="text-slate-400">${HYBRID_SAMPLE.codeHidden}</span>
            </div>
            <div id="hybrid-math-box" class="rounded-xl border border-slate-800 bg-[#050811] p-5 text-center"></div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              ${HYBRID_SAMPLE.checkpoints
                .map((cp) => {
                  const unlocked = cpMcqUnlocked[cp.id];
                  const res = cpResults[cp.id];
                  return `
                  <div class="rounded-xl border border-slate-800 bg-[#050811] p-4 space-y-3">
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
                          class="w-full rounded border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-white focus:border-[#00F0FF] focus:outline-none"
                        />
                        <button type="submit" class="rounded bg-[#00F0FF] px-2.5 py-1.5 font-mono text-xs font-bold text-[#060913] cursor-pointer">
                          5pt
                        </button>
                      </form>
                      <button
                        type="button"
                        data-cp-unlock="${cp.id}"
                        class="w-full rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 py-1.5 font-mono text-[11px] text-[#F59E0B] cursor-pointer"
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
                            class="rounded border px-2 py-1.5 font-mono text-xs cursor-pointer ${
                              cpSelectedMcq[cp.id] === opt
                                ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-white'
                                : 'border-slate-800 bg-slate-950 text-slate-300'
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

          <!-- Handwritten Proof Photo Upload + 2-Min Grace Window -->
          <div class="lg:col-span-5 rounded-xl border border-slate-800 bg-[#050811]/90 p-5 flex flex-col justify-between space-y-4">
            <div class="space-y-3">
              <div class="flex items-center justify-between font-mono text-xs">
                <span class="text-[#00F0FF] font-semibold">Handwritten Proof Upload</span>
                <span id="warmup-grace-readout" class="font-bold tabular-nums ${
                  graceRunning ? 'text-[#F59E0B]' : 'text-slate-300'
                }">Grace: 02:${String(graceSeconds % 60).padStart(2, '0')}</span>
              </div>

              <div class="rounded-lg border border-dashed border-slate-700 bg-slate-950/80 p-4 text-center space-y-2">
                <div class="font-mono text-xs text-slate-300">
                  Required Watermark on Paper: <span class="text-[#00F0FF] font-bold">${activeHandle}</span>
                </div>
                <label class="inline-block rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-200 hover:border-[#00F0FF] cursor-pointer">
                  <input type="file" id="proof-file-input" accept="image/*" class="sr-only" />
                  ${proofFileName ? `Selected: ${proofFileName}` : 'Simulate Select Proof Photo'}
                </label>
              </div>

              <label class="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                <input type="checkbox" id="proof-watermark-check" ${proofWatermarkChecked ? 'checked' : ''} class="mt-0.5 accent-[#00F0FF]" />
                <span>I confirm my handwritten <span class="font-mono text-white">${activeHandle}</span> is visible in ink on every uploaded page.</span>
              </label>
            </div>

            <div class="space-y-2 border-t border-slate-800 pt-4">
              <button
                type="button"
                id="warmup-grace-toggle"
                class="w-full rounded-lg border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#F59E0B] cursor-pointer"
              >
                ${graceRunning ? 'Pause 2-Minute Grace Countdown' : 'Start 2-Minute Upload Grace Countdown'}
              </button>
              <div class="font-mono text-[11px] text-slate-400 text-center">
                Main problem submissions lock at T-00:00; only proof image uploads stay active during the 120s grace.
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindJuniorEvents() {
    const numForm = page.querySelector('#junior-numeric-form');
    if (numForm) {
      numForm.addEventListener('submit', (e) => {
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
    }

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
