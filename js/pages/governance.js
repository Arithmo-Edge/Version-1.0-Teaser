/**
 * Page 5: Founders, 5-Tier Governance & Integrity Shield (JS-Driven)
 * Route: #governance / #/governance
 * Sections:
 * 1. Co-Founders & Architectural Leadership Cards
 * 2. Interactive 5-Tier Headquarters (HQ) Merit Ladder Explorer
 * 3. 3-Stage Problem Approval Pipeline & Conflict-of-Interest Shield
 * 4. Community Hacking, 2-Tier Appeals & QPRT-4 Anti-Cheat Architecture
 */

import { navigateTo } from '../router.js';
import { store } from '../store.js';

const FOUNDERS = [
  {
    name: 'Rayaan Tasnim',
    handle: '@rayaantasnim',
    role: 'Co-Founder & Core System Architect',
    tier: 'Tier 5 · Prime Sovereign',
    accent: 'cyan',
    bio: 'Architect of the 14-Portal Federated Micro-Frontend Ecosystem, Arithmo-Core-SDK, QPRT-4 Integrity Stack, and Dynamic ELO Engines.',
    domains: ['14-Portal Federated Architecture', 'Arithmo-Core-SDK', 'QPRT-4 Integrity Stack', 'Dynamic ELO Engines'],
  },
  {
    name: 'Jalees Habib',
    handle: '@jaleeshabib',
    role: 'Co-Founder & Chief Mathematical Architect',
    tier: 'Tier 5 · Prime Sovereign',
    accent: 'violet',
    bio: 'Architect of the Olympiad Curriculum, Problem Calibration Standards, Dual-Mode & Hybrid Proof Rubrics, and Academic Rigor.',
    domains: ['Olympiad Curriculum', 'Problem Calibration Standards', 'Dual-Mode & Hybrid Rubrics', 'Academic Rigor'],
  },
];

const HQ_TIERS = [
  {
    tier: 1,
    name: 'Core Sentinel',
    elo: '100+ HQ ELO',
    accent: 'cyan',
    summary: 'Direct Forge Studio access to draft problems, test-solve, and review proof submissions.',
    permissions: [
      'Draft candidate problems in Forge Studio (#10)',
      'Participate in Test & Audit verification passes',
      'Review flagged proof submissions across non-competing rounds',
    ],
  },
  {
    tier: 2,
    name: 'Problem Architect',
    elo: '300+ HQ ELO',
    accent: 'cyan',
    summary: 'Leads problem curation, difficulty calibration, and editorial authoring.',
    permissions: [
      'Calibrate per-problem difficulty points and tie-break weights',
      'Author official post-contest KaTeX proof editorials',
      'Audit Dual-Mode MCQ distractors for mathematical validity',
    ],
  },
  {
    tier: 3,
    name: 'Round Coordinator',
    elo: '500+ HQ ELO',
    accent: 'violet',
    summary: 'Coordinates contest schedules, live clarifications, and round telemetry.',
    permissions: [
      'Publish live arena clarifications and time-window notices',
      'Oversee 2-Minute Upload Grace queues and scoreboard freezes',
      'Coordinate 4-Segment Official Calendar rounds and seasonal championships',
    ],
  },
  {
    tier: 4,
    name: 'Chief Arbiter',
    elo: '750+ HQ ELO',
    accent: 'amber',
    summary: 'Holds scoped invitation privileges to invite external guest setters and resolves escalated judging appeals.',
    permissions: [
      'Issue scoped guest-setter invites (isolated strictly to that contest; setters earn Contribution ELO)',
      'Adjudicate Tier-2 Re-Appeal (Escalation) disputes on contested hacks',
      'Verify All Papers Passed gates prior to Championship ELO settlement',
    ],
  },
  {
    tier: 5,
    name: 'Prime Sovereign',
    elo: '1000+ HQ ELO',
    accent: 'amber',
    summary: 'Co-Founders & top sovereign council holding final ratification authority before any contest goes live.',
    permissions: [
      'Execute Stage 3 Final Ratification in Forge Studio (#10)',
      'Enforce ecosystem-wide QPRT-4 security & COI locks',
      'Ratify decimal version releases (V1.0 → V3.0) and HQ inductions',
    ],
  },
];

