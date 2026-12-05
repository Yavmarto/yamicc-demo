# Epic MVP-E02: Hospital Data Node, Dutch EHR Connectors, Automated De-Identification, Terminology Service & Mapping Workspace (`UI-007`, `UI-008`)

**Version:** MVP (MVP B + Thin A — Functional MVP & Single-Site Controlled Pilot)
**Traceability:** `FR-040`, `FR-041`, `FR-042`, `FR-043`, `FR-044`, `FR-045`, `FR-046`, `FR-047`, `FR-048`, `FR-055`, `FR-073`, `NFR-02`, `NFR-05`, `NFR-06`, `NFR-07`, `UI-007`, `UI-008`, `WF-03`, `deliverables/D4_capability_gap.md` (`C04`, `C12`, `G3`, `G5`), `deliverables/D5_users_workflows.md` §6.4 (`WF-03`), `deliverables/D8_reference_architecture.md` §3.2, §4, §6, §7, `deliverables/D9_canonical_model_standards.md` §2–6

---

## US-MVP-010: Hybrid Hospital Data Node & On-Premises Deployment Option (`FR-047`, `NFR-07`)

- **Version Target:** MVP (Phase 2/3 Single-Site Pilot)
- **Role(s):** `R6` Hospital Data Engineer / IT Administrator, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-047`, `NFR-07`, `deliverables/D4_capability_gap.md` (`C12`, `G3`), `deliverables/D8_reference_architecture.md` §1, §3.2, §6 (Options B & C)
- **Priority:** P0 (Core architectural trust boundary)

### User Story
> **As a** hospital IT security officer (`R10`) or hospital data engineer (`R6`),
> **I want** the platform to deploy as a self-contained **Hospital Data Node** inside the hospital firewall (keeping identifiable clinical data `Z1`, the pseudonym key vault, free-text clinical notes, de-identification `T2`, and local AI extraction inside the hospital) that either communicates outbound-only over mTLS (`TB2`) with a Central Coordination Layer (**Option B**) or runs completely standalone on-premises with the central components co-located (**Option C**),
> **so that** no raw identifiable patient data or clinical free text ever leaves the hospital by default (`NFR-07`).

### Acceptance Criteria
1. **Given** a hospital deploying the platform under **Option B (Hybrid)**, **when** the Hospital Data Node containers start, **then** all identifiable EHR data (`Z1`), raw clinical documents, the pseudonymisation key vault, and the local AI extraction service remain strictly inside the hospital node; the central coordination layer cannot reach the node's identifiable FHIR/document store.
2. **Given** communication across trust boundary `TB2` (Node → Central), **when** the node syncs approved data to the central coordination layer, **then** connections are outbound-only from the hospital node over mTLS, and payloads are cryptographically signed, consent-filtered (`FR-027`, `FR-063`), pseudonymised (`T2`), and stamped with batch-level `Provenance` (`T4`).
3. **Given** a hospital that prohibits any external coordination link (**Option C — Hospital-only on-prem**, `FR-047`), **when** deployed using the single-host co-located `Docker Compose` / Helm configuration, **then** the entire platform (node + coordination API + web portals + audit store) runs inside the hospital network with zero external dependencies.

---

## US-MVP-011: HL7 FHIR R4, mCODE / Nictiz `nl-core` Profile Validation & Bulk FHIR Ingestion (`FR-040`, `NFR-05`)

- **Version Target:** MVP
- **Role(s):** `R6` Hospital Data Engineer / Interoperability Engineer
- **Requirement / Screen / Workflow Refs:** `FR-040`, `NFR-05`, `06_ARCHITECTURE_STANDARDS_AI.md` §1, `deliverables/D9_canonical_model_standards.md` §3.1–3.2
- **Priority:** P0

### User Story
> **As an** interoperability engineer (`R6`),
> **I want** the Hospital Data Node and Central FHIR store to support HL7 FHIR R4 (`4.0.1`) APIs, Bulk FHIR (`$export` / NDJSON import), SMART-on-FHIR app launch context, and automated validation against our published Phase 1 Implementation Guide (`≤15` FSH/SUSHI profiles combining mCODE oncology profiles and Dutch Nictiz `nl-core`/zib profiles),
> **so that** clinical and oncology data is ingested and stored in a strictly validated, standards-compliant canonical model (`DR-01`).

### Acceptance Criteria
1. **Given** the platform's FHIR R4 (`4.0.1`) server, **when** clinical resources (`Patient`, `ResearchStudy`, `ResearchSubject`, `Questionnaire`, `QuestionnaireResponse`, `Observation`, `Condition`, `MedicationAdministration`, `Procedure`, `Specimen`, `DocumentReference`, `Provenance`, `AuditEvent`, `Consent`) are ingested via REST or Bulk FHIR (`$export` NDJSON), **then** they are validated against the versioned Phase 1 FSH/SUSHI Implementation Guide (`D9` §3.2).
2. **Given** the mCODE vs. Nictiz zib profile precedence rule (`D9` §3.2), **when** an oncology resource (`PrimaryCancerCondition`, tumor marker `Observation`, cancer `Procedure`/`MedicationAdministration`) is validated, **then** mCODE oncology constraints and Dutch demographic/clinical zib constraints are applied consistently, and any non-conformant resource is flagged in a structured reject/warning report without dropping the verbatim source value (`T1`).

---

## US-MVP-012: Dutch EHR Connector Framework (Epic, ChipSoft HiX, HL7v2 & CSV) & 5-Day Conformance Suite (`FR-041`)

- **Version Target:** MVP
- **Role(s):** `R6` Hospital Data Engineer / Data Steward
- **Requirement / Screen / Workflow Refs:** `FR-041`, `04_REQUIREMENTS_SPEC.md` §4 (Example AC for `FR-041`), `deliverables/D4_capability_gap.md` (`C04`, `G5`), `deliverables/D5_users_workflows.md` §6.4 (`WF-03`), `deliverables/D9_canonical_model_standards.md` §2 (`T1`), §3.3
- **Priority:** P0

### User Story
> **As a** hospital data engineer (`R6`),
> **I want** a declarative connector framework in the Hospital Data Node with pluggable adapters for FHIR R4 endpoints (e.g., Epic NL), HL7v2 (`ADT`/`ORU`/`MDM`) feeds, and structured CSV/SQL extracts (e.g., ChipSoft HiX or hospital data warehouses), backed by an automated conformance test suite,
> **so that** a new hospital with a FHIR R4 endpoint can be connected and pass conformance testing in `≤ 5 working days` using only configuration (`FR-041` acceptance criterion), and hospitals without FHIR Bulk can still ingest via HL7v2/CSV into the normaliser (`T1`).

### Acceptance Criteria
1. **Given** a new hospital site exposing a FHIR R4 endpoint, **when** a data engineer configures the endpoint URL, SMART Backend Services / mTLS credentials, resource mappings, and schedule in the connector config (zero code changes), **then** the automated conformance test suite verifies authentication, `CapabilityStatement`, resource retrieval, profile mapping (`T1`), pseudonymisation (`T2`), and provenance generation in `≤ 5 working days`.
2. **Given** a Dutch hospital site running ChipSoft HiX or a local research warehouse that exports HL7v2 messages or CSV extracts rather than FHIR R4 (`D9` §3.3), **when** the HL7v2 or CSV adapter ingests a batch, **then** the Normaliser (`T1`) transforms the records into profiled FHIR R4 resources in the node's local FHIR store, preserves the original verbatim value in `extension:source` / `DocumentReference`, and emits a reconciliation report of mapped vs. unmapped fields.
3. **Given** the hard safety rule in `06` and `D8` §3.1, **when** any EHR connector operates, **then** its credentials and adapter code are strictly read-only toward the hospital EHR — the platform **never writes back to the live hospital EHR**.

---

## US-MVP-013: Controlled Data Retrieval, Synchronization & Source Provenance (`FR-042`, `FR-046`)

- **Version Target:** MVP
- **Role(s):** `R6` Hospital Data Engineer, `R5` Clinical Data Manager, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-042`, `FR-046`, `UI-007`, `WF-03`, `deliverables/D9_canonical_model_standards.md` §2, §3.1, §5
- **Priority:** P0

