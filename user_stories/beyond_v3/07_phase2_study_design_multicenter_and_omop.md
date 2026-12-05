# Epic P2-E01: Study & Protocol Designer (`UI-003`), Basket/Umbrella/Platform Trials, Multicenter Governance, FHIR→OMOP ETL with Loss Detection, vantage6 Federated Analysis & Cohort Explorer (`UI-009`)

**Version:** Phase 2+ (Beyond MVP — Study Designer & Multicenter Research Data Platform / MVP C Capabilities)
**Traceability:** `FR-010`, `FR-011`, `FR-012`, `FR-013`, `FR-014`, `FR-015`, `FR-016`, `FR-017`, `FR-018`, `FR-019`, `FR-056`, `FR-060`, `FR-061`, `FR-062`, `FR-063`, `FR-064`, `FR-065`, `FR-066`, `FR-067`, `FR-068`, `FR-069`, `NFR-05`, `NFR-06`, `NFR-10`, `UI-003`, `UI-009`, `WF-04`, `WF-09`, `deliverables/D4_capability_gap.md` (`C02`, `C05`, `C06`, `C08`, `C11`), `deliverables/D8_reference_architecture.md` §7, §8, §9, `deliverables/D9_canonical_model_standards.md` §2 (`T3`, `T6`), §4.1, §5, §6

---

## US-P2-001: Study Configuration & Protocol Metadata Designer (`UI-003`) (`FR-010`, `FR-011`)

- **Version Target:** MVP (Read/Configure Path) → Phase 2 (Full Study Designer `UI-003`, integrating/extending OpenStudyBuilder across a service boundary or EDC designer)
- **Role(s):** `R7` Trial Designer / Researcher, `R1` Principal Investigator, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-010`, `FR-011`, `UI-003` (Study Designer), `05_UX_UI_SPEC.md` §3, `deliverables/D5_users_workflows.md` §3.3 (`R7`), `deliverables/D8_reference_architecture.md` §7 (`OpenStudyBuilder` service boundary)
- **Priority:** P0 (`FR-010`) / P1 (`FR-011`)

### User Story
> **As a** trial designer (`R7`) or principal investigator (`R1`),
> **I want** a **Study Designer** workspace (`UI-003`) where I can configure participating sites, roles, study arms, cohorts, and protocol parameters (`FR-010`), and upload, version, review, and approve official protocol documents (`FR-011`) with immutable version effective dates,
> **so that** a clinical trial protocol is translated into a versioned, auditable study configuration before the first participant is enrolled.

### Acceptance Criteria
1. **Given** `UI-003` (Study Designer), **when** `R7` creates or configures a study (`FR-010`), **then** they can define study identifiers (NCT / EU CTIS number, short code), participating sites (`SITE-01..N`), site-level role delegations, study arms, target accrual per site/arm, and canonical study parameters stored as FHIR `ResearchStudy` + CDISC ODM `Study` metadata (`D9` §1).
2. **Given** protocol document management (`FR-011`), **when** `R7` uploads a protocol PDF/Word document or structured protocol package, **then** the system stores it in the object store with a SHA-256 digest, tracks version number (`v1.0`, `v2.0`), review comments, and formal approval sign-off (`R1` / `R10`) in the hash-chained audit trail.

---

## US-P2-002: AI Extraction of Structured Protocol Elements & AI-Assisted Protocol-to-Study Configuration (`FR-012`, `FR-056`, `FR-019`)

- **Version Target:** Phase 2 (`FR-012`, `FR-056` P1/P2) / Partner Integration (`FR-019` P2 — Cori Clinical integration per `D4` `C02`)
- **Role(s):** `R7` Trial Designer, `R1` Principal Investigator, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-012`, `FR-019`, `FR-056`, `UI-003`, `06_ARCHITECTURE_STANDARDS_AI.md` §3 (AI Use Cases 5 & 6), `deliverables/D4_capability_gap.md` (`C02`)
- **Priority:** P1 (`FR-012`) / P2 (`FR-056`, `FR-019`)

