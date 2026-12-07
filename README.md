<div align="center">


# Arithmo-Edge · V1.0 Teaser & Ecosystem Showcase

**The World's First Real-Time ELO-Rated Competitive Mathematics & Olympiad Ecosystem**

*Powered by Olympiad Edge · Official V1.0 Genesis Launch at [`arithmoedge.com`](https://arithmoedge.com)*

[![V1.0 Genesis Launch](https://img.shields.io/badge/V1.0_Launches-Dec_16%2C_2026-00F0FF?style=for-the-badge&labelColor=03050C)](https://arithmoedge.com)
[![Architecture](https://img.shields.io/badge/Architecture-JS--Driven_ES6%2B_SPA-8B5CF6?style=for-the-badge&labelColor=03050C)](#architecture)
[![SEO](https://img.shields.io/badge/SEO-OpenGraph_%2B_JSON--LD-F59E0B?style=for-the-badge&labelColor=03050C)](#seo--structured-data)

</div>

---

## Overview

**Arithmo-Edge** (`arithmoedge.com`) is a competitive mathematics and Olympiad platform engineered for real-time ELO rating telemetry, deterministic contest integrity, and collaborative problem authoring.

This repository hosts the **V1.0 Pre-Launch Teaser & Ecosystem Showcase** (`https://rayaantasnim.github.io/Arithmo-Edge-Teaser/`), built as a modular, pure Vanilla ES6+ JavaScript SPA with Tailwind CSS, KaTeX notation rendering, and enterprise-grade Schema.org JSON-LD metadata.

### Key December 2026 Rollout Milestones (GMT+0600)

| Date | Milestone | Scope |
| :--- | :--- | :--- |
| **Dec 16, 2026** | **V1.0 Genesis Launch** (`arithmoedge.com`) | Launches **Portal #00** (Core & Auth), **Portal #06** (Contest Portal), and **Portal #07** (Public Standings) + Genesis Early-Bird Cohort (Dec 16 rank badges & Closed Beta + deferred 3-month free subscription starting Feb 2027). |
| **Dec 20, 2026** | **V1.1 Forge Studio** (`forge.arithmoedge.com`) | Unlocks **Portal #10** with Default 4-Segment & Custom Contest Builders, multi-select Hybrid answer toggles, and 3-Stage Ratification. |
| **Dec 21–22, 2026** | **V1.2 BdMO Warm-Up Championship** | Inaugural 2-day human-authored championship across **Primary** (Grades 3–5), **Junior** (Grades 6–8), **Secondary** (Grades 9–10), and **Higher Secondary** (Grades 11–12). |

---

## 14-Portal Architecture

Arithmo-Edge scales systematically from **V1.0 (Dec 16, 2026)** to the full **14-Portal Mega-Ecosystem by February 6, 2027**:

| Portal | Name | Domain / Subdomain | Target Release |
| :--- | :--- | :--- | :--- |
| **#00** | Genesis Core & Identity Ledger | `arithmoedge.com` | Dec 16, 2026 · V1.0 |
| **#01** | Number Theory Arena | `nt.arithmoedge.com` | Jan 2027 · V2.0 |
| **#02** | Algebra Arena | `alg.arithmoedge.com` | Jan 2027 · V2.0 |
| **#03** | Geometry Arena | `geo.arithmoedge.com` | Jan 2027 · V2.0 |
| **#04** | Combinatorics Arena | `comb.arithmoedge.com` | Jan 2027 · V2.0 |
| **#05** | Mixed Olympiad Arena | `mix.arithmoedge.com` | Jan 2027 · V2.0 |
| **#06** | Contest Portal & Live Arena | `contests.arithmoedge.com` | Dec 16, 2026 · V1.0 |
| **#07** | Public Standings | `standings.arithmoedge.com` | Dec 16, 2026 · V1.0 |
| **#08** | 42-Engine AI ProofGrader & SymPy | `grader.arithmoedge.com` | By Feb 6, 2027 · V3.0 |
| **#09** | Academy & School League Arena | `league.arithmoedge.com` | By Feb 6, 2027 · V3.0 |
| **#10** | Forge Studio | `forge.arithmoedge.com` | Dec 20, 2026 · V1.1 |
| **#11** | Socials, Blogs & Guidebooks | `socials.arithmoedge.com` | By Feb 6, 2027 · V3.0 |
| **#12** | HQ Governance Portal | `hq.arithmoedge.com` | By Feb 6, 2027 · V3.0 |
| **#13** | Problem Database & Virtual Gym | `archive.arithmoedge.com` | By Feb 6, 2027 · V3.0 |

---

## 14-ELO System (Strict No-Mixed Policy)

All 14 ELO tracks remain isolated so speed guessing never pollutes formal proof ratings:

| ELO Track Group | Count | Starting Rating | Notes |
| :--- | :---: | :---: | :--- |
| **Core General ELOs** (`NT`, `ALG`, `GEO`, `COMB`, `MIX`) | 5 | `200` | Velocity Track (exact numeric speed & accuracy). |
| **Core Expert ELOs** (`NT`, `ALG`, `GEO`, `COMB`, `MIX`) | 5 | `0` | Deductive Proof Track (handwritten/formal rigor). |
| **Overall All-Rounder ELO** | 1 | `100` | Composite `(200 + 0) / 2` across 5 arenas for Top 128 World Cup seeding. |
| **Championship ELO (14th)** | 1 | `0` | Custom & BdMO Warm-Up rounds; backend calculates dynamic expectation using a `500` seed over first 5–6 contests, finalized on `All Papers Passed`. |
| **Contribution ELO** | 1 | `0` | Earned in Portal #11 via blogs, guidebooks, guest setting & verified hacks. |
| **HQ ELO** | 1 | `100` | Awarded upon passing the 3-Gate Induction (`+200 Contribution ELO` & `6 clean matches`). |

---

## 5-Tier HQ Governance & QPRT-4 Integrity

| Tier | Title | HQ ELO Threshold | Primary Authority |
| :---: | :--- | :---: | :--- |
| **1** | **Core Sentinel** | `100+` | Draft problems in Forge Studio (#10), test-solve, and review proof submissions. |
| **2** | **Problem Architect** | `300+` | Lead problem curation, difficulty calibration, and official editorial authoring. |
| **3** | **Round Coordinator** | `500+` | Coordinate contest schedules, live clarifications, and 2-min Upload Grace queues. |
| **4** | **Chief Arbiter** | `750+` | Invite scoped external guest setters and adjudicate Tier-2 Re-Appeal escalations. |
| **5** | **Prime Sovereign** | `1000+` | Co-Founders & council holding Stage 3 Final Ratification authority. |

- **Strict Conflict-of-Interest Lock:** All HQ members retain `HQ Competitor Privilege` except in rounds where their `@handle` authored, tested, audited, or viewed drafts.
- **QPRT-4 Anti-Cheat Stack:** Deterministic `@handle` shuffling, masked problem codes (`P4A`, `7B`), 3-competitor quorum seal, tab-switch/copy-paste warnings, handwritten `@handle` watermarks, and Community Hacking + 2-Tier Appeals.

---

## Architecture

- **`index.html`**: Minimal SEO entry shell with Open Graph, Twitter `summary_large_image`, and Schema.org JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `Event`).
- **`js/app.js`**: SPA bootstrapper mounting the background canvas, persistent navbar, active route view, and footer CTA banner.
- **`js/router.js`**: Client-side hash router (`#home`, `#portals`, `#warmup`/`#bdmo`, `#roadmap`, `#governance`) with dynamic `<title>` and `<meta>` updates.
- **`js/store.js`**: Central reactive store with `localStorage` persistence for the Early-Bird `@handle` Cohort Tracker and 60s Guest Math Preview ELO simulation.
- **`js/pages/`**: Modular ES6+ page renderers (`home.js`, `portals.js`, `warmup.js`, `roadmap.js`, `governance.js`).

---

## Local Setup & GitHub Pages Deployment

### Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build & GitHub Pages

`vite.config.ts` is configured with `base: './'` for clean relative asset paths on GitHub Pages subpath hosting (`https://rayaantasnim.github.io/Arithmo-Edge-Teaser/`).

```bash
npm run build
```

Deploy the generated `dist/` directory to your `gh-pages` branch or GitHub Pages workflow.

---

## Co-Founders

- **Rayaan Tasnim** (`@rayaantasnim`) — Co-Founder & Core System Architect
- **Jalees Habib** (`@jaleeshabib`) — Co-Founder & Chief Mathematical Architect
