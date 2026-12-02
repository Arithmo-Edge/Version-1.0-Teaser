/**
 * Page 1: Home View (JS-Driven)
 * Sections:
 * 1. Hero + Balanced Live Countdown Clock (Dec 16, 2026 00:00:00 GMT+0600)
 * 2. Genesis Early-Bird Cohort Interactive Tracker (Authentic 0/150 Pre-Launch + Deferred Activation)
 * 3. Why Arithmo-Edge Changes Competitive Math (2-Column Deep-Dive Comparison)
 * 4. V1.0 At-a-Glance Grid (Max 2-Column Content Cards + Spacious Inspector)
 * 5. Interactive Mini-Widget (60s Guest Math Preview with KaTeX & Simulated ELO)
 * 6. Interactive Launch FAQ Accordion
 */

import { OLYMPIAD_PROBLEMS, PORTAL_PREVIEWS, store } from '../store.js';
import { renderMathInto } from '../katexHelper.js';
import { navigateTo } from '../router.js';

const LAUNCH_TARGET_MS = new Date('2026-12-16T00:00:00+06:00').getTime();

const HOME_FAQS = [
  {
    id: 'faq-three-portals',
    q: 'Why launch V1.0 with 3 core portals first?',
    a: 'Shipping Portal #00 (Genesis Core), Portal #06 (Contest Portal), and Portal #07 (Public Standings) on December 16 guarantees zero-downtime authentication, deterministic @handle minting, and battle-tested contest infrastructure before Forge Studio (#10) unlocks on December 20 and the 4-contest BdMO Warm-Up begins on December 21–22.',
  },
  {
    id: 'faq-domain-transition',
    q: 'How does the .com domain transition work?',
    a: 'This GitHub Pages showcase serves strictly as the pre-launch teaser and architecture preview. At 00:00:00 GMT+0600 (BST) on December 16, 2026, live competitor registration, Gmail verification, and subdomain routing go live exclusively on https://arithmoedge.com and its *.arithmoedge.com portals.',
  },
  {
    id: 'faq-bdmo-warmup',
    q: 'What happens during the Dec 21–22 BdMO Warm-Up?',
    a: 'Four standalone, human-authored contests run across two days (no dropdown selection needed): Dec 21 features Primary (60m, 8 Qs, Numeric only) and Junior (75m, 8 Qs, Dual-Mode 10 pt Numeric vs 5 pt MCQ); Dec 22 features Secondary (100m, 6 Qs) and Higher Secondary (120m, 6 Qs) using Hybrid Checkpoints (5/3 pts), handwritten @handle proof uploads, and a chess-style 2-Minute Upload Grace window.',
  },
  {
    id: 'faq-deferred-perks',
    q: 'When does the 3-month Founding Singularity / Pro timer actually start?',
    a: 'Early pioneers receive instant perks on Dec 16, 2026 (clean @handle, permanent Founding Singularity #01–#50 or Founding Pro #51–#150 badge, and priority Closed Beta Access). Because V1.0 launch portals are 100% free initially, the full 3-month (90-day) free Singularity / Pro clock starts ONLY on the day the Paid Tier & 42-Engine AI Core officially launch (Feb 2027)—ensuring zero wasted days.',
  },
];

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

