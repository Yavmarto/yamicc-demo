# Epic MVP-E03: Hospital-Side AI Extraction, External EDC Adapter Layer, Dynamic eCRF Form Engine (`UI-004`), Provenance & SDTM/ODM Export

**Version:** MVP (MVP B + Thin A — Functional MVP & Single-Site Controlled Pilot)
**Traceability:** `FR-030`, `FR-031`, `FR-032`, `FR-035`, `FR-036`, `FR-037`, `FR-038`, `FR-046`, `FR-050`, `FR-051`, `FR-052`, `FR-053`, `FR-054`, `FR-057`, `FR-058`, `FR-059`, `NFR-03`, `NFR-05`, `NFR-08`, `UI-004`, `UI-005`, `WF-01`, `WF-09`, `deliverables/D4_capability_gap.md` (`C03`, `G1`, `G2`), `deliverables/D5_users_workflows.md` §0, §5 (`P1`, `P2`, `P4`, `P6`), §6.2 (`WF-01`), `deliverables/D9_canonical_model_standards.md` §1, §4.2, §5

---

## US-MVP-020: Hospital-Node Bilingual (Dutch + English) Clinical Document Extraction (`FR-050`, `FR-051`, `FR-053`, `FR-058`)

- **Version Target:** MVP (production hospital-node deployment of V3 extraction service)
- **Role(s):** `R4` Research Nurse, `R3` Treating Clinician, `R5` Clinical Data Manager, `R6` Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-050`, `FR-051`, `FR-053`, `FR-058`, `NFR-03`, `NFR-07`, `NFR-08`, `UI-005`, `WF-01`, `deliverables/D4_capability_gap.md` (`G1`), `deliverables/D8_reference_architecture.md` §5
- **Priority:** P0 (Primary product wedge `G1`)

### User Story
> **As a** research nurse (`R4`) or treating clinician (`R3`) at a Dutch academic or regional hospital,
> **I want** the local AI extraction service inside the Hospital Data Node to extract candidate structured eCRF values from authorized Dutch and English clinical documents (pathology reports, radiology/MRI reports, surgical notes, outpatient notes, discharge letters) with verbatim evidence spans, calibrated confidence scores, automatic abstention on missing/ambiguous evidence, and immutable run traceability (model digest, prompt version, input document hash, output, timestamp),
> **so that** unstructured Dutch clinical notes are converted into review-ready eCRF proposals without patient free text ever leaving the hospital firewall.

### Acceptance Criteria
1. **Given** an authorized Dutch or English clinical document in the Hospital Data Node (`DocumentReference`, plain text, or OCR/parsed PDF report with page/paragraph anchors), **when** the node's AI extraction service runs against the study's active eCRF field definitions, **then** it produces schema-validated proposals where every non-abstained value includes:
   - Exact verbatim evidence span(s) (`spanStart`, `spanEnd`, `page`, `paragraph`, `text`) verified against the source document hash.
   - Normalized value, unit (with automatic unit detection/conversion metadata for `P6`), and candidate standard terminology code (`SNOMED CT`, `LOINC`, `ICD-O-3`, `ATC`, `HGVS`).
   - Calibrated confidence score (`0.00..1.00`) that reflects clinical hedging or uncertainty.
   - Explicit abstention (`status = 'abstained'`, reason) whenever evidence is absent or contradictory.
2. **Given** the hard boundary in `04` §2.6 and `D8` §3.1, **when** the AI extraction service operates, **then** it **never makes clinical treatment decisions** and **never writes back to the hospital EHR**.

---

## US-MVP-021: Human-Verified AI eCRF Pre-Population Workflow (`FR-052`, `FR-054`, `WF-01`)

- **Version Target:** MVP
- **Role(s):** `R4` Research Nurse, `R2` Study Coordinator, `R3` Treating Clinician, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-052`, `FR-054`, `UI-002` → `UI-005` → `UI-004`, `WF-01`, `04_REQUIREMENTS_SPEC.md` §4 (Example AC for `FR-052`), `deliverables/D5_users_workflows.md` §6.2
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or study coordinator (`R2`),
> **I want** accepted or corrected AI proposals in `UI-005` to automatically pre-populate the corresponding visit eCRF (`UI-004` and/or the connected external EDC via `FR-036`) while recording my human verification time, decision, and source span provenance,
> **so that** I capture visit data once from the clinical source (`"capture once, verify once, prove always"`) and complete the visit eCRF measurably faster than manual transcription (`NFR-08`).