### User Story
> **As a** clinical data manager (`R5`) or compliance officer (`R10`),
> **I want** every value retrieved from a hospital source to be synchronized only for enrolled/consented study participants (or authorized pre-screening cohorts) and to carry a mandatory FHIR `Provenance` record linking the value to the exact source system, source resource ID/version, sync batch ID, timestamp, and transformation mapping version (`T1`),
> **so that** every imported data point has end-to-end lineage from the hospital source to the eCRF.

### Acceptance Criteria
1. **Given** a scheduled or manual synchronization run (`FR-042`), **when** the connector queries the hospital source, **then** it retrieves records only for authorized study criteria/subjects and uses deterministic watermarks (`_lastUpdated` / content hashes) for incremental synchronization.
2. **Given** every imported or normalized FHIR resource (`Observation`, `Condition`, `Procedure`, `MedicationAdministration`, `DocumentReference`), **when** stored in the FHIR store, **then** a linked FHIR `Provenance` resource (`FR-046`) is created containing `recorded` timestamp, `agent` (source connector + hospital organization), `entity` (source system identifier and verbatim record hash), and `mappingId` + `mappingVersion` (`D9` §5.3).

---

## US-MVP-014: Automated De-Identification & Pseudonymisation for Structured Data, Free Text & DICOM Headers (`FR-048`)

