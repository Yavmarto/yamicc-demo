# Master User Stories Catalog & Complete Requirements Traceability Matrix

**Project:** Yamicc Alternative — Clinical Research Platform (`GBM-NL-2026-01`, ReDiReCCT-GB & Generalized Clinical Research Operating System)
**Issue:** [CEL-1794](/CEL/issues/CEL-1794) — Make user stories
**Date:** 21 November 2026
**Total User Stories:** **115 User Stories** across **15 Epics**, organized into two versioned folders:
- **`user_stories/v3/`** — **Up to V3 (46 User Stories across 7 Epics):** Covers all stories from V1 (initial disconnected prototype) through V2 (Zeta UI & synthetic GBM gold set) to **V3 (the connected local platform slice: Flutter Web/macOS + FastAPI + PostgreSQL 16 + HAPI FHIR R4 + Local Ollama / Rules AI + Keyed/Anchored Hash-Chain Audit + CDISC ODM 1.3.2 & FHIR R4 Exports)**.
- **`user_stories/beyond_v3/`** — **Beyond V3: V4, Functional MVP (MVP B + Thin A) & Phase 2/3+ Modules (69 User Stories across 8 Epics):** Covers **V4** (security remediation `SEC-05`..`SEC-19`, architecture spikes 1–4, batch review & conflict resolution, hospital node bundle), **MVP** (institutional SSO/MFA, purpose/site ABAC, Temporal workflow orchestration, Hospital Data Node, Dutch EHR connectors for Epic/HiX/HL7v2/CSV, terminology service & mapping workspace `UI-008`, external EDC adapters for Castor/LogiqSuite/REDCap/OpenClinica, dynamic form engine `UI-004`, participant lifecycle, 24h SAE clock, e-signatures, granular consent `UI-013`, data quality workbench `UI-006`, GAMP 5 CSV & NEN 7510 compliance), and **Phase 2/3+** (Study Designer `UI-003`, basket/umbrella/platform trials, FHIR→OMOP CDM v5.4 ETL with loss detection, vantage6 federated analytics, Cohort Explorer `UI-009`, Molecular Tumor Board `UI-010`, explainable trial matching `UI-011`, and optional Patient Portal `UI-014`).

---

## 1. Directory Structure

```text
user_stories/
├── README.md                                                              # Master catalog & 100% traceability matrices (FR, NFR, Roles, UI, Workflows)
├── v3/                                                                    # Folder 1: All user stories up to V3 (V1 → V2 → V3 Connected Platform Slice)
│   ├── README.md                                                          # V3 overview & 46-story index
│   ├── 01_auth_shell_and_resilience.md                                    # Epic V3-E01: Auth, RBAC, App Shell, 3-Cue Grammar & Offline Snapshot (US-V3-001..007)
│   ├── 02_dashboard_and_participant_workspace.md                          # Epic V3-E02: Study Dashboard, Participant Workspace, eCRF & SDV (US-V3-010..017)
│   ├── 03_fhir_ingestion_and_pseudonymisation.md                          # Epic V3-E03: Hospital FHIR R4 Ingest, HMAC Pseudonymisation & Sync (US-V3-020..026)
│   ├── 04_ai_extraction_and_evaluation.md                                 # Epic V3-E04: Local Ollama/Rules AI, Span Verification & Gold-Set Eval (US-V3-030..037)
│   ├── 05_human_review_workflow.md                                        # Epic V3-E05: Three-Pane UI-005 Review, Verdicts, Keyboard & Safety Rails (US-V3-040..048)
│   ├── 06_audit_trail_and_security.md                                     # Epic V3-E06: Keyed & Anchored Hash-Chain Audit & SEC-01..04 Fixes (US-V3-050..056)
│   └── 07_exports_and_fhir_writeback.md                                   # Epic V3-E07: CDISC ODM 1.3.2 (XSD-Validated) & FHIR R4 Export/Push (US-V3-060..064)
└── beyond_v3/                                                             # Folder 2: V4, Functional MVP (MVP B + Thin A) & Phase 2/3+ Modules
    ├── README.md                                                          # Beyond-V3 overview & version/phase map
    ├── 01_v4_hardening_and_architecture_spikes.md                         # Epic V4-E01: SEC-05..19 Remediation, Spikes 1–4, Batch/Conflict UI-005 (US-V4-001..010)
    ├── 02_mvp_identity_tenancy_and_orchestration.md                       # Epic MVP-E01: Keycloak SSO/MFA, OpenFGA/Cerbos ABAC, Tasks & Temporal (US-MVP-001..007)
    ├── 03_mvp_hospital_node_ehr_connectors_and_terminology.md             # Epic MVP-E02: Hospital Node, Epic/HiX Connectors, De-ID & UI-008 Mapping (US-MVP-010..017)
    ├── 04_mvp_ai_capture_edc_adapters_and_forms.md                        # Epic MVP-E03: Hospital AI, Castor/LogiqSuite/REDCap Adapters & UI-004 Forms (US-MVP-020..028)
    ├── 05_mvp_participant_lifecycle_safety_and_quality.md                 # Epic MVP-E04: Lifecycle, Visits, 24h SAE, Sign-Off, UI-013 Consent & UI-006 (US-MVP-030..038)
    ├── 06_mvp_regulatory_validation_and_compliance.md                     # Epic MVP-E05: GDPR/UAVG, NEN 7510, AI Act/MDR Gate, GAMP 5 CSV & NL/EN a11y (US-MVP-040..045)
    ├── 07_phase2_study_design_multicenter_and_omop.md                     # Epic P2-E01: UI-003 Study Designer, Multicenter, FHIR→OMOP ETL & vantage6 (US-P2-001..011)
    └── 08_phase3_oncology_mtb_matching_and_patient_portal.md              # Epic P3-E01: Genomics, CIViC, UI-010 MTB, UI-011 Matching & UI-014 Patient (US-P3-001..010)
```