### Acceptance Criteria
1. **Given** an AI-extracted value in `UI-005`, **when** a reviewer opens it, **then** the source span is highlighted in the source document, confidence and terminology mapping are shown, and the value cannot enter the verified eCRF dataset or external EDC until explicitly `Accepted` or `Corrected` by an authorized human reviewer (`FR-052`).
2. **Given** the reviewer accepts or corrects the proposal in `UI-005`, **when** they transition to `UI-004` (or trigger external EDC sync), **then** the verified value, unit, and code are pre-populated into the visit form (`FR-054`) with an attached `Provenance` link to the source document span, the AI extraction run, and the human verification decision.
3. **Given** the primary product metric defined in `D5` §0 item 6 and §8.3, **when** a reviewer reviews proposals in `UI-005`, **then** the UI unobtrusively instruments **review time per accepted/corrected value** (seconds from proposal display to human verdict) so pilot time savings and reviewer burden (`FR-059`) are measured empirically.

---

## US-MVP-022: Multi-EDC Adapter Layer for Castor, ORTEC LogiqSuite, REDCap & OpenClinica (`FR-036`, `FR-054`)

- **Version Target:** MVP
- **Role(s):** `R2` Study Coordinator, `R4` Research Nurse, `R5` Clinical Data Manager, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-036`, `FR-038`, `FR-046`, `FR-054`, `deliverables/D4_capability_gap.md` (`C03`, `G2`), `deliverables/D5_users_workflows.md` §0 item 5, §3.2 (`R5`)
- **Priority:** P0 (Cross-cutting gap `G2`)

### User Story
> **As a** study coordinator (`R2`), research nurse (`R4`), or clinical data manager (`R5`) at a Dutch hospital that already uses Castor EDC (installed at 6 Dutch UMCs), ORTEC LogiqSuite, REDCap (UMCG), or OpenClinica,
> **I want** the platform to integrate with our existing external EDC via an idempotent adapter layer (`FR-036`) that imports study/form structure and writes human-verified eCRF values (plus source provenance references) directly into the external EDC,
> **so that** we eliminate duplicate manual data entry without forcing our hospital or sponsor to rip and replace its validated EDC.

### Acceptance Criteria
1. **Given** a study whose primary system of record is an external EDC (Castor EDC REST API, ORTEC LogiqSuite API, REDCap API, or OpenClinica CDISC ODM/REST API), **when** a study engineer configures the external EDC adapter (`G2`), **then** the platform maps the study's visit schedule and eCRF items (`ItemOID` / field names / codelists) to the canonical ODM/FHIR field definitions.
2. **Given** a human reviewer (`R4`/`R3`/`R1`) accepts or corrects an AI-extracted value in `UI-005`, **when** the verification transaction commits, **then** the Temporal workflow (`US-MVP-007`) pushes only the **human-verified** value to the external EDC via its authenticated API, attaches provenance metadata (extraction ID, verifier, timestamp, source document hash), and records the external EDC acknowledgment (`edc.writeback_succeeded`) in the hash-chained audit trail.
3. **Given** an unverified AI proposal, **when** external EDC synchronization runs, **then** unverified proposals are strictly blocked from being written to the external EDC.

---

## US-MVP-023: Dynamic eCRF Form Engine (`UI-004`) with Configurable Field Types, Units & Calculations (`FR-030`, `FR-031`)

- **Version Target:** MVP
- **Role(s):** `R4` Research Nurse, `R2` Study Coordinator, `R3` Treating Clinician, `R7` Trial Designer
- **Requirement / Screen / Workflow Refs:** `FR-030`, `FR-031`, `UI-004` (Data Capture), `WF-01`, `05_UX_UI_SPEC.md` §3, `deliverables/D5_users_workflows.md` §5.1 (`P6` units/calculations), `deliverables/D9_canonical_model_standards.md` §1 (Refinement 1)
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or study coordinator (`R2`),
> **I want** `UI-004` (Data Capture) to render dynamic eCRF forms from versioned CDISC ODM / FHIR `Questionnaire` definitions supporting all clinical field types (numeric with explicit units and unit conversion, coded single/multi-select codelists, dates/partial dates, boolean, structured repeatable groups, calculated fields such as BSA or study day with formula provenance, and free-text notes),
> **so that** I can complete and review any visit form with unit-aware fields and zero manual pocket-calculator conversions (`P6`).

### Acceptance Criteria
1. **Given** a study visit opened in `UI-004`, **when** the form renders (using the spike-selected form engine `SurveyJS` or `LHC-Forms` over the canonical ODM/Questionnaire definition), **then** it renders all configured field types, displays human-verified AI pre-populated values (`Verified · Accepted` / `Verified · Corrected`) in place, and highlights any remaining pending AI proposals with a one-click jump to `UI-005`.
2. **Given** a numeric field with unit rules (e.g., Haemoglobin in `mmol/L` vs. `g/dL`) or a derived field (e.g., Body Surface Area from height and weight), **when** values are entered or pre-populated, **then** the form displays the canonical unit, performs deterministic unit conversion or calculation using a versioned formula, and records the formula and inputs in the field's provenance (`P6`).
3. **Given** an interrupted clinic visit (`D5` §7.4), **when** the nurse enters partial form data or experiences a session timeout, **then** `UI-004` supports draft save/resume so entered work is never lost.

---

## US-MVP-024: Inline & Cross-Field Validation Rules (`FR-031`)

- **Version Target:** MVP
- **Role(s):** `R4` Research Nurse, `R2` Study Coordinator, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-031`, `UI-004`, `UI-005`, `UI-006`, `WF-01`, `WF-02`
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or clinical data manager (`R5`),
> **I want** deterministic validation rules (required fields, physiological/clinical numeric ranges, conditional skip logic, cross-field consistency such as progression date `>=` diagnosis date, and longitudinal visit-to-visit checks) to execute inline both during `UI-005` AI review and `UI-004` form completion,
> **so that** invalid or impossible values are caught at the moment of verification rather than weeks later via a data manager query (`P3`).

