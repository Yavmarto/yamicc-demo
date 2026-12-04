# D6 — Full Requirements Matrix

**Task:** T10 ([CEL-1737](/CEL/issues/CEL-1737)) — Full requirements matrix from 04
**Owners in the spec:** Product · **Accountable agent:** PM
**Output:** D6 · **Prepared:** 21 November 2026 · **Revision:** v3 (T21 PASS)
**Review route:** T21 ([CEL-1749](/CEL/issues/CEL-1749)); [CEL-1812](/CEL/issues/CEL-1812) PASS WITH FIXES, [CEL-1813](/CEL/issues/CEL-1813) PASS
**Status:** QA PASS; final. Priorities follow `04` and stay provisional until MVP selection in D13 ([T17](/CEL/issues/CEL-1746)).

**Inputs:** `04_REQUIREMENTS_SPEC.md` (canonical IDs), `05_UX_UI_SPEC.md` (screens), `08_STRATEGY_MVP_ROADMAP.md` §2/§7, `09_AGENT_ORG_AND_TASKS.md` §5, `02_YAMICC_INTEL.md`, `deliverables/D4_capability_gap.md` (v2, QA PASS on [CEL-1792](/CEL/issues/CEL-1792)), `deliverables/D5_users_workflows.md` (T08), `deliverables/d3_competitive_landscape.md` (T04), `deliverables/D3_s2_open_source_assessments.md` (T05).
**Evidence access date:** 2026-11-21 for every source. D6 adds no new web research; it extends `04` and inherits the evidence state of D2–D5.

---

## 0. How to read this matrix

`04` fixes the requirement IDs and the short requirement text. D6 keeps both unchanged and adds the columns `04` asks for:

**ID · Requirement (description) · User role(s) · Priority · Dependencies · Acceptance criteria · Existing alternatives · Decision**

Two extra columns are added for hand-off: **WF / UI** (workflow and screen anchors from D5 and `05`) and **Decision** (Build / Integrate / Reuse / Defer).

**Priority scheme (from `04`):** `P0` essential for the selected MVP · `P1` needed for production · `P2` advanced/future · `P0*` = P0 only when an AI workflow is in the MVP (the hard rule in `04` §2.6).

**Decision vocabulary (from `04` §2):**

| Decision | Meaning in this document |
|---|---|
| **Build** | We own the code. Allowed only where D4 finds a contested/open software gap (G1–G6) or a cross-cutting core such as audit and provenance. |
| **Integrate** | Use an existing product or service through its API or deployment model; we own only the adapter and configuration. |
| **Reuse** | Adopt a maintained open-source component or standard without forking it. |
| **Defer** | Out of the selected MVP; keep the ID and data-model hooks, decide again at a later gate. |

**Evidence labels:** `[VERIFIED]` public source supports the claim · `[CLAIMED-VENDOR]` vendor claim, not independently tested · `[INFERRED]` reasoning, not fact · `[GK]` general domain knowledge · `[DESIGN HYPOTHESIS]` Product judgement, not evidence.

**Important:** `04` says priorities are preliminary and must be re-prioritised after MVP selection. D6 preserves the `04` priorities. Where D6 proposes a change, it is marked `[DESIGN HYPOTHESIS]` in §4 and is not applied to the row.

---

## 1. Decision summary

The matrix does not produce a new architecture. It makes the D4 build surface explicit at requirement level:

- **Build** is reserved for the evidence-linked capture path, the EDC adapter/provenance layer, the hospital node, the Dutch connector and mapping review, the access/consent policy layer, audit, and the AI evaluation and traceability core. These map to D4 gaps G1–G6.
- **Integrate** covers the EDC, protocol AI, FHIR server, identity provider, workflow engine, dashboards and the OMOP stack. Rebuilding these contradicts `08` §5 and D4 §5.
- **Reuse** covers standards and maintained components: FHIR/mCODE, OMOP, CDISC, SNOMED/LOINC/ICD-O-3/NCIt/HGVS, Keycloak, Temporal, Superset, HAPI/Medplum, Usagi, vantage6, OHDSI, CIViC, OHIF, XNAT.
- **Defer** covers diagnostics, trial matching, molecular tumour board, imaging, multi-omics analysis, patient portal and federated analysis. These carry MDR or Phase-2/3 scope.

### 1.1 Decision distribution

| Primary decision | FR rows | NFR rows |
|---|---|---|
| Build | 36 | 7 |
| Integrate | 12 | 0 |
| Reuse | 11 | 4 |
| Defer | 17 | 1 |
| **Total** | **76** | **12** |

The 36 Build-primary FR rows are not 36 products. Most collapse into six workstreams: **G1 extraction and review**, **G2 EDC write-back**, **G3 hospital node**, **G4 validation evidence**, **G5 Dutch connectors**, **G6 consent-aware access**. The remaining Build rows are thin orchestration, worklist or configuration layers; each names the D4 capability (C01, C11 or C13) or core (G2–G4) it hangs on in the Decision column. Two NFR rows are process/test work (NFR-08 usability test, NFR-10 scalability test); they are counted under Build because they require our own evidence, not a purchased product.

---

## 2. Functional requirements matrix

### 2.1 Unified workspace

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-001** | Authentication: institutional SSO, MFA, role- and attribute-based access | R1–R13 | P0 | — | All · UI-012 | Given an institutional identity, when a user signs in through SSO with MFA, then access is granted only to data allowed by role and attributes, and every session and permission change is audit-logged. | Keycloak (Apache-2.0); hospital IdP; Castor/OpenClinica native IAM [VERIFIED: D3 §2, D3 §1] | **Reuse** Keycloak; **Integrate** hospital SSO; **Build** only the role/attribute policy layer |
| **FR-002** | Study dashboard: active studies, enrollment, sites, open work, milestones | R1, R2, R5, R12 | P0 | FR-001, FR-010, FR-020 | WF-06 · UI-001 | Given a user with study access, when the dashboard opens, then it shows active studies, enrolment, sites, open work, milestones and exceptions scoped to permission, with a freshness timestamp; no unauthorised site data is shown. | Superset (Apache-2.0), Metabase; Castor/Medidata dashboards [VERIFIED: D3 §2, D3 §1] | **Build (thin)** on Superset; **Reuse** charts |
| **FR-003** | Task management: create, assign, track, complete | R1–R5, R7 | P0 | FR-001 | WF-01, WF-02, WF-07, WF-08 · UI-002/UI-006 | Given an event or rule, when a task is created, then it has an owner, due date, study/site scope and an audit trail; completion is recorded and visible to the requester. | Temporal (MIT) + task table; Castor tasks; Florence [VERIFIED: D3 §2, D3 §1] | **Build (thin)** task model on the reused workflow engine (D4 C01 contested: thin orchestration) [DESIGN HYPOTHESIS] |
| **FR-004** | Notifications for changes, missing data, reviews, deadlines | R1–R5, R7, R10 | P1 | FR-003 | UI-002/UI-006 | Given a change, missing datum, review or deadline, when the trigger fires, then the named role receives one de-duplicated notification with a deep link, and preferences are honoured. | Temporal + email/SMS gateway; Superset alerts; native EDC notifications [VERIFIED: D3 §2] | **Build (thin)** preference/dedupe layer on the reused workflow engine (D4 C01 contested: thin orchestration); delivery provider is integrated |
| **FR-005** | Multi-institution navigation without exposing unauthorized data | R1, R2, R5, R10, R12 | P1 | FR-001 | UI-001/UI-002 | Given a user with access to several institutions, when they switch institution, then only that institution's studies and participants are listed and no cross-institution identifier leaks. | Castor/OpenClinica multi-site; Keycloak organizations [VERIFIED: D3 §1, D3 §2] | **Build (thin)** policy layer on the reused IdP (D4 C01/C11 contested: thin orchestration and governance) |
| **FR-006** | Event-driven workflow orchestration with explicit states across connected systems | R2, R4, R5, R6 | P0 | FR-001, FR-003 | WF-01–WF-03 · UI-002/UI-007 | Given a state change in a connected system, when an event is received, then the workflow advances to the next explicit state, is idempotent on retry, and a failed transition raises a visible, retryable task. | Temporal (MIT); Apache NiFi; Camunda 7 (Apache-2.0) [VERIFIED: D3 §2] | **Reuse** Temporal; add domain states as configuration |

