/**
 * Subtle Mathematical Coordinate Grid & Geometric Lattice Canvas
 * Renders behind the SPA at #060913 with low-contrast Euclidean grid lines,
 * drifting vertices, and sparse mathematical glyphs.
 */

const GLYPHS = ['∑', '≡', 'π', 'φ', '∫', '∇', '∂', '∞'];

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

  const nodes = [];
  const NODE_COUNT = 26;

  function seedNodes() {
    nodes.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        radius: 1.2 + Math.random() * 1.4,
        tone: i % 3 === 0 ? 'rgba(0, 240, 255, 0.35)' : i % 3 === 1 ? 'rgba(139, 92, 246, 0.32)' : 'rgba(245, 158, 11, 0.22)',
        glyph: i % 4 === 0 ? GLYPHS[i % GLYPHS.length] : null,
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

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    // Subtle radial ambient washes (deep obsidian canvas)
    const cyanGlow = ctx.createRadialGradient(
      width * 0.18,
      height * 0.14,
      0,
      width * 0.18,
      height * 0.14,
      Math.max(width, height) * 0.55
    );
    cyanGlow.addColorStop(0, 'rgba(0, 240, 255, 0.055)');
    cyanGlow.addColorStop(1, 'rgba(6, 9, 19, 0)');
    ctx.fillStyle = cyanGlow;
    ctx.fillRect(0, 0, width, height);

    const violetGlow = ctx.createRadialGradient(
      width * 0.85,
      height * 0.28,
      0,
      width * 0.85,
      height * 0.28,
      Math.max(width, height) * 0.48
    );
    violetGlow.addColorStop(0, 'rgba(139, 92, 246, 0.055)');
    violetGlow.addColorStop(1, 'rgba(6, 9, 19, 0)');
    ctx.fillStyle = violetGlow;
    ctx.fillRect(0, 0, width, height);

    // Crisp mathematical grid lines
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

    // Update & draw connecting edges + particles
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!prefersReducedMotion) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 170) {
          const alpha = (1 - dist / 170) * 0.09;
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
        ctx.font = '500 12px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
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
  loop();

  return () => {
    window.removeEventListener('resize', resize);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
  };
}
