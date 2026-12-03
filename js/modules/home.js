import { OLYMPIAD_PROBLEMS, store } from '../store.js';
import { renderMathInto } from '../katexHelper.js';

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

function initCountdown() {
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  if (!cdDays || !cdHours || !cdMinutes || !cdSeconds) return;

  const update = () => {
    const parts = getCountdownParts();
    cdDays.textContent = pad2(parts.days);
    cdHours.textContent = pad2(parts.hours);
    cdMinutes.textContent = pad2(parts.minutes);
    cdSeconds.textContent = pad2(parts.seconds);
  };

  update();
  window.setInterval(update, 1000);
}

function initHandleSyntaxChecker() {
  const inputEl = document.getElementById('genesis-handle-input');
  const feedbackEl = document.getElementById('handle-syntax-feedback');
  if (!inputEl || !feedbackEl) return;

  inputEl.addEventListener('input', () => {
    const clean = inputEl.value.trim().replace(/^@+/, '');
    if (!clean) {
      feedbackEl.textContent = 'Type a handle to validate format...';
      feedbackEl.className = 'font-mono text-xs text-slate-400';
      return;
    }
    if (/^[a-zA-Z0-9_]{3,20}$/.test(clean)) {
      feedbackEl.textContent = `✓ @${clean} is valid format (preview only — live minting opens Dec 16 at 00:00 BST on arithmoedge.com)`;
      feedbackEl.className = 'font-mono text-xs text-[#00F0FF]';
    } else {
      feedbackEl.textContent = 'Invalid format: use 3–20 letters, numbers, or underscores only.';
      feedbackEl.className = 'font-mono text-xs text-[#F59E0B]';
    }
  });
}

function initPortalGlanceInspector() {
  const cards = document.querySelectorAll('[data-portal-card]');
  const panels = document.querySelectorAll('[data-portal-inspector]');
  if (cards.length === 0 || panels.length === 0) return;

  function setActivePortal(portalId) {
    cards.forEach((btn) => {
      const id = btn.getAttribute('data-portal-card');
      const isSelected = id === portalId;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.classList.toggle('border-cyan-400/60', isSelected);
      btn.classList.toggle('bg-slate-900/80', isSelected);
      btn.classList.toggle('shadow-[0_12px_40px_-10px_rgba(0,240,255,0.22)]', isSelected);

      const labelEl = btn.querySelector('[data-inspect-label]');
      if (labelEl) {
        labelEl.textContent = isSelected ? 'Inspecting ↓' : 'Inspect →';
        labelEl.classList.toggle('text-[#00F0FF]', isSelected);
        labelEl.classList.toggle('text-slate-400', !isSelected);
      }
    });

    panels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-portal-inspector') === portalId;
      panel.classList.toggle('hidden', !isMatch);
    });
  }

  cards.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActivePortal(btn.getAttribute('data-portal-card'));
    });
  });
}