const PIPELINE_STAGES = [
  {
    step: 1,
    title: 'Authoring Team Final Submit',
    actor: 'HQ Authors & Scoped Invited Setters',
    detail:
      'HQ members — or external setters granted scoped access restricted ONLY to that specific contest — draft problems, assign custom point weights, toggle multi-select answer modes (MCQ, Numeric, Proof auto-configuring Hybrid), set hacking duration, and click Final Submit.',
  },
  {
    step: 2,
    title: 'Test & Audit Team Verification',
    actor: 'Independent HQ Auditors',
    detail:
      'An independent verification squad test-solves every problem under blind conditions, checking LaTeX clarity, edge cases, checkpoint consistency, and difficulty calibration.',
  },
  {
    step: 3,
    title: 'Prime Sovereign Final Ratification',
    actor: 'Tier 5 Sovereign Council',
    detail:
      'One of the Prime Sovereigns performs the final cryptographic sign-off, locking the contest payload and scheduling it onto Portal #06.',
  },
];

const QPRT4_CONTROLS = [
  {
    title: 'Deterministic @handle Shuffling',
    detail: 'Problem order and MCQ option keys are hashed deterministically per @handle.',
  },
  {
    title: 'Hidden Problem Codes (4ক)',
    detail: 'Source codes remain masked throughout live & virtual play, revealing only in Standings.',
  },
  {
    title: '3-Competitor Quorum Seal',
    detail: 'Minimum 3-competitor quorum seal enforced before official ELO rating settlement.',
  },
  {
    title: 'Tab-Switch & Copy-Paste Lockdown',
    detail: 'Arena telemetry monitors focus loss and clipboard injection with live warnings.',
  },
  {
    title: 'Handwritten @handle Watermarks',
    detail: 'Physical proof sheets require the solver’s @handle written in ink on every page.',
  },
];

