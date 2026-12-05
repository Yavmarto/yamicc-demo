# Epic MVP-E04: Participant Lifecycle, Screening, Visit Checklists, 24h AE/SAE Escalation, Clinical Sign-Off, Granular Consent (`UI-013`), Data Quality Workbench (`UI-006`) & Dataset Lock

**Version:** MVP (MVP B + Thin A — Functional MVP & Single-Site Controlled Pilot)
**Traceability:** `FR-020`, `FR-021`, `FR-022`, `FR-023`, `FR-024`, `FR-025`, `FR-026`, `FR-027`, `FR-028`, `FR-033`, `FR-034`, `FR-038`, `FR-063`, `UI-002`, `UI-004`, `UI-006`, `UI-011`, `UI-013`, `WF-01`, `WF-02`, `WF-04`, `WF-07`, `WF-08`, `WF-09`, `deliverables/D5_users_workflows.md` §3, §5 (`P3`, `P5`, `P8`, `P9`, `P12`), §6.2–6.10

---

## US-MVP-030: Pseudonymised Participant Record & Complete Lifecycle State Machine (`FR-020`)

- **Version Target:** MVP
- **Role(s):** `R2` Study Coordinator, `R4` Research Nurse, `R3` Treating Clinician, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-020`, `UI-002`, `deliverables/D9_canonical_model_standards.md` §3.1 (`ResearchSubject`)
- **Priority:** P0

### User Story
> **As a** study coordinator (`R2`),
> **I want** every participant record (`ResearchSubject`) to be governed by an explicit, auditable lifecycle state machine (`candidate` → `screening` → `screen_failed` | `consented` → `enrolled` → `active_on_treatment` → `follow_up` → `completed` | `withdrawn`),
> **so that** downstream workflows (visit scheduling, AI extraction, eCRF entry, and data export) automatically respect the participant's current status (for example, locking a `withdrawn` participant against new data capture).

### Acceptance Criteria
1. **Given** a participant record in `UI-002`, **when** a coordinator or clinician transitions the participant's lifecycle status, **then** the system validates required preconditions (e.g., cannot transition to `enrolled` without an active `Consent` record (`FR-027`) and confirmed eligibility (`FR-021`)) and logs the transition in the hash-chained audit trail.
2. **Given** a participant transitions to `withdrawn`, **when** `UI-002` or `UI-005` is opened for that participant, **then** a read-only banner is displayed (`"Participant withdrawn — data is read-only"`), all new eCRF and AI review write actions are disabled, and data usage/export rules apply the withdrawal scope (`FR-027`).

---

## US-MVP-031: Screening, Eligibility Verification & Screen-Failure Documentation (`FR-021`, `WF-04`)

- **Version Target:** MVP
- **Role(s):** `R2` Study Coordinator, `R3` Treating Clinician, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-013`, `FR-021`, `UI-011` (Screening List), `UI-002`, `WF-04` (`D5` §6.5)
- **Priority:** P0

### User Story
> **As a** study coordinator (`R2`) and treating clinician (`R3`),
> **I want** to evaluate a candidate patient against the study's inclusion/exclusion criteria (`Met` / `Unmet` / `Unknown`, each linked to its source evidence), record the clinician's eligibility confirmation (`R3`), or log a structured screen-failure reason when a patient is not enrolled,
> **so that** screening decisions are explainable, missing pre-screening data (`Unknown`) is never silently treated as `Unmet`, and screen-failure reasons are retained for trial recruitment learning (`WF-04`).

