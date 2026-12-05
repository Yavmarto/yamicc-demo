# Epic P3-E01: Precision Oncology & Genomics (`VCF`/`MAF`/Hartwig), CIViC Evidence, Molecular Tumor Board (`UI-010`), Explainable Trial Matching (`UI-011`), Biological Models, DICOM Imaging (`OHIF`/`XNAT`) & Patient Portal (`UI-014`)

**Version:** Phase 2/3+ (Beyond MVP — Modular Oncology/Genomics Plug-Ins & Optional Patient Portal, gated by `NFR-04` MDR / AI Act classification decisions where applicable)
**Traceability:** `FR-027`, `FR-070`, `FR-071`, `FR-072`, `FR-073`, `FR-074`, `FR-075`, `FR-076`, `FR-077`, `FR-078`, `FR-079`, `FR-080`, `FR-081`, `FR-082`, `NFR-03`, `NFR-04`, `NFR-05`, `NFR-08`, `UI-010`, `UI-011`, `UI-014`, `WF-04`, `WF-05`, `WF-07`, `02_YAMICC_INTEL.md` §3c (`ReDiReCCT-GB`), `03_LANDSCAPE.md` §2–3, `05_UX_UI_SPEC.md` §3–4, `06_ARCHITECTURE_STANDARDS_AI.md` §1, §3, `07_REGULATORY_SECURITY.md` §3, `deliverables/D4_capability_gap.md` (`C07`, `C09`, `C10`, `G6`), `deliverables/D5_users_workflows.md` §6.5 (`WF-04`), §6.6 (`WF-05`)

> **Architectural Rule (`01` & `04` §2.8):** Oncology and genomics capabilities are built as **modular plug-ins, not hardcoded into the platform core**, keeping the core platform reusable for other medical specialties (cardiology, neurology, rare genetic diseases, pediatrics).
> **Regulatory Rule (`NFR-04` & `07` §3):** Before enabling any clinical decision-support feature for individual patient care (`FR-074`, `FR-075`, `FR-076`), an explicit EU MDR Rule 11 (MDCG 2019-11) and EU AI Act classification decision must be approved (`US-MVP-042`). Until certified, these modules operate strictly as **evidence retrieval and research documentation tools** with no automated treatment recommendation.

---

## US-P3-001: Modular Tumor Characteristics & Longitudinal Oncology Staging Plug-In (`FR-070`, `FR-072`, `FR-073`)

- **Version Target:** MVP (Glioblastoma core fields in V3/MVP) → Phase 2/3 (Generalized Multi-Tumor Oncology Plug-In)
- **Role(s):** `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R7` Trial Designer, `R9` Molecular Tumor Board Member
- **Requirement / Screen / Workflow Refs:** `FR-070`, `FR-072`, `FR-073`, `NFR-05`, `UI-002`, `UI-004`, `UI-010`, `deliverables/D9_canonical_model_standards.md` §3.1, §4.1
- **Priority:** P1

### User Story
> **As a** clinical trial designer (`R7`) or treating oncologist (`R3`),
> **I want** a plug-in **Oncology Domain Module** (`FR-070`, `FR-072`, `FR-073`) that models primary and metastatic tumor characteristics (anatomic site, morphology/histology coded in `ICD-O-3` and `SNOMED CT`, tumor grade such as WHO CNS Grade 1–4, TNM / disease-specific staging, resection extent, and longitudinal disease status via RANO / RECIST 1.1 assessments) as mCODE-conformant FHIR `Condition`, `Observation`, and `Procedure` resources without hardcoding oncology fields into the platform's core tables,
> **so that** precision-oncology trials (like ReDiReCCT-GB in glioblastoma) have rich domain semantics while non-oncology studies can disable the plug-in and load their own specialty modules.

### Acceptance Criteria
1. **Given** a study enabling the Oncology Plug-In (`FR-070`), **when** tumor diagnosis, histology, grade/stage, and disease status are captured or extracted, **then** they validate against mCODE profiles (`PrimaryCancerCondition`, `CancerStageGroup`, `CancerDiseaseStatus`) and oncology terminologies (`ICD-O-3`, `NCIt`, `SNOMED CT`, `LOINC`, `HGNC`, `HGVS`, `FR-073`).
2. **Given** a non-oncology study (e.g., a rare neuromuscular or cardiology trial), **when** configured in `UI-003`, **then** the core platform operates cleanly with the Oncology Plug-In disabled, proving domain modularity (`01_COMPANY_MISSION_AND_GOALS.md`).

