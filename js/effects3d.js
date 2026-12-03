/**
 * 3D Interactive Card Tilt, Cursor Spotlight Glow & Scroll Choreography
 * - Smooth perspective(1000px) rotateX/rotateY tilt + radial --mx/--my spotlight tracking
 * - Automatic touch-viewport & prefers-reduced-motion scaling
 * - IntersectionObserver 3D scroll choreography with above-the-fold & anchor failsafe
 */

export function init3DCardTilt() {
  const isCoarsePointer =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(pointer: coarse)').matches;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cards = document.querySelectorAll('.ae-tilt-card, .ae-spotlight-card');
  if (cards.length === 0) return;

  // On coarse/touch or reduced-motion viewports, disable 3D tilt rotation and center spotlight
  if (isCoarsePointer || prefersReducedMotion) {
    cards.forEach((card) => {
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '20%');
      card.dataset.tiltReady = 'passive';
    });
    return;
  }

  cards.forEach((card) => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = 'active';

    const maxTilt = parseFloat(card.getAttribute('data-tilt-max') || '4.2');
    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let mx = 50;
    let my = 50;
    let hovering = false;

    const applyTransform = () => {
      rafId = null;
      card.style.setProperty('--mx', `${mx.toFixed(1)}%`);
      card.style.setProperty('--my', `${my.toFixed(1)}%`);
      if (hovering && card.classList.contains('ae-tilt-card')) {
        card.style.transform = `perspective(1000px) rotateX(${targetX.toFixed(2)}deg) rotateY(${targetY.toFixed(2)}deg) translate3d(0, -4px, 6px)`;
      }
    };

    card.addEventListener('pointerenter', () => {
      hovering = true;
      card.classList.add('is-tilting');
    });

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      const py = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);

      mx = px * 100;
      my = py * 100;
      targetX = (0.5 - py) * maxTilt * 2;
      targetY = (px - 0.5) * maxTilt * 2;

      if (!rafId) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    });

    card.addEventListener('pointerleave', () => {
      hovering = false;
      card.classList.remove('is-tilting');
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      card.style.transform = '';
    });
  });
}

export function initScrollChoreography() {
  const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
  if (nodes.length === 0) return;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealNode = (el) => {
    if (el.getAttribute('data-reveal') === 'visible') return;
    const delay = el.getAttribute('data-reveal-delay');
    if (delay) {
      el.style.transitionDelay = `${delay}ms`;
    }
    el.setAttribute('data-reveal', 'visible');
    if (el.hasAttribute('data-chart-animate')) {
      el.classList.add('is-animated');
    }
  };

  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    nodes.forEach(revealNode);
    return;
  }

  // Reveal elements already in or above initial viewport right away
  const vh = window.innerHeight || 900;
  nodes.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.96) {
      revealNode(el);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          revealNode(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.06,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  nodes.forEach((el) => {
    if (el.getAttribute('data-reveal') !== 'visible') {
      observer.observe(el);
    }
  });

  // Safety sweep when user jumps via anchor hash or fast-scrolls past tall elements
  const sweepPassed = () => {
    const curVh = window.innerHeight || 900;
    nodes.forEach((el) => {
      if (el.getAttribute('data-reveal') !== 'visible') {
        const rect = el.getBoundingClientRect();
        if (rect.top < curVh + 80) {
          revealNode(el);
          observer.unobserve(el);
        }
      }
    });
  };

  window.addEventListener('hashchange', () => window.setTimeout(sweepPassed, 80));
  window.addEventListener('scroll', sweepPassed, { passive: true });
  window.setTimeout(sweepPassed, 1100);
}