### Acceptance Criteria
1. **Given** a candidate participant in `screening` state (`UI-011` / `UI-002`), **when** `R2` and `R3` review the inclusion/exclusion checklist, **then** each criterion displays `Met`, `Unmet`, or `Unknown` (visually distinct) along with the supporting clinical evidence or lab/pathology value.
2. **Given** all inclusion criteria are `Met` and exclusion criteria are `Unmet` (or a protocol-permitted clinical exception is documented with a mandatory reason by `R3`), **when** `R3` signs off eligibility, **then** the participant is eligible to proceed to consent/enrollment (`WF-04` step 3).
3. **Given** a candidate who fails screening or declines participation, **when** `R2` records a screen failure, **then** a structured reason code (`unmet_inclusion`, `exclusion_present`, `patient_declined`, `competing_trial`, `clinical_deterioration`, `other`) is captured in the screening log without storing identifiable data for non-enrolled patients.

---

## US-MVP-032: Visit Workflows: Protocol Windows, Checklists & Outstanding Assessments (`FR-022`, `FR-023`)

- **Version Target:** MVP
- **Role(s):** `R4` Research Nurse, `R2` Study Coordinator
- **Requirement / Screen / Workflow Refs:** `FR-014`, `FR-022`, `FR-023`, `UI-002`, `UI-004`, `WF-01`, `deliverables/D5_users_workflows.md` §3.2 (`R4`), §5.1 (`P5` missed visits/assessments)
- **Priority:** P1 (Top-5 pain point `P5`)

### User Story
> **As a** research nurse (`R4`) or study coordinator (`R2`),
> **I want** each scheduled visit on the participant timeline (`UI-002`) to display its target date, allowed protocol visit window (`±N days`), required procedure/sample/eCRF checklist, and an explicit outstanding-items tracker that flags out-of-window or missing assessments before the visit is closed,
> **so that** protocol deviations from missed assessments (`P5`) are prevented during the visit rather than discovered months later by a monitor.

### Acceptance Criteria
1. **Given** an enrolled participant on `UI-002`, **when** their visit schedule is generated from the study protocol (`FR-014`), **then** each visit displays its target date, earliest/latest window dates, required assessments (vitals, labs, MRI/RANO, biospecimen collection, eCRF modules), and completion percentage.
2. **Given** a visit in progress, **when** the nurse (`R4`) opens the visit checklist, **then** completed items, pending AI-extracted items awaiting verification, and missing required items are clearly separated; if a visit occurs outside its protocol window or an assessment is skipped, the nurse is prompted to record a structured protocol-deviation / missed-assessment reason code.

---

## US-MVP-033: Longitudinal Treatment Exposure & Clinical Outcome Documentation (`FR-024`, `FR-072`)

- **Version Target:** MVP
- **Role(s):** `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-024`, `FR-072`, `UI-002`, `UI-004`, `deliverables/D9_canonical_model_standards.md` §3.1 (`MedicationAdministration`, `Procedure`, `Observation`)
- **Priority:** P1

### User Story
> **As a** treating clinician (`R3`) or research nurse (`R4`),
> **I want** to capture and verify longitudinal treatment exposures (surgical resection extent, radiotherapy dose/fractions, systemic therapy cycles, dose modifications, interruptions, and discontinuation reasons as FHIR `Procedure` and `MedicationAdministration`) alongside disease response outcomes (RANO / RECIST response, progression dates, survival status),
> **so that** the participant's complete treatment trajectory and clinical response are linked on one timeline (`UI-002`).

### Acceptance Criteria
1. **Given** a participant's treatment and outcome forms (`UI-004`) and timeline (`UI-002`), **when** surgical, radiotherapy, or systemic drug exposures (`MedicationAdministration`) are verified from EHR records or entered manually, **then** each exposure records drug/procedure code (`ATC`/`RxNorm`/`SNOMED CT`), dose, unit, route, cycle number, start/end dates, and any dose-reduction or discontinuation reason.
2. **Given** disease status and outcome assessments (e.g., RANO criteria: `Complete Response`, `Partial Response`, `Stable Disease`, `Progressive Disease`, progression date, KPS score), **when** verified, **then** they render directly on the `UI-002` longitudinal timeline aligned with the treatment regimen Gantt chart.

---

