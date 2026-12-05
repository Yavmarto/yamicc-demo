# V3 User Stories — Up to V3 (Connected Local Platform Slice)

**Project:** Yamicc Alternative — Clinical Research Platform (`GBM-NL-2026-01`, ReDiReCCT-GB demo slice)
**Version Scope:** V1 (Initial Disconnected Prototype) → V2 (Zeta UI + Bundled JSON) → **V3 (Connected Local Platform Slice: Flutter Web/macOS + FastAPI + PostgreSQL 16 + HAPI FHIR R4 + Local Ollama / Rules AI + Keyed/Anchored Hash-Chain Audit + CDISC ODM 1.3.2 & FHIR Exports)**
**Status:** Implemented & verified on `dev` (commit `eb634e2` / `f5b0386` / `c60b2be`)

---

## 1. Overview of Up-to-V3 Evolution

| Milestone | Scope & Architecture | Key Capabilities Introduced |
|---|---|---|
| **V1 — Initial Disconnected Prototype** | Flutter app reading bundled JSON (`dashboard.json`, `participants.json`, `extractions.json`); in-memory `AuditStore` | Persistent synthetic-data banner, 4 core routes (`/dashboard`, `/participants/:id`, `/review/:id?`, `/audit`), 3-pane AI extraction review (`UI-005`) with 3-cue verification grammar (color + icon/border + text), keyboard shortcuts (`A/C/X/D/J/K`), in-memory append-only audit log |
| **V2 — Zeta Design System Pass** | `zeta_flutter 1.4.5` integration over V1 offline app | Zeta theme provider, navigation rail, status chips, synthetic GBM dataset (`GBM-NL-001..008`, 46 pre-computed fixture extractions with evidence spans) |
| **V3 — Connected Local Platform Slice** | Flutter Web/macOS (`impeccable` "Calm clinical instrument" redesign) ↔ FastAPI (`:8000`) ↔ PostgreSQL 16 (`:5433`) ↔ HAPI FHIR R4 (`:8090`) + Local AI Worker (`ollama` `qwen2.5:7b-instruct` + `rules` fallback) | Role-based JWT login (`nurse`, `monitor`, `pi`, `service`), live SQL study dashboard (`UI-001`), hospital FHIR R4 pull sync & HMAC pseudonymisation (`UI-007`), live local AI extraction with SSE progress & span verification, DB-backed human review & eCRF store (`UI-005`/`UI-002`), monitor SDV & queries (`UI-006` slice), keyed & externally anchored hash-chain audit (`UI-012` slice), gold-set evaluation & model/prompt registry (`UI-009` slice), CDISC ODM 1.3.2 XSD-validated export & FHIR R4 write-back, resilient offline snapshot fallback |

---

## 2. Folder Contents (Up to V3)

1. [`01_auth_shell_and_resilience.md`](./01_auth_shell_and_resilience.md) — **Epic V3-E01:** Authentication, Role-Based Access, App Shell, Visual System & Offline Resilience (`US-V3-001` to `US-V3-007`)
2. [`02_dashboard_and_participant_workspace.md`](./02_dashboard_and_participant_workspace.md) — **Epic V3-E02:** Study Dashboard, Participant Workspace, eCRF Verification & Monitor SDV (`US-V3-010` to `US-V3-017`)
3. [`03_fhir_ingestion_and_pseudonymisation.md`](./03_fhir_ingestion_and_pseudonymisation.md) — **Epic V3-E03:** Hospital FHIR R4 Integration, Pseudonymisation & Sync Monitoring (`US-V3-020` to `US-V3-026`)
4. [`04_ai_extraction_and_evaluation.md`](./04_ai_extraction_and_evaluation.md) — **Epic V3-E04:** Local AI Extraction Service, Span Grounding, Prompt Registry & Gold-Set Quality (`US-V3-030` to `US-V3-037`)
5. [`05_human_review_workflow.md`](./05_human_review_workflow.md) — **Epic V3-E05:** Three-Pane AI Extraction Review, Human Decisions & Safety Rails (`US-V3-040` to `US-V3-048`)
6. [`06_audit_trail_and_security.md`](./06_audit_trail_and_security.md) — **Epic V3-E06:** Keyed & Externally Anchored Hash-Chain Audit Trail & Security Hardening (`US-V3-050` to `US-V3-056`)
7. [`07_exports_and_fhir_writeback.md`](./07_exports_and_fhir_writeback.md) — **Epic V3-E07:** Standards Exports (CDISC ODM 1.3.2 & FHIR R4 Bundle) & Hospital FHIR Write-Back (`US-V3-060` to `US-V3-065`)