---

## 2. Summary Counts by Version Tier

| Version Tier | Folder | Epics | User Stories | Primary Focus |
|---|---|---|---|---|
| **Up to V3 (`V1` → `V2` → `V3`)** | `user_stories/v3/` | 7 (`V3-E01`..`V3-E07`) | **46** | Connected local platform slice: demo login/RBAC, live Postgres dashboard, HAPI FHIR R4 sync & keyed HMAC pseudonymisation, local Ollama (`qwen2.5:7b-instruct`) & rules AI extraction, 3-pane `UI-005` review, keyed + externally anchored hash-chain audit, gold-set eval, CDISC ODM 1.3.2 & FHIR R4 write-back, offline snapshot fallback |
| **V4 (Hardening & Spikes)** | `user_stories/beyond_v3/` | 1 (`V4-E01`) | **10** | Close `SEC-05`..`SEC-19` security review items; complete `UI-005` Batch & Conflict Compare; execute the 4 pre-Gate 2 architecture spikes (HAPI vs. Medplum canonical FHIR façade, `OpenFGA`/`Cerbos` policy engine, `SurveyJS`/`LHC-Forms` ODM renderer, outbound-only Hospital Data Node Compose bundle & off-host audit anchor) |
| **MVP (MVP B + Thin A & Pilot)** | `user_stories/beyond_v3/` | 5 (`MVP-E01`..`MVP-E05`) | **38** | Production single-site pilot & functional MVP: Keycloak SSO/MFA, query-time ABAC, Temporal workflows, Hospital Data Node, Dutch EHR connectors (Epic/HiX/HL7v2/CSV), text/DICOM de-identification, terminology service & `UI-008` mapping workspace, external EDC adapters (Castor, LogiqSuite, REDCap, OpenClinica), `UI-004` dynamic forms, full participant lifecycle, 24h SAE clock, e-signatures, `UI-013` granular consent, `UI-006` data quality workbench, dataset lock, SDTM export, GAMP 5 CSV, NEN 7510, NL/EN WCAG 2.2 AA |
| **Phase 2/3+ (Beyond MVP)** | `user_stories/beyond_v3/` | 2 (`P2-E01`, `P3-E01`) | **21** | `UI-003` Study & Protocol Designer, adaptive basket/umbrella/platform trials, protocol AI, site onboarding & agreement tracker, cross-site DQD, versioned FHIR→OMOP CDM v5.4 ETL with loss detection, vantage6 federated analytics, `UI-009` Cohort Explorer, VCF/MAF/Hartwig genomics, CIViC evidence, `UI-010` Molecular Tumor Board, `UI-011` explainable trial matching, organoid/lab models, OHIF/XNAT DICOM imaging, `UI-014` Patient Portal (ePRO, discovery, eConsent/withdrawal) |
| **Total** | `user_stories/` | **15 Epics** | **115 Stories** | **100% coverage of `04_REQUIREMENTS_SPEC.md`, `05_UX_UI_SPEC.md`, `D5_users_workflows.md`, `D8_reference_architecture.md`, `D9_canonical_model_standards.md`, and `security_review_demo_v3.md`** |

---

## 3. Functional Requirements Traceability Matrix (`FR-001`..`FR-082` from `04_REQUIREMENTS_SPEC.md`)

Every canonical Functional Requirement in `04_REQUIREMENTS_SPEC.md` (all 76 defined IDs) is mapped below to its V3 implementation story (where included in the V3 demo slice) and its V4 / MVP / Phase 2+ stories.

### 3.1 Unified Workspace (`FR-001`..`FR-006`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-001` | Authentication: institutional SSO, MFA, role- and attribute-based access | P0 | `US-V3-002`, `US-V3-003` (local demo JWT + 4 roles) | `US-V4-002`, `US-V4-003`, `US-V4-008`, `US-MVP-001`, `US-MVP-002` (Keycloak SSO/MFA + OpenFGA/Cerbos ABAC) |
| `FR-002` | Study dashboard: active studies, enrollment, sites, open work, milestones | P0 | `US-V3-004`, `US-V3-010`, `US-V3-011`, `US-V3-012` | `US-MVP-004` (Exception-first PI view + Coordinator `"My Work Today"` worklist) |
| `FR-003` | Task management: create, assign, track, complete | P0 | `US-V3-012`, `US-V3-046` (due tasks + defer to task) | `US-MVP-005` (Cross-role structured tasks linked to visits/fields/queries) |
| `FR-004` | Notifications for changes, missing data, reviews, deadlines | P1 | `US-V3-012` (in-app alerts & due indicators) | `US-MVP-006` (Event-driven in-app + zero-PHI digest/webhook notifications) |
| `FR-005` | Multi-institution navigation without exposing unauthorized data | P1 | `US-V3-011` (3-site dashboard aggregation) | `US-V4-002`, `US-MVP-003` (Site-scoped RLS + query-time policy enforcement) |
| `FR-006` | Event-driven workflow orchestration with explicit states across connected systems | P0 | `US-V3-024`, `US-V3-034` (sync → queued run → AI worker → SSE) | `US-MVP-007` (Temporal workflow engine + Postgres transactional outbox) |

