/**
 * Arithmo-Edge Central Reactive Store
 * Manages SPA route, Genesis Early-Bird Cohort allocations,
 * Guest 60s Math Preview telemetry, and Portal Inspector state.
 */

const STORAGE_KEY = 'arithmo_edge_v1_teaser_state_v2';

export const OLYMPIAD_PROBLEMS = [
  {
    id: 'nt-2026-01',
    domain: 'Number Theory',
    difficultyElo: 1480,
    title: 'Modular Exponent Remainder',
    promptPrefix: 'Find the remainder when',
    latex: '7^{2026} + 3^{2026}',
    promptSuffix: 'is divided by 10.',
    answer: '8',
    acceptedAnswers: ['8'],
    hint: 'Observe the cyclic period of units digits modulo 10 (period 4 for powers of 7 and 3).',
    proofLatex:
      '7^1 \\equiv 7,\\; 7^2 \\equiv 9,\\; 7^3 \\equiv 3,\\; 7^4 \\equiv 1 \\pmod{10}.\\quad 2026 \\equiv 2 \\pmod{4} \\implies 7^{2026} \\equiv 9,\\; 3^{2026} \\equiv 9 \\pmod{10}.\\quad 9 + 9 = 18 \\equiv 8 \\pmod{10}.',
  },
  {
    id: 'comb-2026-02',
    domain: 'Combinatorics',
    difficultyElo: 1560,
    title: 'Lattice Path Parity',
    promptPrefix: 'How many subsets of',
    latex: 'S = \\{1, 2, 3, 4, 5, 6\\}',
    promptSuffix: 'have an even sum of elements?',
    answer: '32',
    acceptedAnswers: ['32'],
    hint: 'Pair each subset with or without the odd element 1 to form a bijection between even-sum and odd-sum subsets.',
    proofLatex:
      '|\\mathcal{P}(S)| = 2^6 = 64.\\quad \\text{Toggling } 1 \\in A \\text{ flips the parity of } \\sum_{x \\in A} x,\\text{ establishing a bijection.}\\quad \\therefore \\frac{64}{2} = 32.',
  },
  {
    id: 'alg-2026-03',
    domain: 'Algebra',
    difficultyElo: 1640,
    title: 'Symmetric Vieta Sum',
    promptPrefix: 'Let r and s be roots of',
    latex: 'x^2 - 7x + 9 = 0.',
    promptSuffix: 'Compute the exact value of r² + s².',
    answer: '31',
    acceptedAnswers: ['31'],
    hint: 'Apply Newton-Girard / symmetric polynomial identity: r² + s² = (r + s)² - 2rs.',
    proofLatex:
      'r + s = 7,\\quad rs = 9 \\implies r^2 + s^2 = (r+s)^2 - 2rs = 7^2 - 2(9) = 49 - 18 = 31.',
  },
];