## US-MVP-034: Adverse Event (AE) & Serious Adverse Event (SAE) Capture with 24-Hour Escalation Clock (`FR-025`, `WF-08`)

- **Version Target:** MVP
- **Role(s):** `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-025`, `UI-002`, `UI-004`, `UI-006`, `WF-08` (`D5` §6.9, citing EU CTR 536/2014 [S2, S3] and CCMO [S21])
- **Priority:** P1 (Safety-critical workflow `WF-08`)

### User Story
> **As a** treating clinician (`R3`), research nurse (`R4`), or principal investigator (`R1`),
> **I want** to capture Adverse Events (CTCAE term, grade 1–5, onset/resolution dates, action taken with study treatment) directly from the participant workspace (`UI-002`/`UI-004`), have the clinician (`R3`/`R1`) record seriousness and causality assessment, and—whenever seriousness is marked `Serious (SAE)`—immediately start a visible **24-hour investigator-to-sponsor reporting clock** with high-priority escalation notifications and SUSAR 7-day / 15-day tracking support,
> **so that** patient safety events are reported within statutory EU CTR 536/2014 clocks (`WF-08`) without requiring a separate disconnected safety silo.

### Acceptance Criteria
1. **Given** `UI-002` or a visit flow in `UI-004`, **when** `R3` or `R4` logs an Adverse Event (`FR-025`), **then** the form captures event term (MedDRA / CTCAE coded), CTCAE grade, start/end dates, outcome, treatment action taken, seriousness criteria (death, life-threatening, inpatient hospitalization, persistent disability, congenital anomaly, medically important event), and investigator causality assessment (`R3`/`R1`).
2. **Given** any seriousness criterion is checked (`is_sae = true`), **when** the record is saved, **then**:
   - The system immediately starts a countdown clock for the **24-hour investigator-to-sponsor SAE reporting deadline** (`EU CTR 536/2014` [S3], `D5` §6.9).
   - High-priority alerts and notifications (`FR-004`) are dispatched to the PI (`R1`), treating clinician (`R3`), and sponsor/safety contact.
   - If the event is assessed as a Suspected Unexpected Serious Adverse Reaction (SUSAR), the system tracks the **7-day** (fatal/life-threatening) or **15-day** (other SUSAR) regulatory clock ([S2, S21]).
3. **Given** an SAE record, **when** created, updated, or signed off by `R3`/`R1`, **then** every change and escalation notification is recorded in the hash-chained audit trail (`FR-038`).

---

## US-MVP-035: Clinical Review & Part 11 / Annex 11 Electronic Sign-Off (`FR-026`)

- **Version Target:** MVP
- **Role(s):** `R1` Principal Investigator, `R3` Treating Clinician
- **Requirement / Screen / Workflow Refs:** `FR-026`, `FR-038`, `NFR-01` (ICH E6(R3), EU GMP Annex 11, 21 CFR Part 11), `UI-002`, `UI-006`, `WF-01` step 8, `WF-06`, `deliverables/D5_users_workflows.md` §3.2 (`R3`), §3.5 (`C-D5-3`)
- **Priority:** P1

### User Story
> **As a** principal investigator (`R1`) or delegated treating clinician (`R3`),
> **I want** a focused clinical sign-off queue where I can review completed visit eCRFs, eligibility determinations, and SAE reports and apply an electronic signature (requiring re-authentication/credential confirmation and recording printed name, date/time, and signature meaning such as `"Investigator clinical review and approval"`),
> **so that** my clinical accountability under ICH E6(R3) and EU GMP Annex 11 is cryptographically bound to the verified dataset and any post-signature edit automatically invalidates the signature and requires re-signing.