- **Version Target:** MVP
- **Role(s):** `R6` Hospital Data Engineer, `R10` Admin / Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-020`, `FR-048`, `NFR-01` (GDPR/UAVG), `NFR-02` (NEN 7510/7512), `deliverables/D8_reference_architecture.md` §3.2 (`T2`), §4 (`Z1` → `Z2`), `deliverables/D9_canonical_model_standards.md` §2 (`T2`)
- **Priority:** P0

### User Story
> **As a** hospital privacy officer (`R10`),
> **I want** the Hospital Data Node's de-identification pipeline (`T2`) to automatically pseudonymise structured FHIR resources, scrub direct and quasi-identifiers (names, BSN/MRN, phone numbers, addresses, exact dates/ages where required by protocol policy, clinician names) from Dutch and English clinical free text, and strip identifying tags from DICOM imaging headers (per DICOM PS3.15 Basic Application Level Confidentiality Profile) before any data enters the pseudonymised research zone (`Z2`),
> **so that** identifiable data (`Z1`) never crosses the hospital node boundary and re-identification is possible only inside the hospital via its HSM/Vault pseudonym key.

### Acceptance Criteria
1. **Given** identifiable FHIR resources and Dutch/English clinical documents in the node's `Z1` store, **when** transformation `T2` runs, **then**:
   - Direct identifiers (`MRN`, Dutch `BSN`, names, street addresses, phone/email, exact birthdates per study rule) are removed or replaced with the study-scoped pseudonym (`study_id` + `key_version`).
   - Dutch and English clinical free text is scrubbed by a deterministic + NER de-identification pipeline that replaces patient names, family member names, MRNs/BSNs, and contact numbers with typed redaction tokens (`[PATIENT]`, `[ID]`, `[DATE]`) and logs a de-identification confidence/inspection report.
   - When DICOM studies are ingested (`FR-048`, `FR-078`), DICOM header tags are stripped/pseudonymised according to DICOM PS3.15 confidentiality profiles before leaving `Z1`.
2. **Given** the pseudonym key vault in the Hospital Data Node, **when** inspected, **then** the key never leaves the hospital node, and any authorized local re-identification lookup (e.g., by the site's treating clinician `R3` or study coordinator `R2` inside the hospital) requires explicit role permission and writes a high-severity audit event (`pseudonym.reidentified`).

---

## US-MVP-015: Standard Terminology Service (`SNOMED CT`, `LOINC`, `ICD-10`, `ICD-O-3`, `NCIt`, `RxNorm`/`ATC`, `HGNC`, `HGVS`) (`FR-043`, `FR-073`)

- **Version Target:** MVP
- **Role(s):** `R6` Hospital Data Engineer / Steward, `R5` Clinical Data Manager, `R7` Trial Designer
- **Requirement / Screen / Workflow Refs:** `FR-043`, `FR-073`, `NFR-05`, `06_ARCHITECTURE_STANDARDS_AI.md` §1, `deliverables/D8_reference_architecture.md` §7, `deliverables/D9_canonical_model_standards.md` §3.4, `deliverables/license_register.md` §4
- **Priority:** P0

### User Story
> **As a** data steward (`R6`) or clinical data manager (`R5`),
> **I want** a unified FHIR Terminology Service supporting standard FHIR operations (`$lookup`, `$validate-code`, `$translate`, `$expand`) across pinned versions of `SNOMED CT`, `LOINC`, `ICD-10`, `ICD-O-3`, `NCIt`, `RxNorm`/`ATC`, `HGNC`, and `HGVS`,
> **so that** local Dutch hospital codes and AI-extracted clinical concepts are validated and translated to exact, version-pinned international standard codes.

### Acceptance Criteria
1. **Given** the platform terminology service (backed by HAPI Terminology / Snowstorm + OHDSI Athena vocabularies, cleared via the license register / Dutch SNOMED NRC, `D9` §3.4), **when** a connector, AI extractor, or eCRF validator calls `$validate-code`, `$lookup`, `$expand`, or `$translate`, **then** the service validates the code against the pinned code-system edition (e.g., `SNOMED CT` edition date, `LOINC` version, `ICD-O-3` revision) and returns canonical display terms and concept hierarchies.
2. **Given** any mapped value stored in FHIR, ODM, or OMOP, **when** persisted, **then** the exact `system`, `version`, `code`, and `display` are recorded alongside the original `source_value` (`D9` §5.2, §6.1).

---

## US-MVP-016: Mapping Workspace (`UI-008`) with AI-Suggested Terminology Mappings & Human Approval (`FR-044`, `FR-055`)

- **Version Target:** MVP
- **Role(s):** `R6` Hospital Data Engineer / Data Steward, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-043`, `FR-044`, `FR-055`, `UI-008` (Mapping Workspace), `WF-03` (`D5` §6.4), `05_UX_UI_SPEC.md` §3–4, `06_ARCHITECTURE_STANDARDS_AI.md` §3 (AI Use Case 2), `deliverables/D9_canonical_model_standards.md` §5, §6.6
- **Priority:** P1 (Core `WF-03` screen)