export const PORTAL_PREVIEWS = [
  {
    id: 'portal-00',
    code: 'Portal #00',
    name: 'Genesis Core & Identity Ledger',
    releaseDate: 'Dec 16, 2026',
    phase: 'V1.0 Genesis Launch',
    accent: 'cyan',
    summary:
      'Dual-stage Gmail verification to mint a permanent @handle, set password & institution, track Championship ELO & Overall All-Rounder, and access Changelog & Issue Reports.',
    specs: [
      'Initial Gmail verification on Core (#00) to mint @handle, password, and school/institution',
      'Subsequent logins across sibling portals use @handle + Password SSO',
      'Handle immutable at launch (later free first 7 days & Jan 1–7 annually; $1 fee otherwise)',
    ],
    route: 'portals',
  },
  {
    id: 'portal-06',
    code: 'Portal #06',
    name: 'Login-Free Contest Portal & Live Arena',
    releaseDate: 'Dec 16, 2026',
    phase: 'V1.0 Genesis Launch',
    accent: 'cyan',
    summary:
      '100% login-free schedule browsing, @handle contract entry, shuffled problems with hidden codes (P4A), 2-Minute Upload Grace, and Community Hacking.',
    specs: [
      'Browse contests with zero login; authenticate via @handle only to enter a round',
      'Hidden problem codes (P4A) during live & virtual play + Unsolved Time Penalty on wrong attempts',
      'Chess-style 2-Minute Upload Grace Window + Community Hacking & 2-Tier Appeals (Appeal / Re-Appeal)',
    ],
    route: 'portals',
  },
  {
    id: 'portal-07',
    code: 'Portal #07',
    name: 'Public Championship Standings',
    releaseDate: 'Dec 16, 2026',
    phase: 'V1.0 Genesis Launch',
    accent: 'violet',
    summary:
      '100% public no-login leaderboard dedicated strictly to Championship ELO, calibrated via 500 backend expectation seed and All Papers Passed gate.',
    specs: [
      'Championship ELO starts visibly at 0, calibrated via a 500 System Expectation seed over contests #1–#6',
      'Official standings update strictly after All Papers Passed verification clears',
      'Zero-login smart filters by Category, Institution, @handle search, and Friends',
    ],
    route: 'portals',
  },
  {
    id: 'portal-10',
    code: 'Portal #10',
    name: 'Forge Studio Authoring Engine',
    releaseDate: 'Dec 20, 2026',
    phase: 'V1.1 Creator Expansion',
    accent: 'amber',
    summary:
      'Default 4-Segment & Custom Contest builders with multi-select MCQ / Numeric / Proof hybrid auto-detection, difficulty points, and 3-stage Sovereign ratification.',
    specs: [
      'Default 4-Segment presets or Custom Contest builder with custom max submissions & difficulty points',
      'Multi-select MCQ, Numeric & Proof Upload toggles automatically configure Hybrid scoring',
      '3-Stage Pipeline (Authoring Team → Test & Audit Team → Prime Sovereign) + strict COI locks',
    ],
    route: 'portals',
  },
  {
    id: 'bdmo-warmup',
    code: 'Inaugural Event',
    name: 'BdMO Warm-Up Championship',
    releaseDate: 'Dec 21–22, 2026',
    phase: '2 Days · 4 Standalone Contests',
    accent: 'amber',
    summary:
      'Human-authored 2-day national championship featuring 4 separate category contests on Dec 21 & Dec 22—no dropdown selection required.',
    specs: [
      'Dec 21: Primary (60m, 8 Qs, Numeric only) & Junior (75m, 8 Qs, Numeric 10 pts vs Unlock MCQ 5 pts)',
      'Dec 22: Secondary (100m, 6 Qs) & Higher Secondary (120m, 6 Qs) Hybrid Checkpoints (5/3 pts) + Proof Upload + 2m Grace',
      'Handwritten @handle watermark on paper, hidden problem codes (P4A), and Championship ELO seeding',
    ],
    route: 'bdmo',
  },
];

const DEFAULT_STATE = {
  route: 'home',
  singularityClaimed: 0,
  singularityCap: 50,
  proClaimed: 0,
  proCap: 100,
  claimedHandle: null,
  claimedTier: null,
  claimedRank: null,
  guestElo: 1420,
  solvedProblemIds: [],
  activeProblemIndex: 0,
  selectedPortalId: null,
};

function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      singularityClaimed:
        typeof parsed.singularityClaimed === 'number'
          ? Math.min(50, Math.max(0, parsed.singularityClaimed))
          : DEFAULT_STATE.singularityClaimed,
      proClaimed:
        typeof parsed.proClaimed === 'number'
          ? Math.min(100, Math.max(0, parsed.proClaimed))
          : DEFAULT_STATE.proClaimed,
      claimedHandle: typeof parsed.claimedHandle === 'string' ? parsed.claimedHandle : null,
      claimedTier: parsed.claimedTier || null,
      claimedRank: typeof parsed.claimedRank === 'number' ? parsed.claimedRank : null,
      guestElo: typeof parsed.guestElo === 'number' ? parsed.guestElo : 1420,
      solvedProblemIds: Array.isArray(parsed.solvedProblemIds) ? parsed.solvedProblemIds : [],
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

