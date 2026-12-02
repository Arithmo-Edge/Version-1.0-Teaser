/**
 * Arithmo-Edge Central Reactive Store
 * Manages SPA route, Genesis Early-Bird Cohort allocations,
 * Guest 60s Math Preview telemetry, and Portal Inspector state.
 */

const STORAGE_KEY = 'arithmo_edge_v1_teaser_state';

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
    name: 'Core Identity & ELO Engine',
    releaseDate: 'Dec 16, 2026',
    phase: 'V1.0 Genesis Launch',
    accent: 'cyan',
    summary:
      'Unified @handle identity ledger, cryptographically signed contest ratings, and zero-latency KaTeX proof rendering.',
    specs: [
      'Real-time Glicko/ELO hybrid rating computation across Number Theory, Algebra, Geometry, and Combinatorics',
      'Verified @handle namespace reservation tied directly to Genesis Cohort perks',
      'Sub-50ms client hydration with deterministic proof history',
    ],
    route: 'portals',
  },
  {
    id: 'portal-06',
    code: 'Portal #06',
    name: 'Rated Contest Arenas',
    releaseDate: 'Dec 16, 2026',
    phase: 'V1.0 Genesis Launch',
    accent: 'cyan',
    summary:
      'Live timed Olympiad rounds with synchronized global clocks, freeze windows, and automated integrity checks.',
    specs: [
      'Divisional matchmaking (Cadet, Olympiad, Grandmaster) with dynamic K-factor scaling',
      'Live scoreboard freeze during final 15 minutes of championship rounds',
      'Instant post-round rating deltas and editorial proof unlocks',
    ],
    route: 'portals',
  },
  {
    id: 'portal-07',
    code: 'Portal #07',
    name: 'Championship Standings',
    releaseDate: 'Dec 16, 2026',
    phase: 'V1.0 Genesis Launch',
    accent: 'violet',
    summary:
      'Global, national, and institutional ELO standings with verifiable percentile curves and season qualification tracking.',
    specs: [
      'Real-time national and institutional leaderboards indexed by verified @handle',
      'Domain-specific ELO radar telemetry (NT / ALG / GEO / COMB)',
      'Official qualification threshold trackers for Olympiad Edge championships',
    ],
    route: 'portals',
  },
  {
    id: 'portal-10',
    code: 'Portal #10',
    name: 'Forge Studio',
    releaseDate: 'Dec 20, 2026',
    phase: 'Creator Expansion',
    accent: 'violet',
    summary:
      'Collaborative LaTeX problem authoring studio for Olympiad setters, coaches, and verified community proposers.',
    specs: [
      'Live split-pane KaTeX typesetting with formal constraint and answer-key validation',
      'Peer-review difficulty calibration against historical ELO solve curves',
      'Direct one-click packaging into private training sets or rated community rounds',
    ],
    route: 'portals',
  },
  {
    id: 'bdmo-warmup',
    code: 'Inaugural Event',
    name: 'BdMO Warm-Up Championship',
    releaseDate: 'Dec 21–22, 2026',
    phase: '48-Hour National Championship',
    accent: 'amber',
    summary:
      'Two-day national pre-Olympiad simulation engineered to benchmark speed, proof precision, and ELO readiness.',
    specs: [
      '48-hour open contest window across Primary, Junior, Secondary, and Higher Secondary tiers',
      'Official pre-BdMO difficulty calibration authored by Olympiad Edge setters',
      'Live ELO rating seeding and Genesis Cohort bonus standings',
    ],
    route: 'bdmo',
  },
];

const DEFAULT_STATE = {
  route: 'home',
  singularityClaimed: 38,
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
          ? Math.min(50, Math.max(38, parsed.singularityClaimed))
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
          ? Math.max(38, this.state.singularityClaimed - 1)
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