export function renderGovernancePage() {
  const page = document.createElement('div');
  page.className = 'mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8 space-y-16';

  let activeTier = 1;
  let activePipelineStage = 1;
  let coiStatus = 'clean'; // 'clean' | 'touched'
  let integrityTab = 'hacking'; // 'hacking' | 'appeals' | 'qprt4'

  function render() {
    const selectedTier = HQ_TIERS.find((t) => t.tier === activeTier) || HQ_TIERS[0];
    const selectedStage = PIPELINE_STAGES.find((s) => s.step === activePipelineStage) || PIPELINE_STAGES[0];
    const st = store.getState();
    const simHandle = st.claimedHandle ? `@${st.claimedHandle}` : '@sentinel_member';

    page.innerHTML = `
      <!-- Header -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">
              Olympiad Edge Charter · Meritocratic Governance &amp; QPRT-4 Shield
            </div>
            <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl ae-text-balance">
              Founders, 5-Tier Governance &amp; Integrity Shield
            </h1>
          </div>
          <button
            type="button"
            id="gov-back-home"
            class="rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] cursor-pointer whitespace-nowrap"
          >
            ← Back to Home
          </button>
        </div>
        <p class="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Arithmo-Edge is built on verifiable mathematical fairness: zero-leak authoring, strict conflict-of-interest
          isolation, meritocratic HQ progression, and deterministic QPRT-4 anti-cheat enforcement.
        </p>
      </section>

      <!-- 1. CO-FOUNDERS & ARCHITECTURAL LEADERSHIP CARDS -->
      <section class="space-y-5">
        <div class="space-y-1">
          <div class="font-mono text-xs font-medium text-[#00F0FF]">01. Ecosystem Leadership</div>
          <h2 class="font-display text-2xl font-bold text-white">Co-Founders &amp; Prime Sovereigns</h2>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
          ${FOUNDERS.map((f) => {
            const accentText = f.accent === 'violet' ? 'text-[#8B5CF6]' : 'text-[#00F0FF]';
            return `
              <article class="ae-glass rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div class="space-y-3">
                  <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span class="${accentText} font-semibold">${f.handle}</span>
                    <span class="text-[#F59E0B] font-semibold">${f.tier}</span>
                  </div>
                  <div>
                    <h3 class="font-display text-2xl font-bold text-white">${f.name}</h3>
                    <div class="mt-0.5 text-sm font-medium text-slate-300">${f.role}</div>
                  </div>
                  <p class="text-sm leading-relaxed text-slate-400">${f.bio}</p>
                </div>

                <div class="grid grid-cols-1 gap-2 border-t border-slate-800/80 pt-4 sm:grid-cols-2 font-mono text-xs text-slate-300">
                  ${f.domains
                    .map(
                      (d) => `
                    <div class="rounded-lg border border-slate-800/90 bg-[#050811]/85 px-3 py-2">
                      ${d}
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>

      <!-- 2. INTERACTIVE 5-TIER HQ MERIT LADDER EXPLORER -->
      <section class="space-y-6">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-medium text-[#8B5CF6]">02. Meritocratic Headquarters Progression</div>
            <h2 class="font-display text-2xl font-bold text-white">5-Tier HQ Merit Ladder Explorer</h2>
            <p class="max-w-2xl text-xs leading-relaxed text-slate-400">
              3-Gate Induction: Contributors qualify at <span class="font-mono text-[#00F0FF]">+200 Contribution ELO</span>
              and <span class="font-mono text-white">6 clean matches</span>, entering Tier 1 at
              <span class="font-mono text-[#F59E0B]">100 HQ ELO</span>.
            </p>
          </div>
          <div class="font-mono text-xs text-slate-300 border border-slate-800 rounded-xl bg-[#050811] px-4 py-2.5">
            Induction Gate: <span class="text-[#00F0FF]">+200 Contribution ELO</span> · <span class="text-white">6 Clean Matches</span> → <span class="text-[#F59E0B]">100 HQ ELO</span>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Tier Selector Column -->
          <div class="lg:col-span-5 space-y-2.5">
            ${HQ_TIERS.map((t) => {
              const active = t.tier === activeTier;
              const accentText =
                t.accent === 'amber'
                  ? 'text-[#F59E0B]'
                  : t.accent === 'violet'
                  ? 'text-[#8B5CF6]'
                  : 'text-[#00F0FF]';
              return `
                <button
                  type="button"
                  data-hq-tier="${t.tier}"
                  aria-pressed="${active ? 'true' : 'false'}"
                  class="w-full text-left ae-glass rounded-xl p-4 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    active ? 'border-[#00F0FF]/65 bg-slate-900/90' : 'hover:border-slate-600'
                  }"
                >
                  <div>
                    <div class="font-mono text-xs ${accentText} font-semibold">Tier 0${t.tier} · ${t.elo}</div>
                    <div class="mt-0.5 font-display text-base font-bold text-white">${t.name}</div>
                  </div>
                  <span class="font-mono text-xs ${active ? 'text-[#00F0FF]' : 'text-slate-500'}">
                    ${active ? 'Selected →' : 'Inspect'}
                  </span>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Active Tier Detail Panel -->
          <div class="lg:col-span-7 ae-glass rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div class="space-y-3">
              <div class="flex items-center justify-between font-mono text-xs">
                <span class="text-[#00F0FF] font-semibold">Tier 0${selectedTier.tier} Specification</span>
                <span class="text-[#F59E0B] font-bold">${selectedTier.elo}</span>
              </div>
              <h3 class="font-display text-2xl font-bold text-white">${selectedTier.name}</h3>
              <p class="text-sm leading-relaxed text-slate-300">${selectedTier.summary}</p>
            </div>

            <div class="space-y-3 border-t border-slate-800/80 pt-5">
              <div class="font-mono text-xs font-semibold text-slate-400">Authorized Responsibilities &amp; Privileges</div>
              <ul class="space-y-2.5 text-sm text-slate-200">
                ${selectedTier.permissions
                  .map(
                    (perm) => `
                  <li class="flex items-start gap-2.5">
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]"></span>
                    <span>${perm}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. 3-STAGE PROBLEM APPROVAL PIPELINE & CONFLICT-OF-INTEREST SHIELD -->
      <section class="space-y-6">
        <div class="space-y-1">
          <div class="font-mono text-xs font-medium text-[#F59E0B]">03. Zero-Leak Forge (#10) Workflow</div>
          <h2 class="font-display text-2xl font-bold text-white">3-Stage Approval Pipeline &amp; Conflict-of-Interest Shield</h2>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Pipeline Visualizer -->
          <div class="lg:col-span-7 ae-glass rounded-2xl p-6 space-y-5">
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              ${PIPELINE_STAGES.map((s) => {
                const active = s.step === activePipelineStage;
                return `
                  <button
                    type="button"
                    data-gov-stage="${s.step}"
                    class="text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                      active ? 'border-[#F59E0B]/70 bg-[#F59E0B]/10' : 'border-slate-800 bg-[#050811] hover:border-slate-600'
                    }"
                  >
                    <div class="font-mono text-[11px] font-bold ${active ? 'text-[#F59E0B]' : 'text-slate-400'}">
                      Stage 0${s.step}
                    </div>
                    <div class="mt-1 font-display text-sm font-bold text-white">${s.title}</div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="rounded-xl border border-slate-800 bg-[#050811]/90 p-5 space-y-2.5">
              <div class="font-mono text-xs text-[#00F0FF]">${selectedStage.actor}</div>
              <h3 class="font-display text-lg font-bold text-white">${selectedStage.title}</h3>
              <p class="text-sm leading-relaxed text-slate-300">${selectedStage.detail}</p>
            </div>
          </div>

          <!-- Strict Conflict-of-Interest Lock Simulator -->
          <div class="lg:col-span-5 ae-glass rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <div class="font-mono text-xs font-semibold text-[#00F0FF]">HQ Competitor Privilege &amp; COI Lock</div>
              <h3 class="font-display text-lg font-bold text-white">Interactive @handle Eligibility Check</h3>
              <p class="text-xs leading-relaxed text-slate-400">
                All HQ members — including Prime Sovereigns — may compete in rated rounds, EXCEPT any round where their
                <span class="font-mono text-white">@handle</span> authored, tested, audited, or viewed drafts.
              </p>
            </div>

            <div class="flex gap-2">
              <button
                type="button"
                data-coi-state="clean"
                class="flex-1 rounded-lg border px-3 py-2 font-mono text-xs font-semibold cursor-pointer ${
                  coiStatus === 'clean'
                    ? 'border-[#00F0FF] bg-[#00F0FF]/15 text-[#00F0FF]'
                    : 'border-slate-800 bg-[#050811] text-slate-400'
                }"
              >
                Uninvolved Round
              </button>
              <button
                type="button"
                data-coi-state="touched"
                class="flex-1 rounded-lg border px-3 py-2 font-mono text-xs font-semibold cursor-pointer ${
                  coiStatus === 'touched'
                    ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]'
                    : 'border-slate-800 bg-[#050811] text-slate-400'
                }"
              >
                Authored / Audited
              </button>
            </div>

            <div class="rounded-xl border ${
              coiStatus === 'clean' ? 'border-[#00F0FF]/45 bg-[#00F0FF]/10' : 'border-[#F59E0B]/45 bg-[#F59E0B]/10'
            } p-4 font-mono text-xs space-y-1">
              <div class="text-white font-bold">${simHandle}</div>
              <div class="${coiStatus === 'clean' ? 'text-[#00F0FF]' : 'text-[#F59E0B]'}">
                ${
                  coiStatus === 'clean'
                    ? 'ELIGIBLE: HQ Competitor Privilege Active — Rated Entry Permitted.'
                    : 'BLOCKED: Conflict-of-Interest Lock Triggered — Draft/Audit Access Detected.'
                }
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. COMMUNITY HACKING, 2-TIER APPEALS & QPRT-4 ANTI-CHEAT -->
      <section class="space-y-6">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div class="space-y-1">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">04. Post-Contest &amp; In-Arena Enforcement</div>
            <h2 class="font-display text-2xl font-bold text-white">Community Hacking, 2-Tier Appeals &amp; QPRT-4</h2>
          </div>

          <div class="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#050811] p-1">
            ${[
              { id: 'hacking', label: 'Crowdsourced Hacking' },
              { id: 'appeals', label: 'Universal Judging & 2-Tier Appeals' },
              { id: 'qprt4', label: 'QPRT-4 Anti-Cheat' },
            ]
              .map(
                (t) => `
              <button
                type="button"
                data-integrity-tab="${t.id}"
                class="rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  integrityTab === t.id ? 'bg-[#00F0FF] text-[#060913]' : 'text-slate-300 hover:text-white'
                }"
              >
                ${t.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="ae-glass rounded-2xl p-6 sm:p-8">
          ${
            integrityTab === 'hacking'
              ? `
            <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div class="space-y-3">
                <div class="font-mono text-xs text-[#00F0FF]">Post-Contest Peer Auditing</div>
                <h3 class="font-display text-xl font-bold text-white">Crowdsourced Peer Hacking</h3>
                <p class="text-sm leading-relaxed text-slate-300">
                  Once a rated round enters its post-contest review window, solvers can inspect public proof submissions
                  and challenge flawed logic with an explicit counterexample or missing case.
                </p>
              </div>
              <div class="rounded-xl border border-slate-800 bg-[#050811] p-5 space-y-2.5 text-xs text-slate-300">
                <div class="font-mono font-semibold text-white">Verified Hack Rewards</div>
                <p>• Invalidates flawed submission before final Championship ELO settlement.</p>
                <p>• Awards contest bonus points to the successful challenger.</p>
                <p>• Credits verified <span class="font-mono text-[#8B5CF6]">Contribution ELO</span> upon Portal #11 rollout.</p>
              </div>
            </div>
          `
              : integrityTab === 'appeals'
              ? `
            <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div class="rounded-xl border border-slate-800 bg-[#050811] p-5 space-y-2">
                <div class="font-mono text-xs text-[#00F0FF]">Universal HQ Judging</div>
                <div class="font-display text-base font-bold text-white">Non-Competing Review</div>
                <p class="text-xs leading-relaxed text-slate-400">
                  Any non-competing member across all 5 HQ tiers may grade and review flagged papers. Official Championship ELO settles only when <span class="font-mono text-white">All Papers Passed</span>.
                </p>
              </div>
              <div class="rounded-xl border border-slate-800 bg-[#050811] p-5 space-y-2">
                <div class="font-mono text-xs text-[#8B5CF6]">Tier-1 Appeal</div>
                <div class="font-display text-base font-bold text-white">Contestant Defense</div>
                <p class="text-xs leading-relaxed text-slate-400">
                  Competitors whose proof was flagged by a peer hack or grading deduction can submit a formal Appeal annotating their exact lemma.
                </p>
              </div>
              <div class="rounded-xl border border-slate-800 bg-[#050811] p-5 space-y-2">
                <div class="font-mono text-xs text-[#F59E0B]">Tier-2 Re-Appeal</div>
                <div class="font-display text-base font-bold text-white">Escalation to Arbiters</div>
                <p class="text-xs leading-relaxed text-slate-400">
                  If a Tier-1 ruling remains disputed, competitors may Re-Appeal (Escalate) directly to Chief Arbiters &amp; Prime Sovereigns for binding review.
                </p>
              </div>
            </div>
          `
              : `
            <div class="space-y-4">
              <div class="font-mono text-xs text-[#00F0FF]">QPRT-4 Zero-Leak &amp; Integrity Stack</div>
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                ${QPRT4_CONTROLS.map(
                  (ctrl, i) => `
                  <div class="rounded-xl border border-slate-800 bg-[#050811] p-4 space-y-2">
                    <div class="font-mono text-xs font-bold text-[#8B5CF6]">Control 0${i + 1}</div>
                    <div class="font-display text-sm font-bold text-white">${ctrl.title}</div>
                    <p class="text-xs leading-relaxed text-slate-400">${ctrl.detail}</p>
                  </div>
                `
                ).join('')}
              </div>
            </div>
          `
          }
        </div>
      </section>
    `;

    page.querySelector('#gov-back-home').addEventListener('click', () => navigateTo('home'));

    page.querySelectorAll('[data-hq-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTier = Number(btn.getAttribute('data-hq-tier'));
        render();
      });
    });

    page.querySelectorAll('[data-gov-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePipelineStage = Number(btn.getAttribute('data-gov-stage'));
        render();
      });
    });

    page.querySelectorAll('[data-coi-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        coiStatus = btn.getAttribute('data-coi-state');
        render();
      });
    });

    page.querySelectorAll('[data-integrity-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        integrityTab = btn.getAttribute('data-integrity-tab');
        render();
      });
    });
  }

  render();
  return page;
}