### 2.2 Study and protocol design

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-010** | Study configuration: sites, roles, arms, cohorts, parameters | R1, R7, R10 | P0 | FR-001 | UI-003 | Given an approved study definition, when an admin saves sites, roles, arms, cohorts and parameters, then the version is recorded with effective dates and no change applies retroactively without an explicit amendment. | OpenStudyBuilder (GPL-3.0); Castor study build; LogiqSuite config [VERIFIED: D3 §2, D3 §1] | **Integrate** the study builder; add the Dutch rare-cancer config layer as configuration [DESIGN HYPOTHESIS] |
| **FR-011** | Protocol document management: upload, version, review, approve | R1, R7, R10 | P1 | FR-010 | UI-003 | Given a protocol upload, when a reviewer approves a version, then the approved version and its effective date are immutable and linked to the studies it governs. | Cori Clinical; OpenStudyBuilder; EDC eTMF; Veeva Vault [CLAIMED-VENDOR: Cori; VERIFIED: others] | **Integrate** EDC/eTMF; **Defer** any custom document system |
| **FR-012** | AI extraction of structured elements from protocol documents | R1, R7 | P1 | FR-011, FR-058, FR-059 | UI-003/UI-005 | Given an approved protocol, when extraction runs, then every structured element is proposed with a source span and confidence, a human accepts or corrects it, and no element becomes study configuration unverified. | Cori Clinical [CLAIMED-VENDOR: D3 §3.4]; Castor Catalyst for documents, not study config [CLAIMED-VENDOR: D4 S1/S2] | **Defer** (Cori is the integrate candidate if it enters scope) |
| **FR-013** | Machine-readable inclusion/exclusion criteria, usable for automated pre-screening | R2, R3, R7 | P1 | FR-010, FR-043 | WF-04 · UI-011 | Given a protocol with inclusion/exclusion criteria, when a candidate is screened, then each criterion shows met/unmet/unknown with its source, and no automatic decision is made. | OpenStudyBuilder; Castor; OHDSI Atlas for OMOP cohorts [VERIFIED: D3 §2] | **Build (thin)** eligibility layer; a rare-cancer differentiator |
| **FR-014** | Visit schedule designer: visits, windows, assessments, required data | R2, R7 | P1 | FR-010, FR-016 | UI-003 | Given a study, when a designer defines visits, windows and required assessments, then the schedule is versioned and drives visit tasks and completeness checks. | OpenStudyBuilder; Castor; REDCap [VERIFIED: D3 §2, D3 §1] | **Integrate** the EDC visit scheduler |
| **FR-015** | eCRF generation/configuration from study requirements | R5, R7 | P1 | FR-014, FR-016, FR-030, FR-032 | UI-003/UI-004 | Given a visit schedule and CRF modules, when a form is generated, then required fields, validation and version are reproducible from the study definition. | Castor; LogiqSuite; REDCap; SurveyJS (MIT) [VERIFIED: D3 §1, D3 §2] | **Integrate** EDC form engine; **Build** a thin renderer only (see X7) |
| **FR-016** | Library of reusable, versioned CRF modules / data elements mapped to standards (CDASH, mCODE, OMOP) | R5, R7 | P1 | FR-030, FR-043 | UI-003 | Given a reusable module, when it is reused, then its standard mappings and version are recorded and changes do not silently alter prior studies. | OpenStudyBuilder; CDASH/mCODE libraries; EDC libraries [VERIFIED: D3 §2] | **Reuse** standards; **Build (thin)** library metadata |
| **FR-017** | Basket, umbrella and platform designs (multiple cohorts, arms added mid-trial) | R1, R7 | P1 | FR-010, FR-014 | UI-003 | Given a platform design, when a new cohort or arm is added mid-trial, then existing participants keep their version and the new cohort has its own schedule and analysis rules. | Castor/OpenClinica (limited); no dedicated rare-cancer product [INFERRED: D3 §1] | **Build (thin)** configuration; **Integrate** EDC |
| **FR-018** | Protocol amendment management: approvals, effective dates, migration impact | R1, R7, R10 | P1 | FR-010, FR-011, FR-032 | UI-003 | Given an approved amendment, when it takes effect, then affected participants and forms are listed with a migration impact, and data use without re-consent is blocked. | Castor amendments; OpenStudyBuilder; Veeva [VERIFIED: D3 §1, D3 §2] | **Integrate** EDC versioning; **Build** impact report |
| **FR-019** | AI-assisted protocol drafting and review (competes with Cori Clinical) | R7 | P2 | FR-011, FR-058 | UI-003 | Given a draft protocol, when AI proposes text, then every suggestion is labelled and cited, a human accepts it, and the approved text remains the source of truth. | Cori Clinical [CLAIMED-VENDOR: D3 §3.4] | **Defer** (Cori is the partner option if it enters scope) |

### 2.3 Participant and case management

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-020** | Pseudonymized participant records and lifecycle states | R2, R3, R5 | P0 | FR-001, FR-010, FR-040/FR-041 | UI-002 | Given a source patient, when a participant is created, then only a pseudonymous ID is used in research views, the re-identification key is access-controlled, and every re-identification is audited. | Castor; OpenClinica; hospital pseudonymisation service [VERIFIED: D3 §1] | **Build** the core participant model; **Integrate** hospital pseudonymisation |
| **FR-021** | Screening, enrollment, screen-failure documentation | R2, R3 | P0 | FR-013, FR-020 | WF-04 · UI-011 | Given a candidate, when screening completes, then the decision, evidence, date and screen-failure reason are recorded and the participant moves to the correct lifecycle state. | Castor; OpenClinica; Florence [VERIFIED: D3 §1] | **Build (thin)** on the participant model |
| **FR-022** | Participant timeline: visits, treatments, assessments, events | R1–R5 | P0 | FR-020, FR-014 | UI-002 | Given a participant, when the timeline opens, then visits, treatments, assessments and events are in one chronological view with source links and no duplicate entry. | Castor; LogiqSuite [VERIFIED: D3 §1] | **Build (thin)** the timeline view on EDC data (D4 C01 contested: participant timeline) [DESIGN HYPOTHESIS] |
| **FR-023** | Visit workflows: completion, outstanding assessments, windows | R2, R4 | P1 | FR-014, FR-022, FR-030 | WF-01 · UI-002/UI-004 | Given a due visit, when it opens, then outstanding assessments, window status and required forms are shown, and completion updates the timeline. | Castor; REDCap [VERIFIED: D3 §1, D3 §2] | **Build (thin)** the visit worklist on the integrated form engine (D4 C01 contested: visit workflow) |
| **FR-024** | Treatment exposure and outcome documentation | R3, R4 | P1 | FR-022, FR-030 | UI-002/UI-004 | Given a treatment or outcome, when it is recorded, then it is linked to the participant timeline and coded where a standard exists. | Castor; LogiqSuite; mCODE [VERIFIED: D3 §1] | **Integrate** EDC; **Reuse** mCODE |
| **FR-025** | Adverse event / SAE capture and escalation | R1, R3, R4, R5 | P1 | FR-022, FR-030, FR-038 | WF-08 · UI-002/UI-004 | Given an AE, when seriousness is assessed, then the reporting clock starts, the safety owner is notified, and the record is linked to the visit and audit trail; the platform never replaces the sponsor PV system. | Castor AE/eCOA; Medidata; sponsor PV systems [VERIFIED: D3 §1; PV [GK]] | **Build (thin)** capture; **Integrate** the sponsor PV system |
| **FR-026** | Clinical review and electronic sign-off | R1, R3, R5 | P1 | FR-001, FR-030, FR-038 | UI-002/UI-006 | Given values awaiting sign-off, when a clinician signs, then the meaning of the signature, identity, time and reviewed version are recorded and cannot be altered. | Castor e-signature; DocuSign/Adobe Sign (Part 11) [VERIFIED: D3 §1; e-signature [GK]] | **Integrate** EDC signature; **Build** the queue |
| **FR-027** | eConsent with granular, revocable consent that drives data usage | R2, R3, R10, R13 | P1 | FR-020, FR-001 | WF-07 · UI-013 | Given a consent version, when consent is recorded, then status per purpose and version is stored, withdrawal is honoured at query time, and no e-signature is required in MVP. | Castor eConsent; Florence; REDCap [VERIFIED: D3 §1] | **Build** the status layer on FHIR Consent; **Defer** the signature flow |
| **FR-028** | Data queries and monitoring incl. remote source data verification | R2, R3, R5, R11 | P1 | FR-030, FR-031, FR-038 | WF-02 · UI-006 | Given a validation or monitor finding, when a query is raised, then it carries evidence, an owner and a state; remote SDV is read-only and fully audited. | Castor queries/SDV; OpenClinica; Medidata [VERIFIED: D3 §1] | **Build (thin)**; **Integrate** EDC where present |