### 3.2 Study & Protocol Design (`FR-010`..`FR-019`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-010` | Study configuration: sites, roles, arms, cohorts, parameters | P0 | `US-V3-010`, `US-V3-016` (`study.json` + Postgres seed) | `US-P2-001` (`UI-003` Study Configuration & Protocol Metadata Designer) |
| `FR-011` | Protocol document management: upload, version, review, approve | P1 | — | `US-P2-001` (`UI-003` Protocol upload, SHA-256 versioning & approval) |
| `FR-012` | AI extraction of structured elements from protocol documents | P1 | — | `US-P2-002` (Evidence-linked protocol structure extraction in `UI-003`) |
| `FR-013` | Machine-readable inclusion/exclusion criteria for automated pre-screening | P1 | — | `US-MVP-031`, `US-P2-003`, `US-P3-007` (Explainable criterion predicates) |
| `FR-014` | Visit schedule designer: visits, windows, assessments, required data | P1 | `US-V3-015` (seeded visit schedule) | `US-MVP-032`, `US-P2-004` (`UI-003` Schedule of Activities Designer) |
| `FR-015` | eCRF generation/configuration from study requirements | P1 | `US-V3-016` (15-field GBM eCRF schema) | `US-V4-009`, `US-P2-004` (Canonical ODM → FHIR `Questionnaire` configurator) |
| `FR-016` | Library of reusable, versioned CRF modules mapped to standards (CDASH, mCODE, OMOP) | P1 | `US-V3-016`, `US-V3-061` (CDISC/terminology metadata in `study.json`) | `US-P2-004` (Curated reusable standard module library in `UI-003`) |
| `FR-017` | Basket, umbrella and platform designs (multiple cohorts, arms added mid-trial) | P1 | — | `US-P2-005` (Adaptive master protocol arms/cohorts added or closed mid-trial) |
| `FR-018` | Protocol amendment management: approvals, effective dates, migration impact | P1 | — | `US-MVP-025`, `US-P2-005` (Migration impact analyzer & site effective dates) |
| `FR-019` | AI-assisted protocol drafting and review (competes/integrates with Cori Clinical) | P2 | — | `US-P2-002` (Partner integration via CDISC USDM/ODM per `D4` `C02`) |

### 3.3 Participant / Case Management (`FR-020`..`FR-028`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-020` | Pseudonymized participant records and lifecycle states | P0 | `US-V3-013`, `US-V3-014`, `US-V3-023` (`GBM-NL-001..011`) | `US-MVP-014`, `US-MVP-030` (Full `ResearchSubject` lifecycle state machine) |
| `FR-021` | Screening, enrollment, screen-failure documentation | P0 | `US-V3-013` (participant status chips) | `US-MVP-031` (Criterion-by-criterion eligibility sign-off & screen-failure log) |
| `FR-022` | Participant timeline: visits, treatments, assessments, events | P0 | `US-V3-014`, `US-V3-015`, `US-V3-016` (`UI-002`) | `US-MVP-032`, `US-MVP-033` (Window-aware timeline & integrated assessments) |
| `FR-023` | Visit workflows: completion, outstanding assessments, windows | P1 | `US-V3-015` (completed/scheduled/missed visit nodes) | `US-MVP-032` (Visit window calculation, checklists & deviation reasons) |
| `FR-024` | Treatment exposure and outcome documentation | P1 | `US-V3-015` (treatment regimen Gantt) | `US-MVP-033` (FHIR `MedicationAdministration`/`Procedure` + RANO/RECIST outcomes) |
| `FR-025` | Adverse event / SAE capture and escalation | P1 | — | `US-MVP-034` (CTCAE AE capture + 24-hour SAE & 7/15-day SUSAR escalation clock) |
| `FR-026` | Clinical review and electronic sign-off | P1 | `US-V3-043`, `US-V3-044` (human verification attribution) | `US-MVP-035` (Part 11 / Annex 11 step-up e-signature with invalidation on edit) |
| `FR-027` | eConsent with granular, revocable consent that drives data usage | P1 | — | `US-V4-008`, `US-MVP-036` (`UI-013` status & purpose enforcement), `US-P3-010` (`UI-014` eConsent) |
| `FR-028` | Data queries and monitoring incl. remote source data verification | P1 | `US-V3-017`, `US-V3-053` (monitor read-only + `Mark SDV` + queries) | `US-MVP-037` (`UI-006` evidence-linked remote SDV & root-cause query workbench) |

