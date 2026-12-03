# CipherCore Verify — AICTE Regulatory Scrutiny & Document Forensics Engine

<div align="center">

[![Smart India Hackathon 2026](https://img.shields.io/badge/SIH-2026-00F0FF?style=for-the-badge&logo=target&logoColor=white)](https://nonutsayan.github.io/CipherCore-verify/)
[![Problem Statement SIH26261](https://img.shields.io/badge/AICTE-SIH26261-00FF88?style=for-the-badge&logo=shield&logoColor=black)](https://nonutsayan.github.io/CipherCore-verify/)
[![Live Deployment](https://img.shields.io/badge/Live_Demo-GitHub_Pages-38BDF8?style=for-the-badge&logo=github&logoColor=white)](https://nonutsayan.github.io/CipherCore-verify/)
[![License Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-F59E0B?style=for-the-badge)](LICENSE)

**AI-Assisted Institutional Scrutiny, Client/Server Byte Forensics & Audit Hash-Chain Prototype**

[Live Landing Page](https://nonutsayan.github.io/CipherCore-verify/) • [Verification Portal](https://nonutsayan.github.io/CipherCore-verify/portal.html) • [Walkthrough Video (42s)](assets/video/brag.mp4) • [Architecture Report](docs/ROOT_CAUSE_AND_REPORT_GENERATOR_IMPLEMENTATION_REPORT.md)

</div>

---

## 1. Executive Summary

**CipherCore Verify** is a regulatory decision-support prototype built for the **All India Council for Technical Education (AICTE)** under **Smart India Hackathon 2026 (Problem Statement SIH26261)**.

### Core Capabilities
1. **Real Browser Byte-Stream & PDF `/ByteRange` Inspector**: Computes real Web Crypto SHA-256 digests, checks file magic headers (`%PDF-`, JPEG/PNG/WebP), inspects PDF `/ByteRange` signature boundaries, `startxref` revision counts, active `/JavaScript` markers, and post-`%%EOF` trailing bytes before falling back when Spring Boot `:8080` is offline.
2. **Dynamic Side-by-Side Forensic Diff & ELA Screening**: Compares submitted statutory claims against reference benchmarks (e.g., Land Survey `42/B` vs `42/A` in `APP-2026-101`, expired affiliations in `APP-2026-103`, missing files in `APP-2026-104`, or clean matches in `APP-2026-102`/`105`/`106`).
3. **Computer Vision Facility Audit Modal (`YOLOv8x` Prototype)**: Interactive 3-tier APH 2024-27 ratio audit (`1:4` statutory baseline vs self-declared batch seats) with lazy-loaded lab photography, bounding box toggles, thermal heatmap, and EXIF GPS geofence checks.
4. **Tamper-Evident SHA-256 Hash-Chain Audit Ledger**: Prototype sequential SHA-256 chain recording document ingestions, anomaly flags, and officer decisions (`localStorage` on static host; Spring Boot H2 database when backend `:8080` is active).
5. **Hybrid Full-Stack Architecture**:
   - **Static Client Sandbox (GitHub Pages)**: Zero-backend mode with 6 fixture institutions (`APP-2026-101`..`106`), RBAC jury sandbox accounts, and real binary byte validation.
   - **Local Spring Boot + Python Backend (`localhost:8080` / `:3000`)**: BouncyCastle PKCS#7 verification, Google Cloud Vision / Gemini integration endpoints, H2 persistence, and `backend/report_generator.py` PDF/JSON generation.

---

## 2. Quick Start

### Prerequisites
- **Node.js** 18+ (local proxy server & regression checks)
- **Java 17/21 + Maven 3.8+** *(optional — full backend API on port `8080`)*
- **Python 3.9+** *(optional — `backend/report_generator.py` PDF/JSON generation & mirror sync)*

### Run Locally
```bash
git clone https://github.com/nonutsayan/CipherCore-verify.git
cd CipherCore-verify

# Start Node frontend & proxy server (Port 3000)
npm start
# Open http://localhost:3000 and http://localhost:3000/portal.html
```

### Optional Spring Boot Backend (Port 8080)
```bash
cd backend
mvn spring-boot:run
# Swagger UI: http://localhost:8080/swagger-ui.html
# H2 Console: http://localhost:8080/h2-console
```

### Verification & Packaging Commands
```bash
npm run test:header   # Header layout & sign-out regression checks
npm test              # Live GitHub Pages deployment checks
npm run sync          # Sync root index.html, portal.html & lab photo across mirrors
npm run package       # Build clean distribution archive (aicte-sih-portal.zip)
```

---

## 3. Repository Structure

```text
CipherCore-verify/
├── index.html                   # Landing page (3D document hero, interactive demo modals, launch video)
├── portal.html                  # Cyber Command Portal (Queue, Inspection, Document Checker, Audit Log)
├── lab_facility_photo.jpg       # Lazy-loaded computing lab photo used by CV audit canvas
├── three.min.js                 # Three.js runtime for landing page scene
├── server.js                    # Node.js static server & reverse proxy (:3000 -> :8080)
├── package.json                 # npm commands (start, test, test:header, sync, package)
├── package_project.py           # Distribution zip packager
├── README.md                    # Documentation & jury walkthrough guide
├── PRODUCT.md                   # Product requirements & regulatory scope
├── DESIGN.md                    # Color tokens, typography & layout guidelines
├── LICENSE                      # Apache-2.0 License
├── .env.example                 # Environment configuration template (Google Cloud / OAuth keys)
│
├── assets/
│   ├── video/                   # Launch & SIH walkthrough videos + posters
│   └── reports/                 # Pre-rendered sample AICTE scrutiny PDFs & JSON outputs
│
├── frontend/                    # Mirrored static bundle served by server.js
├── backend/                     # Spring Boot Java API + Python report_generator.py
├── docs/                        # Implementation & debugging reports
└── scripts/
    ├── sync_all_mirrors.py      # Syncs index.html, portal.html & assets across mirrors
    ├── verify_live_pages.js     # Verifies live GitHub Pages deployment assertions
    ├── test_header_signout.js   # Verifies portal/landing header flexbox invariants
    └── generate_report_pdf.py   # Technical documentation PDF builder
```

---

## 4. SIH Jury Evaluation Guide

1. **Open Portal**: Visit [`https://nonutsayan.github.io/CipherCore-verify/portal.html`](https://nonutsayan.github.io/CipherCore-verify/portal.html) and click **SIH Jury Sandbox Account** (*Scrutiny Officer* / *Applicant* / *Admin*) to test RBAC views.
2. **Inspect Multiple Institutions**:
   - **`APP-2026-101` (Apex Institute of Technology, Pune)**: `Needs Review` — opens Land Deed forensic diff (`5.20 Acres` on `42/B` vs `2.10 Acres` on `42/A`, ELA `88.4%`) and Computing Lab CV audit (`142/150` terminals, `1.37 m²/unit` vs APH `1:4` ratio `45` units).
   - **`APP-2026-102` (Veermata Technical Campus, Mumbai)**: `Verified` — modals dynamically render clean green compliance (`260` terminals, zero discrepancies).
   - **`APP-2026-103`..`106`**: Dynamic inspection dossiers covering expired affiliations, missing uploads, and GPS coordinate drift.
3. **Upload Arbitrary Files in Tab 3 (`Document & Signature Check`)**:
   - Upload any `.txt`, image, unsigned `.pdf`, or modified `.pdf` to observe real browser magic-header, SHA-256, and PDF `/ByteRange` inspection (never hardcoding fake trusted seals).

---

*Built for Smart India Hackathon 2026 · Problem Statement SIH26261 · Apache-2.0 License*