### 2.4 Electronic data capture

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-030** | Dynamic forms with configurable field types | R2, R3, R4, R5 | P0 | FR-010 | UI-004 | Given a form definition, when a user opens it, then configured field types render, conditional fields behave, and a partial save can be resumed without data loss. | Castor; REDCap; OpenClinica; SurveyJS/LHC-Forms/Form.io [VERIFIED: D3 §1, D3 §2] | **Integrate** EDC form engine; **Build** a thin renderer only (X7) |
| **FR-031** | Validation: required, ranges, conditional logic, cross-field | R2, R4, R5 | P0 | FR-030 | UI-004/UI-006 | Given a submitted value, when a required, range, conditional or cross-field rule fails, then the field is blocked or flagged with a plain-language reason and the rule version is recorded. | Castor/LogiqSuite edit checks; OpenClinica [VERIFIED: D3 §1] | **Reuse** EDC engine; **Build** the rule catalogue |
| **FR-032** | Form versioning, reproducible definitions | R5, R7 | P0 | FR-030 | UI-003/UI-004 | Given a form change, when it is published, then the prior version stays reproducible and existing records keep the version they were entered under. | Castor; OpenStudyBuilder; git-backed definitions [VERIFIED: D3 §1, D3 §2] | **Reuse** EDC versioning; **Build** version metadata |
| **FR-033** | Discrepancy queries raised and resolved | R2, R3, R5 | P1 | FR-031, FR-028 | WF-02 · UI-006 | Given a discrepancy, when it is resolved, then the answer, evidence and re-query reason are recorded and cycle time is measurable. | Castor; OpenClinica [VERIFIED: D3 §1] | **Build (thin)**; **Integrate** EDC queries |
| **FR-034** | Record, form and dataset locking | R5, R10 | P1 | FR-030, FR-032, FR-038 | WF-09 · UI-006 | Given a dataset, when it is locked, then the snapshot is immutable, and any unlock requires a reason and leaves an audit record. | Castor; Medidata; OpenClinica [VERIFIED: D3 §1] | **Integrate** EDC lock; **Build** snapshot metadata |
| **FR-035** | Export with documented schemas and provenance; CDISC ODM/SDTM | R5, R8, R10 | P0 | FR-030, FR-032, FR-038 | WF-09 · UI-009 | Given a locked dataset, when an export is generated, then CDISC ODM/SDTM output carries documented schemas, a checksum and provenance, and the same definitions reproduce it. | Castor/OpenClinica ODM; CDISC tooling [VERIFIED: D3 §1, D3 §2] | **Integrate** the EDC export; add a thin adapter with checksum and provenance [DESIGN HYPOTHESIS]; reuse CDISC schemas |
| **FR-036** | Integrate external EDCs (Castor, REDCap, OpenClinica, LogiqSuite) instead of forcing replacement | R5, R6, R7 | P0 | FR-001, FR-030, FR-035 | UI-007/UI-008 | Given an installed EDC with an API, when configured, then data can be read and written with provenance, and no site is forced to replace its EDC. | Castor REST; LogiqSuite REST; REDCap API; OpenClinica ODM/REST APIs [VERIFIED: D3 §1]; authenticated write scopes [CLAIMED-VENDOR/INFERRED] | **Integrate** as the core strategy; **Build** the adapter layer |
| **FR-037** | Manual entry fallback | R2, R4 | P0 | FR-030, FR-031 | UI-004 | Given no usable source, when a user enters a value manually, then the value is marked manual, validated and audited, and the missing source is explicit. | Castor/REDCap forms [VERIFIED: D3 §1, D3 §2] | **Reuse** the EDC form engine; add the manual-entry state in the adapter |
| **FR-038** | Audit trail on every data point (who, what, when, why, source) | R1–R5, R10, R11 | P0 | FR-001, FR-020 | All screens | Given any create, update or delete, when the action completes, then who, what, when, why and source are recorded so that any later edit to a past audit entry is detected, and the trail can be exported and verified. | Castor audit [VERIFIED: D3 §1]; hash-chained audit in the demo backend (CEL-1774) [VERIFIED: internal demo]; OpenTelemetry [VERIFIED: D3 §2] | **Build** the core hash-chained audit; do not delegate it to the EDC alone |