---

## 3. Story Index (Up to V3 — 46 Stories)

| Story ID | Title | Primary Role(s) | Milestone | Requirement / Screen / Workflow Refs |
|---|---|---|---|---|
| `US-V3-001` | Persistent Synthetic-Data Disclaimer Banner | All (`R1`–`R11`) | V1 → V3 | Global Rule #2, `D7` §6.1, `D7b` §4.1 |
| `US-V3-002` | Role-Based Demo Authentication & Quick Role Cards | `R1` (PI), `R4` (Nurse), `R11` (Monitor) | V3 | `FR-001`, `D7b` §5.1, `/login` |
| `US-V3-003` | Server-Side JWT Authorization & Role Enforcement | `R10` (Compliance), All | V3 | `FR-001`, `NFR-02`, `SEC-01` |
| `US-V3-004` | Platform App Shell, Navigation Sidebar & Top Context Bar | `R1`, `R2`, `R4`, `R11` | V1 → V3 | `FR-002`, `D7b` §4.1 |
| `US-V3-005` | Three-Cue Visual Grammar for AI vs. Human-Verified Data | `R3`, `R4`, `R5`, `R11` | V1 → V3 | `FR-052`, `NFR-08`, `05` §1, `D7b` §3.1 |
| `US-V3-006` | Graceful Offline Snapshot Fallback When Backend Is Unreachable | `R1`, `R2`, `R4`, `R11` | V3 | `D7b` §4.1, §6.6, Plan v3 W7 |
| `US-V3-007` | One-Command Local Platform Lifecycle & Strict Health Check | `R6` (Data Engineer / Ops) | V3 | `NFR-07`, `NFR-12`, Plan v3 W2 |
| `US-V3-010` | Live Study Dashboard Metric Strip (Verified-Only Completeness) | `R1` (PI), `R2` (Coordinator) | V1 → V3 | `FR-002`, `UI-001`, `WF-06` |
| `US-V3-011` | Recruitment Progress Chart & Multi-Site Performance Table | `R1`, `R2`, `R5` | V1 → V3 | `FR-002`, `FR-064`, `UI-001`, `WF-06` |
| `US-V3-012` | Dashboard AI Review Queue Preview, Alerts, Milestones & Tasks | `R1`, `R2`, `R4` | V1 → V3 | `FR-002`, `FR-003`, `FR-004`, `UI-001` |
| `US-V3-013` | Pseudonymised Participant List & Search/Filter | `R2`, `R4`, `R11` | V1 → V3 | `FR-020`, `FR-021`, `UI-002` |
| `US-V3-014` | Participant Workspace: Verified-Only Clinical Summary & Right Rail | `R2`, `R3`, `R4`, `R5` | V1 → V3 | `FR-020`, `FR-052`, `UI-002`, `WF-01` |
| `US-V3-015` | Participant Visit Timeline & Longitudinal Treatment Regimen Gantt | `R2`, `R3`, `R4` | V1 → V3 | `FR-022`, `FR-024`, `FR-072`, `UI-002` |
| `US-V3-016` | Participant eCRF Status Table & Verified Field Values | `R4`, `R5`, `R11` | V1 → V3 | `FR-030`, `FR-038`, `UI-002`, `WF-01` |
| `US-V3-017` | Monitor Source Data Verification (SDV) & Discrepancy Queries | `R11` (Monitor), `R1` (PI), `R4` (Nurse) | V3 | `FR-028`, `FR-033`, `UI-002`, `WF-02` |
| `US-V3-020` | Synthetic GBM Hospital FHIR R4 Seed & Staged New Arrivals | `R6` (Data Engineer) | V3 | `FR-040`, `FR-070`, `NFR-05`, Plan v3 W3 |
| `US-V3-021` | FHIR R4 Endpoint Health & Integration Status Console | `R6`, `R1`, `R4` | V3 | `FR-040`, `FR-045`, `UI-007`, `WF-03` |
| `US-V3-022` | On-Demand & Incremental/Full Hospital FHIR R4 Pull Sync | `R1`, `R4`, `R6` | V3 | `FR-040`, `FR-042`, `UI-007`, `WF-03` |
| `US-V3-023` | Keyed HMAC Pseudonymisation & Identifier Scrubbing on Ingest | `R6`, `R10` (Compliance) | V3 | `FR-020`, `FR-048`, `NFR-01`, `SEC-04` |
| `US-V3-024` | Document SHA-256 Deduplication & Automatic Extraction Queueing | `R6`, `R4` | V3 | `FR-006`, `FR-042`, `FR-050`, `WF-03` |
| `US-V3-025` | Sync Run History Log & Step-by-Step Ingest Trace | `R6`, `R5`, `R10` | V3 | `FR-045`, `FR-046`, `UI-007` |
| `US-V3-026` | Terminology & Standard Concept Mapping Coverage View | `R6`, `R5` | V3 | `FR-043`, `FR-073`, `UI-007` |
| `US-V3-030` | Pluggable AI Extraction Provider Interface (Local Only, No Paid APIs) | `R6`, `R10` | V3 | `FR-050`, `NFR-07`, `NFR-12`, Gate 3 |
| `US-V3-031` | Live Local Open-Weight LLM Extraction (`ollama` `qwen2.5:7b-instruct`) | `R4`, `R3`, `R5` | V3 | `FR-050`, `FR-053`, `FR-054`, `WF-01` |
| `US-V3-032` | Deterministic Rules Extractor & Automatic Fallback | `R4`, `R6` | V3 | `FR-050`, `FR-055`, Plan v3 W4 |
| `US-V3-033` | Mandatory Evidence Span Verification & Automatic Abstention | `R3`, `R4`, `R5`, `R10` | V2 → V3 | `FR-051`, `FR-053`, `NFR-03` |
| `US-V3-034` | Background AI Worker Queue & Real-Time Extraction Progress (SSE) | `R4`, `R1`, `R6` | V3 | `FR-006`, `FR-050`, `CEL-1784` |
| `US-V3-035` | Versioned Model & Prompt Registry with SHA-256 Integrity | `R5`, `R10`, `R11` | V3 | `FR-058`, `NFR-03`, `NFR-11`, `UI-009` |
| `US-V3-036` | Synthetic Gold-Set Evaluation Harness (Precision, Recall, F1, Abstention) | `R5`, `R1`, `R10` | V3 | `FR-059`, `NFR-03`, Plan v3 W4 |
| `US-V3-037` | AI Quality Screen: Per-Field Metrics, Hard Cases & Provider Comparison | `R1`, `R5`, `R11` | V3 | `FR-058`, `FR-059`, `D7b` §5.7 |
| `US-V3-040` | Three-Pane AI Extraction Review Workspace Layout & Focus Rail | `R3`, `R4`, `R5` | V1 → V3 | `FR-051`, `FR-052`, `UI-005`, `WF-01` |
| `US-V3-041` | Interactive Source Document Evidence Highlighting & Bi-Directional Scroll | `R3`, `R4`, `R5` | V1 → V3 | `FR-051`, `UI-005`, `WF-01` |
| `US-V3-042` | Uncertainty-First Proposal Queue Sorting & Filtering | `R4`, `R3`, `R5` | V2 → V3 | `FR-052`, `FR-053`, `UI-005` |
| `US-V3-043` | Accept AI Proposal into Verified eCRF Store | `R4` (Nurse), `R1` (PI) | V1 → V3 | `FR-052`, `FR-054`, `FR-038`, `UI-005` |
| `US-V3-044` | Correct AI Proposal with Inline Validation & Before/After Provenance | `R3`, `R4`, `R1` | V1 → V3 | `FR-031`, `FR-052`, `FR-058`, `UI-005` |
| `US-V3-045` | Reject AI Proposal with Mandatory Structured Reason | `R3`, `R4`, `R5` | V1 → V3 | `FR-052`, `FR-058`, `UI-005` |
| `US-V3-046` | Defer AI Proposal / Abstained Field & Block Acceptance Without Evidence | `R4`, `R3`, `R5` | V1 → V3 | `FR-051`, `FR-053`, `UI-005` |
| `US-V3-047` | High-Speed Keyboard Navigation & Single-Key Review Verdicts | `R4`, `R5` | V1 → V3 | `NFR-08`, `05` §1, `UI-005` |
| `US-V3-048` | Provenance Accordion & Decision Replacement / Undo Semantics | `R4`, `R5`, `R11` | V1 → V3 | `FR-038`, `FR-046`, `FR-058`, `UI-005` |
| `US-V3-050` | Keyed HMAC Hash-Chained Audit Trail for All Platform Actions | `R10`, `R11`, `R5` | V1 → V3 | `FR-038`, `FR-058`, `NFR-02`, `SEC-02` |
| `US-V3-051` | Append-Only Database Triggers & Least-Privilege DB Roles | `R10`, `R6` | V3 | `NFR-02`, `SEC-02`, `SEC-03`, `SEC-14` |
| `US-V3-052` | External Append-Only Audit Anchor & End-to-End Chain Verification | `R10`, `R11`, `R1` | V3 | `FR-038`, `NFR-02`, `SEC-02`, `CEL-1785` |
| `US-V3-053` | Dense Audit Trail Table, Filters & Search | `R5`, `R10`, `R11` | V1 → V3 | `FR-028`, `FR-038`, `D7b` §5.5 |
| `US-V3-054` | Audit Event Detail Side Panel & Prev/Current/Next Hash Chain Strip | `R10`, `R11`, `R5` | V2 → V3 | `FR-038`, `FR-058`, `D7b` §5.5 |
| `US-V3-055` | Fail-Closed Secret Provisioning (`JWT_SECRET`, `PSEUDONYM_KEY`, `AUDIT_HMAC_KEY`) | `R6`, `R10` | V3 | `NFR-02`, `SEC-01`, `SEC-02`, `SEC-04` |
| `US-V3-056` | HAPI FHIR Container Isolation & Pinned CORS Hardening | `R6`, `R10` | V3 | `NFR-02`, `SEC-03`, `SEC-10` |
| `US-V3-060` | Verified-Only Export Gate (Never Export Unverified AI Proposals) | `R1`, `R5`, `R10` | V3 | `FR-035`, `FR-052`, `WF-09` |
| `US-V3-061` | CDISC ODM 1.3.2 Study XML Export with AuditRecords & XSD Validation | `R1`, `R5`, `R8` | V3 | `FR-035`, `FR-038`, `NFR-05`, `WF-09` |
| `US-V3-062` | Per-Participant FHIR R4 Bundle Export (`QuestionnaireResponse` + `Provenance` + `AuditEvent`) | `R1`, `R5`, `R6` | V3 | `FR-035`, `FR-040`, `FR-046`, `NFR-05` |
| `US-V3-063` | FHIR R4 Bundle Write-Back to Hospital FHIR Server | `R1`, `R6` | V3 | `FR-035`, `FR-040`, `D7b` §5.8 |
| `US-V3-064` | Three-Step Export UI, XML/JSON Preview & Audited Export Events | `R1`, `R11` | V3 | `FR-035`, `FR-038`, `D7b` §5.8 |