### User Story
> **As a** trial designer (`R7`),
> **I want** the platform to either import structured protocol metadata from an integrated protocol-authoring partner (such as Cori Clinical or OpenStudyBuilder via CDISC USDM / ODM APIs, `D4` `C02`) or use our evidence-linked AI extraction pipeline (`FR-012`, `FR-056`) to extract candidate study arms, inclusion/exclusion criteria, visit schedules (Schedule of Activities), and required eCRF assessments from an uploaded protocol PDF for human review and approval in `UI-003`,
> **so that** study build time drops from months to days without rebuilding mature protocol-drafting software from scratch.

### Acceptance Criteria
1. **Given** an uploaded protocol document in `UI-003`, **when** `R7` triggers `Extract protocol structure` (`FR-012`, `FR-056`) or imports a CDISC USDM/ODM bundle from an external protocol-AI tool (`FR-019`, e.g., Cori Clinical), **then** candidate inclusion/exclusion criteria, study arms/cohorts, visit schedule windows, and required eCRF modules are presented as `AI · Unverified` proposals linked to their exact protocol page and section spans.
2. **Given** the proposed study configuration elements in `UI-003`, **when** `R7` reviews them, **then** no criterion, visit, or eCRF field becomes active in the study build until explicitly accepted or edited by `R7` and approved by `R1`.

---

## US-P2-003: Machine-Readable Inclusion/Exclusion Criteria Builder for Automated Pre-Screening (`FR-013`, `UI-003`, `UI-011`)

- **Version Target:** Phase 2 (Pre-screening rule engine)
- **Role(s):** `R7` Trial Designer, `R2` Study Coordinator, `R3` Treating Clinician
- **Requirement / Screen / Workflow Refs:** `FR-013`, `UI-003`, `UI-011` (Screening List), `WF-04` (`D5` §6.5), `06_ARCHITECTURE_STANDARDS_AI.md` §3 (AI Use Case 4)
- **Priority:** P1

### User Story
> **As a** trial designer (`R7`) and study coordinator (`R2`),
> **I want** `UI-003` to let me author and version inclusion/exclusion criteria as machine-readable, explainable predicates over FHIR/mCODE concepts and standard terminologies (`SNOMED CT`, `LOINC`, `ICD-O-3`, `HGVS`, age, KPS, lab thresholds, prior therapies) so that `UI-011` can automatically evaluate authorized hospital cohorts criterion-by-criterion (`Met` / `Unmet` / `Unknown` with source evidence links, never a black-box score),
> **so that** coordinators can pre-screen new rare-cancer patients rapidly and transparently (`WF-04`).

### Acceptance Criteria
1. **Given** `UI-003`, **when** `R7` defines an inclusion or exclusion criterion (`FR-013`), **then** each criterion captures both the verbatim human-readable protocol text and a structured logical expression (e.g., `Condition.code IN [ICD-O-3 9440/3 Glioblastoma] AND Observation[IDH].value == 'Wildtype' AND Patient.age >= 18 AND Observation[KPS].value >= 70`).
2. **Given** the published machine-readable criteria, **when** evaluated against a hospital node's authorized patient set for `UI-011`, **then** every candidate displays an explainable evidence card for each individual criterion (`Met` with source value + date, `Unmet` with disqualifying value, or `Unknown` when the required lab/molecular test is missing from the record).

---

## US-P2-004: Visit Schedule Designer, eCRF Configuration & Reusable Standard Module Library (`FR-014`, `FR-015`, `FR-016`)