### 2.5 Hospital interoperability

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-040** | HL7 FHIR R4 APIs incl. mCODE profiles; Bulk FHIR | R5, R6 | P0 | FR-001, FR-006 | WF-03 · UI-007 | Given a conformant FHIR R4 endpoint, when connected, then mCODE resources are read and Bulk FHIR export works, and unsupported resources are reported, not silently dropped. | HAPI FHIR / Medplum (Apache-2.0); Epic FHIR [VERIFIED: D3 §2, D3 §1] | **Reuse** a FHIR server (HAPI/Medplum spike) |
| **FR-041** | Connector framework with adapters for Dutch EHRs (Epic, HiX/ChipSoft, others) plus CSV/HL7v2 | R6, R10 | P0 | FR-040, FR-043 | WF-03 · UI-007/UI-008 | Given a new hospital connector, when configured, then it passes a conformance suite without code changes in 5 working days or less (04 §4). | OpenClinica Unite, IgniteData Archer [CLAIMED-VENDOR: D3 §1]; Castor Catalyst [CLAIMED-VENDOR: D4 S1/S2]; Mirth/NextGen Connect [GK] | **Build** the Dutch connector framework (G5) |
| **FR-042** | Controlled data retrieval and synchronization | R5, R6 | P0 | FR-040, FR-041 | UI-007 | Given an authorised source, when sync runs, then only permitted data is retrieved, retries are idempotent, and failures are visible with a next action. | HAPI/Medplum; IgniteData [VERIFIED: D3 §2; CLAIMED-VENDOR: D3 §1] | **Build** on the connector; **Reuse** FHIR |
| **FR-043** | Terminology mapping to SNOMED CT, LOINC, ICD-10/ICD-O-3, RxNorm/ATC, HGNC | R5, R6 | P0 | FR-040 | UI-008 | Given a local code or term, when mapped, then the target standard and version are recorded, and unmapped terms are flagged. | OHDSI Usagi (Apache-2.0); terminology servers; Athena [VERIFIED: D3 §2] | **Reuse** Usagi/terminology service; **Build** the review UI |
| **FR-044** | Mapping review UI with human approval | R5, R6, R10 | P1 | FR-043 | WF-03 · UI-008 | Given suggested mappings, when a reviewer approves, then only approved, versioned mappings are used and each decision is audited. | OHDSI Usagi; OpenClinica mapping [VERIFIED: D3 §2, D3 §1] | **Build (thin)** review UI |
| **FR-045** | Integration monitoring: connector health, failures, retries | R5, R6 | P0 | FR-041, FR-042 | UI-007 | Given a connector, when health degrades or a record fails, then the monitor shows status, last sync, failure reason and retry, and alerts the owner. | OpenTelemetry [VERIFIED: D3 §2]; Grafana [GK]; hospital integration engines [GK] | **Build** on OpenTelemetry/Grafana (D4 G3: hospital-side monitoring) |
| **FR-046** | Source provenance for every imported value (FHIR Provenance) | R5, R6, R10, R11 | P0 | FR-040, FR-042, FR-038 | UI-002/UI-006 | Given an imported value, when it is displayed or exported, then its source record and retrieval time are available and cannot be edited away. | FHIR Provenance (HAPI); EDC audit [VERIFIED: D3 §2, D3 §1] | **Build** the core; **Reuse** the FHIR Provenance resource |
| **FR-047** | Hospital-controlled / on-prem deployment option | R6, R10 | P1 | FR-040, NFR-07 | Deployment | Given a hospital that requires local processing, when the node is deployed, then identifiable data stays inside the hospital boundary and only approved outputs leave, with evidence in the deployment record. | Docker/Kubernetes; vantage6 node model; Castor EU cloud [VERIFIED: D3 §2, D3 §1] | **Build** the hospital node (G3) |
| **FR-048** | Automated de-identification/pseudonymization: structured data, free text, DICOM headers | R6, R10 | P1 | FR-020, FR-040 | UI-007 | Given structured data, free text and DICOM, when de-identification runs, then configured identifiers are removed or pseudonymised, a de-identification report lists the detected identifiers, the transforms and any residual direct identifiers, and the method version is recorded. | Hospital pseudonymisation [INFERRED: D3 §2]; Presidio/Philter [GK]; DICOM de-id tools [GK] | **Integrate** hospital de-identification tools; add residual-risk checks in the adapter; DICOM stays deferred |

### 2.6 AI-assisted automation

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-050** | Extract candidate structured data from authorized documents (pathology, notes, radiology, letters), Dutch + English | R3, R4, R5 | P1 | FR-040, FR-041, FR-043 | WF-01 · UI-005 | Given an authorised Dutch or English document, when extraction runs, then candidate values are produced per field with a source span, and the run does not modify the source or the eCRF. | Castor Catalyst [CLAIMED-VENDOR: D4 S1/S2]; IgniteData Archer Intelligence [CLAIMED-VENDOR: D3 §1]; local LLM in the demo [VERIFIED: CEL-1777] | **Build** (G1, the core differentiator) |
| **FR-051** | Evidence-linked output: each value points to source span/record | R3, R4, R5, R10 | P0* | FR-050 | UI-005 | Given a proposed value, when a reviewer opens it, then the exact source span or record is highlighted and linked; no proposal without a span is shown as verifiable. | Castor Catalyst bounding boxes [CLAIMED-VENDOR: D4 S2] | **Build** the core |
| **FR-052** | Human verification before values become research data | R3, R4, R5 | P0* | FR-051, FR-038, FR-030 | WF-01 · UI-005 | Given a proposed value, when a reviewer accepts, corrects, rejects or defers, then the verdict, reason, actor and time are stored, and the value cannot enter locked data before that action. | Castor Catalyst human acceptance [CLAIMED-VENDOR: D4 S2] | **Build** the core |
| **FR-053** | Confidence/uncertainty display and abstention when evidence is insufficient | R3, R4, R5 | P0* | FR-050 | UI-005 | Given insufficient evidence, when extraction runs, then the system abstains and offers manual entry; when confidence is shown, then it is calibrated and explained per field, and the numeric pass threshold is recorded from Q-D6-07. | Castor Catalyst confidence [CLAIMED-VENDOR: D4 S2] | **Build** the core |
| **FR-054** | AI-assisted eCRF pre-population | R2, R4, R5 | P1 | FR-051, FR-052, FR-036 | WF-01 · UI-005/UI-004 | Given accepted proposals, when pre-population runs, then values are written only to the target eCRF with provenance and only after human acceptance. | Castor Catalyst; IgniteData Archer [CLAIMED-VENDOR: D3 §1] | **Build** on the adapters (G2) |
| **FR-055** | AI-assisted terminology/schema mapping | R5, R6 | P1 | FR-043, FR-050 | UI-008 | Given a local term, when AI suggests a standard concept, then the suggestion shows confidence and evidence, a human approves, and no unapproved mapping is used. | OHDSI Usagi; terminology servers [VERIFIED: D3 §2] | **Build (thin)** on the mapping UI |
| **FR-056** | AI-assisted protocol-to-study configuration | R7 | P2 | FR-012, FR-019, FR-010 | UI-003 | Given an approved protocol, when AI proposes study configuration, then every proposal is traceable and human-approved before it changes the study. | Cori Clinical [CLAIMED-VENDOR: D3 §3.4] | **Defer** |
| **FR-057** | AI data-quality review: inconsistencies, missing info | R2, R5 | P1 | FR-031, FR-050 | WF-02 · UI-006 | Given entered data, when AI flags an inconsistency, then the flag includes evidence and a reason code, and false positives can be suppressed with an audit. | EDC edit checks; no verified AI equivalent [INFERRED: D3 §1] | **Build (thin)** after core extraction |
| **FR-058** | AI traceability: model version, prompt/config ref, inputs, output, reviewer action, timestamps | R5, R10, R11 | P0 | FR-052, FR-038 | UI-005/UI-012 | Given an AI-supported decision, when it is audited, then model version, prompt/config reference, input snapshot, output, reviewer action and timestamps are retrievable. | MLflow model registry [GK]; hash-chained audit [VERIFIED: internal demo (CEL-1774)] | **Build** the core |
| **FR-059** | AI evaluation framework: accuracy, FP/FN, abstention, reviewer burden, per-field and per-site | R1, R5, R10 | P0 | FR-052, FR-058 | Eval harness | Given a labelled synthetic set, when evaluation runs, then accuracy, FP/FN, abstention and reviewer burden are reported per field and per site, and the run is reproducible. | MLflow [GK]; custom harness in the demo backend (CEL-1777) [VERIFIED: internal demo] | **Build** the core; without it there is no defensible claim |

