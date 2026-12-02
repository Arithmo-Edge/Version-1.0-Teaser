/**
 * Interactive Cyber-Mathematical Coordinate Grid & Floating Symbol Canvas
 * Renders behind the SPA at #03050C with layered ambient radial mesh glows,
 * geometric lattice edges, subtle pointer attraction, and floating Olympiad glyphs.
 */

const GLYPHS = ['∑', '∫', '≡', '∀', 'π', 'Δ', 'φ', '∇'];

export function initMathCanvas(canvasId = 'math-canvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return () => {};

  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '0';

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  const pointer = { x: -9999, y: -9999, active: false };

  const nodes = [];
  const NODE_COUNT = 30;

  function seedNodes() {
    nodes.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: 1.2 + Math.random() * 1.5,
        tone:
          i % 3 === 0
            ? 'rgba(0, 240, 255, 0.42)'
            : i % 3 === 1
            ? 'rgba(139, 92, 246, 0.36)'
            : 'rgba(245, 158, 11, 0.28)',
        glyph: i % 3 === 0 ? GLYPHS[i % GLYPHS.length] : null,
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (nodes.length === 0) {
      seedNodes();
    }
  }

  function onPointerMove(e) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }

  function onPointerLeave() {
    pointer.active = false;
  }

  function drawFrame() {
    ctx.fillStyle = '#03050C';
    ctx.fillRect(0, 0, width, height);

    // Layered ambient radial mesh glows (Cyan, Royal Violet, Gold)
    const cyanGlow = ctx.createRadialGradient(
      width * 0.15,
      height * 0.12,
      0,
      width * 0.15,
      height * 0.12,
      Math.max(width, height) * 0.56
    );
    cyanGlow.addColorStop(0, 'rgba(0, 240, 255, 0.085)');
    cyanGlow.addColorStop(1, 'rgba(3, 5, 12, 0)');
    ctx.fillStyle = cyanGlow;
    ctx.fillRect(0, 0, width, height);

    const violetGlow = ctx.createRadialGradient(
      width * 0.86,
      height * 0.24,
      0,
      width * 0.86,
      height * 0.24,
      Math.max(width, height) * 0.52
    );
    violetGlow.addColorStop(0, 'rgba(139, 92, 246, 0.09)');
    violetGlow.addColorStop(1, 'rgba(3, 5, 12, 0)');
    ctx.fillStyle = violetGlow;
    ctx.fillRect(0, 0, width, height);

    const goldGlow = ctx.createRadialGradient(
      width * 0.52,
      height * 0.88,
      0,
      width * 0.52,
      height * 0.88,
      Math.max(width, height) * 0.45
    );
    goldGlow.addColorStop(0, 'rgba(245, 158, 11, 0.05)');
    goldGlow.addColorStop(1, 'rgba(3, 5, 12, 0)');
    ctx.fillStyle = goldGlow;
    ctx.fillRect(0, 0, width, height);

    // Subtle geometric grid
    const gridSize = 64;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < width; x += gridSize) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();

    // Update & draw lattice edges + Olympiad symbols
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!prefersReducedMotion) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        if (pointer.active) {
          const pdx = pointer.x - a.x;
          const pdy = pointer.y - a.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist > 1 && pdist < 180) {
            a.x += (pdx / pdist) * 0.14;
            a.y += (pdy / pdist) * 0.14;
          }
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180) {
          const alpha = (1 - dist / 180) * 0.11;
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.tone;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx.fill();

      if (a.glyph) {
        ctx.font = '500 13px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(203, 213, 225, 0.16)';
        ctx.fillText(a.glyph, a.x + 8, a.y - 6);
      }
    }
  }

  function loop() {
    drawFrame();
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerleave', onPointerLeave, { passive: true });
  loop();

  return () => {
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerleave', onPointerLeave);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
  };
}