### Acceptance Criteria
1. **Given** a completed visit eCRF or case book ready for investigator sign-off (`WF-01` step 8), **when** `R1` or authorized `R3` clicks `Sign off`, **then** the system prompts for re-authentication (password/MFA step-up) and explicit signature meaning (`"I have reviewed the clinical data and confirm it is accurate and complete"`).
2. **Given** the signature succeeds, **when** persisted, **then** the record stores the signer's full name, user ID, role, UTC timestamp, signature meaning, and the cryptographic hash of all signed eCRF values, and appends an `ecrf.signed` event to the hash-chained audit trail.
3. **Given** a signed visit eCRF, **when** any underlying field is subsequently modified (e.g., via a query resolution in `WF-02`), **then** the signature status automatically transitions to `Signature invalidated by change — re-signature required` while preserving the historical signature record in the audit trail.

---

## US-MVP-036: Consent Management (`UI-013`): Granular, Purpose-Bound & Revocable Consent Driving Data Usage (`FR-027`, `FR-063`, `WF-07`)

- **Version Target:** MVP (Consent status, purpose matrix & revocation enforcement; patient-facing e-signature portal in Phase 2+)
- **Role(s):** `R2` Study Coordinator, `R3` Treating Clinician, `R10` Admin / Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-027`, `FR-063`, `UI-013` (Consent Management), `UI-002`, `WF-07` (`D5` §6.8, `C-D5-7`), `deliverables/D9_canonical_model_standards.md` §3.1 (`Consent`)
- **Priority:** P1

### User Story
> **As a** study coordinator (`R2`) or compliance officer (`R10`),
> **I want** a **Consent Management** workspace (`UI-013`) backed by FHIR `Consent` resources and the policy engine (`OpenFGA`/`Cerbos`) that tracks each participant's signed informed consent version, date, and granular opt-in/opt-out provisions (e.g., `primary_trial`, `central_data_pooling`, `residual_tissue_biobank`, `genomic_sequencing`, `secondary_research_reuse`), automatically triggers re-consent tasks on protocol amendments, and enforces consent revocation immediately at query, sync, and export time,
> **so that** no participant data is ever synced centrally, exported, or used for a purpose the participant has not consented to or has withdrawn from (`FR-027`, `FR-063`).

### Acceptance Criteria
1. **Given** `UI-013` (Consent Management), **when** `R2` or `R3` records a participant's written/dated/signed informed consent (`WF-07`), **then** the system stores a FHIR `Consent` resource linking the participant to the specific approved ICF version, sign date, witness/investigator, and boolean provisions for each granular purpose (`primary_trial`, `central_pooling`, `genomics`, `biobank`, `secondary_use`, `contact_for_future_studies`).
2. **Given** a protocol amendment that introduces a new ICF version requiring re-consent (`FR-018`, `WF-07` step 4), **when** the amendment becomes effective, **then** the system automatically creates a `Re-consent required` task (`FR-003`) for all active participants on the prior ICF version.
3. **Given** a participant revokes consent (partially for a specific optional purpose like `secondary_use`, or full study withdrawal), **when** the revocation is recorded in `UI-013`, **then**:
   - The policy engine (`FR-063`) immediately blocks any future sync (`T4`), cohort query, or dataset export (`T7`) for the revoked purpose(s).
   - Downstream systems/nodes receive a revocation propagation event (`consent.revoked`) logged in the audit chain.

---

## US-MVP-037: Data Quality Workbench (`UI-006`): Root-Cause Query Grouping, Evidence-Linked Queries & Remote SDV (`FR-028`, `FR-033`, `WF-02`)

- **Version Target:** MVP (full workbench expanding V3's query/SDV slice)
- **Role(s):** `R5` Clinical Data Manager, `R2` Study Coordinator, `R3` Treating Clinician, `R11` Monitor / Auditor
- **Requirement / Screen / Workflow Refs:** `FR-028`, `FR-033`, `FR-057`, `UI-006` (Data Quality Workbench), `WF-02` (`D5` §3.2 `R5`, §5.1 `P3`/`P12`, §6.3)
- **Priority:** P1 (Top-5 pain point `P3`)

### User Story
> **As a** clinical data manager (`R5`) or monitor (`R11`),
> **I want** a dedicated **Data Quality Workbench** (`UI-006`) that groups validation failures, source-vs-eCRF conflicts, missing data, and monitor SDV findings by root cause, site, participant, and age; attaches the highlighted source document span directly to every discrepancy; and supports full query lifecycle states (`candidate` → `open` → `answered_by_site` → `closed` | `reopened`) plus batch resolution,
> **so that** we avoid the industry's low-yield query churn (`42%` query efficacy in `D5` [S8]) by allowing data managers and monitors to verify or resolve discrepancies directly against source evidence (`WF-02`).

### Acceptance Criteria
1. **Given** `UI-006` (Data Quality Workbench), **when** `R5` or `R11` opens the queue, **then** discrepancies can be grouped and filtered by `Site`, `Participant`, `Field / Rule` (root-cause view), `Origin` (`validation_rule`, `ai_quality_check` `FR-057`, `monitor_sdv`, `manual`), `Status` (`open`, `answered`, `closed`), and `Age (days)`.
2. **Given** a discrepancy on an AI-extracted or EHR-linked field, **when** opened in `UI-006`, **then** the workbench displays the side-by-side source document evidence span, validation rule, eCRF value, and full audit history so `R5` or `R11` can perform remote Source Data Verification (`FR-028`) without issuing an unnecessary query if the source evidence already answers the question (`D5` §3.2 `R5`).
3. **Given** `R5` or `R11` issues a query to the site (`WF-02` step 3), **when** the site coordinator (`R2`) or clinician (`R3`) responds, **then** they can either update the eCRF value (with mandatory reason and source link) or provide a structured explanation (`value_confirmed_correct`, `source_unavailable`, `protocol_deviation_documented`), transitioning the query to `answered` for `R5` verification and closure.
4. **Given** query metrics in `UI-006`, **when** displayed, **then** the workbench tracks query yield (% of queries resulting in a data change), median cycle time (open to close), and re-query rate (`D5` §6.3).

---

## US-MVP-038: Record, Form, Visit & Study Dataset Locking with Pre-Lock Checklist (`FR-034`, `WF-09`)

- **Version Target:** MVP
- **Role(s):** `R5` Clinical Data Manager, `R1` Principal Investigator, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-034`, `FR-038`, `UI-006`, `WF-09` (`D5` §6.10)
- **Priority:** P1

