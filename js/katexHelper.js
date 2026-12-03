/**
 * KaTeX Safe Rendering Utility
 * Renders LaTeX expressions via window.katex when available,
 * with clean readable fallback typography before/without CDN hydration.
 */

const pendingQueue = new Set();
let watcherInstalled = false;

function formatFallbackTex(tex) {
  return tex
    .replace(/\\equiv/g, '≡')
    .replace(/\\implies/g, '⇒')
    .replace(/\\therefore/g, '∴')
    .replace(/\\pmod\{([^}]+)\}/g, '(mod $1)')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\quad/g, '  ')
    .replace(/\\;/g, ' ')
    .replace(/\\mathcal\{P\}/g, 'P')
    .replace(/\\sum_\{([^}]+)\}/g, '∑($1)')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
    .replace(/\\in/g, '∈')
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}')
    .replace(/\^\{([^}]+)\}/g, '^$1');
}

function flushQueue() {
  if (typeof window === 'undefined' || !window.katex) return;
  pendingQueue.forEach((entry) => {
    if (entry.el && entry.el.isConnected) {
      try {
        window.katex.render(entry.tex, entry.el, {
          displayMode: entry.displayMode,
          throwOnError: false,
          strict: false,
        });
      } catch {
        // Keep fallback text
      }
    }
  });
  pendingQueue.clear();
}

function ensureWatcher() {
  if (watcherInstalled || typeof window === 'undefined') return;
  watcherInstalled = true;
  if (window.katex) return;

  const checkInterval = window.setInterval(() => {
    if (window.katex) {
      window.clearInterval(checkInterval);
      flushQueue();
    }
  }, 120);

  window.setTimeout(() => window.clearInterval(checkInterval), 10000);
}

export function renderMathInto(el, tex, displayMode = false) {
  if (!el) return;
  if (typeof window !== 'undefined' && window.katex) {
    try {
      window.katex.render(tex, el, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
      return;
    } catch {
      // Fallback below
    }
  }
  el.textContent = formatFallbackTex(tex);
  pendingQueue.add({ el, tex, displayMode });
  ensureWatcher();
}

export function hydrateAllKatex(root = document) {
  const nodes = root.querySelectorAll('[data-katex]');
  nodes.forEach((el) => {
    const tex = el.getAttribute('data-katex');
    if (!tex) return;
    const displayMode = el.getAttribute('data-katex-display') !== 'false';
    renderMathInto(el, tex, displayMode);
  });
}
