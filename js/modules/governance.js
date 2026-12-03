export function initGovernancePage() {
  const tierBtns = document.querySelectorAll('[data-hq-tier]');
  const stageBtns = document.querySelectorAll('[data-gov-stage]');
  const coiBtns = document.querySelectorAll('[data-coi-state]');
  const integrityBtns = document.querySelectorAll('[data-integrity-tab]');

  if (
    tierBtns.length === 0 &&
    stageBtns.length === 0 &&
    coiBtns.length === 0 &&
    integrityBtns.length === 0
  ) {
    return;
  }

  // 5-Tier HQ Merit Ladder
  const tierDetails = document.querySelectorAll('[data-hq-tier-detail]');
  tierBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tier = btn.getAttribute('data-hq-tier');
      tierBtns.forEach((b) => {
        const active = b.getAttribute('data-hq-tier') === tier;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('border-cyan-400/65', active);
        b.classList.toggle('bg-slate-900/85', active);
        b.classList.toggle('shadow-[0_12px_36px_-12px_rgba(0,240,255,0.22)]', active);

        const label = b.querySelector('[data-hq-tier-label]');
        if (label) {
          label.textContent = active ? 'Selected →' : 'Inspect';
          label.classList.toggle('text-[#00F0FF]', active);
          label.classList.toggle('text-slate-500', !active);
        }
      });

      tierDetails.forEach((panel) => {
        panel.classList.toggle('hidden', panel.getAttribute('data-hq-tier-detail') !== tier);
      });
    });
  });

  // 3-Stage Forge #10 Approval Pipeline
  const stageDetails = document.querySelectorAll('[data-gov-stage-detail]');
  stageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = btn.getAttribute('data-gov-stage');
      stageBtns.forEach((b) => {
        const active = b.getAttribute('data-gov-stage') === step;
        b.className = `ae-tab-3d w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
          active
            ? 'border-[#F59E0B]/70 bg-[#F59E0B]/10'
            : 'border-white/10 bg-[#03050C] hover:border-white/25'
        }`;
        const actor = b.querySelector('[data-gov-stage-actor]');
        if (actor) {
          actor.className = `font-mono text-[11px] font-bold ${
            active ? 'text-[#F59E0B]' : 'text-slate-400'
          }`;
        }
      });
      stageDetails.forEach((panel) => {
        panel.classList.toggle('hidden', panel.getAttribute('data-gov-stage-detail') !== step);
      });
    });
  });

  // Interactive @handle COI Eligibility Check
  const coiBox = document.getElementById('coi-status-box');
  const coiMsg = document.getElementById('coi-status-message');
  coiBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const state = btn.getAttribute('data-coi-state');
      const isClean = state === 'clean';
      coiBtns.forEach((b) => {
        const bState = b.getAttribute('data-coi-state');
        const active = bState === state;
        let cls = 'ae-tab-3d min-h-[44px] flex-1 rounded-xl border px-3 py-2 font-mono text-xs font-semibold cursor-pointer ';
        if (active) {
          cls +=
            bState === 'clean'
              ? 'border-[#00F0FF] bg-cyan-400/15 text-[#00F0FF]'
              : 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]';
        } else {
          cls += 'border-white/10 bg-[#03050C] text-slate-400';
        }
        b.className = cls;
      });
      if (coiBox) {
        coiBox.className = `rounded-xl border ${
          isClean ? 'border-cyan-400/45 bg-cyan-400/10' : 'border-[#F59E0B]/45 bg-[#F59E0B]/10'
        } p-5 font-mono text-xs space-y-1.5`;
      }
      if (coiMsg) {
        coiMsg.className = isClean ? 'text-[#00F0FF]' : 'text-[#F59E0B]';
        coiMsg.textContent = isClean
          ? 'ELIGIBLE: HQ Competitor Privilege Active — Rated Entry Permitted.'
          : 'BLOCKED: Conflict-of-Interest Lock Triggered — Draft/Audit Access Detected.';
      }
    });
  });

  // Community Hacking, 2-Tier Appeals & QPRT-4 Tabs
  const integrityPanels = document.querySelectorAll('[data-integrity-panel]');
  integrityBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-integrity-tab');
      integrityBtns.forEach((b) => {
        const active = b.getAttribute('data-integrity-tab') === tab;
        b.className = `ae-tab-3d min-h-[38px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
          active ? 'bg-[#00F0FF] text-[#03050C]' : 'text-slate-300 hover:text-white'
        }`;
      });
      integrityPanels.forEach((panel) => {
        panel.classList.toggle('hidden', panel.getAttribute('data-integrity-panel') !== tab);
      });
    });
  });
}
