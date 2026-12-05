# Epic V3-E03: Hospital FHIR R4 Integration, Pseudonymisation & Sync Monitoring

**Version:** Up to V3 (V3 Connected Local Platform Slice)
**Traceability:** `FR-006`, `FR-020`, `FR-040`, `FR-042`, `FR-043`, `FR-045`, `FR-046`, `FR-048`, `FR-050`, `FR-070`, `FR-073`, `NFR-01`, `NFR-05`, `UI-007`, `WF-03`, `D7b_visual_direction.md` §5.6, `deliverables/demo_script.md` §4.4, `deliverables/security_review_demo_v3.md` (`SEC-04`)

---

## US-V3-020: Synthetic GBM Hospital FHIR R4 Seed & Staged New Arrivals

- **Version Introduced:** V3
- **Role(s):** `R6` Hospital Data Engineer / Data Steward, Demo Operator
- **Requirement / Screen / Workflow Refs:** `FR-040`, `FR-070`, `FR-073`, `NFR-05`, Plan v3 W3 (`CEL-1776`), `fhir-seed/`
- **Priority:** P0

### User Story
> **As a** hospital data engineer (`R6`) or demo operator,
> **I want** a deterministic FHIR R4 seed generator and loader (`fhir-seed/generate.py`, `fhir-seed/load.py`) that populates a local HAPI FHIR R4 server with mCODE-style glioblastoma bundles for 8 baseline patients and stages 3 new arrival patients (`GBM-NL-009`, `GBM-NL-010`, `GBM-NL-011`) with Dutch clinical reports (`DocumentReference`),
> **so that** the platform can demonstrate a realistic live hospital EHR pull sync without touching any real patient data.

### Acceptance Criteria
1. **Given** the HAPI FHIR R4 container running at `http://127.0.0.1:8090/fhir`, **when** `python3 fhir-seed/load.py --set baseline` runs during `make reset`, **then** 3 hospital `Organization` resources and 8 baseline GBM patient bundles (`Patient`, `Condition`, `Observation`, `Procedure`, `MedicationAdministration`, `DocumentReference` with base64-encoded Dutch pathology/MRI/discharge text) are loaded into HAPI FHIR.
2. **Given** a reset demo environment, **when** the operator runs `python3 fhir-seed/load.py --set arrivals` (or `make stage-arrivals`) prior to the presentation, **then** 3 new patients (`GBM-NL-009`, `GBM-NL-010`, `GBM-NL-011`) with 7 new clinical documents (`DOC-009-PATH`, `DOC-009-MRI`, `DOC-009-DIS`, `DOC-010-PATH`, `DOC-010-DIS`, `DOC-011-MRI`, `DOC-011-DIS`) exist in HAPI FHIR (`11` patients total in HAPI) while the platform Postgres DB still contains only the `8` baseline participants until `Sync now` is pressed.
3. **Given** the FHIR seed bundles, **when** inspected, **then** all patients carry clearly synthetic identifiers (`MRN-01-00101`..`00111`, fictional surnames `"Proefpersoon"`) and oncology codes (`ICD-O-3`, `SNOMED CT`, `LOINC`).

---

## US-V3-021: FHIR R4 Endpoint Health & Integration Status Console

- **Version Introduced:** V3
- **Role(s):** `R6` Hospital Data Engineer, `R1` Principal Investigator, `R4` Research Nurse
- **Requirement / Screen / Workflow Refs:** `FR-040`, `FR-045`, `UI-007` (Integration Monitor), `WF-03` (Connect FHIR Source), `D7b_visual_direction.md` §5.6 (`/integrations`)
- **Priority:** P0

### User Story
> **As a** hospital data engineer (`R6`) or principal investigator (`R1`),
> **I want** an Integrations console (`/integrations`, `UI-007`) that pings the hospital FHIR R4 `/metadata` `CapabilityStatement` and displays connection status, endpoint URL, FHIR version (`4.0.1`), server software (`HAPI FHIR Server`), round-trip latency, pseudonymised patient count, and last sync timestamp,
> **so that** I can verify at a glance whether the hospital EHR connection is healthy before triggering a data sync.