function initGuestMathPreview() {
  const widgetSection = document.getElementById('guest-math-preview');
  if (!widgetSection) return;

  let activeIdx = 0;
  let secondsLeft = 60;
  let sprintRunning = false;
  let sprintTimer = null;
  let showHint = false;
  let lastResult = null;

  const eloReadout = widgetSection.querySelector('#guest-elo-readout');
  const currentEloStat = widgetSection.querySelector('#guest-current-elo-stat');
  const targetEloStat = widgetSection.querySelector('#guest-target-elo-stat');
  const tabBtns = widgetSection.querySelectorAll('[data-problem-tab]');
  const timerEl = widgetSection.querySelector('#guest-sprint-clock');
  const timerBox = widgetSection.querySelector('#guest-sprint-clock-box');
  const startBtn = widgetSection.querySelector('#start-sprint-btn');
  const resetBtn = widgetSection.querySelector('#reset-sprint-btn');

  const domainEl = widgetSection.querySelector('#problem-domain-label');
  const diffEl = widgetSection.querySelector('#problem-diff-label');
  const titleEl = widgetSection.querySelector('#problem-title-label');
  const prefixEl = widgetSection.querySelector('#problem-prefix');
  const mathDisplayEl = widgetSection.querySelector('#problem-math-display');
  const suffixEl = widgetSection.querySelector('#problem-suffix');

  const toggleHintBtn = widgetSection.querySelector('#toggle-hint-btn');
  const hintBox = widgetSection.querySelector('#problem-hint-box');
  const hintTextEl = widgetSection.querySelector('#problem-hint-text');

  const formWrap = widgetSection.querySelector('#guest-form-wrap');
  const formEl = widgetSection.querySelector('#guest-answer-form');
  const inputEl = widgetSection.querySelector('#guest-answer-input');

  const resultWrap = widgetSection.querySelector('#guest-result-wrap');
  const resultStatusEl = widgetSection.querySelector('#guest-result-status');
  const resultDeltaEl = widgetSection.querySelector('#guest-result-delta');
  const resultUserEl = widgetSection.querySelector('#guest-result-user');
  const resultExactEl = widgetSection.querySelector('#guest-result-exact');
  const proofDisplayEl = widgetSection.querySelector('#problem-proof-display');
  const nextProblemBtn = widgetSection.querySelector('#next-problem-btn');

  function stopSprintTimer() {
    if (sprintTimer !== null) {
      window.clearInterval(sprintTimer);
      sprintTimer = null;
    }
    sprintRunning = false;
  }

  function syncClockDisplay() {
    if (timerEl) {
      timerEl.textContent = `00:${pad2(secondsLeft)}`;
    }
    if (timerBox) {
      timerBox.classList.toggle('text-[#F59E0B]', secondsLeft <= 15);
      timerBox.classList.toggle('text-white', secondsLeft > 15);
    }
  }

  function renderUI() {
    const st = store.getState();
    const problem = OLYMPIAD_PROBLEMS[activeIdx];

    if (eloReadout) eloReadout.textContent = String(st.guestElo);
    if (currentEloStat) currentEloStat.textContent = `${st.guestElo} ELO`;
    if (targetEloStat) targetEloStat.textContent = `${problem.difficultyElo} ELO`;

    tabBtns.forEach((tab) => {
      const idx = Number(tab.getAttribute('data-problem-tab'));
      const p = OLYMPIAD_PROBLEMS[idx];
      const active = idx === activeIdx;
      const solved = st.solvedProblemIds.includes(p.id);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.textContent = `${p.domain} · ${p.difficultyElo}${solved ? ' ✓' : ''}`;
      tab.className = `ae-tab-3d min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
        active
          ? 'bg-[#00F0FF] text-[#03050C] shadow-[0_0_20px_-6px_rgba(0,240,255,0.6)]'
          : 'border border-white/10 bg-slate-950/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
      }`;
    });

    syncClockDisplay();
    if (startBtn) {
      startBtn.classList.toggle('hidden', sprintRunning || Boolean(lastResult));
    }

    if (domainEl) domainEl.textContent = problem.domain;
    if (diffEl) diffEl.textContent = `Rated ${problem.difficultyElo} ELO`;
    if (titleEl) titleEl.textContent = problem.title;
    if (prefixEl) prefixEl.textContent = problem.promptPrefix;
    if (suffixEl) suffixEl.textContent = problem.promptSuffix;
    renderMathInto(mathDisplayEl, problem.latex, true);

    if (toggleHintBtn) {
      toggleHintBtn.textContent = showHint ? 'Hide Strategy Hint' : 'Reveal Strategy Hint';
    }
    if (hintBox && hintTextEl) {
      hintBox.classList.toggle('hidden', !showHint);
      hintTextEl.textContent = problem.hint;
    }

    if (lastResult) {
      formWrap?.classList.add('hidden');
      resultWrap?.classList.remove('hidden');

      if (resultStatusEl) {
        resultStatusEl.textContent = lastResult.timedOut
          ? 'Time Expired (00:00)'
          : lastResult.isCorrect
          ? 'Verified Solution'
          : 'Incorrect Answer';
        resultStatusEl.className = `font-mono text-xs font-semibold ${
          lastResult.isCorrect ? 'text-[#00F0FF]' : 'text-[#F59E0B]'
        }`;
      }
      if (resultDeltaEl) {
        resultDeltaEl.textContent = `${
          lastResult.delta > 0 ? `+${lastResult.delta}` : lastResult.delta
        } ELO → ${lastResult.newElo}`;
        resultDeltaEl.className = `font-mono text-sm font-bold tabular-nums ${
          lastResult.delta >= 0 ? 'text-[#00F0FF]' : 'text-[#F59E0B]'
        }`;
      }
      if (resultUserEl) resultUserEl.textContent = lastResult.userAnswer;
      if (resultExactEl) resultExactEl.textContent = problem.answer;
      renderMathInto(proofDisplayEl, problem.proofLatex, true);
    } else {
      formWrap?.classList.remove('hidden');
      resultWrap?.classList.add('hidden');
      if (inputEl) {
        inputEl.placeholder = `Enter exact value (e.g. ${problem.answer})`;
      }
    }
  }

  function startSprintTimer() {
    if (sprintRunning || lastResult) return;
    sprintRunning = true;
    startBtn?.classList.add('hidden');
    sprintTimer = window.setInterval(() => {
      secondsLeft = Math.max(0, secondsLeft - 1);
      syncClockDisplay();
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
        renderUI();
      }
    }, 1000);
  }

  function selectProblem(index) {
    stopSprintTimer();
    activeIdx = index;
    secondsLeft = 60;
    showHint = false;
    lastResult = null;
    if (inputEl) inputEl.value = '';
    renderUI();
  }

  tabBtns.forEach((tab) => {
    tab.addEventListener('click', () => {
      selectProblem(Number(tab.getAttribute('data-problem-tab')));
    });
  });

  startBtn?.addEventListener('click', startSprintTimer);
  resetBtn?.addEventListener('click', () => selectProblem(activeIdx));

  toggleHintBtn?.addEventListener('click', () => {
    showHint = !showHint;
    renderUI();
  });

  inputEl?.addEventListener('focus', () => {
    if (!sprintRunning && !lastResult) {
      startSprintTimer();
    }
  });

  formEl?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (inputEl ? inputEl.value : '').trim();
    if (!val) return;
    stopSprintTimer();
    const problem = OLYMPIAD_PROBLEMS[activeIdx];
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
    renderUI();
  });

  nextProblemBtn?.addEventListener('click', () => {
    selectProblem((activeIdx + 1) % OLYMPIAD_PROBLEMS.length);
  });

  renderUI();
}