- **Version Target:** Phase 2
- **Role(s):** `R7` Trial Designer, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-014`, `FR-015`, `FR-016`, `UI-003`, `UI-004`, `deliverables/D9_canonical_model_standards.md` §1 (Refinement 1), §4.2
- **Priority:** P1

### User Story
> **As a** trial designer (`R7`),
> **I want** a **Schedule of Activities (Visit Schedule) Designer** (`FR-014`) and **eCRF Configurator** (`FR-015`) in `UI-003` backed by a curated library of reusable, versioned CRF modules and data elements pre-mapped to `CDISC CDASH/SDTM`, `HL7 FHIR mCODE`, and `OMOP CDM` (`FR-016`),
> **so that** new oncology and rare-disease trials can assemble 80%+ of their forms from standardized, pre-mapped building blocks (Demographics, Diagnosis, WHO Grade/Histology, Molecular Markers, Surgery, Radiotherapy, Systemic Therapy, RANO/RECIST Response, CTCAE Adverse Events, Vital Signs, Labs) without custom mapping per study.

### Acceptance Criteria
1. **Given** the reusable module library (`FR-016`), **when** `R7` browses available CRF modules in `UI-003`, **then** each versioned module and data element already carries its canonical CDISC ODM `ItemDef`, `CDASH` variable name, `SDTM` target domain/variable, FHIR resource/profile mapping (`mCODE` / `nl-core`), `OMOP` standard concept ID, and default validation rules.
2. **Given** the Visit Schedule Designer (`FR-014`), **when** `R7` defines study visits (`Screening`, `Baseline`, `Surgery`, `Week 4`, `Cycle 1..6`, `Progression`, `End of Study`), target day offsets, allowed visit windows (`-3/+7 days`), and assigns CRF modules to visits (`FR-015`), **then** the system generates the canonical CDISC ODM study definition and FHIR `Questionnaire` + `PlanDefinition`/`ResearchStudy` artifacts and previews the resulting participant timeline (`UI-002`) and forms (`UI-004`).

---

## US-P2-005: Adaptive Basket, Umbrella & Platform Trial Designs (`FR-017`) and Protocol Amendment Migration (`FR-018`)

- **Version Target:** Phase 2
- **Role(s):** `R7` Trial Designer, `R1` Principal Investigator, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-017`, `FR-018`, `UI-003`, `deliverables/D5_users_workflows.md` §5.1 (`P7`, citing ASCO rare-cancer designs [S13] and DRUP / ReDiReCCT-GB)
- **Priority:** P1

### User Story
> **As a** rare-cancer trial designer (`R7`) or principal investigator (`R1`) running a precision-oncology master protocol (like ReDiReCCT-GB or DRUP),
> **I want** `UI-003` to support **basket, umbrella, and platform trial designs** (`FR-017`) where molecularly defined sub-cohorts or treatment arms can be opened, paused, or closed mid-trial, alongside structured **Protocol Amendment Management** (`FR-018`) that calculates migration impact across existing participants, triggers site-specific effective dates, and queues re-consent tasks (`WF-07`),
> **so that** adaptive precision-oncology trials can add new drug arms or biomarker cohorts without rebuilding the study database or invalidating historical cohort data.

### Acceptance Criteria
1. **Given** a master protocol configured as a basket, umbrella, or platform study (`FR-017`), **when** `R7` adds a new biomarker-drug cohort or closes an existing arm for futility/success mid-trial, **then** the new cohort/arm has its own eligibility criteria, visit schedule overrides, accrual target, and independent activation status per site without disrupting active participants in other arms.
2. **Given** a protocol amendment (`FR-018`, e.g., `Amendment 2 / Protocol v3.0`), **when** `R7` prepares the amendment in `UI-003`, **then** the system generates a **Migration Impact Report** listing:
   - Added, modified, or retired eCRF fields and visits (`FR-032`).
   - Affected active participants per site.
   - Whether participant re-consent (`WF-07`) is required.
   - Site-by-site regulatory/METC approval and effective-date tracking (allowing `SITE-01` to transition to `v3.0` on its local approval date while `SITE-02` remains on `v2.0` until approved).

---

## US-P2-006: Multi-Tenant Institutional Separation, Site Onboarding & Data-Sharing Agreement Tracking (`FR-060`, `FR-069`, `NFR-10`)