### 3.4 Electronic Data Capture (`FR-030`..`FR-038`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-030` | Dynamic forms with configurable field types | P0 | `US-V3-016`, `US-V3-040` (15-field schema from `study.json`) | `US-V4-009`, `US-MVP-023` (`UI-004` dynamic ODM/Questionnaire form renderer) |
| `FR-031` | Validation: required, ranges, conditional logic, cross-field | P0 | `US-V3-044`, `US-V3-045`, `US-V3-046` (review validation) | `US-MVP-023`, `US-MVP-024` (Inline hard/soft ranges, unit conversion & cross-field rules) |
| `FR-032` | Form versioning, reproducible definitions | P0 | `US-V3-061` (`MetaDataVersion` in ODM) | `US-MVP-025` (Immutable form versions & amendment migration rules) |
| `FR-033` | Discrepancy queries raised and resolved | P1 | `US-V3-017` (`POST /queries`, `POST /queries/{id}/close`) | `US-V4-006`, `US-MVP-037` (`UI-006` full query lifecycle, batch resolution & yield tracking) |
| `FR-034` | Record, form and dataset locking | P1 | — | `US-MVP-038` (Pre-lock checklist, record/form/study lock & audited unlock) |
| `FR-035` | Export with documented schemas and provenance; CDISC ODM/SDTM | P0 | `US-V3-060`..`US-V3-064` (ODM 1.3.2 XSD-validated + FHIR R4 bundle) | `US-MVP-028`, `US-P2-011` (CDISC SDTM domain tabulation + manifest lineage) |
| `FR-036` | Integrate external EDCs (Castor, REDCap, OpenClinica, LogiqSuite) | P0 | `US-V3-061`, `US-V3-062` (ODM/FHIR interchange payloads) | `US-MVP-022` (Authenticated multi-EDC adapter layer with verified write-back `G2`) |
| `FR-037` | Manual entry fallback | P0 | `US-V3-044` (inline manual correction/entry) | `US-MVP-026` (`UI-004`/`UI-005` keyboard-first manual entry fallback with audit parity) |
| `FR-038` | Audit trail on every data point (who, what, when, why, source) | P0 | `US-V3-050`..`US-V3-054` (keyed + anchored hash chain) | `US-V4-001`, `US-V4-010`, `US-MVP-026`, `US-MVP-035`, `US-MVP-038`, `US-MVP-040` |

### 3.5 Hospital Interoperability (`FR-040`..`FR-048`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-040` | HL7 FHIR R4 APIs incl. mCODE profiles; Bulk FHIR | P0 | `US-V3-020`, `US-V3-021`, `US-V3-022`, `US-V3-062`, `US-V3-063` | `US-V4-007`, `US-MVP-011` (Canonical FHIR R4 store + mCODE/Nictiz IG + Bulk FHIR) |
| `FR-041` | Connector framework with adapters for Dutch EHRs (Epic, HiX/ChipSoft) + CSV/HL7v2 | P0 | `US-V3-021`, `US-V3-022` (HAPI FHIR R4 pull connector) | `US-MVP-012` (Epic FHIR, ChipSoft HiX/HL7v2/CSV adapters & ≤5-day conformance suite) |
| `FR-042` | Controlled data retrieval and synchronization | P0 | `US-V3-022`, `US-V3-024` (incremental/full sync + SHA-256 dedup) | `US-MVP-013` (Consent/cohort-scoped watermarked synchronization) |
| `FR-043` | Terminology mapping to SNOMED CT, LOINC, ICD-10/ICD-O-3, RxNorm/ATC, HGNC | P0 | `US-V3-020`, `US-V3-026`, `US-V3-032` | `US-MVP-015`, `US-MVP-016` (Unified FHIR Terminology Service + pinned vocabularies) |
| `FR-044` | Mapping review UI with human approval | P1 | `US-V3-026` (mapping coverage preview) | `US-MVP-016` (`UI-008` Mapping Workspace with human approval & semver versioning) |
| `FR-045` | Integration monitoring: connector health, failures, retries | P0 | `US-V3-021`, `US-V3-025` (`/integrations` health + sync run history) | `US-MVP-007`, `US-MVP-017` (`UI-007` OpenTelemetry health, dead-letter queue & retries) |
| `FR-046` | Source provenance for every imported value (FHIR Provenance) | P0 | `US-V3-041`, `US-V3-048`, `US-V3-062` (`Provenance` export) | `US-V4-007`, `US-MVP-013`, `US-MVP-021` (Mandatory FHIR `Provenance` on every value) |
| `FR-047` | Hospital-controlled / on-prem deployment option | P1 | `US-V3-007` (100% local Docker + process stack) | `US-V4-010`, `US-MVP-010` (Option B Hybrid Hospital Node & Option C On-Prem bundle) |
| `FR-048` | Automated de-identification/pseudonymization: structured data, free text, DICOM headers | P1 | `US-V3-023` (keyed HMAC pseudonymisation + text scrubber) | `US-V4-004`, `US-MVP-014` (Structured + NER Dutch/English text + DICOM PS3.15 de-ID) |