---

## US-P3-002: Molecular Profiling Import: `VCF` / `MAF`, Hartwig Medical Foundation WGS/RNA-seq Outputs & NGS Panel Reports (`FR-071`, `NFR-05`)

- **Version Target:** Phase 2/3
- **Role(s):** `R8` Bioinformatician, `R6` Hospital Data Engineer, `R9` Molecular Tumor Board Member, `R3` Treating Clinician
- **Requirement / Screen / Workflow Refs:** `FR-071`, `FR-073`, `NFR-05` (`HGNC`, `HGVS`, `GA4GH Phenopackets` / `VRS`), `UI-002`, `UI-010`, `02_YAMICC_INTEL.md` §3c (`ReDiReCCT-GB`), `03_LANDSCAPE.md` §3 (`Hartwig Medical Foundation`), `deliverables/D4_capability_gap.md` (`C10`)
- **Priority:** P2

### User Story
> **As a** bioinformatician (`R8`) or molecular pathologist (`R9`),
> **I want** a genomics ingestion pipeline (`FR-071`) that imports somatic and germline (where consented) molecular profiling outputs — including standard `VCF` and `MAF` files, structured NGS targeted-panel JSON/XML reports, and **Hartwig Medical Foundation** whole-genome/RNA sequencing summary outputs (SNVs, indels, copy-number amplifications/deletions like `EGFR` amplification or `+7/-10`, structural fusions, tumor mutational burden `TMB`, microsatellite instability `MSI`, and methylation markers like `MGMT` promoter status) normalized to `HGNC` gene symbols, `HGVS` nomenclature, FHIR Genomics Reporting IG `Observation` profiles, and `GA4GH Phenopackets / VRS`,
> **so that** genomic profiles are linked directly to the participant's clinical timeline and available for cohort stratification (`UI-009`), trial matching (`UI-011`), and Molecular Tumor Board review (`UI-010`).

### Acceptance Criteria
1. **Given** a participant with `genomic_sequencing` consent active in `UI-013` (`FR-027`), **when** a `VCF`, `MAF`, Hartwig summary bundle, or structured NGS pathology report is imported (`FR-071`), **then** the pipeline parses and validates variant calls, normalizes gene names to `HGNC` and sequence variants to `HGVS` / `GA4GH VRS`, and links each variant to the source `Specimen`, sequencing run metadata, and `Provenance`.
2. **Given** an unconsented participant (where `genomic_sequencing` is not granted in `UI-013`), **when** a genomic import is attempted, **then** the policy engine (`FR-063`) blocks the import and logs a policy-denial audit event.

---

## US-P3-003: Variant-to-Drug Evidence Annotation via Open `CIViC` Knowledgebase (and Licensed `OncoKB` Adapter) (`FR-074`)

- **Version Target:** Phase 2/3 (Gated by `NFR-04` intended-purpose declaration)
- **Role(s):** `R9` Molecular Tumor Board Member, `R8` Bioinformatician, `R3` Treating Clinician
- **Requirement / Screen / Workflow Refs:** `FR-074`, `NFR-04`, `UI-010`, `03_LANDSCAPE.md` §2 (`CIViC`, `OncoKB`), `06_ARCHITECTURE_STANDARDS_AI.md` §3 (AI Use Case 7), `07_REGULATORY_SECURITY.md` §6 (`license_register.md`)
- **Priority:** P2

### User Story
> **As a** Molecular Tumor Board member (`R9`) or clinical scientist (`R8`),
> **I want** imported patient variants (`FR-071`) to be annotated with structured **Variant-to-Drug Evidence Cards** sourced by default from the open **CIViC** knowledgebase (Creative Commons CC0, with an optional plug-in adapter for **OncoKB** enabled only when the deploying hospital holds a valid OncoKB license per `license_register.md`), displaying explicit evidence levels (`CIViC Level A..E` / `AMP/ASCO/CAP Tier I..IV` / `ESMO ESCAT`), evidence direction (`Sensitivity/Response` vs. `Resistance`), tumor type specificity, and direct PubMed/NCT source citations,
> **so that** tumor board members can review peer-reviewed literature evidence for potential targeted or repurposed therapies without relying on unverified LLM memory or violating commercial knowledgebase licenses.