function getCountdownParts(nowMs = Date.now()) {
  const diff = Math.max(0, LAUNCH_TARGET_MS - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { diff, days, hours, minutes, seconds };
}

export function renderHomePage() {
  const page = document.createElement('div');
  page.className = 'mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-16 sm:space-y-20';

  const cleanupCallbacks = [];

  // ---------------------------------------------------------------------------
  // 1. HERO SECTION + BALANCED LIVE COUNTDOWN CLOCK
  // ---------------------------------------------------------------------------
  const heroSection = document.createElement('section');
  heroSection.className = 'grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10';

  const initialParts = getCountdownParts();

  heroSection.innerHTML = `
    <div class="lg:col-span-7 flex flex-col justify-between space-y-8 py-1">
      <div class="space-y-5">
        <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
          <span class="font-mono text-[#00F0FF] font-semibold">Olympiad Edge Ecosystem</span>
          <span aria-hidden="true">·</span>
          <span>Genesis Launch Dec 16, 2026</span>
          <span aria-hidden="true">·</span>
          <span class="font-mono text-slate-200">arithmoedge.com</span>
        </div>

        <h1 class="font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[42px] ae-text-balance">
          The World's First Real-Time ELO-Rated Competitive Mathematics &amp; Olympiad Ecosystem
        </h1>

        <p class="max-w-2xl text-base leading-relaxed text-slate-300">
          Engineered for serious problem solvers. On <strong class="font-semibold text-white">December 16, 2026</strong>,
          <span class="font-mono font-semibold text-[#00F0FF]">arithmoedge.com</span> launches V1.0 with
          Portal #00 Core, Portal #06 Contests, and Portal #07 Public Standings—followed by Forge Studio (#10) on Dec 20 and the BdMO Warm-Up on Dec 21–22.
        </p>
      </div>

      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
          <button
            type="button"
            id="hero-claim-cta"
            class="ae-btn-primary inline-flex min-h-[44px] items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold cursor-pointer whitespace-nowrap"
          >
            Preview Early-Bird @handle Cohort
          </button>
          <button
            type="button"
            id="hero-preview-cta"
            class="ae-btn-secondary inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
          >
            Try 60s Guest Math Preview
          </button>
        </div>

        <div class="grid grid-cols-3 gap-4 border-t border-white/10 pt-5 max-w-xl">
          <div>
            <div class="font-mono text-lg sm:text-xl font-bold text-white tabular-nums">150</div>
            <div class="text-xs text-slate-400">Founding Slots</div>
          </div>
          <div>
            <div class="font-mono text-lg sm:text-xl font-bold text-[#00F0FF] tabular-nums">4 Portals</div>
            <div class="text-xs text-slate-400">Dec 16–20 Rollout</div>
          </div>
          <div>
            <div class="font-mono text-lg sm:text-xl font-bold text-[#F59E0B] tabular-nums">Dec 21–22</div>
            <div class="text-xs text-slate-400">BdMO Warm-Up</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column: Real-Time Genesis Launch Countdown Clock -->
    <div class="lg:col-span-5 flex">
      <div class="ae-glass ae-glass-hover flex w-full flex-col justify-between rounded-2xl p-6 sm:p-8">
        <div class="space-y-2 border-b border-white/10 pb-5">
          <div class="flex items-center justify-between gap-3">
            <span class="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#00F0FF]">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]"></span>
              </span>
              V1.0 Genesis Countdown
            </span>
            <span class="font-mono text-xs text-slate-400">GMT+0600 (BST)</span>
          </div>
          <h2 class="font-display text-xl font-semibold text-white">
            December 16, 2026 · 00:00:00
          </h2>
          <p class="text-xs leading-relaxed text-slate-400">
            Synchronized launch clock for <span class="font-mono text-slate-200">arithmoedge.com</span>
            opening Portal #00 Core, Portal #06 Contests, and Portal #07 Standings.
          </p>
        </div>

        <div class="my-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3" role="timer" aria-live="off">
          <div class="rounded-xl border border-white/15 bg-[#03050C]/90 px-2 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div id="cd-days" class="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
              ${pad2(initialParts.days)}
            </div>
            <div class="mt-1.5 font-mono text-[11px] text-slate-400">Days</div>
          </div>
          <div class="rounded-xl border border-white/15 bg-[#03050C]/90 px-2 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div id="cd-hours" class="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
              ${pad2(initialParts.hours)}
            </div>
            <div class="mt-1.5 font-mono text-[11px] text-[#00F0FF]">Hours</div>
          </div>
          <div class="rounded-xl border border-white/15 bg-[#03050C]/90 px-2 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div id="cd-minutes" class="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
              ${pad2(initialParts.minutes)}
            </div>
            <div class="mt-1.5 font-mono text-[11px] text-[#8B5CF6]">Mins</div>
          </div>
          <div class="rounded-xl border border-white/15 bg-[#03050C]/90 px-2 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div id="cd-seconds" class="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
              ${pad2(initialParts.seconds)}
            </div>
            <div class="mt-1.5 font-mono text-[11px] text-[#F59E0B]">Secs</div>
          </div>
        </div>

        <div id="cd-status-line" class="space-y-3 border-t border-white/10 pt-5 text-xs text-slate-300">
          <div class="flex items-center justify-between gap-2">
            <span class="text-slate-400">Official Launch Domain</span>
            <span class="font-mono font-semibold text-[#00F0FF]">https://arithmoedge.com</span>
          </div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-slate-400">Forge Studio Unlock (#10)</span>
            <span class="font-mono text-slate-200">Dec 20, 2026</span>
          </div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-slate-400">BdMO Warm-Up Championship</span>
            <span class="font-mono text-[#F59E0B]">Dec 21–22, 2026</span>
          </div>
        </div>
      </div>
    </div>
  `;

  page.appendChild(heroSection);

  const cdDays = heroSection.querySelector('#cd-days');
  const cdHours = heroSection.querySelector('#cd-hours');
  const cdMinutes = heroSection.querySelector('#cd-minutes');
  const cdSeconds = heroSection.querySelector('#cd-seconds');

  const timerId = window.setInterval(() => {
    const parts = getCountdownParts();
    if (cdDays) cdDays.textContent = pad2(parts.days);
    if (cdHours) cdHours.textContent = pad2(parts.hours);
    if (cdMinutes) cdMinutes.textContent = pad2(parts.minutes);
    if (cdSeconds) cdSeconds.textContent = pad2(parts.seconds);
  }, 1000);
  cleanupCallbacks.push(() => window.clearInterval(timerId));

  heroSection.querySelector('#hero-claim-cta').addEventListener('click', () => {
    document.getElementById('genesis-cohort-section')?.scrollIntoView({ behavior: 'smooth' });
  });
  heroSection.querySelector('#hero-preview-cta').addEventListener('click', () => {
    document.getElementById('guest-math-preview')?.scrollIntoView({ behavior: 'smooth' });
  });

  // ---------------------------------------------------------------------------
  // 2. GENESIS EARLY-BIRD COHORT INTERACTIVE TRACKER (Authentic 0/150)
  // ---------------------------------------------------------------------------
  const cohortSection = document.createElement('section');
  cohortSection.id = 'genesis-cohort-section';
  cohortSection.className = 'space-y-8';

  function renderCohort() {
    const st = store.getState();
    const singPct = Math.round((st.singularityClaimed / st.singularityCap) * 100);
    const proPct = Math.round((st.proClaimed / st.proCap) * 100);
    const singRemaining = st.singularityCap - st.singularityClaimed;
    const proRemaining = st.proCap - st.proClaimed;
    const totalClaimed = st.singularityClaimed + st.proClaimed;
    const totalCap = st.singularityCap + st.proCap;

    cohortSection.innerHTML = `
      <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div class="space-y-2">
          <div class="font-mono text-xs font-medium text-[#00F0FF]">
            01. Genesis Early-Bird Cohort · Two-Stage Reward Structure
          </div>
          <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Verified @handle Allocation Schedule
          </h2>
          <p class="max-w-2xl text-sm leading-relaxed text-slate-300">
            <strong class="text-white">Stage 1 (Instant Dec 16 Perks):</strong> Secure a clean <span class="font-mono text-white">@handle</span>, permanent rank badge, and priority Closed Beta Access.
            <strong class="text-white">Stage 2 (Deferred 90-Day Subscription):</strong> Because V1.0 portals are 100% free initially, the full 3-month (90-day) free Singularity / Pro clock starts <strong class="text-white">ONLY when the Paid Tier &amp; 42-Engine AI Core launch (Feb 2027)</strong>—ensuring zero wasted days.
          </p>
        </div>
        <div class="rounded-xl border border-white/10 bg-[#03050C]/85 px-4 py-2.5 font-mono text-xs text-slate-200 tabular-nums shrink-0 self-start lg:self-auto">
          <span class="font-bold text-[#00F0FF]">${totalClaimed} / ${totalCap} Spots</span> · Opens Dec 16, 2026 at 00:00 BST
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        <!-- Tier 1: First 50 Founding Singularity -->
        <div class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-xs font-semibold text-[#00F0FF]">
                Tier 01 · First 50 @handles (#01–#50)
              </span>
              <span class="rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#00F0FF] tabular-nums">
                ${st.singularityClaimed === 0 ? 'Opens Dec 16' : singRemaining > 0 ? `${singRemaining} spots open` : 'Tier Filled'}
              </span>
            </div>
            <h3 class="font-display text-xl font-bold text-white">
              Founding Singularity
            </h3>
            <p class="text-sm text-slate-400 leading-relaxed">
              Awarded to the first 50 verified <span class="font-mono text-slate-200">@handle</span> signups on
              <span class="font-mono text-slate-200">arithmoedge.com</span>. Delivers instant Dec 16 identity prestige, early beta access across upcoming rollouts, and a deferred 90-day Singularity subscription.
            </p>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between font-mono text-xs tabular-nums">
              <span class="text-slate-300">Pre-Launch Allocation</span>
              <span class="text-[#00F0FF] font-semibold">${st.singularityClaimed} / ${st.singularityCap} (${singPct}%)</span>
            </div>
            <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-950 border border-white/10">
              <div
                class="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#8B5CF6] transition-all duration-500"
                style="width: ${singPct}%"
              ></div>
            </div>
          </div>

          <ul class="space-y-3 border-t border-white/10 pt-5 text-xs text-slate-300">
            <li class="flex items-center justify-between gap-3">
              <span>Preferred Clean @handle Verification</span>
              <span class="font-mono text-[#00F0FF] shrink-0">Dec 16</span>
            </li>
            <li class="flex items-center justify-between gap-3">
              <span>Permanent Profile Rank Badge: Founding Singularity #01–#50</span>
              <span class="font-mono text-[#00F0FF] shrink-0">Dec 16</span>
            </li>
            <li class="flex items-center justify-between gap-3">
              <span>Priority Closed Beta Access as New Portals Roll Out</span>
              <span class="font-mono text-[#00F0FF] shrink-0">Beta Wave</span>
            </li>
            <li class="flex items-center justify-between gap-3">
              <span>Full 3-Month (90-Day) Free Singularity Subscription</span>
              <span class="font-mono text-[#F59E0B] shrink-0">Starts Feb 2027</span>
            </li>
          </ul>
        </div>

        <!-- Tier 2: Next 100 Founding Pro -->
        <div class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-xs font-semibold text-[#8B5CF6]">
                Tier 02 · Signups #51–#150
              </span>
              <span class="rounded-lg border border-violet-400/35 bg-violet-400/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#8B5CF6] tabular-nums">
                ${singRemaining > 0 ? 'Queues After #50' : `${proRemaining} spots open`}
              </span>
            </div>
            <h3 class="font-display text-xl font-bold text-white">
              Founding Pro
            </h3>
            <p class="text-sm text-slate-400 leading-relaxed">
              Automatically assigned to verified signups #51 through #150 once Tier 01 fills. Combines permanent Dec 16 profile recognition, priority Closed Beta access, and a deferred 90-day Pro subscription.
            </p>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between font-mono text-xs tabular-nums">
              <span class="text-slate-300">Pre-Launch Allocation</span>
              <span class="text-[#8B5CF6] font-semibold">${st.proClaimed} / ${st.proCap} (${proPct}%)</span>
            </div>
            <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-950 border border-white/10">
              <div
                class="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] transition-all duration-500"
                style="width: ${proPct}%"
              ></div>
            </div>
          </div>

          <ul class="space-y-3 border-t border-white/10 pt-5 text-xs text-slate-300">
            <li class="flex items-center justify-between gap-3">
              <span>Preferred Clean @handle Verification</span>
              <span class="font-mono text-[#8B5CF6] shrink-0">Dec 16</span>
            </li>
            <li class="flex items-center justify-between gap-3">
              <span>Permanent Profile Rank Badge: Founding Pro #51–#150</span>
              <span class="font-mono text-[#8B5CF6] shrink-0">Dec 16</span>
            </li>
            <li class="flex items-center justify-between gap-3">
              <span>Priority Closed Beta Access as New Portals Roll Out</span>
              <span class="font-mono text-[#8B5CF6] shrink-0">Beta Wave</span>
            </li>
            <li class="flex items-center justify-between gap-3">
              <span>Full 3-Month (90-Day) Free Pro Subscription</span>
              <span class="font-mono text-[#F59E0B] shrink-0">Starts Feb 2027</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Interactive @handle Reservation Sandbox -->
      <div class="ae-glass rounded-2xl p-6 sm:p-8">
        ${
          st.claimedHandle
            ? `
          <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div class="space-y-1.5">
              <div class="font-mono text-xs font-semibold text-[#00F0FF]">
                Interactive Teaser Simulation (Local Preview Only)
              </div>
              <div class="font-display text-xl font-bold text-white">
                @${st.claimedHandle} · Simulated Slot #${st.claimedRank} — ${st.claimedTier}
              </div>
              <p class="text-xs text-slate-400">
                Real @handle minting opens December 16, 2026 at 00:00 BST on
                <span class="font-mono text-slate-200">arithmoedge.com</span>.
              </p>
            </div>
            <button
              type="button"
              id="reset-handle-btn"
              class="ae-btn-secondary min-h-[44px] rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              Reset Simulation
            </button>
          </div>
        `
            : `
          <form id="cohort-handle-form" class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div class="space-y-1">
              <label for="genesis-handle-input" class="font-display text-base font-semibold text-white block">
                Preview @handle Eligibility (Interactive Teaser Demo)
              </label>
              <p class="text-xs text-slate-400">
                Test @handle syntax before live minting unlocks Dec 16, 2026 at 00:00 BST on
                <span class="font-mono text-slate-200">arithmoedge.com</span>.
              </p>
            </div>
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div class="relative flex items-center">
                <span class="pointer-events-none absolute left-3.5 font-mono text-sm text-[#00F0FF]">@</span>
                <input
                  id="genesis-handle-input"
                  type="text"
                  maxlength="20"
                  placeholder="euler_2026"
                  aria-label="Desired Arithmo-Edge handle"
                  class="min-h-[44px] w-full sm:w-56 rounded-xl border border-white/15 bg-[#03050C] py-2.5 pl-8 pr-4 font-mono text-sm text-white placeholder-slate-500 focus:border-[#00F0FF] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                class="ae-btn-primary min-h-[44px] rounded-xl px-5 py-2.5 text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                Simulate Spot #${totalClaimed + 1}
              </button>
            </div>
          </form>
          <div id="cohort-form-error" class="mt-2 hidden font-mono text-xs text-[#F59E0B]" role="alert"></div>
        `
        }
      </div>
    `;

    const form = cohortSection.querySelector('#cohort-handle-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = cohortSection.querySelector('#genesis-handle-input');
        const errBox = cohortSection.querySelector('#cohort-form-error');
        const res = store.reserveHandle(input ? input.value : '');
        if (!res.ok && errBox) {
          errBox.textContent = res.error;
          errBox.classList.remove('hidden');
        }
      });
    }

    cohortSection.querySelector('#reset-handle-btn')?.addEventListener('click', () => {
      store.resetHandleSimulation();
    });
  }

  renderCohort();
  const unsubCohort = store.subscribe(() => renderCohort());
  cleanupCallbacks.push(unsubCohort);
  page.appendChild(cohortSection);

  // ---------------------------------------------------------------------------
  // 3. WHY ARITHMO-EDGE CHANGES COMPETITIVE MATH (2-Column Deep-Dive)
  // ---------------------------------------------------------------------------
  const comparisonSection = document.createElement('section');
  comparisonSection.className = 'space-y-8';
  comparisonSection.innerHTML = `
    <div class="space-y-2">
      <div class="font-mono text-xs font-medium text-[#8B5CF6]">
        02. Paradigm Shift in Olympiad Training
      </div>
      <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Why Arithmo-Edge Changes Competitive Math
      </h2>
      <p class="max-w-3xl text-sm leading-relaxed text-slate-300">
        Competitive mathematics has lacked the live rating telemetry, deterministic fairness, and structured contest infrastructure that competitive programming enjoys. Arithmo-Edge bridges that divide.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
      <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-5">
        <div class="flex items-center justify-between font-mono text-xs">
          <span class="text-slate-400 font-semibold">Legacy Workflow</span>
          <span class="text-slate-500">Static PDFs &amp; Forms</span>
        </div>
        <h3 class="font-display text-xl font-bold text-slate-200">
          Traditional Static PDF / Form Contests
        </h3>
        <ul class="space-y-3.5 text-sm text-slate-400 leading-relaxed">
          <li class="border-b border-white/10 pb-3">
            <strong class="text-slate-200 block mb-0.5">No Unified Rating Telemetry</strong>
            Scores vanish into disconnected spreadsheets with zero longitudinal ELO progression across domains or seasons.
          </li>
          <li class="border-b border-white/10 pb-3">
            <strong class="text-slate-200 block mb-0.5">Unshuffled Papers &amp; Late Uploads</strong>
            Identical problem orders and manual email/Google Form deadlines invite sharing and awkward upload cutoffs.
          </li>
          <li class="border-b border-white/10 pb-3">
            <strong class="text-slate-200 block mb-0.5">All-or-Nothing Grading Friction</strong>
            Students either guess an MCQ or wait weeks for unappealable paper scores without intermediate checkpoints.
          </li>
          <li>
            <strong class="text-slate-200 block mb-0.5">Zero Peer Review or Transparency</strong>
            No post-contest hacking window, no structured 2-tier appeals, and no verifiable audit trail.
          </li>
        </ul>
      </div>

      <div class="ae-glass ae-glass-hover rounded-2xl p-6 sm:p-8 space-y-5 border-cyan-400/30">
        <div class="flex items-center justify-between font-mono text-xs">
          <span class="text-[#00F0FF] font-semibold">Arithmo-Edge Standard</span>
          <span class="text-[#F59E0B]">Real-Time ELO + Hybrid Proof</span>
        </div>
        <h3 class="font-display text-xl font-bold text-white">
          Arithmo-Edge Real-Time ELO &amp; Hybrid Ecosystem
        </h3>
        <ul class="space-y-3.5 text-sm text-slate-300 leading-relaxed">
          <li class="border-b border-white/10 pb-3">
            <strong class="text-[#00F0FF] block mb-0.5">14 Isolated ELO Tracks (No-Mixed Policy)</strong>
            V1.0 Dec 16 launches Championship ELO (<span class="font-mono text-white">0</span> + <span class="font-mono text-white">500</span> seed) alongside Core (<span class="font-mono text-white">100</span> All-Rounder). By V3.0, General Velocity (<span class="font-mono text-white">200</span>), Expert Proof (<span class="font-mono text-white">0</span>), Contribution (<span class="font-mono text-white">0</span>), and HQ (<span class="font-mono text-white">100</span>) ELOs remain strictly isolated.
          </li>
          <li class="border-b border-white/10 pb-3">
            <strong class="text-[#00F0FF] block mb-0.5">QPRT-4 Anti-Cheat &amp; 2-Min Upload Grace</strong>
            Deterministic <span class="font-mono text-white">@handle</span> shuffling, hidden problem codes (<span class="font-mono text-white">P4A</span>), handwritten <span class="font-mono text-white">@handle</span> watermarks, and a chess-style 2-minute proof upload window.
          </li>
          <li class="border-b border-white/10 pb-3">
            <strong class="text-[#00F0FF] block mb-0.5">Dual-Mode &amp; Multi-Checkpoint Hybrids</strong>
            Junior Dual-Mode (<span class="font-mono text-white">10 pts</span> numeric vs <span class="font-mono text-white">5 pts</span> MCQ) and Secondary/HS Hybrid Checkpoints (<span class="font-mono text-white">5/3 pts</span> + handwritten proof).
          </li>
          <li>
            <strong class="text-[#00F0FF] block mb-0.5">Community Hacking &amp; 2-Tier Appeals</strong>
            Post-contest peer hacking, Appeal to any non-competing HQ member across all 5 tiers, Re-Appeal (Escalate) to top arbiters, and final <span class="font-mono text-white">All Papers Passed</span> settlement.
          </li>
        </ul>
      </div>
    </div>
  `;
  page.appendChild(comparisonSection);

  // ---------------------------------------------------------------------------
  // 4. V1.0 AT-A-GLANCE GRID (Spacious Max 2-Column Content Grid)
  // ---------------------------------------------------------------------------
  const glanceSection = document.createElement('section');
  glanceSection.className = 'space-y-8';

  let activePortalId = PORTAL_PREVIEWS[0].id;

  function renderGlance() {
    const selected = PORTAL_PREVIEWS.find((p) => p.id === activePortalId) || PORTAL_PREVIEWS[0];
    const accentBadge = (accent) =>
      accent === 'amber'
        ? 'text-[#F59E0B]'
        : accent === 'violet'
        ? 'text-[#8B5CF6]'
        : 'text-[#00F0FF]';

    glanceSection.innerHTML = `
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div class="space-y-2">
          <div class="font-mono text-xs font-medium text-[#8B5CF6]">
            03. V1.0 At-a-Glance Architecture
          </div>
          <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Five-Day Rollout Across Portals &amp; Championships
          </h2>
        </div>
        <button
          type="button"
          id="glance-all-portals-btn"
          class="text-left sm:text-right font-mono text-xs font-semibold text-[#00F0FF] hover:underline cursor-pointer min-h-[44px] inline-flex items-center"
        >
          Open Full V1.0 Portals Route →
        </button>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        ${PORTAL_PREVIEWS.map((portal, idx) => {
          const isSelected = portal.id === activePortalId;
          const fullWidthLast = idx === PORTAL_PREVIEWS.length - 1 ? 'md:col-span-2' : '';
          return `
            <button
              type="button"
              data-portal-card="${portal.id}"
              aria-pressed="${isSelected ? 'true' : 'false'}"
              class="${fullWidthLast} ae-glass ae-glass-hover text-left rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5 cursor-pointer ${
                isSelected ? 'border-cyan-400/60 bg-slate-900/80 shadow-[0_12px_40px_-10px_rgba(0,240,255,0.22)]' : ''
              }"
            >
              <div class="space-y-3">
                <div class="flex items-center justify-between gap-2 font-mono text-xs">
                  <span class="${accentBadge(portal.accent)} font-semibold">${portal.code}</span>
                  <span class="text-slate-400">${portal.releaseDate}</span>
                </div>
                <h3 class="font-display text-xl font-bold text-white">
                  ${portal.name}
                </h3>
                <p class="text-sm leading-relaxed text-slate-300">
                  ${portal.summary}
                </p>
              </div>
              <div class="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-slate-300">
                <span>${portal.phase}</span>
                <span class="${isSelected ? 'text-[#00F0FF]' : 'text-slate-400'}">
                  ${isSelected ? 'Inspecting ↓' : 'Inspect →'}
                </span>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Interactive Specification Inspector -->
      <div class="ae-glass ae-fade-up rounded-2xl p-6 sm:p-8">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div class="lg:col-span-5 space-y-3">
            <div class="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span class="${accentBadge(selected.accent)} font-semibold">${selected.code}</span>
              <span aria-hidden="true">·</span>
              <span>${selected.releaseDate}</span>
              <span aria-hidden="true">·</span>
              <span>${selected.phase}</span>
            </div>
            <h3 class="font-display text-2xl font-bold text-white">
              ${selected.name}
            </h3>
            <p class="text-sm leading-relaxed text-slate-300">
              ${selected.summary}
            </p>
          </div>

          <div class="lg:col-span-7 space-y-4 lg:border-l lg:border-white/10 lg:pl-8">
            <div class="font-mono text-xs font-semibold text-slate-400">
              Key Technical Capabilities
            </div>
            <ul class="space-y-2.5 text-sm text-slate-300">
              ${selected.specs
                .map(
                  (spec) => `
                <li class="flex items-start gap-2.5">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]"></span>
                  <span>${spec}</span>
                </li>
              `
                )
                .join('')}
            </ul>
            <div class="pt-2">
              <button
                type="button"
                data-inspect-route="${selected.route}"
                class="ae-btn-secondary min-h-[44px] rounded-xl px-4 py-2.5 font-mono text-xs font-semibold text-[#00F0FF] cursor-pointer"
              >
                Explore ${selected.route === 'bdmo' ? 'BdMO Warm-Up' : 'V1.0 Portals'} Route →
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    glanceSection.querySelector('#glance-all-portals-btn').addEventListener('click', () => {
      navigateTo('portals');
    });

    glanceSection.querySelectorAll('[data-portal-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePortalId = btn.getAttribute('data-portal-card');
        renderGlance();
      });
    });

    glanceSection.querySelector('[data-inspect-route]')?.addEventListener('click', (e) => {
      navigateTo(e.currentTarget.getAttribute('data-inspect-route'));
    });
  }

  renderGlance();
  page.appendChild(glanceSection);

  // ---------------------------------------------------------------------------
  // 5. INTERACTIVE MINI-WIDGET (60s GUEST MATH PREVIEW)
  // ---------------------------------------------------------------------------
  const widgetSection = document.createElement('section');
  widgetSection.id = 'guest-math-preview';
  widgetSection.className = 'space-y-8';

  let activeIdx = 0;
  let secondsLeft = 60;
  let sprintRunning = false;
  let sprintTimer = null;
  let showHint = false;
  let lastResult = null;

  function stopSprintTimer() {
    if (sprintTimer !== null) {
      window.clearInterval(sprintTimer);
      sprintTimer = null;
    }
    sprintRunning = false;
  }
  cleanupCallbacks.push(stopSprintTimer);

  function startSprintTimer() {
    if (sprintRunning || lastResult) return;
    sprintRunning = true;
    sprintTimer = window.setInterval(() => {
      secondsLeft = Math.max(0, secondsLeft - 1);
      const timerEl = widgetSection.querySelector('#guest-sprint-clock');
      if (timerEl) {
        timerEl.textContent = `00:${pad2(secondsLeft)}`;
        if (secondsLeft <= 15) {
          timerEl.classList.add('text-[#F59E0B]');
        }
      }
      if (secondsLeft === 0) {
        stopSprintTimer();
        const problem = OLYMPIAD_PROBLEMS[activeIdx];
        const outcome = store.recordGuestAttempt(problem.id, false, problem.difficultyElo, 0);
        lastResult = {
          isCorrect: false,
          timedOut: true,
          userAnswer: '—',
          delta: outcome.delta,
          newElo: outcome.newElo,
        };
        renderWidget();
      }
    }, 1000);
  }

  function selectProblem(index) {
    stopSprintTimer();
    activeIdx = index;
    secondsLeft = 60;
    showHint = false;
    lastResult = null;
    renderWidget();
  }

  function renderWidget() {
    const st = store.getState();
    const problem = OLYMPIAD_PROBLEMS[activeIdx];

    widgetSection.innerHTML = `
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div class="space-y-2">
          <div class="font-mono text-xs font-medium text-[#F59E0B]">
            04. 60s Guest Math Preview
          </div>
          <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Interactive Olympiad Calculation &amp; ELO Simulator
          </h2>
        </div>
        <div class="ae-glass flex items-center justify-between sm:justify-start gap-4 rounded-xl px-4 py-3">
          <div class="text-xs text-slate-400">Simulated Guest ELO</div>
          <div class="font-mono text-lg font-bold text-[#00F0FF] tabular-nums">${st.guestElo}</div>
        </div>
      </div>

      <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
        <div class="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
          <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Sample Olympiad Problems">
            ${OLYMPIAD_PROBLEMS.map((p, i) => {
              const active = i === activeIdx;
              const solved = st.solvedProblemIds.includes(p.id);
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${active ? 'true' : 'false'}"
                  data-problem-tab="${i}"
                  class="min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#00F0FF] text-[#03050C] shadow-[0_0_20px_-6px_rgba(0,240,255,0.6)]'
                      : 'border border-white/10 bg-slate-950/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }"
                >
                  ${p.domain} · ${p.difficultyElo}${solved ? ' ✓' : ''}
                </button>
              `;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <div class="min-h-[40px] inline-flex items-center rounded-xl border border-white/10 bg-[#03050C] px-3.5 py-2 font-mono text-sm font-bold tabular-nums ${
              secondsLeft <= 15 ? 'text-[#F59E0B]' : 'text-white'
            }">
              <span class="text-slate-400 font-normal mr-1.5">Clock</span>
              <span id="guest-sprint-clock">00:${pad2(secondsLeft)}</span>
            </div>
            ${
              !sprintRunning && !lastResult
                ? `<button
                    type="button"
                    id="start-sprint-btn"
                    class="ae-btn-secondary min-h-[40px] rounded-xl px-3.5 py-2 font-mono text-xs font-semibold text-[#00F0FF] cursor-pointer whitespace-nowrap"
                  >
                    Start 60s Clock
                  </button>`
                : ''
            }
            <button
              type="button"
              id="reset-sprint-btn"
              class="min-h-[40px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 font-mono text-xs text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
            >
              Reset
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div class="lg:col-span-7 space-y-4">
            <div class="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span class="text-[#8B5CF6] font-semibold">${problem.domain}</span>
              <span aria-hidden="true">·</span>
              <span>Rated ${problem.difficultyElo} ELO</span>
              <span aria-hidden="true">·</span>
              <span>${problem.title}</span>
            </div>

            <div class="rounded-xl border border-white/10 bg-[#03050C]/90 p-5 sm:p-6 space-y-3">
              <p class="text-base leading-relaxed text-slate-200">
                ${problem.promptPrefix}
              </p>
              <div id="problem-math-display" class="py-2 text-lg text-white"></div>
              <p class="text-base leading-relaxed text-slate-200">
                ${problem.promptSuffix}
              </p>
            </div>

            <button
              type="button"
              id="toggle-hint-btn"
              class="min-h-[36px] font-mono text-xs font-medium text-slate-400 hover:text-[#00F0FF] cursor-pointer"
            >
              ${showHint ? 'Hide Strategy Hint' : 'Reveal Strategy Hint'}
            </button>

            ${
              showHint
                ? `<div class="ae-fade-up rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 p-4 text-xs leading-relaxed text-slate-200">
                    <span class="font-mono font-semibold text-[#8B5CF6] block mb-1">Hint:</span>
                    ${problem.hint}
                  </div>`
                : ''
            }
          </div>

          <div class="lg:col-span-5 flex flex-col justify-between rounded-xl border border-white/10 bg-slate-950/60 p-5 sm:p-6 space-y-5">
            ${
              lastResult
                ? `
              <div class="ae-fade-up space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span class="font-mono text-xs font-semibold ${
                    lastResult.isCorrect ? 'text-[#00F0FF]' : 'text-[#F59E0B]'
                  }">
                    ${
                      lastResult.timedOut
                        ? 'Time Expired (00:00)'
                        : lastResult.isCorrect
                        ? 'Verified Solution'
                        : 'Incorrect Answer'
                    }
                  </span>
                  <span class="font-mono text-sm font-bold tabular-nums ${
                    lastResult.delta >= 0 ? 'text-[#00F0FF]' : 'text-[#F59E0B]'
                  }">
                    ${lastResult.delta > 0 ? `+${lastResult.delta}` : lastResult.delta} ELO → ${lastResult.newElo}
                  </span>
                </div>

                <div class="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div class="rounded-xl border border-white/10 bg-[#03050C] p-3">
                    <div class="text-slate-400">Your Input</div>
                    <div class="mt-1 text-base font-bold text-white">${lastResult.userAnswer}</div>
                  </div>
                  <div class="rounded-xl border border-white/10 bg-[#03050C] p-3">
                    <div class="text-slate-400">Exact Answer</div>
                    <div class="mt-1 text-base font-bold text-[#00F0FF]">${problem.answer}</div>
                  </div>
                </div>

                <div class="space-y-2">
                  <div class="font-mono text-xs font-semibold text-slate-300">Formal Proof Sketch</div>
                  <div id="problem-proof-display" class="rounded-xl border border-white/10 bg-[#03050C] p-3.5 text-xs text-slate-200 overflow-x-auto"></div>
                </div>

                <button
                  type="button"
                  id="next-problem-btn"
                  class="ae-btn-primary min-h-[44px] w-full rounded-xl px-4 py-2.5 text-xs font-bold cursor-pointer"
                >
                  Next Olympiad Problem →
                </button>
              </div>
            `
                : `
              <form id="guest-answer-form" class="space-y-4">
                <div class="space-y-1.5">
                  <label for="guest-answer-input" class="font-display text-base font-semibold text-white block">
                    Submit Integer Answer
                  </label>
                  <p class="text-xs text-slate-400">
                    Clock begins automatically when you focus the answer field or start the timer.
                  </p>
                </div>

                <input
                  id="guest-answer-input"
                  type="text"
                  inputmode="numeric"
                  autocomplete="off"
                  placeholder="Enter exact value (e.g. 8)"
                  class="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#03050C] px-4 py-3 font-mono text-base text-white placeholder-slate-500 focus:border-[#00F0FF] focus:outline-none"
                />

                <button
                  type="submit"
                  class="ae-btn-primary min-h-[44px] w-full rounded-xl px-5 py-3 text-sm font-bold cursor-pointer"
                >
                  Verify &amp; Compute ELO Delta
                </button>
              </form>

              <div class="border-t border-white/10 pt-4 font-mono text-xs text-slate-400 space-y-1.5">
                <div class="flex justify-between">
                  <span>Current Guest Rating</span>
                  <span class="text-slate-200">${st.guestElo} ELO</span>
                </div>
                <div class="flex justify-between">
                  <span>Target Problem Difficulty</span>
                  <span class="text-[#8B5CF6]">${problem.difficultyElo} ELO</span>
                </div>
              </div>
            `
            }
          </div>
        </div>
      </div>
    `;

    renderMathInto(widgetSection.querySelector('#problem-math-display'), problem.latex, true);
    if (lastResult) {
      renderMathInto(widgetSection.querySelector('#problem-proof-display'), problem.proofLatex, true);
    }

    widgetSection.querySelectorAll('[data-problem-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        selectProblem(Number(tab.getAttribute('data-problem-tab')));
      });
    });

    widgetSection.querySelector('#start-sprint-btn')?.addEventListener('click', () => {
      startSprintTimer();
      renderWidget();
    });

    widgetSection.querySelector('#reset-sprint-btn').addEventListener('click', () => {
      selectProblem(activeIdx);
    });

    widgetSection.querySelector('#toggle-hint-btn').addEventListener('click', () => {
      showHint = !showHint;
      renderWidget();
    });

    const inputEl = widgetSection.querySelector('#guest-answer-input');
    if (inputEl) {
      inputEl.addEventListener('focus', () => {
        if (!sprintRunning) {
          startSprintTimer();
          widgetSection.querySelector('#start-sprint-btn')?.remove();
        }
      });
    }

    widgetSection.querySelector('#guest-answer-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (inputEl ? inputEl.value : '').trim();
      if (!val) return;
      stopSprintTimer();
      const isCorrect = problem.acceptedAnswers.includes(val);
      const outcome = store.recordGuestAttempt(
        problem.id,
        isCorrect,
        problem.difficultyElo,
        secondsLeft
      );
      lastResult = {
        isCorrect,
        timedOut: false,
        userAnswer: val,
        delta: outcome.delta,
        newElo: outcome.newElo,
      };
      renderWidget();
    });

    widgetSection.querySelector('#next-problem-btn')?.addEventListener('click', () => {
      selectProblem((activeIdx + 1) % OLYMPIAD_PROBLEMS.length);
    });
  }

  renderWidget();
  page.appendChild(widgetSection);

  // ---------------------------------------------------------------------------
  // 6. INTERACTIVE LAUNCH FAQ ACCORDION
  // ---------------------------------------------------------------------------
  const faqSection = document.createElement('section');
  faqSection.className = 'space-y-8';
  let openFaqId = HOME_FAQS[0].id;

  function renderFaq() {
    faqSection.innerHTML = `
      <div class="space-y-2">
        <div class="font-mono text-xs font-medium text-[#00F0FF]">
          05. Launch &amp; Architecture FAQ
        </div>
        <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Frequently Asked Questions
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        ${HOME_FAQS.map((item) => {
          const isOpen = item.id === openFaqId;
          return `
            <div class="ae-glass ae-glass-hover rounded-2xl overflow-hidden ${isOpen ? 'border-cyan-400/50 bg-slate-900/75' : ''}">
              <button
                type="button"
                data-faq-toggle="${item.id}"
                aria-expanded="${isOpen ? 'true' : 'false'}"
                class="w-full p-6 sm:p-8 text-left flex items-start justify-between gap-4 cursor-pointer"
              >
                <span class="font-display text-base sm:text-lg font-bold text-white leading-snug">
                  ${item.q}
                </span>
                <span class="font-mono text-xs font-semibold text-[#00F0FF] shrink-0 pt-1">
                  ${isOpen ? 'Close −' : 'Read +'}
                </span>
              </button>
              ${
                isOpen
                  ? `<div class="ae-fade-up border-t border-white/10 px-6 pb-6 pt-4 sm:px-8 sm:pb-8 text-sm leading-relaxed text-slate-300">
                      ${item.a}
                    </div>`
                  : ''
              }
            </div>
          `;
        }).join('')}
      </div>
    `;

    faqSection.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-faq-toggle');
        openFaqId = openFaqId === id ? null : id;
        renderFaq();
      });
    });
  }

  renderFaq();
  page.appendChild(faqSection);

  page._cleanup = () => {
    cleanupCallbacks.forEach((fn) => fn());
  };

  return page;
}