function initFaqAccordion() {
  const buttons = document.querySelectorAll('[data-faq-toggle]');
  if (buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-faq-toggle');
      const currentlyOpen = btn.getAttribute('aria-expanded') === 'true';
      const nextOpenId = currentlyOpen ? null : targetId;

      buttons.forEach((otherBtn) => {
        const id = otherBtn.getAttribute('data-faq-toggle');
        const isOpen = id === nextOpenId;
        otherBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

        const indicator = otherBtn.querySelector('[data-faq-indicator]');
        if (indicator) {
          indicator.textContent = isOpen ? 'Close −' : 'Read +';
        }

        const card = otherBtn.closest('[data-faq-card]');
        if (card) {
          card.classList.toggle('border-cyan-400/50', isOpen);
          card.classList.toggle('bg-slate-900/75', isOpen);
        }

        const body = document.getElementById(`faq-body-${id}`);
        if (body) {
          body.classList.toggle('hidden', !isOpen);
        }
      });
    });
  });
}

export function initHomePage() {
  if (!document.getElementById('early-bird') && !document.getElementById('guest-math-preview')) {
    return;
  }
  initCountdown();
  initHandleSyntaxChecker();
  initPortalGlanceInspector();
  initGuestMathPreview();
  initFaqAccordion();
}