### 2.7 Multicenter research

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-060** | Multi-tenant institutional separation with study-specific collaboration | R1, R10 | P1 | FR-001, FR-005 | UI-012 | Given several institutions, when a user acts in one tenant, then queries return only that tenant's data unless an explicit study collaboration grants access, and the grant is audited. | Castor/OpenClinica multi-site; Keycloak realms [VERIFIED: D3 §1, D3 §2] | **Build** the policy layer; **Reuse** IdP |
| **FR-061** | Federated analysis/transformation (vantage6, DataSHIELD or OHDSI network) | R8, R10 | P2 | FR-040, FR-065 | UI-009 | Given multiple nodes, when a federated query runs, then only approved aggregate results leave each node and the algorithm version is recorded. | vantage6 (Apache-2.0); DataSHIELD [VERIFIED: D3 §2] | **Defer** (reuse vantage6 in Phase 2) |
| **FR-062** | Hybrid: central pooling where consent and agreements allow | R8, R10 | P2 | FR-040, FR-065, FR-063 | UI-009 | Given consent and agreements, when data is pooled, then only permitted records are included and the basis is recorded per dataset. | OHDSI; MOLGENIS; Health-RI [VERIFIED: D3 §2] | **Defer** |
| **FR-063** | Purpose- and institution-specific data access governance, enforced at query time | R5, R8, R10 | P0 | FR-001, FR-027 | UI-012 | Given a data request, when a user queries, then purpose and institution limits are enforced at query time and the decision is logged. | OpenSAFELY governance; FHIR Consent; Keycloak [VERIFIED: D3 §2] | **Build (thin)** policy engine (G6) |
| **FR-064** | Cross-site data quality monitoring | R1, R5 | P1 | FR-031, FR-045, FR-060 | WF-06 · UI-001/UI-006 | Given multiple sites, when quality is reviewed, then completeness and query metrics are comparable per site with definitions visible. | OHDSI DataQualityDashboard; Superset [VERIFIED: D3 §2] | **Build (thin)** quality roll-up on reused dashboards (D4 G6/G3 enabler: cross-site quality) |
| **FR-065** | OMOP CDM mapping support | R6, R8 | P1 | FR-040, FR-043 | UI-008/UI-009 | Given source data, when mapped to OMOP CDM, then the mapping and version are recorded and the result passes a data-quality check. | OHDSI CDM/WhiteRabbit/Usagi [VERIFIED: D3 §2] | **Reuse** OHDSI |
| **FR-066** | Privacy-preserving cohort exploration (ATLAS-like) with disclosure control | R1, R8 | P2 | FR-065, FR-063 | UI-009 | Given an OMOP dataset, when a cohort is defined, then counts respect disclosure rules and the definition is exportable and reproducible. | OHDSI Atlas; i2b2 [VERIFIED: D3 §2] | **Defer** (reuse Atlas in Phase 2) |
| **FR-067** | Versioned, documented research dataset generation | R5, R8 | P1 | FR-034, FR-035, FR-065 | WF-09 · UI-009 | Given a locked study, when a research dataset is generated, then the version, definitions, checksum and provenance are documented and the dataset can be regenerated. | OHDSI; versioned ETL (NiFi/Airbyte) [VERIFIED: D3 §2] | **Build (thin)** the dataset package on reused ETL (D4 G2/G4: provenance and validation evidence) |
| **FR-068** | Secure analysis workspace or API export (Jupyter/RStudio) | R8, R10 | P2 | FR-063, FR-067 | UI-009 | Given an approved analysis, when it runs, then it executes in a controlled environment with no raw-data egress and the access is audited. | JupyterHub/RStudio Server [GK]; vantage6 [VERIFIED: D3 §2]; Health-RI SPEs [VERIFIED: D5 S17] | **Defer** (reuse JupyterHub/RStudio or Health-RI SPEs when in scope) |
| **FR-069** | Site onboarding and data-sharing agreement tracking | R1, R6, R10 | P1 | FR-060, FR-063 | UI-012 | Given a new site, when onboarding starts, then required agreements, access basis and configuration status are tracked to completion. | Castor site activation; OpenClinica Unite [CLAIMED-VENDOR: D3 §1] | **Build (thin)** onboarding checklist (D4 C11 contested: multi-site governance) |

### 2.8 Oncology and genomics (plug-in, not core)

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-070** | Tumor characteristics: diagnosis, histology, grade/stage, disease status | R3, R5, R9 | P1 | FR-020, FR-030, FR-043 | UI-010 | Given a diagnosis, when tumour data is recorded, then histology, grade/stage and disease status use standard codes with source and version. | mCODE; Castor; cBioPortal [VERIFIED: D3 §2, D3 §1] | **Reuse** mCODE; **Integrate** EDC |
| **FR-071** | Molecular profiling import: VCF/MAF, Hartwig outputs, panel reports | R6, R8, R9 | P2 | FR-020, FR-043 | UI-010 | Given a VCF/MAF or panel report, when imported, then variants are normalised, reference genome and pipeline version are recorded, and failures are explicit. | cBioPortal; Hartwig; VCF tools [VERIFIED: D3 §2, D3 §3] | **Defer** (Phase 2/3) |
| **FR-072** | Longitudinal treatment history | R3, R9 | P1 | FR-022, FR-024 | UI-002/UI-010 | Given a participant, when treatment history is viewed, then lines of therapy and outcomes are chronological and source-linked. | Castor; cBioPortal [VERIFIED: D3 §1, D3 §2] | **Build (thin)**; **Integrate** EDC |
| **FR-073** | Oncology terminologies: ICD-O-3, NCIt, SNOMED CT, LOINC, HGVS | R6, R8 | P1 | FR-043 | UI-008 | Given an oncology term, when mapped, then ICD-O-3, NCIt, SNOMED CT, LOINC and HGVS versions are recorded. | Terminology servers; cBioPortal OncoTree [VERIFIED: D3 §2] | **Reuse** the terminology service |
| **FR-074** | Variant-to-drug evidence (CIViC; OncoKB if licensed) with evidence levels | R8, R9 | P2 | FR-071, FR-073 | UI-010 | Given a variant, when evidence is shown, then each claim has a source, evidence level and date; no unlicensed database is used. | CIViC (open) [VERIFIED: D3 §2]; OncoKB (paid) [VERIFIED: D3 §2] | **Defer** (reuse CIViC when in scope) |
| **FR-075** | Molecular tumor board view with recorded decisions | R3, R9 | P2 | FR-070, FR-071, FR-074 | WF-05 · UI-010 | Given a profiled patient, when the board reviews, then clinical, genomic and treatment data are in one view and the recommendation is a recorded, signed decision, not an order. | cBioPortal; commercial MTB tools [INFERRED: D3 §2] | **Defer** (Phase 3) |
| **FR-076** | Patient-to-trial/cohort matching across hospitals, explainable evidence cards, no black-box scores | R2, R3, R9 | P2 | FR-013, FR-070, FR-071 | UI-011 | Given a patient, when matching runs, then each match shows criterion evidence and met/unmet/unknown; no black-box score decides eligibility. | cBioPortal; MatchMiner [INFERRED: D3 §2] | **Defer** (MDR-sensitive) |
| **FR-077** | Import of lab/biological model results (organoids, drug sensitivity) | R8, R9 | P2 | FR-022, FR-071 | UI-010 | Given organoid or drug-sensitivity results, when imported, then assay metadata and results are linked to the participant with provenance. | No standard product found [INFERRED: D3 §2] | **Defer** |
| **FR-078** | Imaging integration (DICOM via OHIF/XNAT) | R3, R9 | P2 | FR-020, FR-040 | UI-010 | Given a DICOM study, when linked, then the viewer opens read-only with the correct patient context and access is audited. | OHIF (MIT); XNAT (BSD-2); hospital PACS [VERIFIED: D3 §2] | **Defer** (reuse OHIF/XNAT when in scope) |
| **FR-079** | Rare-cancer cohort definitions and small-population workflows | R1, R7, R8 | P2 | FR-013, FR-066 | UI-011 | Given a rare cancer, when a cohort is defined, then small-N disclosure rules apply and the definition is versioned. | OHDSI; registries [VERIFIED: D3 §2] | **Defer** |

### 2.9 Patient-facing (optional)