### Acceptance Criteria
1. **Given** a participant's molecular variant profile (e.g., `BRAF V600E`, `EGFR` amplification, `IDH1 R132H`, `MGMT` promoter methylation, `NTRK` fusion), **when** annotated (`FR-074`), **then** the system queries a pinned, version-stamped snapshot of `CIViC` (and `OncoKB` only if a valid institutional license key is configured) and attaches matching evidence items with their exact evidence level, tumor context (e.g., Glioblastoma vs. pan-cancer repurposing hypothesis), drug name (`ATC`/`RxNorm`), and primary literature citations (`PMID` / `ClinicalTrials.gov NCT`).
2. **Given** every evidence card rendered in `UI-010`, **when** displayed, **then** it shows the knowledgebase name, snapshot version date, evidence tier, and source paper link — never presenting an ungrounded AI-generated treatment score (`FR-076`).

---

## US-P3-004: Import of Functional Lab & Biological Model Results (Patient-Derived Organoids & Drug-Sensitivity Assays) (`FR-077`)

- **Version Target:** Phase 3 (`ReDiReCCT-GB` functional precision-oncology alignment)
- **Role(s):** `R8` Bioinformatician / Translational Scientist, `R9` Molecular Tumor Board Member, `R3` Treating Clinician
- **Requirement / Screen / Workflow Refs:** `FR-077`, `UI-002`, `UI-010`, `02_YAMICC_INTEL.md` §3c (`ReDiReCCT-GB` biological model testing which drugs reach/kill tumor cells per patient)
- **Priority:** P2

### User Story
> **As a** translational researcher (`R8`) or Molecular Tumor Board member (`R9`) in a functional precision-oncology trial like ReDiReCCT-GB,
> **I want** to import and display structured results from patient-derived biological models (`FR-077` — such as glioblastoma organoid / neurosphere viability assays, ex-vivo drug-sensitivity screens, IC50 / AUC dose-response metrics, and blood-brain-barrier penetration estimates) linked to the originating tumor `Specimen` and assay protocol version,
> **so that** functional ex-vivo drug-sensitivity evidence can be reviewed alongside genomic (`FR-071`) and clinical (`FR-070`, `FR-072`) data in the Molecular Tumor Board (`UI-010`).

### Acceptance Criteria
1. **Given** a participant's surgical `Specimen` used to establish a patient-derived tumor model (`FR-077`), **when** the laboratory uploads a structured drug-screen result package (CSV/JSON/FHIR `Observation` panel), **then** the platform records the model type (`organoid`, `neurosphere`, `ex_vivo_slice`, `PDX`), culture QC status, turnaround days from surgery, tested compounds (`ATC`/`RxNorm`), quantitative readouts (`IC50`, `AUC`, `Z-score`, viability %), assay protocol version, and raw report attachment.
2. **Given** `UI-010` (Molecular Tumor Board), **when** functional assay results exist for the patient, **then** they are displayed in an explicitly labeled `"Research Assay / Pre-Clinical Biological Model — Not Clinically Validated"` panel alongside the genomic and clinical history.

---

## US-P3-005: DICOM Imaging Integration via Embedded `OHIF Viewer` & `XNAT` Archive Link (`FR-078`)

- **Version Target:** Phase 3
- **Role(s):** `R9` Molecular Tumor Board Member (Neuroradiologist / Neurosurgeon), `R3` Treating Clinician, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-048` (DICOM header de-identification), `FR-078`, `NFR-05`, `UI-002`, `UI-010`, `03_LANDSCAPE.md` §2 (`OHIF Viewer`, `XNAT`), `deliverables/D4_capability_gap.md` (`C09`), `deliverables/D8_reference_architecture.md` §3.1, §8
- **Priority:** P2

### User Story
> **As a** neuroradiologist, neurosurgeon, or oncologist (`R9`, `R3`),
> **I want** `UI-002` and `UI-010` to integrate with the hospital's PACS or a research **XNAT** imaging archive (`BSD-2`) via `DICOMweb` (`WADO-RS`/`QIDO-RS`) and launch the open-source **OHIF Viewer** (`MIT`) in context for a participant's longitudinal brain MRI / CT studies (pre-op, post-op 48h, follow-up RANO scans) after automated DICOM header de-identification (`FR-048`),
> **so that** imaging evidence and RANO measurements can be inspected directly during case review and tumor board meetings without building a custom DICOM viewer from scratch (`D4` `C09`).

### Acceptance Criteria
1. **Given** a participant with linked imaging studies (FHIR `ImagingStudy` pointing to a hospital PACS or de-identified XNAT archive), **when** the participant's timeline (`UI-002`) or MTB view (`UI-010`) renders, **then** each imaging timepoint (e.g., Pre-op MRI, Post-op <72h MRI, Week 12 Follow-up MRI) shows its modality, study date, RANO target lesion summary, and an `Open in OHIF Viewer` action.
2. **Given** an authorized clinician clicks `Open in OHIF Viewer`, **when** the embedded or linked OHIF Viewer (`MIT`) launches, **then** it loads the `DICOMweb` series for that study timepoint and logs an `imaging.viewed` audit event.

---

## US-P3-006: Molecular Tumor Board Workspace (`UI-010`) & Structured Auditable Decision Record (`FR-075`, `WF-05`)

- **Version Target:** Phase 2/3 (following `NFR-04` MDR scope decision & ESMO MTB recommendations [S10])
- **Role(s):** `R9` Molecular Tumor Board Member, `R3` Treating Clinician, `R8` Bioinformatician, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-070`..`FR-078`, `NFR-04`, `UI-010` (Molecular Tumor Board), `WF-05` (`D5` §6.6, citing ESMO MTB recommendations [S10] and turnaround meta-analysis [S11]), `03_LANDSCAPE.md` §2 (`cBioPortal`, `igv.js`), `deliverables/D8_reference_architecture.md` §7 (`cBioPortal` license note)
- **Priority:** P2