class Store {
  constructor() {
    this.state = loadPersistedState();
    this.listeners = new Set();
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  setState(partial, persist = false) {
    this.state = { ...this.state, ...partial };
    if (persist) {
      this.persist();
    }
    this.listeners.forEach((listener) => listener(this.state));
  }

  persist() {
    try {
      const toSave = {
        singularityClaimed: this.state.singularityClaimed,
        proClaimed: this.state.proClaimed,
        claimedHandle: this.state.claimedHandle,
        claimedTier: this.state.claimedTier,
        claimedRank: this.state.claimedRank,
        guestElo: this.state.guestElo,
        solvedProblemIds: this.state.solvedProblemIds,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors in private contexts
    }
  }

  reserveHandle(rawHandle) {
    const clean = rawHandle.trim().replace(/^@+/, '');
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(clean)) {
      return {
        ok: false,
        error: 'Handle must be 3–20 characters using letters, numbers, or underscores.',
      };
    }

    if (this.state.claimedHandle) {
      return {
        ok: false,
        error: `This browser already reserved @${this.state.claimedHandle}. Reset preview to test another handle.`,
      };
    }

    if (this.state.singularityClaimed < this.state.singularityCap) {
      const nextCount = this.state.singularityClaimed + 1;
      this.setState(
        {
          singularityClaimed: nextCount,
          claimedHandle: clean,
          claimedTier: 'Founding Singularity',
          claimedRank: nextCount,
        },
        true
      );
      return {
        ok: true,
        handle: clean,
        tier: 'Founding Singularity',
        rank: nextCount,
      };
    }

    if (this.state.proClaimed < this.state.proCap) {
      const nextPro = this.state.proClaimed + 1;
      const totalRank = this.state.singularityCap + nextPro;
      this.setState(
        {
          proClaimed: nextPro,
          claimedHandle: clean,
          claimedTier: 'Founding Pro',
          claimedRank: totalRank,
        },
        true
      );
      return {
        ok: true,
        handle: clean,
        tier: 'Founding Pro',
        rank: totalRank,
      };
    }

    return {
      ok: false,
      error: 'All 150 Genesis Early-Bird Cohort allocations are filled.',
    };
  }

  resetHandleSimulation() {
    const wasSingularity = this.state.claimedTier === 'Founding Singularity';
    const wasPro = this.state.claimedTier === 'Founding Pro';
    this.setState(
      {
        singularityClaimed: wasSingularity
          ? Math.max(0, this.state.singularityClaimed - 1)
          : this.state.singularityClaimed,
        proClaimed: wasPro
          ? Math.max(0, this.state.proClaimed - 1)
          : this.state.proClaimed,
        claimedHandle: null,
        claimedTier: null,
        claimedRank: null,
      },
      true
    );
  }

  recordGuestAttempt(problemId, isCorrect, problemDifficultyElo, secondsLeft) {
    const currentElo = this.state.guestElo;
    // Standard expected score E = 1 / (1 + 10^((Rb - Ra)/400))
    const expected = 1 / (1 + Math.pow(10, (problemDifficultyElo - currentElo) / 400));
    const speedBonus = isCorrect ? Math.round((secondsLeft / 60) * 8) : 0;
    const kFactor = 36;
    const delta = isCorrect
      ? Math.max(8, Math.round(kFactor * (1 - expected)) + speedBonus)
      : Math.min(-6, Math.round(kFactor * (0 - expected)));

    const alreadySolved = this.state.solvedProblemIds.includes(problemId);
    const nextElo = alreadySolved ? currentElo : Math.max(800, currentElo + delta);
    const nextSolved =
      isCorrect && !alreadySolved
        ? [...this.state.solvedProblemIds, problemId]
        : this.state.solvedProblemIds;

    this.setState(
      {
        guestElo: nextElo,
        solvedProblemIds: nextSolved,
      },
      true
    );

    return {
      delta: alreadySolved ? 0 : delta,
      newElo: nextElo,
      alreadySolved,
    };
  }
}

export const store = new Store();