| ID | Requirement (from 04) | Roles | Prio | Depends on | WF / UI | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|---|---|
| **FR-080** | Mobile-first ePRO / QoL questionnaires (e.g. EORTC QLQ-C30, licensing permitting) | R13 | P2 | FR-027, FR-030 | UI-014 | Given a consented patient, when a questionnaire is due, then it is delivered with accessibility and licensing constraints met and responses are linked to the participant. | Castor ePRO; REDCap surveys; EORTC licence [VERIFIED: D3 §1; EORTC licence [GK]] | **Defer** |
| **FR-081** | Plain-language trial discovery | R13 | P2 | FR-013 | UI-014 | Given a patient, when they browse trials, then plain-language eligibility and site information are shown with no personal data collected. | CTIS; ClinicalTrials.gov [VERIFIED: public registries] | **Defer** |
| **FR-082** | Withdrawal and consent revocation self-service | R10, R13 | P2 | FR-027, FR-063 | UI-014 | Given a participant, when they withdraw or change consent, then downstream use flags update immediately and the action is audited. | Castor eConsent; custom [VERIFIED: D3 §1] | **Defer** (consent status propagation is the build item when in scope) |

---

## 3. Non-functional requirements matrix

`04` gives no NFR priorities. The priorities below are Product proposals marked `[DESIGN HYPOTHESIS]` for review at Gate 2; they do not change `04` text.

| ID | Requirement (from 04) | Prio [DESIGN HYPOTHESIS] | Applies to | Acceptance criteria | Existing alternatives | Decision |
|---|---|---|---|---|---|---|
| **NFR-01** | Compliance baseline: GDPR/UAVG, EU CTR 536/2014, ICH E6(R3), EU GMP Annex 11, 21 CFR Part 11 only if US sponsors; Dutch WMO/CCMO. HIPAA only if US data. | P0 | All | Given a release, when compliance evidence is reviewed, then each named regulation is mapped to a control or a documented exclusion; 21 CFR Part 11 is not claimed without a US sponsor requirement. | Castor/Veeva validated suites; ICH E6(R3); EU CTR [VERIFIED: D3 §1; D5 S1/S2] | **Build** the evidence pack; **Integrate** validated components |
| **NFR-02** | Security: NEN 7510/7512/7513, ISO 27001, encryption in transit/at rest, EU-only hosting, tamper-evident audit logs | P0 | All | Given a deployment, when security is assessed, then encryption, EU residency and detection of tampering with the audit trail are demonstrated and mapped to NEN 7510 and ISO 27001 controls. | Keycloak; EU hosting; Castor ISO 27001 [VERIFIED: D3 §2, D3 §1] | **Build** controls; **Reuse** IdP and audit primitives |
| **NFR-03** | AI governance: EU AI Act obligations per intended purpose; human oversight; model change management; bias/subgroup monitoring | P0* | AI features | Given an AI feature, when it is released, then intended purpose, oversight step, model version change control and subgroup monitoring are documented and testable. | No verified off-the-shelf package [INFERRED] | **Build** the process; **Integrate** model registry |
| **NFR-04** | MDR scope decision for decision-support features (matching, recommendations) before building them | P0 | FR-074–FR-076, FR-057 | Given a decision-support feature, when it enters scope, then a documented MDR scope decision exists before build; matching and recommendations stay out of MVP. | None [GK] | **Defer** to the T15 regulatory gate; no build in MVP |
| **NFR-05** | Interoperability: FHIR (mCODE), OMOP, CDISC (ODM, CDASH, SDTM, ADaM), SNOMED CT, LOINC, ICD-O-3, NCIt, HGVS, GA4GH, DICOM | P0 | All | Given an interface, when it is published, then a conformance statement names the supported standard, version and profile. | HAPI; OHDSI; CDISC; mCODE [VERIFIED: D3 §2] | **Reuse** standards |
| **NFR-06** | FAIR by design; alignment with Health-RI and EHDS | P1 | Data platform | Given a dataset, when it is published, then metadata, identifiers and access conditions follow FAIR and record Health-RI/EHDS alignment. | Health-RI; MOLGENIS [VERIFIED: D3 §2] | **Reuse** Health-RI/EHDS alignment |
| **NFR-07** | Deployment: hybrid — hospital data node + central coordination; containerized (Docker/Kubernetes); no raw identifiable data leaves the hospital by default | P0 | All | Given a hospital deployment, when data flows are reviewed, then identifiable data remains local by default and only approved outputs cross the boundary, with a deployment record. | Docker/Kubernetes; vantage6 [VERIFIED: D3 §2] | **Build** the hospital node (G3) |
| **NFR-08** | Usability: Dutch + English; site workflows measurably faster than manual entry; WCAG 2.2 AA | P0 | All screens | Given the MVP screens, when tested, then both languages work, WCAG 2.2 AA checks pass, and the measured task time is lower than the site baseline, with the delta and its confidence interval recorded. | WCAG tooling; native EDC UX [VERIFIED: D5 §7.3] | **Build/Test** |
| **NFR-09** | Openness: OSI-approved license for core (e.g. Apache 2.0); public, documented APIs (REST/FHIR; GraphQL optional) | P0 | All | Given the repository, when released, then the core carries an OSI-approved licence and every public interface has a documented contract. | Apache-2.0 stack [VERIFIED: D3 §2] | **Reuse** an OSI-approved stack (Apache-2.0 default) |
| **NFR-10** | Scalability: one-hospital pilot → dozens of sites, multiple countries | P1 | All | Given a pilot deployment, when load and site count are increased in test, then no architecture change is required up to the site count and participant count fixed in the D14 roadmap before the test. | Kubernetes; HAPI [VERIFIED: D3 §2] | **Build** to a tested scaling target |
| **NFR-11** | Validation readiness: requirements traceability, test evidence, release controls from day one | P0 | All | Given any release, when validation evidence is assembled, then each requirement maps to a test, the test result is stored, and the release is reproducible. | Vendor validated suites [VERIFIED: D3 §1] | **Build** the process (G4) |
| **NFR-12** | Low cost: runnable by small academic groups; no mandatory proprietary licenses | P1 | All | Given the component list, when the cost model is reviewed, then no mandatory proprietary licence blocks a small academic group and the per-site run cost is stated. | OSS stack [VERIFIED: D3 §2] | **Reuse** OSS components; no mandatory proprietary licence |

---

## 4. Cross-cutting decisions and conflict resolutions

### 4.1 X7 — P0 native form requirements vs "integrate the EDC"

**Conflict (carried from D4 §8.2):** `04` marks FR-030–FR-032 and FR-035 as P0 native form requirements. D4 §3 says the EDC is `Closed` and must be integrated, not rebuilt.

**Product decision (T10):**

1. The P0 requirement is the **capability**, not the ownership of a form engine.
2. FR-030–FR-032 and FR-035 are satisfied by the **integrated EDC's form engine and export** whenever the site has one.
3. We build only a **thin form renderer and export adapter** for the MVP B capture path, where no EDC API exists or where the AI review screen must write into a local sandbox.
4. We do **not** build a full eCRF form builder, a rule engine or an EDC. That stays with Castor, LogiqSuite, REDCap or OpenClinica.

**Effect on rows:** FR-030/031/032/035 remain P0; their Decision reads Integrate or Reuse first, with Build limited to the thin layer. The CTO may revisit this at T16/D12 if an EDC write API is unavailable. This resolves X7 without silently changing a P0.

### 4.2 P0* rule for AI requirements

`04` marks FR-051, FR-052 and FR-053 as `P0*`: P0 only when an AI workflow is in the MVP. FR-058 and FR-059 are plain P0 in `04`, with no star. D6 keeps the FR-051/052/053 condition and keeps FR-058/FR-059 at P0 as written. A Product proposal to make FR-059 conditional is `[DESIGN HYPOTHESIS]` and waits for D13; it does not change the row here. If D13 selects MVP A without AI, FR-051/052/053 fall to P1 and the AI build surface shrinks. D13 must confirm FR-058/FR-059 explicitly if no AI feature is in scope.

### 4.3 Priority conflicts kept visible

