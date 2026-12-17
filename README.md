# CipherCore Verify — AICTE Regulatory Scrutiny & Document Forensics Engine

<div align="center">

[![Smart India Hackathon 2026](https://img.shields.io/badge/SIH-2026-FF6A00?style=for-the-badge&logo=target&logoColor=white)](https://nonutsayan.github.io/CipherCore-verify/)
[![Problem Statement SIH26261](https://img.shields.io/badge/AICTE-SIH26261-10B981?style=for-the-badge&logo=shield&logoColor=black)](https://nonutsayan.github.io/CipherCore-verify/)
[![Team ID 199022](https://img.shields.io/badge/Team_199022-CipherCore-FFB000?style=for-the-badge)](https://nonutsayan.github.io/CipherCore-verify/)
[![License Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-F59E0B?style=for-the-badge)](LICENSE)

**AI-Powered Application Validation, Document Authentication & Regulatory Compliance Verification for AICTE EoA Processing (Phase 3 · Intelligence & Hardening)**

[Live Landing Page](https://nonutsayan.github.io/CipherCore-verify/) • [Sign-In Portal](https://nonutsayan.github.io/CipherCore-verify/login.html) • [Scrutiny Workbench](https://nonutsayan.github.io/CipherCore-verify/portal.html) • [Walkthrough Video (42s)](assets/video/brag.mp4) • [Architecture Guide](docs/ARCHITECTURE.md)

</div>

---

## 1. Executive Summary

**CipherCore Verify** is a human-in-the-loop decision-support platform built by **Team CipherCore (Team ID 199022)** for **Smart India Hackathon 2026 — Problem Statement SIH26261** (*Ministry of Education / AICTE — Smart Automation / Software*).

### Core Capabilities
1. **Six Core APH 2024–27 Corpus & 3D Scrutiny Stage (`index.html`)**: Interactive Three.js six-sheet document morph system (`fan` → `stack` → `row` → `grid` → `flag` → `seal`), scroll-driven curved SVG photon timeline, side-by-side Forensic Diff modal, CV Facility Audit modal, and Sample Evidence Ledger.
2. **Role-Gated RBAC Authentication (`login.html`)**: Dedicated entry gate separating **AICTE Admin** (`admin@aicte-india.org`, full 6-dossier HQ oversight) and **Institute Officer** (`principal@apextech.edu.in`, Apex Institute filing scope), enforcing synchronous session verification across `portal.html` and clean sign-out redirects back to `login.html`.
3. **Real Browser Byte-Stream & PDF `/ByteRange` Inspector (`portal.html`)**: Computes SHA-256 digests via Web Crypto API, checks file magic headers (`%PDF-`, JPEG/PNG/WebP), inspects `/ByteRange` signature boundaries, `startxref` revision counts, `/JavaScript` markers, and trailing post-`%%EOF` payloads when running offline on GitHub Pages.
4. **Static + Dynamic AICTE Scrutiny Reports**: Ships pre-rendered Python/ReportLab PDF & JSON packages for `APP-2026-101` through `APP-2026-106`, plus deterministic client-side `%PDF-1.4` Blob & JSON audit generation for newly uploaded custom dossiers.
5. **Hybrid Full-Stack Backend (`backend/`)**: Spring Boot `3.5.16` API server (`25` controllers, `14` authority verification adapters, `58` services, `45` models, `45` repositories, `9` JUnit test suites) paired with `backend/report_generator.py` and automatic client-sandbox fallback when port `8080` is offline.

---

## 2. Quick Start

### Prerequisites
- **Node.js** `18+` (static proxy server & automated Playwright/HTTP checks)
- **Java `25` + Maven `3.8+`** *(optional — full Spring Boot backend on port `8080`)*
- **Python `3.9+`** *(optional — `backend/report_generator.py` PDF/JSON generation & mirror sync)*

### Run Locally
```bash
git clone https://github.com/nonutsayan/CipherCore-verify.git
cd CipherCore-verify

# Start Node frontend & API proxy server (Port 3000)
npm start
# Open http://localhost:3000 and http://localhost:3000/login.html
```

### Optional Spring Boot Backend (Port 8080)
```bash
cd backend
mvn spring-boot:run
# Swagger UI: http://localhost:8080/swagger-ui.html
# H2 Console: http://localhost:8080/h2-console
```

### Verification & Maintenance Commands
```bash
npm run test:header   # Header layout & sign-out synchronization checks
npm test              # Live GitHub Pages deployment assertions
npm run sync          # Sync HTML pages and lab photo across frontend & Spring Boot mirrors
npm run package       # Build clean distribution archive (aicte-sih-portal.zip)
```

---

## 3. Repository Structure

```text
CipherCore-verify/
├── index.html                   # Landing showcase (WebGL 6-sheet morph hero, timeline, ledger, citations)
├── login.html                   # RBAC sign-in gate (AICTE Admin & Institute Officer 1-click demo accounts)
├── portal.html                  # Officer workbench (Queue, Dossier Inspection, Document Checker, Rules & Audit)
├── lab_facility_photo.jpg       # Computing lab photo rendered inside CV Facility Audit overlays
├── three.min.js                 # Three.js runtime for landing page WebGL scene
├── server.js                    # Node.js static host & API reverse proxy (:3000 -> :8080)
├── package.json                 # npm commands (start, test, test:header, sync, package)
├── package_project.py           # Distribution zip packager (excludes .git, node_modules, target, secrets)
├── README.md                    # Project overview & evaluator guide
├── PRODUCT.md                   # Product scope, RBAC roles & technical constraints
├── DESIGN.md                    # Obsidian Dark / Light Paper tokens & typography system
├── LICENSE                      # Apache-2.0 License
├── .env.example                 # Environment configuration template
│
├── assets/
│   ├── video/                   # 42s launch walkthrough & jury showcase videos + posters
│   └── reports/                 # Pre-rendered sample AICTE scrutiny PDFs & JSON outputs (APP-2026-101..106)
│
├── frontend/                    # Local development mirror served first by server.js
├── backend/                     # Spring Boot 3.5.16 backend, JUnit tests & report_generator.py
├── docs/                        # System & deployment architecture documentation
│   └── ARCHITECTURE.md          # Full-stack, client-sandbox & RBAC flow documentation
└── scripts/
    ├── sync_all_mirrors.py      # Syncs HTML entrypoints & assets across frontend/ and static/
    ├── verify_live_pages.js     # Checks live GitHub Pages HTTP 200 & key UI modules
    ├── test_header_signout.js   # Verifies header layout & sign-out redirect invariants
```

---

## 4. Evaluator Walkthrough Guide

1. **Landing Page (`index.html`)**: Inspect the WebGL APH corpus stack, Idea Approach & 6 USPs, scroll-driven Methodology SVG timeline, 7-stage System Architecture, 6 EoA Documents interactive grid, and Sample Evidence Ledger (`#preview`).
2. **Sign-In Gate (`login.html`)**: Click **`Open Workbench`** or **`Enter Verification Portal`** to reach `login.html`, then use either **1-Click Demo Account**:
   - **`AICTE Admin`** (`admin@aicte-india.org` / `admin123`): Full HQ oversight across all `6` institutional dossiers (`Total: 6 · Verified: 3 · Needs Review: 2 · Incomplete: 1`).
   - **`Institute Officer`** (`principal@apextech.edu.in` / `apex123`): Role-scoped filing view filtered strictly to Apex Institute (`APP-2026-101`, `1` dossier).
3. **Inspect Dossiers (`1. Applications Queue` & `2. Dossier & Verification`)**: Open `APP-2026-101` for Land Deed ELA diff (`42/B` vs `42/A`) and Lab CV ratio audit (`142/150` workstations), or download per-application PDF/JSON Scrutiny Reports (`APP-2026-101`–`106`).
4. **Live Binary Inspection (`3. Document Checker`)**: Upload any `.pdf`, image, or invalid file to run real SHA-256 hashing, magic-header checks, and PDF `/ByteRange` parsing directly in the browser.

---

*Built for Smart India Hackathon 2026 · Problem Statement SIH26261 · Team CipherCore (199022) · Apache-2.0 License*