### Acceptance Criteria
1. **Given** a field with validation rules (required, data type, min/max hard and soft ranges, regex, codelist membership, conditional visibility `enableWhen`, or cross-field expression), **when** a user attempts to `Accept` or `Correct` an AI value in `UI-005` or submit a form in `UI-004` that violates a hard rule, **then** the save is blocked with an inline, plain-language error message in Dutch/English explaining what is wrong and what range/condition is expected.
2. **Given** a soft range warning (e.g., an unusually low lab value that is clinically true for a glioblastoma patient on temozolomide), **when** the reviewer confirms the value, **then** they can save it by providing a brief confirmation note without generating a redundant automated query later (`D5` §5.1 `P3`).

---

## US-MVP-025: Reproducible eCRF Form Versioning & Migration Control (`FR-032`)

- **Version Target:** MVP
- **Role(s):** `R7` Trial Designer, `R5` Clinical Data Manager, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-018`, `FR-032`, `UI-003`, `UI-004`, `deliverables/D9_canonical_model_standards.md` §1, §5.6
- **Priority:** P0

### User Story
> **As a** clinical data manager (`R5`) or trial designer (`R7`),
> **I want** every eCRF form definition to be immutably versioned (`MetaDataVersion` OID + semver) so that once a participant has data captured against form version `v1.0`, `v1.0` can never be mutated in place and any protocol amendment creates a new form version (`v2.0`) with an explicit migration rule and effective date,
> **so that** every historical `QuestionnaireResponse` / eCRF record can always be rendered and exported against the exact form definition that was active when the data was collected.

### Acceptance Criteria
1. **Given** a form version (`e.g., GBM-BASELINE-v1.0`) that has at least one saved participant response, **when** a designer attempts to modify its fields or codelists, **then** the system blocks in-place modification and requires creating a new form version (`v1.1` or `v2.0`).
2. **Given** a historical participant visit captured under `v1.0` after `v2.0` is published, **when** viewed in `UI-004` or exported via CDISC ODM / FHIR `QuestionnaireResponse`, **then** `QuestionnaireResponse.questionnaire` references the pinned canonical URL and version `|1.0` and reproduces the exact original item definitions.

---

## US-MVP-026: Manual Entry Fallback with Full Audit Parity (`FR-037`, `FR-038`)

- **Version Target:** MVP
- **Role(s):** `R4` Research Nurse, `R2` Study Coordinator, `R3` Treating Clinician
- **Requirement / Screen / Workflow Refs:** `FR-037`, `FR-038`, `UI-004`, `UI-005`, `WF-01`
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or study coordinator (`R2`),
> **I want** a fast, keyboard-first manual data entry fallback in `UI-004` and `UI-005` whenever a source document is unavailable, an EHR connector is offline, or the AI abstained (`status = 'abstained'`), recording the manual entry with the same field-level audit trail (`who, what, when, why, source = 'human_manual'`) as AI-assisted fields,
> **so that** study execution is never blocked when automated ingestion or AI extraction cannot supply a value.

### Acceptance Criteria
1. **Given** an eCRF field where no source document is available or the AI abstained (`WF-01` steps 2–4), **when** the nurse enters the value manually in `UI-004` or via `Correct / Enter manually` in `UI-005`, **then** the system allows direct keyboard entry with optional source-document reference note (e.g., `"Paper referral letter from referring hospital, dated 2026-11-10"`) and saves the verified value.
2. **Given** any manual entry or subsequent edit to a manually entered field, **when** saved, **then** the audit trail records `actor`, `role`, `timestamp`, `before`, `after`, `reason` (mandatory for post-verification edits), and `source = 'human'` (`FR-038`).

---

## US-MVP-027: AI Data-Quality Review for Cross-Record Inconsistencies & Missing Info (`FR-057`)

- **Version Target:** MVP
- **Role(s):** `R5` Clinical Data Manager, `R2` Study Coordinator, `R4` Research Nurse
- **Requirement / Screen / Workflow Refs:** `FR-033`, `FR-057`, `UI-006`, `WF-02`, `06_ARCHITECTURE_STANDARDS_AI.md` §3 (AI Use Case 3)
- **Priority:** P1

### User Story
> **As a** clinical data manager (`R5`),
> **I want** an AI-assisted data-quality check (`FR-057`) that compares a participant's verified eCRF fields against their longitudinal timeline and ingested source documents to flag semantic inconsistencies (e.g., an eCRF recording `"No prior surgery"` when a surgical pathology report exists, or an unreported concomitant medication mentioned in a discharge letter) as candidate findings in `UI-006`,
> **so that** I can catch cross-document clinical discrepancies early while keeping a human data manager in control of whether to raise a site query.

### Acceptance Criteria
1. **Given** a participant's verified eCRF values and ingested source documents, **when** the data-quality review job runs (`FR-057`), **then** any detected cross-field or source-vs-eCRF anomaly is surfaced in `UI-006` (`Data quality workbench`) with the conflicting eCRF field, the highlighted source span, confidence, and rule/model provenance.
2. **Given** an AI data-quality anomaly in `UI-006`, **when** reviewed by `R5`, **then** it never automatically alters eCRF data or spams the site with low-yield automated queries (`D5` `P3`); `R5` can dismiss it as a false positive or convert it into an evidence-linked query with one click.

---

## US-MVP-028: CDISC SDTM Tabulation & Documented Provenance Export Package (`FR-035`, `FR-067`)

- **Version Target:** MVP (extending V3's CDISC ODM 1.3.2 & FHIR R4 exports to include CDISC SDTM datasets and manifest lineage)
- **Role(s):** `R5` Clinical Data Manager, `R8` Biostatistician, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-035`, `FR-067`, `NFR-05`, `WF-09`, `deliverables/D9_canonical_model_standards.md` §2 (`T5`, `T7`), §4.2, §5.3
- **Priority:** P0