### Acceptance Criteria
1. **Given** an authenticated user on `/integrations`, **when** the screen loads, **then** it calls `GET /integrations` on the backend, which queries HAPI FHIR `/fhir/metadata` and returns connection status (`Connected` or `Unreachable`), endpoint URL, FHIR version (`4.0.1`), software version, latency in ms, total pseudonymised patients in `pseudonym_map`, total synced documents, and last sync timestamp.
2. **Given** the hospital FHIR server is reachable, **when** the connection card renders, **then** it shows a teal `Connected` status pill with round-trip latency and enables `Sync now` for `pi` and `nurse` roles (disabled for `monitor` role with a read-only tooltip).
3. **Given** the hospital FHIR server is down or unreachable, **when** `/integrations` loads, **then** the connection card displays an `Unreachable` error state with actionable recovery text while preserving access to previously synced platform data.

---

## US-V3-022: On-Demand & Incremental/Full Hospital FHIR R4 Pull Sync

- **Version Introduced:** V3
- **Role(s):** `R1` Principal Investigator, `R4` Research Nurse, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-040`, `FR-042`, `FR-045`, `UI-007`, `WF-03`, `deliverables/demo_script.md` §4.4, `CEL-1778`
- **Priority:** P0

### User Story
> **As a** principal investigator (`R1`) or research nurse (`R4`),
> **I want** a `"Sync now"` button (with an optional `"Full re-sync"` toggle) on `/integrations` that pulls new or updated FHIR R4 resources from the hospital FHIR server, bypasses stale FHIR search caches, and creates new participant, visit, clinical fact, and source document records in under 2 seconds,
> **so that** newly arrived hospital patients and clinical reports are brought into the research platform on demand.

### Acceptance Criteria
1. **Given** the 3 staged arrival patients (`GBM-NL-009`, `GBM-NL-010`, `GBM-NL-011`) in HAPI FHIR, **when** the PI clicks `Sync now` (`POST /integrations/fhir/sync`), **then** the backend fetches `Patient`, `Condition`, `Observation`, `Procedure`, `MedicationAdministration`, and `DocumentReference` resources from HAPI FHIR (using cache-busting headers/parameters so back-to-back syncs never miss new arrivals, `4810f1f`).
2. **Given** the sync completes (~1.5 seconds), **when** the response returns to `/integrations`, **then** the UI displays the result banner: `"Sync completed: 218 resources fetched, 7 new documents, 7 extraction runs queued"`, increments `Pseudonymised patients` to `11`, and increases the `/participants` list from `8` to `11` rows.
3. **Given** `Sync now` is pressed a second time when no new resources exist in HAPI FHIR, **when** the sync runs, **then** it is idempotent: `0` duplicate participants or documents are created, and `0` redundant extraction runs are queued.

---

## US-V3-023: Keyed HMAC Pseudonymisation & Identifier Scrubbing on Ingest

- **Version Introduced:** V3
- **Role(s):** `R6` Hospital Data Engineer, `R10` Admin / Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-020`, `FR-048`, `NFR-01` (GDPR/UAVG data minimization & pseudonymisation), `NFR-02`, `backend/app/ingest/pseudo.py`, `deliverables/security_review_demo_v3.md` (`SEC-04`, `CEL-1785`)
- **Priority:** P0 (Privacy & security control)

### User Story
> **As a** compliance officer (`R10`),
> **I want** the FHIR ingestion pipeline to pseudonymise every hospital patient at the ingest boundary using a required per-machine `PSEUDONYM_KEY` (HMAC-SHA256) and scrub all raw MRNs, family names, given names, and dates of birth from structured facts, clinical summaries, document texts, and error logs before writing to application tables,
> **so that** raw patient identifiers never enter the research database, API responses, audit payloads, or exports.

### Acceptance Criteria
1. **Given** a FHIR `Patient` resource arriving during sync with hospital identifier `MRN-01-00109` and name `"Iota Proefpersoon"`, **when** the ingestion pipeline processes the bundle, **then** it computes `HMAC-SHA256(PSEUDONYM_KEY, "mrn:" + MRN)` in `pseudonym_map`, assigns study ID `GBM-NL-009` (and deterministic pseudonym `PSN-...`), and strips the raw MRN and name.
2. **Given** unstructured clinical report text in a `DocumentReference` or structured fields in `Condition`/`Observation`, **when** `scrub_text()` runs before persistence, **then** every occurrence of `MRN-...`, `"Proefpersoon"`, and patient given names is replaced with `[REDACTED]` / the participant's study pseudonym.
3. **Given** an end-to-end sync of all 11 patients, **when** all application tables (`participant`, `source_document`, `fhir_fact`, `audit_event`, `fhir_sync_run`) and API endpoints (`/participants`, `/documents/{id}`, `/integrations`, `/audit`, `/export/*`) are queried, **then** zero hits for raw MRNs, patient names, or `mrn_hmac` values are returned.

