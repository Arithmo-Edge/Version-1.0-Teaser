/**
 * Page 5: Founders, 5-Tier Governance & Integrity Shield (JS-Driven)
 * Enriched with Founder Vision Statements, expanded 5-Tier promotion paths & 3-Gate Induction rules,
 * and a concrete Fair-Play & Conflict-of-Interest Case Study Box.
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
    vision:
      '“Competitive mathematics deserves the same real-time engineering discipline as elite competitive programming—zero login barriers to watch, cryptographic fairness inside the arena, and isolated ELO ledgers that never lie.”',
    domains: ['14-Portal Federated Architecture', 'Arithmo-Core-SDK', 'QPRT-4 Integrity Stack', 'Dynamic ELO Engines'],
  },
  {
    name: 'Jalees Habib',
    handle: '@jaleeshabib',
    role: 'Co-Founder & Chief Mathematical Architect',
    tier: 'Tier 5 · Prime Sovereign',
    accent: 'violet',
    bio: 'Architect of the Olympiad Curriculum, Problem Calibration Standards, Dual-Mode & Hybrid Proof Rubrics, and Academic Rigor.',
    vision:
      '“Great Olympiad problems reward insight, not guesswork. Dual-Mode scoring, multi-checkpoint hybrids, and transparent peer hacking train students to write airtight proofs under real championship pressure.”',
    domains: ['Olympiad Curriculum', 'Problem Calibration Standards', 'Dual-Mode & Hybrid Rubrics', 'Academic Rigor'],
  },
];

const HQ_TIERS = [
  {
    tier: 1,
    name: 'Core Sentinel',
    elo: '100+ HQ ELO',
    promotion: 'Unlocked via 3-Gate Induction (+200 Contribution ELO + 6 Clean Rated Matches + QPRT-4 Audit)',
    accent: 'cyan',
    summary: 'Direct Forge Studio access to draft problems, test-solve, and review proof submissions.',
    permissions: [
      'Draft candidate problems inside Forge Studio (#10) across any of the 5 core math domains',
      'Participate in blind Test & Audit verification passes prior to live contest lock',
      'Review and grade flagged proof submissions exclusively in non-competing rounds',
    ],
  },
  {
    tier: 2,
    name: 'Problem Architect',
    elo: '300+ HQ ELO',
    promotion: 'Earned via 5+ ratified Forge problems and consistent Test & Audit accuracy',
    accent: 'cyan',
    summary: 'Leads problem curation, difficulty calibration, and official editorial authoring.',
    permissions: [
      'Calibrate per-problem difficulty points and tie-break time weights in Custom Builder',
      'Author official post-contest KaTeX proof editorials and checkpoint solutions',
      'Audit Dual-Mode MCQ distractors to eliminate edge-case ambiguity or brute-force leaks',
    ],
  },
  {
    tier: 3,
    name: 'Round Coordinator',
    elo: '500+ HQ ELO',
    promotion: 'Earned via error-free editorial curation and zero COI audit violations',
    accent: 'violet',
    summary: 'Coordinates contest schedules, live clarifications, and round telemetry.',
    permissions: [
      'Publish live arena clarifications and synchronized GMT+0600 schedule notices',
      'Oversee 2-Minute Upload Grace queues, submission caps, and scoreboard freeze timing',
      'Coordinate 4-Segment Official Calendar rounds and seasonal national championships',
    ],
  },
  {
    tier: 4,
    name: 'Chief Arbiter',
    elo: '750+ HQ ELO',
    promotion: 'Appointed from senior coordinators with proven dispute-resolution judgment',
    accent: 'amber',
    summary: 'Holds scoped invitation privileges to invite external guest setters and resolves escalated judging appeals.',
    permissions: [
      'Issue scoped guest-setter invites (isolated strictly to that contest; setters earn Contribution ELO)',
      'Adjudicate Tier-1 Appeals and coordinate Tier-2 Re-Appeal escalations on contested hacks',
      'Verify All Papers Passed gates before Portal #07 Standings settle Championship ELO',
    ],
  },
  {
    tier: 5,
    name: 'Prime Sovereign',
    elo: '1000+ HQ ELO',
    promotion: 'Co-Founders & top sovereign council governing ecosystem architecture & final ratification',
    accent: 'amber',
    summary: 'Holds cryptographic Stage 3 ratification authority before any official round deploys to Portal #06.',
    permissions: [
      'Execute Stage 3 Final Ratification in Forge Studio (#10) to publish live rounds',
      'Deliver binding verdicts on Tier-2 Re-Appeal disputes and QPRT-4 security locks',
      'Ratify decimal version releases (V1.0 → V3.0) and formal HQ inductions',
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
  page.className = 'mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-16 sm:space-y-20';

  let activeTier = 1;
  let activePipelineStage = 1;
  let coiStatus = 'clean';
  let integrityTab = 'hacking';

  function render() {
    const selectedTier = HQ_TIERS.find((t) => t.tier === activeTier) || HQ_TIERS[0];
    const selectedStage = PIPELINE_STAGES.find((s) => s.step === activePipelineStage) || PIPELINE_STAGES[0];
    const st = store.getState();
    const simHandle = st.claimedHandle ? `@${st.claimedHandle}` : '@sentinel_member';

    page.innerHTML = `
      <!-- Header -->
      <section class="space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-2">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">
              Olympiad Edge Charter · Meritocratic Governance &amp; QPRT-4 Shield
            </div>
            <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl ae-text-balance">
              Founders, 5-Tier Governance &amp; Integrity Shield
            </h1>
          </div>
          <button
            type="button"
            id="gov-back-home"
            class="ae-btn-secondary min-h-[44px] self-start rounded-xl px-4 py-2.5 font-mono text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
          >
            ← Back to Home
          </button>
        </div>
        <p class="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Arithmo-Edge is built on verifiable mathematical fairness: zero-leak authoring, strict conflict-of-interest
          isolation, meritocratic HQ progression, and deterministic QPRT-4 anti-cheat enforcement.
        </p>
      </section>

      <!-- 1. CO-FOUNDERS & ARCHITECTURAL LEADERSHIP CARDS (2 Columns + Vision Statements) -->
      <section class="space-y-8">
        <div class="space-y-1.5">
          <div class="font-mono text-xs font-medium text-[#00F0FF]">01. Ecosystem Leadership</div>
          <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Co-Founders &amp; Prime Sovereigns</h2>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          ${FOUNDERS.map((f) => {
            const accentText = f.accent === 'violet' ? 'text-[#8B5CF6]' : 'text-[#00F0FF]';
            const borderAccent = f.accent === 'violet' ? 'border-[#8B5CF6]/40' : 'border-[#00F0FF]/40';
            return `
              <article class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div class="space-y-4">
                  <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span class="${accentText} font-semibold">${f.handle}</span>
                    <span class="text-[#F59E0B] font-semibold">${f.tier}</span>
                  </div>
                  <div>
                    <h3 class="font-display text-2xl font-bold text-white">${f.name}</h3>
                    <div class="mt-0.5 text-sm font-medium text-slate-300">${f.role}</div>
                  </div>
                  <p class="text-sm leading-relaxed text-slate-300">${f.bio}</p>

                  <!-- Founder Vision Statement -->
                  <blockquote class="rounded-xl border-l-2 ${borderAccent} bg-[#03050C]/80 px-4 py-3 text-xs leading-relaxed text-slate-300 italic">
                    ${f.vision}
                  </blockquote>
                </div>

                <div class="grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2 font-mono text-xs text-slate-300">
                  ${f.domains
                    .map(
                      (d) => `
                    <div class="rounded-xl border border-white/10 bg-[#03050C]/85 px-3.5 py-2.5">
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
      <section class="space-y-8">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-medium text-[#8B5CF6]">02. Meritocratic Headquarters Progression</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">5-Tier HQ Merit Ladder &amp; 3-Gate Induction</h2>
            <p class="max-w-2xl text-xs leading-relaxed text-slate-400">
              HQ membership cannot be bought or requested manually. Contributors qualify strictly through the
              <strong class="text-white">3-Gate Induction</strong>: <span class="font-mono text-[#00F0FF]">+200 Contribution ELO</span>,
              <span class="font-mono text-white">6 clean rated matches</span>, and a clean QPRT-4 audit — entering Tier 1 at
              <span class="font-mono text-[#F59E0B]">100 HQ ELO</span>.
            </p>
          </div>
          <div class="font-mono text-xs text-slate-300 border border-white/10 rounded-xl bg-[#03050C] px-4 py-2.5 self-start">
            Induction Gate: <span class="text-[#00F0FF]">+200 Contribution ELO</span> · <span class="text-white">6 Clean Matches</span> → <span class="text-[#F59E0B]">100 HQ ELO</span>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div class="space-y-3">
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
                  class="w-full text-left ae-glass ae-glass-hover rounded-2xl p-4 sm:p-5 cursor-pointer flex items-center justify-between gap-3 ${
                    active ? 'border-cyan-400/65 bg-slate-900/85 shadow-[0_12px_36px_-12px_rgba(0,240,255,0.22)]' : ''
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

          <div class="ae-glass ae-fade-up rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div class="space-y-3">
              <div class="flex items-center justify-between font-mono text-xs">
                <span class="text-[#00F0FF] font-semibold">Tier 0${selectedTier.tier} Specification</span>
                <span class="text-[#F59E0B] font-bold">${selectedTier.elo}</span>
              </div>
              <h3 class="font-display text-2xl font-bold text-white">${selectedTier.name}</h3>
              <p class="text-sm leading-relaxed text-slate-300">${selectedTier.summary}</p>
              <div class="rounded-xl border border-white/10 bg-[#03050C]/80 px-4 py-3 font-mono text-xs text-slate-300">
                <span class="text-[#8B5CF6] font-semibold">Promotion Path:</span> ${selectedTier.promotion}
              </div>
            </div>

            <div class="space-y-3 border-t border-white/10 pt-5">
              <div class="font-mono text-xs font-semibold text-slate-400">Authorized Responsibilities &amp; Privileges</div>
              <ul class="space-y-3 text-sm text-slate-200">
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

      <!-- 3. 3-STAGE PROBLEM APPROVAL PIPELINE, COI SHIELD & CASE STUDY -->
      <section class="space-y-8">
        <div class="space-y-1.5">
          <div class="font-mono text-xs font-medium text-[#F59E0B]">03. Zero-Leak Forge (#10) Workflow</div>
          <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">3-Stage Approval Pipeline &amp; Conflict-of-Interest Shield</h2>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-5">
            <div class="space-y-2.5">
              ${PIPELINE_STAGES.map((s) => {
                const active = s.step === activePipelineStage;
                return `
                  <button
                    type="button"
                    data-gov-stage="${s.step}"
                    class="w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
                      active ? 'border-[#F59E0B]/70 bg-[#F59E0B]/10' : 'border-white/10 bg-[#03050C] hover:border-white/25'
                    }"
                  >
                    <div class="font-mono text-[11px] font-bold ${active ? 'text-[#F59E0B]' : 'text-slate-400'}">
                      Stage 0${s.step} · ${s.actor}
                    </div>
                    <div class="mt-1 font-display text-sm font-bold text-white">${s.title}</div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="rounded-xl border border-white/10 bg-[#03050C]/90 p-5 space-y-2">
              <div class="font-mono text-xs text-[#00F0FF]">${selectedStage.actor}</div>
              <h3 class="font-display text-lg font-bold text-white">${selectedStage.title}</h3>
              <p class="text-sm leading-relaxed text-slate-300">${selectedStage.detail}</p>
            </div>
          </div>

          <div class="ae-glass rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div class="space-y-2.5">
              <div class="font-mono text-xs font-semibold text-[#00F0FF]">HQ Competitor Privilege &amp; COI Lock</div>
              <h3 class="font-display text-xl font-bold text-white">Interactive @handle Eligibility Check</h3>
              <p class="text-sm leading-relaxed text-slate-400">
                All HQ members — including Prime Sovereigns — may compete in rated rounds, EXCEPT any round where their
                <span class="font-mono text-white">@handle</span> authored, tested, audited, or viewed drafts.
              </p>
            </div>

            <div class="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                data-coi-state="clean"
                class="min-h-[44px] flex-1 rounded-xl border px-3 py-2 font-mono text-xs font-semibold cursor-pointer ${
                  coiStatus === 'clean'
                    ? 'border-[#00F0FF] bg-cyan-400/15 text-[#00F0FF]'
                    : 'border-white/10 bg-[#03050C] text-slate-400'
                }"
              >
                Uninvolved Round
              </button>
              <button
                type="button"
                data-coi-state="touched"
                class="min-h-[44px] flex-1 rounded-xl border px-3 py-2 font-mono text-xs font-semibold cursor-pointer ${
                  coiStatus === 'touched'
                    ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]'
                    : 'border-white/10 bg-[#03050C] text-slate-400'
                }"
              >
                Authored / Audited
              </button>
            </div>

            <div class="rounded-xl border ${
              coiStatus === 'clean' ? 'border-cyan-400/45 bg-cyan-400/10' : 'border-[#F59E0B]/45 bg-[#F59E0B]/10'
            } p-5 font-mono text-xs space-y-1.5">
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

        <!-- Fair-Play & Conflict-of-Interest Case Study Box -->
        <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
          <div class="space-y-1.5 border-b border-white/10 pb-4">
            <div class="font-mono text-xs font-semibold text-[#8B5CF6]">Fair-Play &amp; Conflict-of-Interest Case Study</div>
            <h3 class="font-display text-xl font-bold text-white">How HQ Members Compete Without Compromising Round Integrity</h3>
          </div>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            <div class="rounded-xl border border-cyan-400/30 bg-[#03050C]/80 p-5 space-y-2">
              <div class="font-mono text-xs font-bold text-[#00F0FF]">Scenario A · Uninvolved HQ Member Competes</div>
              <p class="text-sm leading-relaxed text-slate-300">
                Suppose a Tier 2 Problem Architect (<span class="font-mono text-white">@alice_nt</span>) authored problems for Contest #14,
                but never opened Forge Studio logs for Contest #15. On Dec 21, she enters Contest #15 as a normal rated competitor—receiving
                shuffled problems and hidden codes just like every other solver.
              </p>
            </div>
            <div class="rounded-xl border border-[#F59E0B]/30 bg-[#03050C]/80 p-5 space-y-2">
              <div class="font-mono text-xs font-bold text-[#F59E0B]">Scenario B · Cryptographic COI Lock + Post-Round Audit</div>
              <p class="text-sm leading-relaxed text-slate-300">
                Because <span class="font-mono text-white">@alice_nt</span> authored Contest #14, Forge (#10) permanently attaches her handle
                to Contest #14’s exclusion ledger. Portal #06 blocks her rated registration, while granting her post-contest authority to
                verify proof papers and adjudicate appeals as an unbiased non-competing judge.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. COMMUNITY HACKING, 2-TIER APPEALS & QPRT-4 ANTI-CHEAT -->
      <section class="space-y-8">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="space-y-1.5">
            <div class="font-mono text-xs font-medium text-[#00F0FF]">04. Post-Contest &amp; In-Arena Enforcement</div>
            <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Community Hacking, 2-Tier Appeals &amp; QPRT-4</h2>
          </div>

          <div class="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#03050C] p-1 self-start">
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
                class="min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  integrityTab === t.id ? 'bg-[#00F0FF] text-[#03050C]' : 'text-slate-300 hover:text-white'
                }"
              >
                ${t.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="ae-glass ae-fade-up rounded-2xl p-6 sm:p-8">
          ${
            integrityTab === 'hacking'
              ? `
            <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              <div class="space-y-3">
                <div class="font-mono text-xs text-[#00F0FF]">Post-Contest Peer Auditing</div>
                <h3 class="font-display text-xl font-bold text-white">Crowdsourced Peer Hacking</h3>
                <p class="text-sm leading-relaxed text-slate-300">
                  Once a rated round enters its post-contest review window, solvers can inspect public proof submissions
                  and challenge flawed logic with an explicit counterexample or missing case.
                </p>
              </div>
              <div class="rounded-xl border border-white/10 bg-[#03050C] p-6 space-y-2.5 text-xs text-slate-300">
                <div class="font-mono font-semibold text-white">Verified Hack Rewards</div>
                <p>• Invalidates flawed submission before final Championship ELO settlement.</p>
                <p>• Awards contest bonus points to the successful challenger.</p>
                <p>• Credits verified <span class="font-mono text-[#8B5CF6]">Contribution ELO</span> upon Portal #11 rollout.</p>
              </div>
            </div>
          `
              : integrityTab === 'appeals'
              ? `
            <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              <div class="rounded-xl border border-white/10 bg-[#03050C] p-6 space-y-2">
                <div class="font-mono text-xs text-[#00F0FF]">Universal HQ Judging</div>
                <div class="font-display text-lg font-bold text-white">Non-Competing Review</div>
                <p class="text-sm leading-relaxed text-slate-400">
                  Any non-competing member across all 5 HQ tiers may grade and review flagged papers. Official Championship ELO settles only when <span class="font-mono text-white">All Papers Passed</span>.
                </p>
              </div>
              <div class="rounded-xl border border-white/10 bg-[#03050C] p-6 space-y-2">
                <div class="font-mono text-xs text-[#8B5CF6]">Tier-1 Appeal &amp; Tier-2 Re-Appeal</div>
                <div class="font-display text-lg font-bold text-white">2-Tier Escalation Ladder</div>
                <p class="text-sm leading-relaxed text-slate-400">
                  Competitors whose proof was flagged can file a formal Appeal, and may Re-Appeal (Escalate) a disputed ruling directly to Chief Arbiters &amp; Prime Sovereigns for binding review.
                </p>
              </div>
            </div>
          `
              : `
            <div class="space-y-5">
              <div class="font-mono text-xs text-[#00F0FF]">QPRT-4 Zero-Leak &amp; Integrity Stack</div>
              <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                ${QPRT4_CONTROLS.map(
                  (ctrl, i) => `
                  <div class="${i === QPRT4_CONTROLS.length - 1 ? 'md:col-span-2' : ''} rounded-xl border border-white/10 bg-[#03050C] p-5 space-y-2 ae-glass-hover">
                    <div class="font-mono text-xs font-bold text-[#8B5CF6]">Control 0${i + 1}</div>
                    <div class="font-display text-base font-bold text-white">${ctrl.title}</div>
                    <p class="text-sm leading-relaxed text-slate-400">${ctrl.detail}</p>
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
