export function initRoadmapPage() {
  const milestoneBtns = document.querySelectorAll('[data-milestone-toggle]');
  const eloFilterBtns = document.querySelectorAll('[data-elo-filter]');
  const matrixFilterBtns = document.querySelectorAll('[data-matrix-filter]');
  if (milestoneBtns.length === 0 && eloFilterBtns.length === 0 && matrixFilterBtns.length === 0) {
    return;
  }

  // Timeline milestone accordion
  milestoneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-milestone-toggle');
      const currentlyExpanded = btn.getAttribute('aria-expanded') === 'true';
      const nextId = currentlyExpanded ? null : targetId;

      milestoneBtns.forEach((other) => {
        const id = other.getAttribute('data-milestone-toggle');
        const expanded = id === nextId;
        other.setAttribute('aria-expanded', expanded ? 'true' : 'false');

        const indicator = other.querySelector('[data-milestone-indicator]');
        if (indicator) indicator.textContent = expanded ? 'Collapse −' : 'Expand +';

        const card = other.closest('[data-milestone-card]');
        if (card) {
          card.classList.toggle('border-cyan-400/55', expanded);
          card.classList.toggle('bg-slate-900/80', expanded);
        }

        const body = document.getElementById(`milestone-body-${id}`);
        if (body) body.classList.toggle('hidden', !expanded);
      });
    });
  });

  // 14-ELO filter
  const eloCards = document.querySelectorAll('[data-elo-card]');
  eloFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-elo-filter');
      eloFilterBtns.forEach((b) => {
        const active = b.getAttribute('data-elo-filter') === group;
        b.className = `ae-tab-3d min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
          active ? 'bg-[#00F0FF] text-[#03050C]' : 'text-slate-300 hover:text-white'
        }`;
      });
      eloCards.forEach((card) => {
        const cardGroup = card.getAttribute('data-elo-group');
        card.classList.toggle('hidden', group !== 'all' && cardGroup !== group);
      });
    });
  });

  // 14-Portal matrix filter
  const matrixCards = document.querySelectorAll('[data-matrix-card]');
  matrixFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const phase = btn.getAttribute('data-matrix-filter');
      matrixFilterBtns.forEach((b) => {
        const active = b.getAttribute('data-matrix-filter') === phase;
        b.className = `ae-tab-3d min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer whitespace-nowrap ${
          active ? 'bg-[#8B5CF6] text-white' : 'text-slate-300 hover:text-white'
        }`;
      });
      matrixCards.forEach((card) => {
        const cardPhase = card.getAttribute('data-matrix-phase');
        card.classList.toggle('hidden', phase !== 'all' && cardPhase !== phase);
      });
    });
  });
}