### 3.6 AI-Assisted Automation (`FR-050`..`FR-059`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-050` | Extract candidate structured data from authorized documents (Dutch + English) | P1 (P0*) | `US-V3-030`, `US-V3-031`, `US-V3-032`, `US-V3-034` | `US-MVP-020` (Hospital-node bilingual pathology/radiology/note/letter extraction) |
| `FR-051` | Evidence-linked output: each value points to source span/record | P0* | `US-V3-033`, `US-V3-041` (server-checked verbatim spans + highlight) | `US-MVP-020`, `US-MVP-021` (Page/paragraph/character span provenance) |
| `FR-052` | Human verification before values become research data | P0* | `US-V3-005`, `US-V3-010`, `US-V3-014`, `US-V3-040`..`046`, `US-V3-060` | `US-V4-005`, `US-V4-006`, `US-MVP-021`, `US-MVP-022` |
| `FR-053` | Confidence/uncertainty display and abstention when evidence is insufficient | P0* | `US-V3-031`, `US-V3-032`, `US-V3-033`, `US-V3-042`, `US-V3-046` | `US-MVP-020` (Hedge-calibrated confidence & mandatory abstention) |
| `FR-054` | AI-assisted eCRF pre-population | P1 | `US-V3-043`, `US-V3-044` (decision writes `ecrf_value`) | `US-V4-005`, `US-MVP-021`, `US-MVP-022` (Pre-population into `UI-004` & external EDCs) |
| `FR-055` | AI-assisted terminology/schema mapping | P1 | `US-V3-032` (terminology normalization in extractor) | `US-MVP-016` (AI concept suggestions with human approval in `UI-008`) |
| `FR-056` | AI-assisted protocol-to-study configuration | P2 | — | `US-P2-002` (Protocol PDF → candidate arms/criteria/visits/eCRFs in `UI-003`) |
| `FR-057` | AI data-quality review: inconsistencies, missing info | P1 | `US-V3-012` (MGMT contradiction alert) | `US-MVP-027`, `US-MVP-037` (Cross-document inconsistency detection in `UI-006`) |
| `FR-058` | AI traceability: model version, prompt/config ref, inputs, output, reviewer action, timestamps | P0 | `US-V3-030`, `US-V3-035`, `US-V3-048`, `US-V3-050`, `US-V3-054` | `US-V4-004`, `US-MVP-020`, `US-MVP-042` (Includes pinned model SHA-256 digest) |
| `FR-059` | AI evaluation framework: accuracy, FP/FN, abstention, reviewer burden, per-field & per-site | P0 | `US-V3-036`, `US-V3-037` (13-doc gold-set harness + `/ai-quality`) | `US-MVP-021`, `US-MVP-042`, `US-P2-007` (Per-field, per-site, subgroup & reviewer time metrics) |

### 3.7 Multicenter Research (`FR-060`..`FR-069`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-060` | Multi-tenant institutional separation with study-specific collaboration | P1 | `US-V3-011`, `US-V3-013` (3 sites in data model) | `US-V4-002`, `US-MVP-003`, `US-P2-006` (Postgres RLS + policy-enforced tenant boundaries) |
| `FR-061` | Federated analysis/transformation (vantage6, DataSHIELD or OHDSI network) | P2 | — | `US-P2-009` (Integrated vantage6 federated compute node per hospital node) |
| `FR-062` | Hybrid: central pooling where consent and agreements allow | P2 | — | `US-MVP-010`, `US-P2-006`, `US-P2-009` (Consent- & DSA-filtered `T4` batch pooling) |
| `FR-063` | Purpose- and institution-specific data access governance, enforced at query time | P0 | `US-V3-003` (role gates) | `US-V4-002`, `US-V4-008`, `US-MVP-002`, `US-MVP-036`, `US-P2-006` (`OpenFGA`/`Cerbos`) |
| `FR-064` | Cross-site data quality monitoring | P1 | `US-V3-011` (site table with open queries & completeness) | `US-P2-007` (Cross-site DQD, ETL loss rates & AI override drift benchmarking) |
| `FR-065` | OMOP CDM mapping support | P1 | — | `US-P2-008` (Versioned FHIR R4 → OMOP CDM v5.4 + Oncology Extension ETL `T3`/`T6`) |
| `FR-066` | Privacy-preserving cohort exploration (ATLAS-like) with disclosure control | P2 | — | `US-P2-010` (`UI-009` Cohort Explorer with k-anonymity small-cell suppression) |
| `FR-067` | Versioned, documented research dataset generation | P1 | `US-V3-061`, `US-V3-062` (ODM/FHIR snapshots) | `US-MVP-028`, `US-P2-011` (Immutable FAIR dataset snapshots + lineage manifest) |
| `FR-068` | Secure analysis workspace or API export (Jupyter/RStudio) | P2 | — | `US-P2-011` (Secure Processing Environment Jupyter/RStudio mount & scoped API) |
| `FR-069` | Site onboarding and data-sharing agreement tracking | P1 | — | `US-P2-006` (`UI-012` Site Onboarding & DSA/CTA/METC gate tracker) |