### User Story
> **As a** clinical data manager (`R5`) or biostatistician (`R8`),
> **I want** the export engine (`/export`, `T5`/`T7`) to generate versioned, reproducible research export packages containing CDISC ODM 1.3.2 XML, mapped CDISC SDTM domains (`DM`, `AE`, `MH`, `LB`, `VS`, `DS`, `EX`, and oncology `TU`/`TR`/`RS`), FHIR R4 bundles, a `define-xml`-style schema manifest, SHA-256 checksums, and per-row provenance (`mappingId`, `mappingVersion`, `sourceResourceId`, `verifiedBy`),
> **so that** biostatisticians and regulatory reviewers receive documented, reproducible datasets with full lineage (`FR-035`, `FR-067`).

### Acceptance Criteria
1. **Given** a locked or interim study dataset, **when** `R5` or `R1` triggers a research dataset export (`WF-09`), **then** transformation `T5` maps verified FHIR/ODM clinical values through the versioned ODM-item→SDTM-variable specification (`D9` §4.2) into standard SDTM domain tables (`DM`, `MH`, `PR`/`EX`, `LB`, `TU`/`TR`/`RS`, `AE`, `DS`).
2. **Given** any exported package (`T7`), **when** packaged, **then** it includes `manifest.json` (recording study version, form versions, terminology versions, `mappingVersion`, export timestamp, actor, and SHA-256 checksums for every file) and a lineage sidecar mapping every exported variable back to its verified FHIR `Observation`/`QuestionnaireResponse` and `Provenance` ID.
