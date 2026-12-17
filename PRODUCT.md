# Product: CipherCore Verify

## Metadata
- **Program:** Smart India Hackathon 2026 (SIH 2026)
- **Problem Statement:** `SIH26261` (Ministry of Education / AICTE)
- **Theme / Category:** Smart Automation · Software
- **Team:** CipherCore (`Team ID 199022`)
- **Active Stage:** Phase 3 (`Intelligence & Hardening`)

## Target Users
- **AICTE Scrutiny Officers & Regional Administrators:** Review Extension of Approval (EoA), Intake Increase, and New Course filings across institutions (`APP-2026-101`..`106` and custom uploads) with full forensic and audit visibility.
- **Institution Signatories (Principals / Nodal Officers):** Inspect institution-scoped filing readiness, missing certificates, and deficiency statuses before official submission.

## Core Product Scope
1. **Six Mandatory APH 2024–27 Filings Corpus:** Fire Safety Certificate (NOC), Land Ownership Deed & Encumbrance, University Affiliation Letter, Faculty Roster & PAN List, Approved Building Plan, and Fee Payment Receipt (TER / PFMS).
2. **Layout-Aware Extraction & Completeness Engine:** Classifies filings and cross-validates survey numbers, sanctioned intake vs affiliation order, faculty ratios (`1:20`), and contiguous land acreage against dynamic APH JSON checklists.
3. **Authentication & Tamper Forensics:** Inspects document magic headers, PDF `/ByteRange` signature boundaries, `startxref` revisions, Error Level Analysis (`ELA`) discrepancy overlays, and authority/QR adapters.
4. **AssistCV Facility Audit:** Reviews campus laboratory photography against `1:4` APH workstation density ratios (`lab_facility_photo.jpg`) with thermal heatmap, bounding-box inspection toggles, and GPS EXIF verification.
5. **Advisory Decision Support & Tamper-Evident Audit Trail:** All AI checks produce strictly evidence-linked advisory flags. Final approvals and deficiency orders remain strictly under human officer sign-off and record to an append-only SHA-256 hash chain.

## Operating Modes
- **Static Client Sandbox (GitHub Pages / Offline):** Complete RBAC authentication (`login.html` → `portal.html`), 6 sample institution fixtures (`APP-2026-101`–`106`), real browser SHA-256 + PDF binary parser, pre-built static PDF/JSON reports, and client-side `%PDF-1.4` Blob synthesis for uploaded dossiers.
- **Full-Stack Mode (`server.js` `:3000` + Spring Boot `:8080` + Python):** Server-side persistence (H2 / JPA), authority adapters, REST endpoints (`/api/**`), Swagger UI, and ReportLab PDF generation (`backend/report_generator.py`).