### 3.8 Oncology & Genomics Modules (Plug-In, Not Core) (`FR-070`..`FR-079`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-070` | Tumor characteristics: diagnosis, histology, grade/stage, disease status | P1 | `US-V3-016`, `US-V3-020`, `US-V3-031` (15 GBM fields) | `US-P3-001` (Modular mCODE Oncology Plug-In) |
| `FR-071` | Molecular profiling import: VCF/MAF, Hartwig outputs, panel reports | P2 | `US-V3-016`, `US-V3-031` (IDH, MGMT, TERT, EGFR, +7/-10 from pathology) | `US-P3-002` (`VCF`/`MAF`, Hartwig WGS/RNA-seq & NGS panel ingestion) |
| `FR-072` | Longitudinal treatment history | P1 | `US-V3-015` (treatment regimen Gantt on `UI-002`) | `US-MVP-033`, `US-P3-001` (Longitudinal surgery/RT/systemic cycles & RANO response) |
| `FR-073` | Oncology terminologies: ICD-O-3, NCIt, SNOMED CT, LOINC, HGVS | P1 | `US-V3-020`, `US-V3-026`, `US-V3-032` | `US-MVP-015`, `US-P3-001`, `US-P3-002` |
| `FR-074` | Variant-to-drug evidence (CIViC; OncoKB if licensed) with evidence levels | P2 | — | `US-P3-003` (Versioned open `CIViC` evidence cards + optional licensed `OncoKB`) |
| `FR-075` | Molecular tumor board view with recorded decisions | P2 | — | `US-P3-006` (`UI-010` MTB Workspace & ESMO-aligned e-signed Decision Record `WF-05`) |
| `FR-076` | Patient-to-trial/cohort matching across hospitals, explainable evidence cards, no black-box scores | P2 | — | `US-P2-003`, `US-P3-007` (`UI-011` explainable criterion cards, zero black-box scores) |
| `FR-077` | Import of lab/biological model results (organoids, drug sensitivity) | P2 | — | `US-P3-004` (Patient-derived organoid / ex-vivo drug-sensitivity assay import) |
| `FR-078` | Imaging integration (DICOM via OHIF/XNAT) | P2 | `US-V3-020`, `US-V3-031` (MRI report text extraction) | `US-MVP-014`, `US-P3-005` (`DICOMweb` XNAT archive link + embedded `OHIF Viewer`) |
| `FR-079` | Rare-cancer cohort definitions and small-population workflows | P2 | — | `US-P2-005`, `US-P2-010`, `US-P3-007` (Small-N basket/platform & disclosure-controlled cohorts) |

### 3.9 Patient-Facing (Optional) (`FR-080`..`FR-082`)

| Req ID | Requirement Summary | Prio | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `FR-080` | Mobile-first ePRO / QoL questionnaires (e.g. EORTC QLQ-C30, licensing permitting) | P2 | — | `US-P3-008` (`UI-014` mobile-first + clinic-assisted ePRO with EORTC license tracking) |
| `FR-081` | Plain-language trial discovery | P2 | — | `US-P3-009` (`UI-014` METC-approved Dutch B1 / English plain-language trial finder) |
| `FR-082` | Withdrawal and consent revocation self-service | P2 | — | `US-MVP-036`, `US-P3-010` (`UI-014` one-click self-service revocation & instant policy propagation) |

---

## 4. Non-Functional Requirements Traceability Matrix (`NFR-01`..`NFR-12` from `04_REQUIREMENTS_SPEC.md`)

| NFR ID | Non-Functional Requirement Summary | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|
| `NFR-01` | Compliance baseline: GDPR/UAVG, EU CTR 536/2014, ICH E6(R3), EU GMP Annex 11, Dutch WMO/CCMO (21 CFR Part 11 / HIPAA only if US scope) | `US-V3-001`, `US-V3-023`, `US-V3-043`, `US-V3-050`, `US-V3-060` | `US-V4-001`, `US-MVP-014`, `US-MVP-034`, `US-MVP-035`, `US-MVP-036`, `US-MVP-040` |
| `NFR-02` | Security: NEN 7510/7512/7513, ISO 27001, encryption in transit/at rest, EU-only hosting, tamper-evident audit logs | `US-V3-003`, `US-V3-050`..`US-V3-056` (`SEC-01`..`SEC-04` fixed) | `US-V4-001`..`US-V4-004`, `US-V4-010`, `US-MVP-001`, `US-MVP-002`, `US-MVP-041` |
| `NFR-03` | AI governance: EU AI Act obligations per intended purpose; human oversight; model change management; bias/subgroup monitoring | `US-V3-033`, `US-V3-035`, `US-V3-036`, `US-V3-037`, `US-V3-040`..`046` | `US-V4-004`, `US-MVP-020`, `US-MVP-042` |
| `NFR-04` | MDR scope decision for decision-support features (matching, recommendations) made before building them | `US-V3-001` (explicit non-device disclaimer) | `US-MVP-042`, `US-P3-003`, `US-P3-006`, `US-P3-007` (Hard MDR Rule 11 gate) |
| `NFR-05` | Interoperability: FHIR (mCODE), OMOP, CDISC (ODM, CDASH, SDTM, ADaM), SNOMED CT, LOINC, ICD-O-3, NCIt, HGVS, GA4GH, DICOM | `US-V3-020`, `US-V3-021`, `US-V3-026`, `US-V3-061`..`063` | `US-V4-007`, `US-MVP-011`, `US-MVP-015`, `US-MVP-028`, `US-P2-004`, `US-P2-008`, `US-P3-002`, `US-P3-005` |
| `NFR-06` | FAIR by design; alignment with Health-RI and EHDS | `US-V3-061`, `US-V3-062` | `US-P2-008`, `US-P2-009`, `US-P2-011` |
| `NFR-07` | Deployment: hybrid — hospital data node + central coordination; containerized (Docker/Kubernetes); no raw identifiable data leaves hospital by default | `US-V3-007`, `US-V3-023`, `US-V3-030` | `US-V4-010`, `US-MVP-010`, `US-MVP-020`, `US-P2-009` |
| `NFR-08` | Usability: Dutch + English; site workflows measurably faster than manual entry; WCAG 2.2 AA | `US-V3-001`, `US-V3-005`, `US-V3-031`, `US-V3-047` | `US-V4-005`, `US-MVP-021`, `US-MVP-044`, `US-P3-008` |
| `NFR-09` | Openness: OSI-approved license for core (Apache 2.0); public, documented APIs (REST/FHIR) | `US-V3-030`, `backend/openapi.json` | `US-MVP-045` (Apache-2.0 core, CI license-register gate, OpenAPI + FHIR IG) |
| `NFR-10` | Scalability: one-hospital pilot → dozens of sites, multiple countries | `US-V3-011` (3-site schema) | `US-V4-002`, `US-MVP-003`, `US-P2-006`, `US-P2-007` |
| `NFR-11` | Validation readiness: requirements traceability, test evidence, release controls from day one | `US-V3-035`, `US-V3-036`, `US-V3-052`, `US-V3-061` | `US-V4-004`, `US-MVP-043` (Automated CI Requirements Traceability Matrix & GAMP 5 IQ/OQ/PQ) |
| `NFR-12` | Low cost: runnable by small academic groups; no mandatory proprietary licenses | `US-V3-007`, `US-V3-030` (free local stack) | `US-V4-007`, `US-V4-009`, `US-MVP-045` |

