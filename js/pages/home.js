/**
 * Page 1: Home View (JS-Driven)
 * Sections:
 * 1. Hero + Live Countdown Clock (Dec 16, 2026 00:00:00 GMT+0600)
 * 2. Genesis Early-Bird Cohort Interactive Tracker (First 50 Singularity, Next 100 Pro)
 * 3. V1.0 At-a-Glance Grid (Dec 16 Portals #00/#06/#07, Dec 20 #10, Dec 21-22 BdMO)
 * 4. Interactive Mini-Widget (60s Guest Math Preview with KaTeX & Simulated ELO)
 */

import { OLYMPIAD_PROBLEMS, PORTAL_PREVIEWS, store } from '../store.js';
import { renderMathInto } from '../katexHelper.js';
import { navigateTo } from '../router.js';

const LAUNCH_TARGET_MS = new Date('2026-12-16T00:00:00+06:00').getTime();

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
  page.className = 'mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8 space-y-20';

  const cleanupCallbacks = [];

  // ---------------------------------------------------------------------------
  // 1. HERO SECTION + LIVE COUNTDOWN CLOCK
  // ---------------------------------------------------------------------------
  const heroSection = document.createElement('section');
  heroSection.className = 'grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12';

  const initialParts = getCountdownParts();

  heroSection.innerHTML = `
    <div class="lg:col-span-7 flex flex-col justify-between space-y-8 py-2">
      <div class="space-y-5">
        <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
          <span class="text-[#00F0FF] font-mono">Olympiad Edge Ecosystem</span>
          <span aria-hidden="true">·</span>
          <span>Genesis Launch Dec 16, 2026</span>
          <span aria-hidden="true">·</span>
          <span class="font-mono text-slate-300">arithmoedge.com</span>
        </div>

        <h1 class="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem] ae-text-balance">
          The World's First Real-Time ELO-Rated Competitive Mathematics &amp; Olympiad Ecosystem
        </h1>

        <p class="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Engineered for serious problem solvers. Compete in live rated Olympiad rounds,
          track multi-domain ELO telemetry, and author formal challenges in Forge Studio when
          <span class="font-mono font-semibold text-[#00F0FF]">arithmoedge.com</span> goes live
          on <strong class="font-semibold text-white">December 16, 2026</strong>.
        </p>
      </div>

      <div class="space-y-6">
        <div class="flex flex-wrap items-center gap-4">
          <button
            type="button"
            id="hero-claim-cta"
            class="inline-flex items-center justify-center rounded-xl bg-[#00F0FF] px-6 py-3.5 text-sm font-bold text-[#060913] ae-glow-cyan transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
          >
            Claim Genesis Early-Bird @handle
          </button>
          <button
            type="button"
            id="hero-preview-cta"
            class="inline-flex items-center justify-center rounded-xl border border-slate-700/90 bg-slate-900/75 px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors duration-150 hover:border-[#00F0FF]/50 hover:text-[#00F0FF] cursor-pointer"
          >
            Try 60s Guest Math Preview
          </button>
        </div>

        <div class="grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-5 max-w-xl">
          <div>
            <div class="font-mono text-xl font-bold text-white tabular-nums">150</div>
            <div class="text-xs text-slate-400">Early-Bird Cohort Spots</div>
          </div>
          <div>
            <div class="font-mono text-xl font-bold text-[#00F0FF] tabular-nums">4 Portals</div>
            <div class="text-xs text-slate-400">Dec 16–20 Rollout</div>
          </div>
          <div>
            <div class="font-mono text-xl font-bold text-[#F59E0B] tabular-nums">Dec 21–22</div>
            <div class="text-xs text-slate-400">BdMO Warm-Up Event</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column: Real-Time Genesis Launch Countdown Clock -->
    <div class="lg:col-span-5 flex">
      <div class="ae-glass flex w-full flex-col justify-between rounded-2xl p-6 sm:p-8">
        <div class="space-y-2 border-b border-slate-800/80 pb-5">
          <div class="flex items-center justify-between gap-3">
            <span class="font-mono text-xs font-semibold text-[#00F0FF]">
              V1.0 Genesis Countdown
            </span>
            <span class="font-mono text-xs text-slate-400">GMT+0600</span>
          </div>
          <h2 class="font-display text-xl font-semibold text-white">
            December 16, 2026 · 00:00:00
          </h2>
          <p class="text-xs leading-relaxed text-slate-400">
            Synchronized launch clock for <span class="font-mono text-slate-200">arithmoedge.com</span>
            opening Portal #00 Core, Portal #06 Contests, and Portal #07 Standings.
          </p>
        </div>

        <div class="my-6 grid grid-cols-4 gap-2.5 sm:gap-3" role="timer" aria-live="off">
          <div class="rounded-xl border border-slate-800 bg-[#050811]/90 px-2 py-4 text-center">
            <div id="cd-days" class="font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl tabular-nums">
              ${pad2(initialParts.days)}
            </div>
            <div class="mt-1 font-mono text-[11px] text-slate-400">Days</div>
          </div>
          <div class="rounded-xl border border-slate-800 bg-[#050811]/90 px-2 py-4 text-center">
            <div id="cd-hours" class="font-mono text-3xl font-bold tracking-tight text-[#00F0FF] sm:text-4xl tabular-nums">
              ${pad2(initialParts.hours)}
            </div>
            <div class="mt-1 font-mono text-[11px] text-slate-400">Hours</div>
          </div>
          <div class="rounded-xl border border-slate-800 bg-[#050811]/90 px-2 py-4 text-center">
            <div id="cd-minutes" class="font-mono text-3xl font-bold tracking-tight text-[#8B5CF6] sm:text-4xl tabular-nums">
              ${pad2(initialParts.minutes)}
            </div>
            <div class="mt-1 font-mono text-[11px] text-slate-400">Mins</div>
          </div>
          <div class="rounded-xl border border-slate-800 bg-[#050811]/90 px-2 py-4 text-center">
            <div id="cd-seconds" class="font-mono text-3xl font-bold tracking-tight text-[#F59E0B] sm:text-4xl tabular-nums">
              ${pad2(initialParts.seconds)}
            </div>
            <div class="mt-1 font-mono text-[11px] text-slate-400">Secs</div>
          </div>
        </div>

        <div id="cd-status-line" class="space-y-3 border-t border-slate-800/80 pt-5 text-xs text-slate-300">
          <div class="flex items-center justify-between">
            <span class="text-slate-400">Official Launch Domain</span>
            <span class="font-mono font-semibold text-[#00F0FF]">https://arithmoedge.com</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400">Forge Studio Unlock (#10)</span>
            <span class="font-mono text-slate-200">Dec 20, 2026</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-slate-400">BdMO Warm-Up Championship</span>
            <span class="font-mono text-[#F59E0B]">Dec 21–22, 2026</span>
          </div>
        </div>
      </div>
    </div>
  `;

  page.appendChild(heroSection);

  // Countdown tick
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
  // 2. GENESIS EARLY-BIRD COHORT INTERACTIVE TRACKER
  // ---------------------------------------------------------------------------
  const cohortSection = document.createElement('section');
  cohortSection.id = 'genesis-cohort-section';
  cohortSection.className = 'space-y-6';

  function renderCohort() {
    const st = store.getState();
    const singPct = Math.round((st.singularityClaimed / st.singularityCap) * 100);
    const proPct = Math.round((st.proClaimed / st.proCap) * 100);
    const singRemaining = st.singularityCap - st.singularityClaimed;
    const proRemaining = st.proCap - st.proClaimed;
    const totalClaimed = st.singularityClaimed + st.proClaimed;
    const totalCap = st.singularityCap + st.proCap;

    cohortSection.innerHTML = `
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div class="space-y-2">
          <div class="font-mono text-xs font-medium text-[#00F0FF]">
            01. Genesis Early-Bird Cohort
          </div>
          <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Verified @handle Allocation Tracker
          </h2>
          <p class="max-w-2xl text-sm leading-relaxed text-slate-300">
            The first 150 verified <span class="font-mono text-slate-100">@handle</span> signups
            receive complimentary Founding access at V1.0 launch on
            <span class="font-mono text-[#00F0FF]">arithmoedge.com</span>.
          </p>
        </div>
        <div class="font-mono text-sm text-slate-300 tabular-nums">
          Total Reserved: <span class="font-bold text-white">${totalClaimed}</span> / ${totalCap}
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <!-- Tier 1: First 50 Founding Singularity -->
        <div class="lg:col-span-6 ae-glass rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-xs font-semibold text-[#00F0FF]">
                Tier 01 · Spots #01 – #50
              </span>
              <span class="font-mono text-xs text-slate-300 tabular-nums">
                ${singRemaining > 0 ? `${singRemaining} spots open` : 'Tier Filled'}
              </span>
            </div>
            <h3 class="font-display text-xl font-bold text-white">
              3 Months Free Founding Singularity
            </h3>
            <p class="text-sm text-slate-400">
              Awarded exclusively to the first 50 verified <span class="font-mono text-slate-200">@handles</span>
              during V1.0 Genesis onboarding.
            </p>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between font-mono text-xs tabular-nums">
              <span class="text-slate-300">Cohort Progress</span>
              <span class="text-[#00F0FF] font-semibold">${st.singularityClaimed} / ${st.singularityCap} (${singPct}%)</span>
            </div>
            <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-900 border border-slate-800">
              <div
                class="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#8B5CF6] transition-all duration-300"
                style="width: ${singPct}%"
              ></div>
            </div>
          </div>

          <ul class="space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
            <li class="flex items-center justify-between">
              <span>Unlimited Rated Contest Arenas &amp; ELO Telemetry</span>
              <span class="font-mono text-[#00F0FF]">Included</span>
            </li>
            <li class="flex items-center justify-between">
              <span>Early Forge Studio Problem Authoring (#10)</span>
              <span class="font-mono text-[#00F0FF]">Included</span>
            </li>
            <li class="flex items-center justify-between">
              <span>Permanent Genesis Singularity Crest &amp; BdMO Priority Seed</span>
              <span class="font-mono text-[#00F0FF]">Included</span>
            </li>
          </ul>
        </div>

        <!-- Tier 2: Next 100 Founding Pro -->
        <div class="lg:col-span-6 ae-glass rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-xs font-semibold text-[#8B5CF6]">
                Tier 02 · Spots #51 – #150
              </span>
              <span class="font-mono text-xs text-slate-300 tabular-nums">
                ${singRemaining > 0 ? 'Unlocks after #50' : `${proRemaining} spots open`}
              </span>
            </div>
            <h3 class="font-display text-xl font-bold text-white">
              3 Months Free Founding Pro
            </h3>
            <p class="text-sm text-slate-400">
              Automatically unlocked for verified signups #51 through #150 immediately once
              Founding Singularity reaches capacity.
            </p>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between font-mono text-xs tabular-nums">
              <span class="text-slate-300">Cohort Progress</span>
              <span class="text-[#8B5CF6] font-semibold">${st.proClaimed} / ${st.proCap} (${proPct}%)</span>
            </div>
            <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-900 border border-slate-800">
              <div
                class="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] transition-all duration-300"
                style="width: ${proPct}%"
              ></div>
            </div>
          </div>

          <ul class="space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
            <li class="flex items-center justify-between">
              <span>Full Rated Contests (#06) &amp; Standings (#07)</span>
              <span class="font-mono text-[#8B5CF6]">Included</span>
            </li>
            <li class="flex items-center justify-between">
              <span>Domain ELO Breakdown (NT / ALG / GEO / COMB)</span>
              <span class="font-mono text-[#8B5CF6]">Included</span>
            </li>
            <li class="flex items-center justify-between">
              <span>Complete BdMO Warm-Up Solution Editorials</span>
              <span class="font-mono text-[#8B5CF6]">Included</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Interactive @handle Reservation Bar -->
      <div class="ae-glass rounded-2xl p-6">
        ${
          st.claimedHandle
            ? `
          <div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div class="space-y-1.5">
              <div class="font-mono text-xs font-semibold text-[#00F0FF]">
                Genesis Allocation Confirmed (Preview Simulation)
              </div>
              <div class="font-display text-xl font-bold text-white">
                @${st.claimedHandle} · Rank #${st.claimedRank} — ${st.claimedTier}
              </div>
              <p class="text-xs text-slate-400">
                Your simulated Genesis pass is queued for Dec 16, 2026 verification on
                <span class="font-mono text-slate-200">arithmoedge.com</span>.
              </p>
            </div>
            <button
              type="button"
              id="reset-handle-btn"
              class="rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] cursor-pointer whitespace-nowrap shrink-0"
            >
              Test Another @handle
            </button>
          </div>
        `
            : `
          <form id="cohort-handle-form" class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div class="space-y-1">
              <label for="genesis-handle-input" class="font-display text-base font-semibold text-white block">
                Simulate Your Early-Bird @handle Reservation
              </label>
              <p class="text-xs text-slate-400">
                Preview live cohort progression before V1.0 registration opens Dec 16 on
                <span class="font-mono text-slate-200">arithmoedge.com</span>.
              </p>
            </div>
            <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div class="relative flex items-center">
                <span class="pointer-events-none absolute left-3.5 font-mono text-sm text-[#00F0FF]">@</span>
                <input
                  id="genesis-handle-input"
                  type="text"
                  maxlength="20"
                  placeholder="euler_2026"
                  aria-label="Desired Arithmo-Edge handle"
                  class="w-full sm:w-56 rounded-xl border border-slate-700 bg-[#050811] py-2.5 pl-8 pr-4 font-mono text-sm text-white placeholder-slate-500 focus:border-[#00F0FF] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                class="rounded-xl bg-[#00F0FF] px-5 py-2.5 text-sm font-bold text-[#060913] transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
              >
                Reserve Spot #${totalClaimed + 1}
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

    const resetBtn = cohortSection.querySelector('#reset-handle-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        store.resetHandleSimulation();
      });
    }
  }

  renderCohort();
  const unsubCohort = store.subscribe(() => renderCohort());
  cleanupCallbacks.push(unsubCohort);
  page.appendChild(cohortSection);

  // ---------------------------------------------------------------------------
  // 3. V1.0 AT-A-GLANCE GRID
  // ---------------------------------------------------------------------------
  const glanceSection = document.createElement('section');
  glanceSection.className = 'space-y-6';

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
            02. V1.0 At-a-Glance Architecture
          </div>
          <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Five-Day Rollout Across Portals &amp; Championships
          </h2>
        </div>
        <button
          type="button"
          id="glance-all-portals-btn"
          class="text-left sm:text-right font-mono text-xs font-semibold text-[#00F0FF] hover:underline cursor-pointer"
        >
          Open Full V1.0 Portals Route →
        </button>
      </div>

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        ${PORTAL_PREVIEWS.map((portal, idx) => {
          const isSelected = portal.id === activePortalId;
          const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
          return `
            <button
              type="button"
              data-portal-card="${portal.id}"
              aria-pressed="${isSelected ? 'true' : 'false'}"
              class="${spanClass} ae-glass ae-glass-hover text-left rounded-2xl p-6 flex flex-col justify-between gap-4 cursor-pointer ${
                isSelected ? 'border-[#00F0FF]/60 bg-slate-900/85' : ''
              }"
            >
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2 font-mono text-xs">
                  <span class="${accentBadge(portal.accent)} font-semibold">${portal.code}</span>
                  <span class="text-slate-400">${portal.releaseDate}</span>
                </div>
                <h3 class="font-display text-lg font-bold text-white">
                  ${portal.name}
                </h3>
                <p class="text-sm leading-relaxed text-slate-400">
                  ${portal.summary}
                </p>
              </div>
              <div class="flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-xs text-slate-300">
                <span>${portal.phase}</span>
                <span class="${isSelected ? 'text-[#00F0FF]' : 'text-slate-500'}">
                  ${isSelected ? 'Inspecting ↓' : 'Inspect →'}
                </span>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Interactive Specification Inspector -->
      <div class="ae-glass rounded-2xl p-6 sm:p-8">
        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div class="space-y-3 lg:max-w-xl">
            <div class="flex items-center gap-2 font-mono text-xs text-slate-400">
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

          <div class="flex-1 space-y-3 lg:border-l lg:border-slate-800/80 lg:pl-8">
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
            <div class="pt-3">
              <button
                type="button"
                data-inspect-route="${selected.route}"
                class="rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-4 py-2 font-mono text-xs font-semibold text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/20 cursor-pointer"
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

    const inspectBtn = glanceSection.querySelector('[data-inspect-route]');
    if (inspectBtn) {
      inspectBtn.addEventListener('click', () => {
        navigateTo(inspectBtn.getAttribute('data-inspect-route'));
      });
    }
  }

  renderGlance();
  page.appendChild(glanceSection);

  // ---------------------------------------------------------------------------
  // 4. INTERACTIVE MINI-WIDGET (60s GUEST MATH PREVIEW)
  // ---------------------------------------------------------------------------
  const widgetSection = document.createElement('section');
  widgetSection.id = 'guest-math-preview';
  widgetSection.className = 'space-y-6';

  let activeIdx = 0;
  let secondsLeft = 60;
  let sprintRunning = false;
  let sprintTimer = null;
  let showHint = false;
  let lastResult = null; // { isCorrect, userAnswer, delta, newElo, timedOut }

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
            03. 60s Guest Math Preview
          </div>
          <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Interactive Olympiad Calculation &amp; ELO Simulator
          </h2>
        </div>
        <div class="ae-glass flex items-center gap-4 rounded-xl px-4 py-2.5">
          <div class="text-xs text-slate-400">Simulated Guest ELO</div>
          <div class="font-mono text-lg font-bold text-[#00F0FF] tabular-nums">${st.guestElo}</div>
        </div>
      </div>

      <div class="ae-glass rounded-2xl p-6 sm:p-8 space-y-6">
        <!-- Problem Selector Tabs + Live 60s Clock -->
        <div class="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 md:flex-row md:items-center">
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
                  class="rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#00F0FF] text-[#060913]'
                      : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white'
                  }"
                >
                  ${p.domain} · ${p.difficultyElo}${solved ? ' ✓' : ''}
                </button>
              `;
            }).join('')}
          </div>

          <div class="flex items-center gap-3">
            <div class="rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2 font-mono text-sm font-bold tabular-nums ${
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
                    class="rounded-lg border border-[#00F0FF]/45 bg-[#00F0FF]/10 px-3.5 py-2 font-mono text-xs font-semibold text-[#00F0FF] hover:bg-[#00F0FF]/20 cursor-pointer whitespace-nowrap"
                  >
                    Start 60s Clock
                  </button>`
                : ''
            }
            <button
              type="button"
              id="reset-sprint-btn"
              class="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 font-mono text-xs text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
            >
              Reset
            </button>
          </div>
        </div>

        <!-- Problem Statement Stage -->
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div class="lg:col-span-7 space-y-4">
            <div class="flex items-center gap-2 font-mono text-xs text-slate-400">
              <span class="text-[#8B5CF6]">${problem.domain}</span>
              <span aria-hidden="true">·</span>
              <span>Rated ${problem.difficultyElo} ELO</span>
              <span aria-hidden="true">·</span>
              <span>${problem.title}</span>
            </div>

            <div class="rounded-xl border border-slate-800/90 bg-[#050811]/90 p-5 sm:p-6 space-y-3">
              <p class="text-base leading-relaxed text-slate-200">
                ${problem.promptPrefix}
              </p>
              <div id="problem-math-display" class="py-2 text-lg text-white"></div>
              <p class="text-base leading-relaxed text-slate-200">
                ${problem.promptSuffix}
              </p>
            </div>

            <div class="flex items-center gap-4">
              <button
                type="button"
                id="toggle-hint-btn"
                class="font-mono text-xs font-medium text-slate-400 hover:text-[#00F0FF] cursor-pointer"
              >
                ${showHint ? 'Hide Strategy Hint' : 'Reveal Strategy Hint'}
              </button>
            </div>

            ${
              showHint
                ? `<div class="rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 p-4 text-xs leading-relaxed text-slate-200">
                    <span class="font-mono font-semibold text-[#8B5CF6] block mb-1">Hint:</span>
                    ${problem.hint}
                  </div>`
                : ''
            }
          </div>

          <!-- Answer Submission & ELO Telemetry -->
          <div class="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800/90 bg-slate-950/60 p-5 sm:p-6 space-y-5">
            ${
              lastResult
                ? `
              <div class="space-y-4">
                <div class="flex items-center justify-between border-b border-slate-800 pb-3">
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
                  <div class="rounded-lg border border-slate-800 bg-[#050811] p-3">
                    <div class="text-slate-400">Your Input</div>
                    <div class="mt-1 text-base font-bold text-white">${lastResult.userAnswer}</div>
                  </div>
                  <div class="rounded-lg border border-slate-800 bg-[#050811] p-3">
                    <div class="text-slate-400">Exact Answer</div>
                    <div class="mt-1 text-base font-bold text-[#00F0FF]">${problem.answer}</div>
                  </div>
                </div>

                <div class="space-y-2">
                  <div class="font-mono text-xs font-semibold text-slate-300">Formal Proof Sketch</div>
                  <div id="problem-proof-display" class="rounded-lg border border-slate-800/80 bg-[#050811] p-3.5 text-xs text-slate-200 overflow-x-auto"></div>
                </div>

                <div class="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    id="next-problem-btn"
                    class="flex-1 rounded-xl bg-[#00F0FF] px-4 py-2.5 text-xs font-bold text-[#060913] cursor-pointer"
                  >
                    Next Olympiad Problem →
                  </button>
                </div>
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
                  class="w-full rounded-xl border border-slate-700 bg-[#050811] px-4 py-3 font-mono text-base text-white placeholder-slate-500 focus:border-[#00F0FF] focus:outline-none"
                />

                <button
                  type="submit"
                  class="w-full rounded-xl bg-[#00F0FF] px-5 py-3 text-sm font-bold text-[#060913] transition-opacity hover:opacity-90 cursor-pointer"
                >
                  Verify &amp; Compute ELO Delta
                </button>
              </form>

              <div class="border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-400 space-y-1.5">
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

    // Hydrate KaTeX expressions
    renderMathInto(widgetSection.querySelector('#problem-math-display'), problem.latex, true);
    if (lastResult) {
      renderMathInto(widgetSection.querySelector('#problem-proof-display'), problem.proofLatex, true);
    }

    // Bind events
    widgetSection.querySelectorAll('[data-problem-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        selectProblem(Number(tab.getAttribute('data-problem-tab')));
      });
    });

    const startBtn = widgetSection.querySelector('#start-sprint-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        startSprintTimer();
        renderWidget();
      });
    }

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
          const btn = widgetSection.querySelector('#start-sprint-btn');
          if (btn) btn.remove();
        }
      });
    }

    const answerForm = widgetSection.querySelector('#guest-answer-form');
    if (answerForm) {
      answerForm.addEventListener('submit', (e) => {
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
    }

    const nextBtn = widgetSection.querySelector('#next-problem-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        selectProblem((activeIdx + 1) % OLYMPIAD_PROBLEMS.length);
      });
    }
  }

  renderWidget();
  page.appendChild(widgetSection);

  page._cleanup = () => {
    cleanupCallbacks.forEach((fn) => fn());
  };

  return page;
}