### User Story
> **As a** Molecular Tumor Board chair or member (`R9`) and treating clinician (`R3`),
> **I want** an integrated **Molecular Tumor Board (MTB) Workspace** (`UI-010`) that composes the patient's verified longitudinal clinical history (`FR-070`, `FR-072`), genomic variant views (embedding `igv.js` / post-Oct-2026 Apache-2.0 `cBioPortal` components, `FR-071`), CIViC variant-to-drug evidence cards (`FR-074`), functional biological assay results (`FR-077`), eligible clinical trial options (`FR-076`), and OHIF imaging links (`FR-078`) on one screen, and captures a structured, e-signed **MTB Decision Record** (attendees, molecular summary, recommended option & evidence level, trial referral, treating clinician care-plan acceptance/deviation, and longitudinal outcome follow-up per ESMO guidelines [S10]),
> **so that** multidisciplinary tumor board discussions are fast, evidence-grounded, and tracked through to treatment implementation and patient outcome (`WF-05`).

### Acceptance Criteria
1. **Given** a profiled patient scheduled for MTB discussion (`WF-05` step 1), **when** `UI-010` opens, **then** the composition view displays:
   - Clinical & treatment timeline summary (`UI-002` verified data + data freshness timestamps).
   - Somatic/molecular alterations (`FR-071`) with embedded `igv.js` / `cBioPortal`-style visualization and `CIViC` evidence cards (`FR-074`).
   - Functional organoid/drug-sensitivity results if available (`FR-077`) and OHIF DICOM imaging link (`FR-078`).
   - Matching study arms/trials with criterion-by-criterion evidence cards (`FR-076`).
2. **Given** the MTB reaches a consensus (`WF-05` steps 3–4), **when** the MTB chair (`R9`) completes and e-signs the structured **MTB Decision Record**, **then** it captures meeting date, participating specialists (neuro-oncology, neurosurgery, pathology, molecular biology, radiology, clinical genetics per ESMO [S10]), actionable alteration(s), primary & alternative recommendations ( explicitly labeled `"MTB Recommendation — Not a Medical Order"`), evidence tier (`ESCAT` / `CIViC`), recommended trial arm if any, and turnaround time from sample collection to MTB decision (`[S11]`).
3. **Given** a recorded MTB recommendation, **when** the treating clinician (`R3`) reviews it in the care plan (`WF-05` step 5–6), **then** `R3` records whether the recommendation was `Implemented` (e.g., enrolled in trial arm), `Modified`, or `Not implemented` (with structured reason such as clinical deterioration or patient preference), closing the ESMO follow-up quality loop.

---

## US-P3-007: Explainable Multicenter Patient-to-Trial & Cohort Matching (`UI-011`) Without Black-Box Scores (`FR-076`, `FR-079`, `WF-04`)

