---
name: CipherCore Verify Design System
description: Obsidian Dark & Light Paper design tokens, typography hierarchy, and interactive geometry for CipherCore Verify (SIH 2026 · PS SIH26261).
colors:
  # Obsidian Dark Mode (Default)
  bg-void: "#000000"
  bg-page: "#050505"
  bg-secondary: "#0a0a0c"
  surface-card: "rgba(18, 18, 21, 0.84)"
  surface-glass: "rgba(26, 26, 24, 0.72)"
  surface-solid: "#121215"
  ink-primary: "#f4eee2"
  ink-muted: "#a1a1aa"
  ink-subtle: "#6b7280"

  # Light Paper Mode ([data-theme="light"])
  light-bg-page: "#f8fafc"
  light-bg-secondary: "#f1f5f9"
  light-surface: "#ffffff"
  light-ink-primary: "#0f172a"
  light-ink-muted: "#475569"
  light-accent: "#c2410c"
  light-cta: "#b23a0a"

  # Brand & Semantic Tokens (Obsidian Mode)
  accent: "#ff7b00"
  accent-hi: "#ffb000"
  cta-primary: "#ff6a00"
  cta-ink: "#050505"
  status-verified: "#10b981"
  status-warning: "#ffb000"
  status-flagged: "#e53935"

typography:
  font-display: "'Space Grotesk', system-ui, -apple-system, sans-serif"
  font-condensed: "'Oswald', 'Space Grotesk', sans-serif"
  font-body: "'Inter', system-ui, -apple-system, sans-serif"
  font-mono: "'JetBrains Mono', ui-monospace, Menlo, monospace"
---

## Overview

CipherCore Verify pairs an editorial **Obsidian Dark** technical showcase (`index.html`, `login.html`) with a crisp operational workbench (`portal.html`) unified across a single **Dark Obsidian / Light Paper** theme variable contract synced via `localStorage['cc-theme']`.

## Visual Identity

- **Palette:** Pure void (`#000000` / `#050505`) backdrop with warm ivory copy (`#f4eee2`), high-energy saffron-amber (`#ff6a00` / `#ff7b00` / `#ffb000`) primary accents, emerald (`#10b981`) verified gates, and crimson (`#e53935`) forensic flags.
- **Anti-Slop Guardrails:** Zero purple/indigo neon washes, zero rainbow pill confetti, zero generic template cards hiding data density.
- **Atmosphere & Motion:**
  - `index.html` and `login.html` share a subtle crossflare twinkling starfield (`#starfield`) in void space.
  - `index.html` anchors Hero (`#top`) and Six Core Documents (`#documents`) with a live WebGL Three.js 6-sheet APH dossier stack (`data-o="1"`), dropping ambient background opacity (`0.12`–`0.22`) across text-dense sections (`#idea`, `#methodology`, `#architecture`, `#preview`, `#feasibility`, `#references`) for crisp legibility.
  - `#methodology` animates a scroll-lit curved SVG glow & photon spine connecting alternating stage cards up to the centered Human Decision Gate finale.

## Typography & Layout

- **Headings:** `Space Grotesk` for hero statements and card headings; uppercase `Oswald` for bold condensed section headlines; `JetBrains Mono` for telemetry indices (`SIH26261`, `Stage 01 / 06`), table readouts, and SHA-256 digests.
- **Header & Navigation:** Floating top pill bar on `index.html`; compact single-row sticky action bar (`portal.html`) with 4 primary tab switches (`1. Applications Queue`, `2. Dossier & Verification`, `3. Document Checker`, `4. Rules & Audit`), Role Badge, Theme Toggle, and non-shrinking `Sign Out`.
- **Responsive Modals:** High-contrast modal overlays (`forensicDiffModal`, `cvEvidenceModal`, `reportModal`, `launchVideoModal`, `officialDecisionModal`) supporting `Escape` dismissal and touch-friendly scroll locking on `390px` mobile viewports.
