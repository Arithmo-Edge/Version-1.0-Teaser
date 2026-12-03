const JUNIOR_EXPECTED = '12';
const HYBRID_EXPECTED = { cp1: '2', cp2: '26' };

export function initBdmoPage() {
  const sandboxTabs = document.querySelectorAll('[data-sandbox-tab]');
  if (sandboxTabs.length === 0) return;

  const juniorPanel = document.getElementById('sandbox-panel-junior');
  const hybridPanel = document.getElementById('sandbox-panel-hybrid');

  sandboxTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-sandbox-tab');
      sandboxTabs.forEach((b) => {
        const t = b.getAttribute('data-sandbox-tab');
        const active = t === tab;
        b.className = `min-h-[38px] rounded-lg px-3.5 py-2 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
          active
            ? t === 'junior'
              ? 'bg-[#8B5CF6] text-white'
              : 'bg-[#F59E0B] text-[#03050C]'
            : 'text-slate-300 hover:text-white'
        }`;
      });
      juniorPanel?.classList.toggle('hidden', tab !== 'junior');
      hybridPanel?.classList.toggle('hidden', tab !== 'hybrid');
    });
  });

  // Junior Dual-Mode
  let juniorMcqUnlocked = false;
  const juniorForm = document.getElementById('junior-numeric-form');
  const juniorInput = document.getElementById('junior-numeric-input');
  const juniorSubmitBtn = document.getElementById('junior-numeric-submit');
  const juniorStatusLabel = document.getElementById('junior-mode-status');
  const juniorUnlockBtn = document.getElementById('junior-unlock-btn');
  const juniorConfirmBox = document.getElementById('junior-confirm-box');
  const juniorConfirmBtn = document.getElementById('junior-confirm-unlock');
  const juniorCancelBtn = document.getElementById('junior-cancel-unlock');
  const juniorMcqBox = document.getElementById('junior-mcq-box');
  const juniorMcqBtns = document.querySelectorAll('[data-junior-mcq]');
  const juniorResultBox = document.getElementById('junior-result-box');
  const juniorResultText = document.getElementById('junior-result-text');
  const juniorResetBtn = document.getElementById('junior-reset-btn');
  const juniorResetResultBtn = document.getElementById('junior-reset-result');

  function showJuniorResult(isGood, msg) {
    if (!juniorResultBox || !juniorResultText) return;
    juniorResultText.textContent = msg;
    juniorResultBox.className = `rounded-xl border ${
      isGood
        ? 'border-cyan-400/45 bg-cyan-400/10 text-[#00F0FF]'
        : 'border-[#F59E0B]/45 bg-[#F59E0B]/10 text-[#F59E0B]'
    } p-3.5 font-mono text-xs flex items-center justify-between gap-2`;
  }

  function resetJunior() {
    juniorMcqUnlocked = false;
    if (juniorInput) {
      juniorInput.disabled = false;
      juniorInput.value = '';
      juniorInput.placeholder = 'Enter integer (e.g. 12)';
    }
    if (juniorSubmitBtn) juniorSubmitBtn.disabled = false;
    if (juniorStatusLabel) juniorStatusLabel.textContent = '10 Points Max';
    juniorUnlockBtn?.classList.remove('hidden');
    juniorConfirmBox?.classList.add('hidden');
    juniorMcqBox?.classList.add('hidden');
    juniorResultBox?.classList.add('hidden');
    juniorMcqBtns.forEach((b) => {
      b.className =
        'min-h-[44px] rounded-xl border px-3.5 py-2 text-left font-mono text-xs cursor-pointer border-white/10 bg-slate-950 text-slate-300 hover:border-white/25';
    });
  }

  juniorForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (juniorMcqUnlocked) return;
    const val = (juniorInput?.value || '').trim();
    if (!val) return;
    if (val === JUNIOR_EXPECTED) {
      showJuniorResult(true, 'Exact Numeric Accepted: +10 Points (0 Time Penalty)');
    } else {
      showJuniorResult(false, 'Wrong Answer: 0 Points + Time Penalty logged.');
    }
  });

  juniorUnlockBtn?.addEventListener('click', () => {
    juniorUnlockBtn.classList.add('hidden');
    juniorConfirmBox?.classList.remove('hidden');
  });

  juniorCancelBtn?.addEventListener('click', () => {
    juniorConfirmBox?.classList.add('hidden');
    juniorUnlockBtn?.classList.remove('hidden');
  });

  juniorConfirmBtn?.addEventListener('click', () => {
    juniorMcqUnlocked = true;
    juniorConfirmBox?.classList.add('hidden');
    juniorMcqBox?.classList.remove('hidden');
    juniorResultBox?.classList.add('hidden');
    if (juniorInput) {
      juniorInput.disabled = true;
      juniorInput.placeholder = 'Locked after MCQ unlock';
    }
    if (juniorSubmitBtn) juniorSubmitBtn.disabled = true;
    if (juniorStatusLabel) juniorStatusLabel.textContent = 'LOCKED (MCQ Mode Active)';
  });

  juniorMcqBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.getAttribute('data-junior-mcq');
      juniorMcqBtns.forEach((b) => {
        const active = b.getAttribute('data-junior-mcq') === chosen;
        b.className = `min-h-[44px] rounded-xl border px-3.5 py-2 text-left font-mono text-xs cursor-pointer ${
          active
            ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-white'
            : 'border-white/10 bg-slate-950 text-slate-300 hover:border-white/25'
        }`;
      });
      if (chosen === JUNIOR_EXPECTED) {
        showJuniorResult(true, 'MCQ Accepted: +5 Points (Risk-Reduced Mode)');
      } else {
        showJuniorResult(false, 'Wrong MCQ Choice: 0 Points + Time Penalty logged.');
      }
    });
  });

  juniorResetBtn?.addEventListener('click', resetJunior);
  juniorResetResultBtn?.addEventListener('click', resetJunior);

  // Secondary / HS Hybrid Checkpoints
  document.querySelectorAll('[data-cp-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const cpId = form.getAttribute('data-cp-form');
      const input = form.querySelector(`[data-cp-input="${cpId}"]`);
      const resEl = document.getElementById(`cp-result-${cpId}`);
      const val = (input?.value || '').trim();
      if (!val || !resEl) return;
      const ok = val === HYBRID_EXPECTED[cpId];
      resEl.textContent = ok ? 'Accepted: +5 pts (Direct Numeric)' : 'Wrong Answer: 0 pts + Time Penalty';
      resEl.className = `font-mono text-[11px] ${ok ? 'text-[#00F0FF]' : 'text-[#F59E0B]'}`;
      resEl.classList.remove('hidden');
    });
  });

  document.querySelectorAll('[data-cp-unlock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cpId = btn.getAttribute('data-cp-unlock');
      document.getElementById(`cp-numeric-wrap-${cpId}`)?.classList.add('hidden');
      document.getElementById(`cp-mcq-wrap-${cpId}`)?.classList.remove('hidden');
      document.getElementById(`cp-result-${cpId}`)?.classList.add('hidden');
      const badge = document.getElementById(`cp-mode-badge-${cpId}`);
      if (badge) badge.textContent = 'MCQ: 3 pts';
    });
  });

  document.querySelectorAll('[data-cp-mcq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [cpId, val] = btn.getAttribute('data-cp-mcq').split(':');
      document.querySelectorAll(`[data-cp-mcq^="${cpId}:"]`).forEach((b) => {
        const active = b.getAttribute('data-cp-mcq') === `${cpId}:${val}`;
        b.className = `min-h-[36px] rounded-lg border px-2 py-1.5 font-mono text-xs cursor-pointer ${
          active ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-white' : 'border-white/10 bg-slate-950 text-slate-300'
        }`;
      });
      const resEl = document.getElementById(`cp-result-${cpId}`);
      if (resEl) {
        const ok = val === HYBRID_EXPECTED[cpId];
        resEl.textContent = ok ? 'Accepted: +3 pts (MCQ Mode)' : 'Wrong MCQ: 0 pts + Time Penalty';
        resEl.className = `font-mono text-[11px] ${ok ? 'text-[#00F0FF]' : 'text-[#F59E0B]'}`;
        resEl.classList.remove('hidden');
      }
    });
  });

  const fileInput = document.getElementById('proof-file-input');
  const fileLabel = document.getElementById('proof-file-label');
  fileInput?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (fileLabel) {
      fileLabel.textContent = f ? `Selected: ${f.name}` : 'Simulate Select Proof Photo';
    }
  });

  let graceSeconds = 120;
  let graceTimerId = null;
  const graceBtn = document.getElementById('warmup-grace-toggle');
  const graceReadout = document.getElementById('warmup-grace-readout');

  graceBtn?.addEventListener('click', () => {
    if (graceTimerId !== null) {
      window.clearInterval(graceTimerId);
      graceTimerId = null;
      graceBtn.textContent = 'Start 2-Minute Upload Grace Countdown';
      if (graceReadout) {
        graceReadout.classList.remove('text-[#F59E0B]');
        graceReadout.classList.add('text-slate-300');
      }
      return;
    }
    graceBtn.textContent = 'Pause 2-Minute Grace Countdown';
    graceTimerId = window.setInterval(() => {
      graceSeconds = graceSeconds <= 1 ? 120 : graceSeconds - 1;
      if (graceReadout) {
        const m = String(Math.floor(graceSeconds / 60)).padStart(2, '0');
        const s = String(graceSeconds % 60).padStart(2, '0');
        graceReadout.textContent = `Grace: ${m}:${s}`;
        graceReadout.classList.add('text-[#F59E0B]');
        graceReadout.classList.remove('text-slate-300');
      }
    }, 1000);
  });
}