- **Version Target:** Phase 2/3 (Gated by `NFR-04` MDR classification decision before any clinical care deployment)
- **Role(s):** `R2` Study Coordinator, `R3` Treating Clinician, `R7` Trial Designer, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-013`, `FR-017`, `FR-076`, `FR-079`, `NFR-04`, `UI-011` (Trial-Matching / Screening List), `WF-04` (`D5` §5.1 `P7`, §6.5)
- **Priority:** P2

### User Story
> **As a** study coordinator (`R2`) or treating oncologist (`R3`) in a rare-cancer network,
> **I want** `UI-011` (Trial-Matching & Screening List) to evaluate candidate patients against open trial arms and rare-cancer cohorts across participating hospitals using machine-readable eligibility rules (`FR-013`) and display **explainable criterion-by-criterion evidence cards** (`Met`, `Unmet`, `Unknown — test missing`, each pointing to the exact verified clinical/genomic record and date, with **zero black-box match scores** per `FR-076`) while enforcing site privacy so external hospitals only see aggregate/de-identified match notifications until the local treating team confirms and consents the patient,
> **so that** dispersed rare-cancer patients (`P7`) can be matched to precision trials across the network transparently and safely (`WF-04`).

### Acceptance Criteria
1. **Given** `UI-011`, **when** a coordinator (`R2`) or clinician (`R3`) views candidate matches for a study cohort or views open network trials for a specific local patient (`FR-076`), **then** every candidate match is broken down into individual inclusion and exclusion criteria cards showing:
   - Criterion text and logical rule (`FR-013`).
   - Evaluation state: `Met` (with verbatim value, date, and source link), `Unmet` (with disqualifying value and source link), or `Unknown` (identifying which missing lab, KPS, or molecular test must be ordered to resolve eligibility).
   - **Zero opaque percentage or black-box AI "match score"** (`FR-076` hard rule).
2. **Given** a cross-hospital trial match in a multicenter rare-cancer network (`FR-079`), **when** a patient at `SITE-02` matches a cohort coordinated at `SITE-01`, **then** `SITE-01` never sees the patient's identity or raw chart; the match notification is delivered inside `SITE-02`'s workspace so `SITE-02`'s own treating team (`R3`/`R2`) can verify eligibility and approach the patient (`WF-04` step 4).

---

## US-P3-008: Patient Portal (`UI-014`): Mobile-First ePRO / Quality-of-Life Questionnaires (`FR-080`)

- **Version Target:** Phase 3 (Optional Patient-Facing Module)
- **Role(s):** `R13` Patient / Caregiver, `R2` Study Coordinator, `R4` Research Nurse
- **Requirement / Screen / Workflow Refs:** `FR-080`, `NFR-08` (Dutch + English, WCAG 2.2 AA), `UI-014` (Patient Portal), `05_UX_UI_SPEC.md` §2–3, `07_REGULATORY_SECURITY.md` §6 (`license_register.md` questionnaire copyrights), `deliverables/D5_users_workflows.md` §3.4 (`R13`), §5.1 (`P13` digital inclusion)
- **Priority:** P2

### User Story
> **As a** trial participant or caregiver (`R13`),
> **I want** an accessible, mobile-first **Patient Portal** (`UI-014`, available in plain Dutch and English at WCAG 2.2 AA with a clinician/nurse-assisted tablet/paper-entry fallback for digital inclusion `P13`) where I can complete scheduled electronic Patient-Reported Outcome (ePRO) and Quality-of-Life questionnaires (such as `EORTC QLQ-C30` and brain-cancer module `QLQ-BN20`, subject to study copyright license verification in `license_register.md`),
> **so that** I can report symptoms and quality of life from home without unnecessary hospital travel (`D5` [S14]).

### Acceptance Criteria
1. **Given** an enrolled participant (`R13`) with an upcoming visit or ePRO window, **when** they open `UI-014` on a mobile phone, tablet, or desktop browser (or complete it with a nurse `R4` at the clinic for patients without smartphones, `P13`), **then** the portal renders the scheduled questionnaire (`FR-080`) as a FHIR `Questionnaire` in Dutch or English with large touch targets (`≥44×44 px`), high contrast, save-and-resume progress, and zero clinical jargon.
2. **Given** a copyright-protected instrument such as `EORTC QLQ-C30` / `QLQ-BN20`, **when** enabled for a study in `UI-003`, **then** the system requires recording the study's academic/commercial EORTC permission reference (`07` §6) and renders the instrument verbatim according to its validated scoring and layout rules.
3. **Given** the participant submits an ePRO questionnaire, **when** saved, **then** it is stored as a FHIR `QuestionnaireResponse` with `Provenance` (`agent = patient`), updates the visit completion checklist on `UI-002`, and triggers a clinical alert (`FR-004`) if a pre-defined severe symptom threshold is reported.

---

## US-P3-009: Patient Portal (`UI-014`): Plain-Language Trial Discovery (`FR-081`)

- **Version Target:** Phase 3 (Optional Patient-Facing Module)
- **Role(s):** `R13` Patient / Caregiver, `R1` Principal Investigator, `R10` Compliance / Ethics Lead
- **Requirement / Screen / Workflow Refs:** `FR-081`, `NFR-08` (Dutch + English, WCAG 2.2 AA), `UI-014`, `03_LANDSCAPE.md` §3 (`ClinicalTrials.gov`, `EU CTIS`), `deliverables/D5_users_workflows.md` §3.4 (`R13`)
- **Priority:** P2

### User Story
> **As a** rare-cancer patient or caregiver (`R13`),
> **I want** a **Plain-Language Trial Discovery** view in `UI-014` (`FR-081`) that presents METC/ethics-approved plain-language summaries (Dutch B1 reading level and English) of active clinical trials across the network — explaining what the study tests, which hospitals participate, what visits/procedures are involved, and high-level eligibility criteria so I can generate a discussion summary to bring to my treating physician (`R3`),
> **so that** patients and families can discover relevant rare-cancer trials without ever receiving automated medical advice or being contacted directly without care-team mediation.

### Acceptance Criteria
1. **Given** `UI-014` Trial Discovery (`FR-081`), **when** a patient or caregiver searches or filters active trials by cancer type (e.g., Glioblastoma / Rare CNS tumors), hospital location, or treatment phase, **then** each trial displays only METC/investigator-approved plain-language summary text (never unreviewed AI-generated patient advice), participating hospital locations, and visit burden summary.
2. **Given** a patient finds a trial of interest in `UI-014`, **when** they click `Share with my treating doctor`, **then** the portal generates a printable/downloadable 1-page trial reference sheet for their oncologist/neurosurgeon (`R3`) without collecting identifiable patient data prior to formal clinical screening (`WF-04`).

---

## US-P3-010: Patient Portal (`UI-014`): eConsent & Self-Service Consent Revocation / Study Withdrawal (`FR-027`, `FR-082`, `WF-07`)

- **Version Target:** Phase 3 (Optional Patient-Facing Module, activated only where national law and METC approval authorize electronic consent per `EU CTR 536/2014` [S2, S22], `D5` `C-D5-7`)
- **Role(s):** `R13` Patient / Caregiver, `R2` Study Coordinator, `R3` Treating Clinician, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-027`, `FR-063`, `FR-082`, `UI-013`, `UI-014`, `WF-07` (`D5` §6.8)
- **Priority:** P2