- **Version Target:** Phase 2 (Scaling from 1-site pilot to dozens of sites across countries, `NFR-10`)
- **Role(s):** `R10` Admin / Compliance Officer, `R6` Hospital Data Engineer, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-060`, `FR-063`, `FR-069`, `NFR-10`, `UI-012`, `deliverables/D4_capability_gap.md` (`C11`), `deliverables/D8_reference_architecture.md` §8, §9
- **Priority:** P1

### User Story
> **As a** study compliance lead (`R10`) or coordinating PI (`R1`),
> **I want** a **Site Onboarding & Agreement Tracker** in `UI-012` (`FR-069`) that tracks each participating hospital's legal and technical readiness (Clinical Trial Agreement, Data Sharing Agreement / Joint Controllership or DPA, METC local feasibility approval, Hospital Data Node mTLS certificate provisioning, and connector conformance test pass) and automatically binds the site's data-sharing agreement terms to the query-time policy engine (`FR-060`, `FR-063`),
> **so that** a site can only sync or pool the exact data categories permitted by its signed legal agreements, and the platform scales cleanly from a 1-hospital pilot to dozens of international sites (`NFR-10`).

### Acceptance Criteria
1. **Given** a new hospital site being onboarded to a study in `UI-012` (`FR-069`), **when** the onboarding workflow runs, **then** it tracks step-by-step gates: (1) Legal Agreement (`DSA`/`CTA`) signed & uploaded, (2) Ethics/METC local approval recorded, (3) Hospital Node provisioned & mTLS certificate issued, (4) FHIR/EHR Connector conformance suite passed (`FR-041`), and (5) Site delegation log (`US-MVP-002`) signed by site PI.
2. **Given** a site's Data Sharing Agreement recorded in `UI-012`, **when** the agreement specifies allowed sharing mode (`federated_only` vs. `central_pseudonymised_pooling_permitted`, `FR-061`/`FR-062`), **then** the policy engine (`FR-063`) enforces that mode automatically on the site's Hospital Data Node (`T4`) so a `federated_only` site never pushes patient-level records to the central store.

---

## US-P2-007: Cross-Site Data Quality Monitoring & Benchmarking (`FR-064`)

- **Version Target:** Phase 2
- **Role(s):** `R5` Clinical Data Manager, `R1` Principal Investigator, `R6` Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-064`, `UI-001`, `UI-006`, `UI-007`, `deliverables/D8_reference_architecture.md` §7 (OHDSI DataQualityDashboard), `deliverables/D9_canonical_model_standards.md` §6.3, §6.7
- **Priority:** P1

### User Story
> **As a** central clinical data manager (`R5`) or coordinating PI (`R1`),
> **I want** a cross-site data quality dashboard (`FR-064` across `UI-001` / `UI-006` / `UI-007`) that compares eCRF completeness, query rate and cycle time, AI extraction override/abstention drift, OHDSI DataQualityDashboard (DQD) plausibility/conformance/completeness checks, and terminology mapping loss rates (`D9` §6.3) across all participating hospital sites,
> **so that** systemic site-level mapping bugs, EHR format shifts, or protocol misunderstandings are detected and fixed across sites without exposing unauthorized patient-level data.

### Acceptance Criteria
1. **Given** a multicenter study with `≥2` active hospital nodes, **when** `R5` opens the Cross-Site Data Quality view, **then** it displays per-site aggregate quality metrics:
   - eCRF verification completeness %, median days from visit to verified data, and open query age.
   - AI extraction acceptance/correction/abstention rates per field and site (`FR-059`) to spot template drift at a specific hospital.
   - Terminology and ETL reconciliation counts (`LOSSLESS`, `LOSSY-DOCUMENTED`, `UNMAPPED`, `UNMAPPABLE-TERM` / concept-0 rate, `D9` §6.2–6.3) and OHDSI DQD pass rates.

---

## US-P2-008: Versioned FHIR-to-OMOP CDM v5.4 ETL with Information-Loss Detection (`FR-065`, `NFR-05`, `NFR-06`)

