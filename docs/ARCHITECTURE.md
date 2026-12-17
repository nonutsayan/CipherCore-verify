# CipherCore Verify — System Architecture & Deployment Guide

> **Smart India Hackathon 2026 · PS `SIH26261` · Team CipherCore (`199022`) · Phase 3 (`Intelligence & Hardening`)**

---

## 1. Hybrid Execution Architecture

CipherCore Verify runs seamlessly in two modes from a shared codebase:

1. **Static Client Sandbox Mode (GitHub Pages / Standalone Browser)**
   - Entrypoints: `index.html` → `login.html` → `portal.html`
   - Zero-backend execution using Web Crypto (`crypto.subtle.digest('SHA-256', ...)`) for document hashing, client-side binary inspection (`%PDF-`, `/ByteRange`, `startxref`, `/JavaScript`, trailing `%%EOF` detection), dynamic `canvas` overlays for ELA / CV workstation audits, prebuilt ReportLab static packages (`assets/reports/AICTE_Scrutiny_Report_APP-2026-101..106.pdf/.json`), and client-side `%PDF-1.4` Blob synthesis (`buildClientFallbackPdfBlob()`) for newly uploaded custom dossiers.
2. **Full-Stack Mode (`server.js` `:3000` + Spring Boot `:8080` + Python)**
   - `server.js` serves static frontend files cleanly (`frontend/` first, fallback to root), invokes `backend/report_generator.py` on `/api/reports/generate` and `/api/reports/download` (with fallback to `assets/reports/`), and proxies `/api/**`, `/swagger-ui/**`, `/v3/api-docs/**`, and `/h2-console/**` to Spring Boot on `127.0.0.1:8080`.

---

## 2. Authentication & Session Access Control

- **Dedicated Entry Gate (`login.html`):** Authenticates `AICTE Admin` (`admin@aicte-india.org`, all 6 HQ dossiers) and `Institute Officer` (`principal@apextech.edu.in`, Apex Institute scope `APP-2026-101`), scrubs malformed storage objects via `hasValidSession()`, supports `Escape`-free credential checks, and respects `?redirect=#<tab>` deep links only after authentication.
- **Synchronous Pre-Paint Guard (`portal.html`):** Validates `sessionStorage['ciphercore_user']` / `localStorage['ciphercore_user']` before rendering protected portal views and re-validates on `pageshow` (preventing Browser Back cache bypasses after sign-out).
- **Hardened Sign-Out:** Clearing auth state redirects immediately to `login.html?logged_out=1`.

---

## 3. Seven-Stage Verification Pipeline

```text
[1. Ingestion & Intake] ──▶ [2. Layout-Aware OCR & Classification] ──▶ [3. APH 2024-27 Rule Engine]
                                                                                   │
[7. Human Decision Gate] ◀── [6. Append-Only SHA-256 Ledger] ◀── [5. AssistCV & XAI] ◀── [4. Forensics & Authority Adapters]
```

- **Six Mandatory APH 2.1 Filings:** Fire Safety Certificate (NOC), Land Ownership Deed & Encumbrance, University Affiliation Letter, Faculty Roster & PAN List, Approved Building Plan, and Fee Payment Receipt (TER / PFMS).
- **Human-in-the-Loop Guarantee:** Automated alerts are strictly evidence-linked advisories; every final sign-off or deficiency notice requires explicit human officer action.

---

## 4. Spring Boot Backend (`backend/`)

- **Stack:** Spring Boot `3.5.16` (Maven `pom.xml`, Java `25`), Spring Web, Data JPA, Security, Validation, JJWT `0.12.6`, Apache PDFBox `3.0.3`, OpenPDF `2.0.3`, Springdoc `2.8.17`.
- **Package Structure (`com.ciphercore.verify`):**
  - `adapter/` (`14` adapters): DigiLocker land registry, State Fire Services, University affiliation, Faculty registry, Cryptographic signature, QR payload verification, and manual fallback adapters.
  - `controller/` (`25` REST controllers): Application lifecycle, document authentication & intelligence, blockchain audit trail, compliance review, official human decisions, and reports.
  - `engine/` (`ComplianceRuleEngine.java`) & `service/` (`58` orchestration, ELA/visual/text anomaly, hashing, and report services).
  - `model/` (`45` entities), `enums/` (`37` domain enums), `repository/` (`45` Spring Data repositories), and `test/` (`9` JUnit test suites).

---

## 5. Verification & Packaging Workflows

```bash
npm start              # Local static + API proxy server on http://localhost:3000
npm run test:header    # Header layout & Sign Out synchronization tests
npm test               # Live GitHub Pages deployment assertions
npm run sync           # Sync HTML & shared media across frontend/ and backend static mirrors
npm run package        # Build distribution archive aicte-sih-portal.zip
```