### User Story
> **As a** trial participant (`R13`),
> **I want** `UI-014` to let me view my active informed consent documents, visit schedule information, and granular consent choices (`FR-027`), sign electronic consent/re-consent where authorized by Dutch/EU national regulations and METC approval, and exercise **one-click self-service withdrawal or granular consent revocation** (`FR-082`) at any time without justification or detriment to my clinical care,
> **so that** my autonomy under GDPR and EU CTR 536/2014 is respected immediately and automatically propagated across all connected research systems (`WF-07`).

### Acceptance Criteria
1. **Given** an enrolled participant viewing `My Consent & Participation` in `UI-014`, **when** the screen renders, **then** it displays their current signed ICF version, plain-language summary of what they consented to, upcoming visit information, and independent toggles for optional granular consent provisions (e.g., `secondary_research_reuse`, `biobank_future_use`, `contact_for_future_studies`) plus a clear `Withdraw from study` action (`FR-082`).
2. **Given** the participant revokes an optional consent provision or submits a full study withdrawal in `UI-014` (`FR-082`), **when** confirmed, **then**:
   - No mandatory justification is required (`EU CTR 536/2014` right to withdraw at any time without detriment, `D5` [S2]).
   - The participant's FHIR `Consent` resource (`UI-013`) and `ResearchSubject` status (`UI-002`) update immediately in a single transaction.
   - The query-time policy engine (`FR-063`) immediately halts future data ingestion, central sync (`T4`), and research exports for the withdrawn scope.
   - An immutable `consent.self_service_revoked` event is appended to the hash-chained audit trail, and an immediate notification (`FR-004`) is sent to the study coordinator (`R2`) and treating clinician (`R3`) to confirm clinical follow-up care continues unaffected.