- **Version Target:** Phase 2
- **Role(s):** `R6` Hospital Data Engineer / Interoperability Engineer, `R8` Biostatistician / Bioinformatician, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-065`, `NFR-05`, `NFR-06` (FAIR / Health-RI / EHDS alignment), `deliverables/D9_canonical_model_standards.md` §2 (`T3`, `T6`), §4.1, §5, §6
- **Priority:** P1

### User Story
> **As a** data engineer (`R6`) or bioinformatician (`R8`),
> **I want** a single versioned, reproducible **FHIR R4 → OMOP CDM v5.4 (+ Oncology Extension)** ETL package that runs identically inside each Hospital Data Node (`T3`) and optionally in the Central Research Store (`T6`), stamps every OMOP row with full lineage (`etl_lineage`: `mappingId`, `mappingVersion`, `sourceResourceId`, `sourceVersionId`, `runId`), preserves original values in `*_source_value`, and enforces automated **Information-Loss Detection** (`LOSSLESS`, `LOSSY-DOCUMENTED`, `UNMAPPED`, `UNMAPPABLE-TERM`),
> **so that** hospital nodes and central stores produce identical, FAIR-aligned OMOP research views (`NFR-06`) while never allowing silent data loss (`D9` §6).

### Acceptance Criteria
1. **Given** pseudonymised, human-verified FHIR resources (`Patient`/`ResearchSubject`, `Encounter`, `Condition` + mCODE stage/histology, `MedicationAdministration`, `Procedure`, `Observation`, `Specimen`), **when** the versioned FHIR→OMOP ETL package runs (`T3` or `T6`), **then** it populates the standard OMOP CDM tables (`PERSON`, `VISIT_OCCURRENCE`, `CONDITION_OCCURRENCE`, `DRUG_EXPOSURE`, `PROCEDURE_OCCURRENCE`, `MEASUREMENT`, `OBSERVATION`, `SPECIMEN`) plus the OMOP Oncology Extension tables (`EPISODE`, `EPISODE_EVENT`) using the pinned OHDSI Athena vocabulary version.
2. **Given** every transformed row, **when** written to OMOP, **then** `*_source_value` and `*_source_concept_id` are always populated, and a sidecar `etl_lineage` row records the exact `mappingId`, `mappingVersion` (`MAJOR.MINOR.PATCH`), `sourceResourceId`, `sourceVersionId`, and `runId` (`D9` §5.3).
3. **Given** an ETL execution, **when** completed, **then** it outputs an **Information-Loss Reconciliation Report** classifying every element into `LOSSLESS`, `LOSSY-DOCUMENTED`, `UNMAPPED`, or `UNMAPPABLE-TERM` (`concept_id = 0`), alerts if unmapped/concept-0 rates exceed the configured threshold (`>2%`), and routes unmapped terms to `UI-008` (`D9` §6).

---

## US-P2-009: Federated Analysis Across Hospital Nodes via vantage6 (`FR-061`) & Hybrid Central Pooling (`FR-062`)

- **Version Target:** Phase 2
- **Role(s):** `R8` Biostatistician / Bioinformatician, `R1` Principal Investigator, `R10` Compliance Officer, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-061`, `FR-062`, `FR-063`, `NFR-06`, `NFR-07`, `deliverables/D4_capability_gap.md` (`C05`, `C12`), `deliverables/D5_users_workflows.md` §1.2 (`PLUGIN` / `vantage6` across 28 Dutch hospitals [S15, S16]), `deliverables/D8_reference_architecture.md` §3.2, §6, §7
- **Priority:** P2