| # | Conflict | Position in D6 |
|---|---|---|
| **C-D6-1** | `04` priorities are preliminary and must be re-prioritised after MVP selection; D4/D5 recommend MVP B + thin A but do not select it. | D6 preserves `04` priorities. Any re-prioritisation waits for D13. |
| **C-D6-2** | FR-030–FR-035 are P0 native form requirements, while D4 says integrate the EDC. | Resolved in §4.1: capability P0, thin build only. |
| **C-D6-3** | `04` marks FR-051/052/053 as P0* and FR-058/FR-059 as plain P0. | Kept as written: FR-051/052/053 conditional; FR-058/FR-059 plain P0. Any proposal to condition FR-059 is `[DESIGN HYPOTHESIS]` and waits for D13. |
| **C-D6-4** | FR-061/062 are P2, but D4 treats C12/G3 as a near-open gap. | Kept P2 for the first MVP; hospital node FR-047/NFR-07 carries the pilot deployment need. |
| **C-D6-5** | `04` gives no NFR priorities. | D6 proposes P0/P1/P2 as `[DESIGN HYPOTHESIS]`; review at Gate 2. |
| **C-D6-6** | Vendor write-API support for Castor and LogiqSuite is not public (D4 X5). | FR-036/FR-054 effort and acceptance depend on a Gate 0 vendor answer; flagged in Q-D6-01. |
| **C-D6-7** | Three P0 rows depend on a P1 row: FR-021→FR-013, FR-022→FR-014, FR-063→FR-027. | Visible priority inversion. D13 must either include the P1 dependency in the P0 MVP or lower the dependent row. D6 does not change priorities. |

The primary-verb normalisation, the FR-035 integration choice and the D4-gap labels on thin-build rows are Product judgements `[DESIGN HYPOTHESIS]`; they do not change `04` text or priorities.

### 4.4 What D6 deliberately does not decide

- The final MVP choice (D13, T17).
- The build-vs-buy scoring (D12, T16) and the stack (D8, T13).
- The regulatory classification of document-to-eCRF extraction (D11, T15; NFR-04).
- The EDC vendor for the pilot (site-dependent; Q-D6-01/Q-D6-09).

---

## 5. Traceability

### 5.1 Requirement completeness

| Section in `04` | IDs | Rows in D6 | Complete |
|---|---|---|---|
| 2.1 Unified workspace | FR-001–FR-006 | 6 | Yes |
| 2.2 Study and protocol design | FR-010–FR-019 | 10 | Yes |
| 2.3 Participant and case management | FR-020–FR-028 | 9 | Yes |
| 2.4 Electronic data capture | FR-030–FR-038 | 9 | Yes |
| 2.5 Hospital interoperability | FR-040–FR-048 | 9 | Yes |
| 2.6 AI-assisted automation | FR-050–FR-059 | 10 | Yes |
| 2.7 Multicenter research | FR-060–FR-069 | 10 | Yes |
| 2.8 Oncology and genomics | FR-070–FR-079 | 10 | Yes |
| 2.9 Patient-facing | FR-080–FR-082 | 3 | Yes |
| 3 Non-functional | NFR-01–NFR-12 | 12 | Yes |
| **Total** | **76 FR + 12 NFR** | **88** | **Yes** |

No new requirement IDs are introduced. IDs with gaps in `04` (FR-007–009, FR-029, FR-039, FR-049, FR-083+) are not filled.

### 5.2 Role coverage

All roles R1–R13 appear in at least one FR row: R1 (FR-002, FR-010, FR-019, FR-025, FR-038, FR-059, FR-066, FR-079), R2–R5 across capture and quality rows, R6 (FR-040–FR-048, FR-060, FR-065), R7 (FR-010–FR-019, FR-056), R8 (FR-035, FR-065–FR-068, FR-071–FR-077), R9 (FR-070–FR-077), R10 (security, consent, governance rows), R11 (FR-028, FR-038, FR-046, FR-058), R12 (FR-002), R13 (FR-027, FR-080–FR-082). Full role–permission detail is D7 (T11), not D6.

### 5.3 Workflow coverage

| Workflow (D5) | Requirements anchored in D6 |
|---|---|
| WF-01 Visit eCRF with AI pre-population | FR-022, FR-023, FR-030–FR-032, FR-037, FR-050–FR-054, FR-058 |
| WF-02 Resolve a discrepancy | FR-028, FR-031, FR-033, FR-038, FR-057 |
| WF-03 Connect a FHIR source and approve mappings | FR-040–FR-046 |
| WF-04 Screen new patients | FR-013, FR-017, FR-021, FR-076 |
| WF-05 Tumour board decision | FR-070–FR-076 |
| WF-06 PI checks study progress | FR-002, FR-064 |
| WF-07 Consent and re-consent | FR-027, FR-063, FR-082 |
| WF-08 Capture and escalate AE/SAE | FR-025, FR-038 |
| WF-09 Lock and export a dataset | FR-034, FR-035, FR-038, FR-067 |

### 5.4 Screen coverage

UI-001 (FR-002, FR-064), UI-002 (FR-020–FR-028, FR-046), UI-003 (FR-010–FR-019, FR-032), UI-004 (FR-023–FR-025, FR-030–FR-032, FR-037), UI-005 (FR-050–FR-054, FR-058), UI-006 (FR-028, FR-033, FR-046, FR-057, FR-064), UI-007 (FR-006, FR-036, FR-041, FR-042, FR-045, FR-048), UI-008 (FR-036, FR-041, FR-043–FR-046, FR-055, FR-065, FR-073), UI-009 (FR-035, FR-061, FR-062, FR-065–FR-068), UI-010 (FR-070–FR-078), UI-011 (FR-013, FR-021, FR-076, FR-079), UI-012 (FR-001, FR-058, FR-060, FR-063, FR-069), UI-013 (FR-027), UI-014 (FR-080–FR-082).

---

## 6. Open questions for D15 (T19)

| ID | Question | Why it matters | Who can answer | Method |
|---|---|---|---|---|
| **Q-D6-01** | Do Castor and LogiqSuite expose authenticated write APIs for third-party pre-population, and at what scope? | Decides FR-036/FR-054 effort and whether G2 is an adapter or a project. | CTO, vendors | Gate 0 vendor briefing |
| **Q-D6-02** | Does the first pilot site need the thin form renderer, or does its installed EDC cover FR-030–FR-032? | Sets the X7 build scope and prevents rebuilding an EDC. | R5, R6, site IT | Interviews + product check |
| **Q-D6-03** | Which FRs become P0 when D13 selects the MVP, and which P0 rows move to P1? | `04` priorities are provisional; the matrix must be re-based on the MVP. | Product | T17/D13 |
| **Q-D6-04** | What is the minimum audit export a monitor or auditor will accept for an AI-assisted value? | Defines FR-038/FR-058 acceptance and the validation package. | R10, R11 | Interviews + regulatory review |
| **Q-D6-05** | Are FR-061/FR-062 (federated/hybrid) needed for the first pilot, or can they wait for Phase 2? | Keeps the MVP small; affects NFR-07 scope. | R8, R10 | Architecture review (T12/T13) |
| **Q-D6-06** | Which NFRs become contractual gate items for the first pilot (NEN 7510, ISO 27001, EU hosting)? | Turns NFR prose into acceptance tests and cost. | R10, hospital IT | Security review |
| **Q-D6-07** | What per-field accuracy and abstention threshold is acceptable for Dutch extraction? | FR-050/FR-059 have no pass line without it. | R3, R4, R5 | Usability and eval study |
| **Q-D6-08** | Who enters and signs study data at each site (R2 vs R4 vs R3), and does the role column change? | The role mapping changes permissions and the D7 matrix. | R1–R5 | Interviews / observation (Gate 0) |
| **Q-D6-09** | Which EDC/ePRO licences already exist at the pilot sites (Castor, REDCap, LogiqSuite)? | Avoids new procurement and sets FR-036 priority. | R6, R10 | Desk research + interviews |
| **Q-D6-10** | Is CIViC sufficient for FR-074, or is an OncoKB licence required? | Licence cost and evidence coverage for a deferred module. | R9, legal | Licence review |