### User Story
> **As a** hospital data steward (`R6`) and clinical data manager (`R5`),
> **I want** a dedicated **Mapping Workspace** (`UI-008`, inspired by OHDSI Usagi / Rabbit-in-a-Hat) where unmapped local hospital codes or source fields are queued with AI-suggested standard concept mappings (`SNOMED CT`, `LOINC`, `ICD-O-3`, `ATC`, `CDASH`/`SDTM`), confidence scores, and lexical/semantic match rationales, and where no mapping is used in production ETL or eCRF population until a human reviewer (`R5`) approves and versions it,
> **so that** terminology harmonization is accelerated by AI (`FR-055`) while remaining 100% human-governed and reproducibly versioned (`FR-044`).

### Acceptance Criteria
1. **Given** a connected hospital source with unmapped local codes or `UNMAPPABLE-TERM` (concept 0) items (`D9` §6.6), **when** the data steward (`R6`) opens `UI-008` (Mapping Workspace), **then** the screen displays:
   - Left: unmapped source field / local Dutch term, frequency count, unit, and sample de-identified context.
   - Middle: top ranked AI/lexical candidate concepts from the Terminology Service (`FR-055`) with concept ID, vocabulary, domain, similarity score, and hierarchy context.
   - Right: mapping equivalence type (`equal`, `wider`, `narrower`, `inexact`), target eCRF/OMOP element, reviewer notes, and `Propose` (`R6`) / `Approve` (`R5`) / `Reject` actions.
2. **Given** an AI-suggested terminology mapping in `UI-008`, **when** it has not yet been approved by `R5`, **then** it is visually styled as `AI · Unverified` and is never applied to locked or exported research datasets (`WF-03` step 4).
3. **Given** `R5` approves a set of mappings, **when** published, **then** a new immutable semver mapping specification (`MAJOR.MINOR.PATCH`, `D9` §5.1) is committed with an audit event (`mapping.approved`), and subsequent ingestion/ETL runs stamp derived records with that `mappingVersion`.

---

## US-MVP-017: Integration Monitor (`UI-007`): Connector Health, Failure Alerts, Dead-Letter Queue & Retries (`FR-045`)

- **Version Target:** MVP (production expansion of V3 `/integrations`)
- **Role(s):** `R6` Hospital Data Engineer, `R5` Clinical Data Manager, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-045`, `UI-007`, `WF-03`, `05_UX_UI_SPEC.md` §3, `deliverables/D8_reference_architecture.md` §7 (OpenTelemetry + Grafana)
- **Priority:** P0

### User Story
> **As a** hospital data engineer (`R6`),
> **I want** `UI-007` (Integration Monitor) to display real-time OpenTelemetry health metrics across all hospital nodes, EHR connectors, de-identification pipelines, local AI workers, and external EDC adapters — including failed record dead-letter queues, schema/profile validation errors, information-loss reconciliation counts (`D9` §6.3), and one-click idempotent retry controls,
> **so that** I can detect and recover from connector failures or mapping drift without SSHing into hospital servers to read raw log files.

### Acceptance Criteria
1. **Given** `UI-007`, **when** multiple connectors (FHIR R4, HL7v2, CSV, External EDC adapters) are configured, **then** each connector displays its current state (`Healthy`, `Degraded`, `Unreachable`), last sync time, records ingested/mapped/dropped, concept-0 unmapped rate (`D9` §6.3), and error count.
2. **Given** a sync run where specific records failed FHIR profile validation or terminology lookup, **when** the engineer opens the run detail panel in `UI-007`, **then** they can inspect the structured validation error per record (with zero raw PHI exposed in central logs) and trigger an idempotent `Retry failed records` action after updating the mapping or connector config.
3. **Given** the unmapped or dropped record rate crosses the configured threshold (`>2%` unmapped or any `UNMAPPED` growth vs. previous mapping version, `D9` §6.3), **then** `UI-007` raises an integration alert and routes unmapped terms to `UI-008`.