### User Story
> **As a** clinical data manager (`R5`),
> **I want** granular locking controls (at the individual eCRF form, visit, participant, site, and study dataset levels) gated by an automated pre-lock checklist (verifying zero open queries, zero unreviewed required AI proposals, required SDV coverage met, and investigator electronic sign-off complete), and requiring a privileged, reason-logged unlock action for any post-lock change,
> **so that** interim and final database locks (`WF-09`) are clean, reproducible, and protected against silent post-lock modifications.

### Acceptance Criteria
1. **Given** `UI-006`, **when** `R5` initiates a form, participant, or study lock (`FR-034`), **then** the system runs the automated pre-lock checklist (`WF-09` step 1) and flags any blocking open queries, missing required fields, pending AI proposals on required fields, incomplete required SDV, or missing PI signatures (`FR-026`).
2. **Given** a record, form, or dataset is transitioned to `Locked`, **when** any user attempts to modify an eCRF value or submit a new AI review decision within the locked scope, **then** the backend rejects the write with `409 Conflict` (`"Record is locked"`), and an immutable dataset snapshot hash is recorded in the audit trail.
3. **Given** a locked record that must be corrected due to a late safety finding or audit discovery, **when** an authorized lead data manager (`R5`) and PI (`R1`) execute `Unlock`, **then** a mandatory structured reason is required, an `ecrf.unlocked` event is appended to the hash chain, and re-locking requires a fresh PI sign-off and generates a new dataset version (`WF-09` step 2).