---

## 5. User Roles (`R1`..`R13`), Screens (`UI-001`..`UI-014`) & Critical Workflows (`WF-01`..`WF-09`) Coverage

### 5.1 User Roles Coverage (`04_REQUIREMENTS_SPEC.md` §1 & `D5_users_workflows.md` §3)

| Role ID | Role Name | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|
| `R1` | Principal investigator | `US-V3-002`, `010`, `011`, `012`, `017`, `021`, `022`, `034`, `036`, `037`, `040`, `043`..`046`, `052`, `053`, `060`..`064` | `US-V4-002`, `US-MVP-002`..`006`, `028`, `031`, `034`, `035`, `038`, `042`, `US-P2-001`, `005`..`007`, `009`, `010`, `US-P3-006`, `007`, `009` |
| `R2` | Study coordinator | `US-V3-004`, `006`, `010`..`015` | `US-MVP-001`, `002`, `004`..`007`, `021`..`024`, `026`, `027`, `030`..`032`, `036`, `037`, `044`, `US-P2-003`, `US-P3-007`, `008`, `010` |
| `R3` | Treating clinician | `US-V3-005`, `014`, `015`, `031`, `033`, `040`..`046` | `US-V4-006`, `US-MVP-001`, `002`, `005`, `006`, `020`, `021`, `023`, `026`, `030`, `031`, `033`..`037`, `044`, `US-P2-003`, `US-P3-001`..`007`, `009`, `010` |
| `R4` | Research nurse | `US-V3-002`, `004`..`006`, `010`, `012`..`017`, `021`, `022`, `024`, `031`..`034`, `040`..`048` | `US-V4-005`, `006`, `009`, `US-MVP-001`, `002`, `004`..`006`, `020`..`024`, `026`, `027`, `030`, `032`..`034`, `044`, `US-P3-001`, `008` |
| `R5` | Clinical data manager | `US-V3-004`, `005`, `010`, `011`, `013`, `014`, `016`, `025`, `026`, `031`, `033`, `035`..`037`, `040`..`042`, `045`..`050`, `053`, `054`, `060`..`062` | `US-V4-005`, `006`, `US-MVP-002`..`007`, `013`, `015`..`017`, `020`..`022`, `024`, `025`, `027`, `028`, `030`, `033`, `034`, `037`, `038`, `042`, `US-P2-001`, `002`, `004`, `005`, `007`, `008`, `011`, `US-P3-001` |
| `R6` | Hospital data engineer / steward | `US-V3-004`, `007`, `020`..`026`, `030`, `032`, `034`, `051`, `055`, `056`, `062`, `063` | `US-V4-003`, `004`, `007`, `010`, `US-MVP-007`, `010`..`017`, `020`, `022`, `041`, `045`, `US-P2-006`..`009`, `US-P3-002`, `005` |
| `R7` | Trial designer / researcher | — | `US-V4-009`, `US-MVP-015`, `023`, `025`, `US-P2-001`..`005`, `010`, `US-P3-001`, `007` |
| `R8` | Biostatistician / bioinformatician | `US-V3-061` (ODM export) | `US-MVP-028`, `US-P2-008`..`011`, `US-P3-002`..`004`, `006` |
| `R9` | Molecular tumor board member | — | `US-P3-001`..`006` |
| `R10` | Admin / compliance officer | `US-V3-001`, `003`, `023`, `025`, `030`, `033`, `035`, `036`, `050`..`056`, `060` | `US-V4-001`..`004`, `008`, `010`, `US-MVP-001`, `002`, `010`, `013`, `014`, `017`, `025`, `036`, `038`, `040`..`043`, `045`, `US-P2-006`, `009`, `011`, `US-P3-009`, `010` |
| `R11` | Monitor / auditor | `US-V3-002`..`006`, `010`, `013`, `014`, `016`, `017`, `035`, `037`, `040`, `041`, `048`, `050`, `052`..`054`, `064` | `US-V4-001`, `002`, `US-MVP-002`, `003`, `037`, `040`, `043` |
| `R12` | Sponsor / funder | — | `US-MVP-001`, `US-MVP-003` (read-only aggregate study oversight) |
| `R13` | Patient / caregiver (optional) | — | `US-MVP-044`, `US-P3-008`, `US-P3-009`, `US-P3-010` |

### 5.2 Screen Inventory Coverage (`UI-001`..`UI-014` from `05_UX_UI_SPEC.md` §3 & `D7b_visual_direction.md`)