### User Story
> **As a** biostatistician (`R8`) or multicenter PI (`R1`) conducting rare-cancer research across Dutch and European hospitals,
> **I want** each Hospital Data Node to include an integrated **vantage6** federated compute node (operating over the node's local OMOP CDM / FHIR research store) alongside support for **hybrid central pooling** (`FR-062`) for sites where participant consent and data-sharing agreements permit central pseudonymised pooling,
> **so that** approved statistical, survival, and cohort algorithms can run across hospitals that forbid data export (`FR-061`) and combine seamlessly with centrally pooled cohorts (`FR-062`) under one governance model (`FR-063`).

### Acceptance Criteria
1. **Given** a multi-site study where some sites allow only federated execution (`FR-061`) and other sites allow consent-filtered central pseudonymised pooling (`FR-062`), **when** an authorized researcher (`R8`) submits a signed, governance-approved vantage6 analysis task (e.g., federated Cox proportional-hazards survival analysis or summary statistics), **then** the vantage6 server dispatches the container only to nodes whose policy engine (`FR-063`) approves the study and purpose.
2. **Given** a vantage6 algorithm executing inside a Hospital Data Node, **when** it computes results over the local OMOP/FHIR store, **then** only aggregate results passing minimum small-cell disclosure control (e.g., suppressing cell counts `< N_min`, default `N_min = 5` or `10` per study policy, `FR-066`) may be returned to the central coordinator — patient-level rows cannot be exfiltrated.
3. **Given** every federated task submission and node execution, **when** run, **then** the algorithm image digest, requester, purpose, participating nodes, and disclosure-check status are recorded in the hash-chained audit trail.

---

## US-P2-010: Privacy-Preserving Cohort Explorer (`UI-009`) with Small-Cell Disclosure Control (`FR-066`, `FR-079`)

- **Version Target:** Phase 2
- **Role(s):** `R8` Biostatistician / Bioinformatician, `R7` Trial Designer, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-066`, `FR-079`, `UI-009` (Cohort Explorer — reusing/embedding OHDSI ATLAS concepts), `05_UX_UI_SPEC.md` §3, `deliverables/D4_capability_gap.md` (`G6`)
- **Priority:** P2

### User Story
> **As a** trial designer (`R7`) or biostatistician (`R8`) studying a rare cancer such as glioblastoma,
> **I want** a visual **Cohort Explorer** (`UI-009`, reusing/embedding OHDSI ATLAS / WebAPI cohort definitions over standard OMOP/FHIR concepts) that allows building multi-criteria rare-cancer cohort definitions (histology, molecular markers like IDH/MGMT/EGFR/1p19q, prior lines of therapy, KPS, age) and returns feasibility counts across participating hospitals subject to automatic disclosure controls (k-anonymity / minimum cell-size suppression, query rate-limiting, and difference-attack protection),
> **so that** researchers can assess multicenter trial feasibility and stratify rare-cancer sub-populations (`FR-079`) without risking patient re-identification in small-N cohorts.

### Acceptance Criteria
1. **Given** `UI-009` (Cohort Explorer), **when** `R7` or `R8` constructs a cohort definition using standard concepts (`ICD-O-3`, `SNOMED CT`, `LOINC`, `HGVS`, `ATC`), **then** the cohort definition is saved as a versioned JSON artifact compatible with OHDSI cohort definitions.
2. **Given** a cohort count query executed across sites (`FR-066`), **when** any site or stratum count falls below the study's minimum disclosure threshold (`k < N_min`), **then** the exact count is suppressed/masked (`"< 5"`) and differential query auditing blocks repeated narrowing queries designed to isolate a single rare-cancer patient (`G6`).
3. **Given** a finalized cohort in `UI-009`, **when** `R8` clicks `Request analysis dataset export`, **then** it initiates the governed dataset approval and export workflow (`WF-09`, `US-P2-011`).

---

## US-P2-011: Versioned Research Dataset Generation & Secure Analysis Workspace / Jupyter & RStudio Export (`FR-067`, `FR-068`, `WF-09`)

- **Version Target:** Phase 2
- **Role(s):** `R8` Biostatistician / Bioinformatician, `R5` Clinical Data Manager, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-035`, `FR-067`, `FR-068`, `UI-009`, `WF-09` (`D5` §6.10), `deliverables/D9_canonical_model_standards.md` §4.2
- **Priority:** P1 (`FR-067`) / P2 (`FR-068`)

### User Story
> **As a** biostatistician or bioinformatician (`R8`),
> **I want** approved cohort or study data requests (`WF-09`) to generate an immutable, versioned, FAIR-documented research dataset snapshot (`FR-067` in OMOP Parquet/DuckDB, CDISC SDTM/ODM, or FHIR Bulk NDJSON, plus ADaM-ready derivations where a study SAP is configured) that can be analyzed inside a controlled Secure Processing Environment (JupyterLab / RStudio workspace with pre-loaded Python/R lineage helpers and blocked arbitrary internet egress, `FR-068`) or exported via audited API token,
> **so that** every published survival curve or biomarker stratification table can be reproduced bit-for-bit from its pinned dataset version and provenance manifest (`D5` §4.2 `R8`).

### Acceptance Criteria
1. **Given** an approved data-access request in `WF-09` (approved by `R10` and `R5` after verifying participant consent `FR-027` and purpose `FR-063`), **when** the dataset snapshot is generated (`FR-067`), **then** it is assigned a persistent dataset version ID / DOI-ready metadata package (`DataCite` / Health-RI FAIR metadata catalog alignment, `NFR-06`), a complete data dictionary, mapping versions, and SHA-256 file hashes.
2. **Given** `FR-068` (Secure Analysis Workspace / API export), **when** `R8` opens the dataset in the integrated Jupyter/RStudio analysis environment or pulls it via scoped API token, **then** the workspace automatically mounts the read-only versioned dataset snapshot, logs all export/download actions in the hash-chained audit trail, and stamps generated analysis notebooks with the exact `datasetVersionId`.