---

## US-V3-024: Document SHA-256 Deduplication & Automatic Extraction Queueing

- **Version Introduced:** V3
- **Role(s):** `R6` Hospital Data Engineer, `R4` Research Nurse
- **Requirement / Screen / Workflow Refs:** `FR-006`, `FR-042`, `FR-050`, `WF-01`, `WF-03`, `backend/app/ingest/sync.py`
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or data engineer (`R6`),
> **I want** the FHIR sync pipeline to compute a SHA-256 hash of every ingested clinical document, skip documents that already exist with the same content hash, and automatically enqueue an `extraction_run` (`status = 'queued'`) for each genuinely new document,
> **so that** the local AI worker immediately begins extracting candidate eCRF values for newly synced hospital reports without re-processing unchanged documents.

### Acceptance Criteria
1. **Given** the 10 baseline documents already present in `source_document` and the 7 new arrival documents (`DOC-009-PATH`, `DOC-009-MRI`, `DOC-009-DIS`, `DOC-010-PATH`, `DOC-010-DIS`, `DOC-011-MRI`, `DOC-011-DIS`) in HAPI FHIR, **when** a FHIR sync runs, **then** the 10 existing documents are matched by ID/SHA-256 and skipped, while the 7 new documents are inserted into `source_document` with their `sha256` digest.
2. **Given** each newly inserted `source_document`, **when** the sync transaction commits, **then** an `extraction_run` row is automatically created with `status = 'queued'` for that participant and document, and an audit event (`ingest.fhir_sync`) is recorded.

---

## US-V3-025: Sync Run History Log & Step-by-Step Ingest Trace

- **Version Introduced:** V3
- **Role(s):** `R6` Hospital Data Engineer, `R5` Clinical Data Manager, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-045`, `FR-046`, `UI-007`, `D7b_visual_direction.md` §5.6
- **Priority:** P1

### User Story
> **As a** hospital data engineer (`R6`),
> **I want** a `Sync runs` history table on `/integrations` that records every FHIR sync execution (timestamp, mode `incremental`/`full`, status, resources fetched, new documents created, queued runs, duration in ms, triggering user, and any errors),
> **so that** I can audit pipeline reliability and troubleshoot failed or partial synchronizations.

### Acceptance Criteria
1. **Given** one or more FHIR syncs have been executed, **when** a user views `/integrations`, **then** the `Sync runs` table displays each run ordered newest-first with `Run ID`, `Mode` (`incremental` / `full`), `Status` pill (`Completed` / `Running` / `Failed`), `Resources fetched`, `Created docs`, `Queued runs`, `Duration (ms)`, and `Triggered by` (`pi` / `nurse`).
2. **Given** a fresh database reset (`make reset`), **when** `/integrations` is opened before pressing `Sync now`, **then** `Last sync` displays `never` and the sync history shows no prior runs, confirming a clean pre-demo state.

---

## US-V3-026: Terminology & Standard Concept Mapping Coverage View

- **Version Introduced:** V3
- **Role(s):** `R6` Hospital Data Engineer / Steward, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-043`, `FR-046`, `FR-073`, `UI-007`, `UI-008` (preview), `D7b_visual_direction.md` §5.6
- **Priority:** P1

### User Story
> **As a** data steward (`R6`) or clinical data manager (`R5`),
> **I want** `/integrations` and the study metadata to display the standard oncology and clinical terminology mappings used across the study (`ICD-O-3`, `SNOMED CT`, `LOINC`, `CDISC SDTM/CDASH`) and clearly label any placeholder/unverified codes,
> **so that** reviewers and auditors know which concepts are mapped to verified international standards and which require terminology review.

### Acceptance Criteria
1. **Given** the `ecrf_field` definitions loaded from `study.json` and the `fhir_fact` rows ingested from HAPI FHIR, **when** terminology mappings are displayed on `/integrations` or in the review/eCRF panes, **then** each coded concept shows its code system (`ICD-O-3`, `LOINC`, `SNOMED CT`), code, and display label.
2. **Given** any terminology code in the demo dataset that is an unverified placeholder (per `06_ARCHITECTURE_STANDARDS_AI.md` and `demo_script.md` §6.1), **when** displayed in the UI, **then** it is honestly marked as a placeholder/unverified rather than falsely claimed as a certified terminology server lookup.