| Screen ID | Screen Name | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|
| `UI-001` | Research dashboard | `US-V3-010`, `US-V3-011`, `US-V3-012` | `US-MVP-003`, `US-MVP-004`, `US-MVP-005`, `US-P2-007` |
| `UI-002` | Participant workspace | `US-V3-013`, `US-V3-014`, `US-V3-015`, `US-V3-016`, `US-V3-017` | `US-MVP-030`..`US-MVP-035`, `US-P3-001`, `US-P3-002`, `US-P3-004`, `US-P3-005` |
| `UI-003` | Study designer | — | `US-P2-001`, `US-P2-002`, `US-P2-003`, `US-P2-004`, `US-P2-005` |
| `UI-004` | Data capture (eCRF forms) | `US-V3-016` (eCRF table on participant view) | `US-V4-009`, `US-MVP-021`, `US-MVP-023`, `US-MVP-024`, `US-MVP-025`, `US-MVP-026`, `US-MVP-032`..`034` |
| `UI-005` | **AI extraction review** (centrepiece) | `US-V3-005`, `US-V3-040`..`US-V3-048` | `US-V4-005` (Batch mode), `US-V4-006` (Conflict compare), `US-MVP-020`, `US-MVP-021`, `US-MVP-024`, `US-MVP-026` |
| `UI-006` | Data quality workbench | `US-V3-017` (queries + SDV slice) | `US-MVP-027`, `US-MVP-035`, `US-MVP-037`, `US-MVP-038`, `US-P2-007` |
| `UI-007` | Integration monitor | `US-V3-021`, `US-V3-022`, `US-V3-025`, `US-V3-026` | `US-MVP-007`, `US-MVP-012`, `US-MVP-013`, `US-MVP-017`, `US-P2-007` |
| `UI-008` | Mapping workspace | `US-V3-026` (mapping coverage view) | `US-MVP-016`, `US-P2-008` |
| `UI-009` | Cohort explorer (+ V3 `/ai-quality`) | `US-V3-035`, `US-V3-037` (`/ai-quality` screen) | `US-MVP-042` (AI quality & bias dashboard), `US-P2-010`, `US-P2-011` (`UI-009` OHDSI ATLAS Cohort Explorer) |
| `UI-010` | Molecular tumor board | — | `US-P3-001`..`US-P3-006` |
| `UI-011` | Trial-matching / screening list | — | `US-MVP-031`, `US-P2-003`, `US-P3-007` |
| `UI-012` | Administration (+ V3 `/audit`) | `US-V3-052`, `US-V3-053`, `US-V3-054` (`/audit` view) | `US-V4-001`, `US-MVP-001`, `US-MVP-002`, `US-MVP-040`, `US-P2-006` |
| `UI-013` | Consent management | — | `US-MVP-036`, `US-P3-010` |
| `UI-014` | Patient portal (optional) | — | `US-P3-008`, `US-P3-009`, `US-P3-010` |
| *V3 Shell/Auth/Export* | `/login`, App Shell, `/export` | `US-V3-001`..`006`, `US-V3-060`..`064` | `US-MVP-001`, `US-MVP-028`, `US-MVP-044` |

### 5.3 Critical End-to-End Workflows Coverage (`WF-01`..`WF-09` from `D5_users_workflows.md` §6)

| Workflow ID | Workflow Name (`05` §4 & `D5` §6.1) | MVP Priority (`D5`) | Up-to-V3 Stories (`v3/`) | V4 / MVP / Beyond Stories (`beyond_v3/`) |
|---|---|---|---|---|
| `WF-01` | Visit eCRF with AI-pre-populated values (`UI-002` → `UI-005` → `UI-004`) | **Must** | `US-V3-014`, `016`, `024`, `031`..`034`, `040`..`048` | `US-V4-005`, `006`, `US-MVP-020`..`026`, `032`, `035` |
| `WF-02` | Resolve a discrepancy between source and eCRF (`UI-006` → `UI-002`) | **Must** | `US-V3-017`, `053`, `054` | `US-V4-006`, `US-MVP-024`, `027`, `037` |
| `WF-03` | Connect a new FHIR source and approve mappings (`UI-007`, `UI-008`) | **Should** | `US-V3-021`..`026` | `US-MVP-010`..`017` |
| `WF-04` | Screen new patients against cohort eligibility (`UI-011`, `UI-002`) | **Should** | — | `US-MVP-031`, `US-P2-003`, `US-P3-007` |
| `WF-05` | Tumour board reviews a profiled patient and records a decision (`UI-010`) | **Could** | — | `US-P3-001`..`006` |
| `WF-06` | PI checks study progress across sites (`UI-001`) | **Should** | `US-V3-010`..`012` | `US-MVP-003`, `US-MVP-004`, `US-MVP-035`, `US-P2-007` |
| `WF-07` | Consent and re-consent (`UI-013`, `UI-002`, `UI-014`) | **Should (status)** | — | `US-MVP-036`, `US-P2-005`, `US-P3-010` |
| `WF-08` | Capture and escalate an adverse event / SAE (`UI-002`, `UI-004`, `UI-006`) | **Should** | — | `US-MVP-006`, `US-MVP-034` |
| `WF-09` | Lock and export an analysis-ready dataset (`UI-006`, `/export`, `UI-009`) | **Could** | `US-V3-060`..`064` | `US-MVP-028`, `US-MVP-038`, `US-P2-008`, `010`, `011` |