These are added to D15 by the T19 owner; D6 does not edit D15 directly.

---

## 7. Sources and evidence

D6 adds no web research. It synthesises the following, all accessed 2026-11-21.

### 7.1 Internal sources

| ID | Source | Used for |
|---|---|---|
| I1 | `04_REQUIREMENTS_SPEC.md` | Canonical IDs, requirement text, priorities, roles, acceptance patterns |
| I2 | `05_UX_UI_SPEC.md` | UI-001–UI-014 and build/reuse guidance |
| I3 | `08_STRATEGY_MVP_ROADMAP.md` §2/§5/§7 | MVP options, do-not-duplicate rule, D6 scope |
| I4 | `09_AGENT_ORG_AND_TASKS.md` §3/§5 | T10 scope, definition of done |
| I5 | `deliverables/D4_capability_gap.md` v2 | Gap classes, G1–G6, anti-gap list, X7, existing alternatives |
| I6 | `deliverables/D5_users_workflows.md` | Roles, pain points, WF-01–WF-09, acceptance patterns |
| I7 | `deliverables/d3_competitive_landscape.md` | Commercial alternatives and verdicts |
| I8 | `deliverables/D3_s2_open_source_assessments.md` | OSS licences, maintenance, reuse decisions |
| I9 | `deliverables/D3_appendix_data_sources.md` | Data-source access model (FR-071) |
| I10 | `02_YAMICC_INTEL.md` | Yamicc baseline and conflict table |

### 7.2 Load-bearing external sources (inherited; access date 2026-11-21)

| Source | URL | Used for |
|---|---|---|
| ICH E6(R3) | https://database.ich.org/sites/default/files/ICH_E6%28R3%29_Step4_FinalGuideline_2025_0106.pdf | Audit trail, source records, avoidance of transcription (FR-038) |
| Regulation (EU) 536/2014 | https://eur-lex.europa.eu/eli/reg/2014/536/2014-05-27/eng | Consent and safety reporting (FR-025, FR-027) |
| Castor — Catalyst | https://www.castoredc.com/catalyst-ai-clinical-data-extraction/ | Existing extraction alternative [CLAIMED-VENDOR] |
| OpenClinica — EHR-to-EDC | https://www.openclinica.com/ehr-to-edc-integration/ | Existing connector alternative |
| ORTEC Logiqcare | https://logiqcare.com/ | Existing eCRF/ePRO alternative |
| Cori Clinical | https://www.cori-clinical.com/ | Existing protocol-AI alternative [CLAIMED-VENDOR] |
| HAPI FHIR | https://github.com/hapifhir/hapi-fhir | FHIR server reuse |
| Medplum | https://github.com/medplum/medplum | FHIR server alternative |
| OHDSI CommonDataModel | https://github.com/OHDSI/CommonDataModel | OMOP reuse |
| OHDSI Usagi | https://github.com/OHDSI/Usagi | Terminology mapping reuse |
| vantage6 | https://github.com/vantage6/vantage6 | Federated analysis reuse |
| Keycloak | https://github.com/keycloak/keycloak | Identity reuse |
| Temporal | https://github.com/temporalio/temporal | Workflow reuse |
| Apache Superset | https://github.com/apache/superset | Dashboard reuse |
| OpenStudyBuilder | https://github.com/NovoNordisk-OpenSource/openstudybuilder-solution | Study design alternative (GPL-3.0) |
| cBioPortal | https://github.com/cBioPortal/cbioportal | Oncology data reuse |
| OHIF Viewer | https://github.com/OHIF/Viewers | Imaging reuse |
| XNAT | https://www.xnat.org/about/license.php | Imaging archive reuse |
| CIViC | https://github.com/griffithlab/civic-server | Variant evidence reuse |
| OncoKB terms | https://www.oncokb.org/terms | Licence constraint for FR-074 |
| Health-RI Data Journey | https://www.health-ri.nl/en/data-journey | FAIR/EHDS alignment (NFR-06) |

---

## 8. Definition of done check (09 §5)

- [x] **Sources cited with access date** — §7; D6 adds no new web research and inherits D2–D5 evidence, access date 2026-11-21.
- [x] **Evidence labels present** — labels are defined in §0 and applied to every non-obvious alternative claim; internal D6 decisions are marked `[DESIGN HYPOTHESIS]` where they are Product judgement.
- [x] **Conflicts flagged, not hidden** — §4.3 C-D6-1…C-D6-7; X7 resolved explicitly, not suppressed.
- [x] **Requirement IDs consistent with 04** — all 76 FR and 12 NFR IDs are reproduced unchanged; §5.1 checks completeness; no new IDs are added.
- [x] **Reviewed by Fact-Checker** — T21 review [CEL-1812](/CEL/issues/CEL-1812) PASS WITH FIXES; re-check [CEL-1813](/CEL/issues/CEL-1813) PASS (21 Nov 2026). No open review items.
- [x] **Open questions added to D15** — §6 Q-D6-01…Q-D6-10 are ready for the T19 owner to merge.

---

## 9. QA handoff (T21)

**What to check**

1. **Completeness** — every FR ID and NFR ID in `04` appears once, unchanged. Check the gaps are preserved (no FR-007–009, FR-029, FR-039, FR-049, FR-083+).
2. **Column completeness** — each row has roles, priority, dependencies, acceptance criteria, existing alternatives and a decision.
3. **Decision consistency with D4** — Build only where D4 finds a gap (G1–G6) or a cross-cutting core; Integrate or Reuse for closed capabilities; Defer for MDR-sensitive or Phase-2/3 scope.
4. **X7 resolution** — confirm the P0 form requirements are resolved by capability scope, not by silently lowering a P0.
5. **P0 and P0\*** — confirm FR-051/052/053 stay P0* and FR-058/FR-059 stay plain P0 per `04`. Flag any drift, including a Product proposal to condition FR-059.
6. **No invented numbers or IDs** — no new requirement IDs; no accuracy, price or market figures.
7. **Labels** — `[CLAIMED-VENDOR]` is not presented as independent fact; `[DESIGN HYPOTHESIS]` marks D6's own priorities.
8. **Privacy** — no personal contact data; business information only.
9. **Plain language** — acceptance criteria say what is testable, not how to build it.

**Known limits, not defects:** D6 adds no new research; it depends on D4's evidence state (X6 may still be open until the D2/D3 re-checks close) and on the provisional `04` priorities. The final MVP re-prioritisation is D13 (T17), not D6.

**Re-check result:** [CEL-1813](/CEL/issues/CEL-1813) PASS (fixes 1–5 and the regression counts); fixes 6–10 spot-checked with no problems.

---

## Change log

| Version | Date | Change | Reason |
|---|---|---|---|
| v1 | 2026-11-21 | First complete D6 matrix: 76 FR + 12 NFR rows, decisions from D4, workflows and screens from D5/05, X7 resolution, conflicts, D15 questions | T10 ([CEL-1737](/CEL/issues/CEL-1737)) |
| v2 | 2026-11-21 | Apply T21 fixes 1–10: correct the P0/P0* split; move FR-035 to Integrate; replace unsupported `[VERIFIED]` tags; remove five dependency cycles; add C-D6-7 for P0-on-P1; normalise dual decisions; name the D4 gap on each thin-build row; fix label references; tighten vague acceptance criteria; correct the §1 workstream claim. | QA PASS WITH FIXES on [CEL-1812](/CEL/issues/CEL-1812) |
| v3 | 2026-11-21 | Tick the §8 fact-check box and record the T21 PASS. No matrix content changes. | QA PASS on [CEL-1813](/CEL/issues/CEL-1813) |
