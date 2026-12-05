# D5 — Users, Jobs-to-be-Done, Pain Points and Critical Workflows

**Task:** T08 ([CEL-1735](/CEL/issues/CEL-1735)) — Users, JTBD, pain points, critical workflows
**Owner:** Head of Product · **Accountable agent:** PM
**Prepared:** 21 November 2026 · All sources accessed 2026-11-21 unless stated otherwise.
**Review:** T21 ([CEL-1749](/CEL/issues/CEL-1749))
**Status:** Draft for D6 (requirements matrix) and D7 (UX). Not a Gate 1 item. The interview guide is the separate D5 appendix (T09, [CEL-1736](/CEL/issues/CEL-1736)).
**Read with:** 00 (rules), 02 (Yamicc intel), 04 §1 (user roles), 05 §4 (critical journeys).

**Evidence labels** (from 00, extended as in D2/D3): [VERIFIED] a cited public source supports the claim · [PARTLY VERIFIED] part of the claim is supported · [CLAIMED-B/C] stated in source-pack input B or C, not independently verified · [GK] general domain knowledge, verify before relying · [INFERRED] reasoning, not fact · [CONFLICT] sources or role definitions disagree · [DESIGN HYPOTHESIS] a product hypothesis stated for testing, not a real user quote.

---

## 0. Recommendation first

1. **Design for the site coordinator and research nurse (R2, R4), not for the principal investigator.** 04 §1 lists the PI first, but the measured burden sits with the people who enter and clean the data. Research data coordinators report spending about **75% of their time on data entry or query resolution** [VERIFIED, S5], and coordinators use **an average of 14 systems and applications**, with one treatment visit requiring 8 systems plus 2 paper resources [VERIFIED, S6]. The PI (R1) is the accountable owner and buyer; R2/R4 are the daily users. **Confidence: high** that this is where adoption is won or lost; **medium** on the exact task split per Dutch site (see Q-D5-01).

2. **The core job is "capture once, verify once, prove always".** The product must turn source evidence into research-grade data without a second transcription step, while preserving a human decision and an audit trail. This is the only job that connects the verified pain (duplicate entry, query churn, missing provenance) to MVP B. ICH E6(R3) now explicitly says *"unnecessary transcription steps between the source record and the data acquisition tool should be avoided"* [VERIFIED, S1]. **Confidence: high.**

3. **Four roles carry the MVP:** R2 study coordinator, R4 research nurse, R3 treating clinician (verification/sign-off), and R5 clinical data manager (quality/queries/lock). Five further roles need a real but thin path: R1 PI, R7 trial designer, R6 data steward, R10 compliance, R11 monitor. Four roles are deferred: R8 biostatistician, R9 MTB member, R12 sponsor, R13 patient. Deferring them is a scope decision, not a claim that they do not matter. **Confidence: high.**

4. **The top five pain points to solve are:** (P1) duplicate data entry and transcription, (P2) context switching across systems, (P3) low-yield queries and reconciliation, (P4) missing or unverifiable provenance for AI-extracted values, and (P5) missed visits/assessments and protocol deviations. These map directly to FR-030–FR-038 (capture/audit), FR-050–FR-059 (AI with evidence and review), FR-033 (queries) and FR-042–FR-046 (EHR provenance). **Confidence: high** on P1–P3; **medium-high** on P4–P5.

5. **Do not add another login.** The largest adoption risk is that the platform becomes system 15 for a coordinator who already uses 14 [VERIFIED, S6]. The MVP must fit inside the existing EDC/EHR workflow, or replace a step, not sit beside it. This reinforces FR-036 (integrate external EDCs) and FR-041 (EHR connectors). **Confidence: high.**

6. **Do not claim time savings until they are measured in the target workflow.** eSource and EHR-to-EDC evidence shows large savings in specific settings (for example, a 61% reduction in elapsed data-entry time per form in a single-site case study of 52 patients [VERIFIED, S4]), but AI extraction adds a verification step. The product's primary metric must be **review time per accepted value**, not model accuracy alone. **Confidence: medium-high**; this is a [CONFLICT] in the evidence (see §5.2).

7. **No outreach has been done.** Gate 0 forbids interviews without Board approval. Every persona below is a composite built from the role definitions in 04 §1, public evidence and domain knowledge. They are **[DESIGN HYPOTHESIS]** until T09 is executed. This is the largest evidence gap in D5 and the reason D5 ends with a numbered question register for D15.

---

## 1. Method, sources and limits

### 1.1 What this document is

D5 defines **who the users are**, **what job they are trying to do**, **where the current workflow hurts**, and **which end-to-end workflows the product must support**. It is the bridge from the role list in 04 §1 to the requirement matrix in D6 and the screens in D7.

- **04 §1** supplies the canonical 13 roles (R1–R13).
- **05 §4** supplies the six critical journeys that the UX must design first.
- **D5** adds the jobs, pain evidence, workflow steps, failure modes, role handoffs and success measures behind those journeys. It adds three workflows that 05 §4 does not list but the evidence shows are critical: consent/re-consent, safety reporting, and analysis-ready data lock/export. FR/NFR IDs come from 04; UI-001…UI-014 come from 05 §3.

### 1.2 Evidence base

Primary standards and regulations: ICH E6(R3) [S1], EU Clinical Trials Regulation 536/2014 [S2] and its implementation guidance [S3, S22].

Workflow and burden evidence: SCDM eSource consensus [S4], AACI coordinator workload study [S5], UAMS coordinator systems study [S6], ACRP/Medidata site experience [S7], JSCDM query-efficacy study [S8], targeted-SDV study [S9], CASRAI clinical data management guide [S23].

Clinical domain: ESMO molecular tumour board recommendations [S10], MTB meta-analysis [S11], EORTC rare-cancer trials perspective [S12], ASCO rare-cancer trial designs [S13], Lancet eClinicalMedicine rare-cancer/ICH E6(R3) review [S14], RARECARE/RARECAREnet and EPIC/IARC rare-cancer statistics [S12, S24, S25].

Dutch data landscape: IKNL PLUGIN [S15, S16], Health-RI [S17, S18], FAIR Metroline Castor usage [S19].

### 1.3 Limits

- **No interviews, observation or diary study has been performed.** Gate 0 is closed. Personas are evidence-informed composites, not validated archetypes.
- **Task ownership differs by hospital and country.** ICH makes the investigator responsible but allows delegation [S1]. A Dutch UMC may assign entry to a research nurse, a datamanager, a trial bureau or the treating physician. D5 therefore treats role assignment as **configurable**, not fixed.
- **Quantitative burden evidence is mostly non-Dutch and often single-site.** S5 and S6 are single-institution posters; S4 includes a single sponsor case study; S8 and S9 are multi-study but not Dutch. Use them to size the problem, not to promise a Dutch baseline.
- **No real patient data was used or requested.** All examples are synthetic. Any use of non-synthetic data, any paid API/licence above budget, or any public publication requires Gate 3 approval (09 §4); D5 assumes none of these.
- **Some publisher pages blocked automated re-fetching (403/429):** ACRP, ASCO Educational Book, Annals of Oncology, Lancet eClinicalMedicine and two European Commission PDFs. Their claims are taken from the fetched abstract/excerpt and are labelled accordingly; a human spot-check is advised.
- **Numbers are reported as the source states them.** Where a source is a vendor statement or a single case, the label says so.

---

## 2. System view: who hands what to whom

```mermaid
flowchart LR
  subgraph Site["Hospital site (R2, R3, R4)"]
    A["Patient visit / source record"] --> B["Screen and consent (R2/R3)"]
    B --> C["Capture and verify study data (R4/R2/R3)"]
    C --> D["PI review and sign-off (R1/R3)"]
    D --> E["Safety reporting (R3/R4)"]
  end
  subgraph Coord["Study coordination (R2, R5, R1)"]
    C --> F["Query and discrepancy resolution (R5/R2)"]
    F --> G["Data review, coding, lock (R5)"]
    G --> H["Export / analysis dataset (R5/R8)"]
    D --> I["Site and study progress (R1)"]
  end
  subgraph Data["Hospital data and IT (R6)"]
    J["EHR / FHIR source"] --> K["Connector and mapping (R6)"]
    K --> C
  end
  subgraph Gov["Governance (R10, R11)"]
    B --> L["Consent and access policy (R10)"]
    C --> M["Audit trail and monitoring (R10/R11)"]
    G --> M
  end
  subgraph Design["Study design (R7)"]
    N["Protocol and eCRF design"] --> C
  end
```

The critical insight is that **no role owns the whole chain**. The coordinator owns visit execution, the data manager owns data quality, the PI owns clinical accountability, the data steward owns the connection, and compliance owns the evidence. The product's value is to make the handoffs visible and auditable without adding a new silo.

---

## 3. Role and persona catalogue

### 3.1 Role map (R1–R13)

Priority terms: **Primary** = must be usable in the MVP; **Secondary** = must have a thin, read-mostly path; **Deferred** = data model ready, UI later.

| ID | Role (04 §1) | Core job in one line | Where the time goes | MVP priority | Main screens | Main FRs |
|---|---|---|---|---|---|---|
| R1 | Principal investigator | Know whether the study is safe, on track and audit-ready | Oversight, sign-off, safety, site performance | Secondary (thin dashboard + sign-off) | UI-001, UI-002, UI-006 | FR-002, FR-026, FR-064 |
| R2 | Study coordinator | Get the right patient through the right visit with complete data | Screening, scheduling, entry, query follow-up | **Primary** | UI-001, UI-002, UI-004, UI-011 | FR-003, FR-020–FR-023, FR-030–FR-033 |
| R3 | Treating clinician | Confirm that research data matches the clinical record and act on safety | Eligibility, review, corrections, AE | **Primary** | UI-002, UI-005, UI-006 | FR-021, FR-025, FR-026, FR-052 |
| R4 | Research nurse | Complete visit procedures and eCRF without duplicate entry | Visit checklists, sample workflows, eCRF | **Primary** | UI-002, UI-004, UI-005 | FR-022, FR-023, FR-030–FR-032, FR-052 |
| R5 | Clinical data manager | Make the dataset complete, consistent and lockable | Queries, validation, provenance, coding, lock | **Primary** | UI-006, UI-008, UI-001 | FR-031, FR-033–FR-035, FR-038, FR-057 |
| R6 | Hospital data engineer / steward | Connect a source and keep it trustworthy | Source config, FHIR, terminology, pipeline health | Secondary (configuration path) | UI-007, UI-008 | FR-040–FR-046 |
| R7 | Trial designer / researcher | Turn a protocol into an operable study | Protocol, eligibility, visits, eCRF, versions | Secondary (read/configure path) | UI-003, UI-011 | FR-010–FR-018 |
| R8 | Biostatistician / bioinformatician | Get a reproducible, documented analysis dataset | Cohorts, exports, survival/genomics | Deferred | UI-009 | FR-060–FR-068 |
| R9 | Molecular tumour board member | Reach and record an evidence-based treatment option | Case review, variant interpretation, decision | Deferred (component-ready) | UI-010 | FR-070–FR-076 |
| R10 | Admin / compliance officer | Prove access, consent, retention and audit are controlled | IAM, policy, audit, consent, retention | Secondary (audit/consent views) | UI-012, UI-013 | FR-001, FR-027, FR-038, FR-063 |
| R11 | Monitor / auditor | Verify source and process without disrupting the site | SDV, audit review, issue follow-up | Secondary (read-only) | UI-006, UI-002 | FR-028, FR-038, FR-064 |
| R12 | Sponsor / funder | See progress without seeing patient data | Aggregate reporting | Deferred | UI-001 (read-only) | FR-002, FR-060 |
| R13 | Patient / caregiver (optional) | Understand the trial, consent, report outcomes, withdraw | eConsent, ePRO, visit info | Deferred | UI-014 | FR-027, FR-080–FR-082 |

### 3.2 Primary personas

#### R2 — Study coordinator ("the hub")

| Field | Description |
|---|---|
| **Context** | Works at one or more sites; coordinates several studies at once; is the main contact for the sponsor/CRO, the PI and the clinical team. Often the person who knows where every data point lives. [GK, high confidence] |
| **Goal** | Get each participant through the visit schedule with complete, correct data, and keep queries and monitoring visits from consuming the day. |
| **What the day looks like** | Checks the screening list; books visits; prepares source documents; chases missing assessments; enters or checks eCRF data; answers queries; prepares for monitoring. The work is interruption-heavy and deadline-driven. [INFERRED from S5/S6] |
| **Constraints** | Many systems, few logins, fixed visit windows, competing studies, limited back-up. Uses workarounds (spreadsheets, local trackers) that are invisible to the sponsor. [VERIFIED for system count, S6; workaround detail GK] |
| **Design hypothesis** | "I do not need another system to check. Show me what is due today, what is missing, and what the source says, in one place, and let me finish the visit before I leave." [DESIGN HYPOTHESIS — not a quote] |
| **Success looks like** | Zero re-typing of data already in the EHR; one worklist for screening, visits and queries; every query answerable from the same screen; time-to-data measured in hours, not weeks. |
| **Screens and FRs** | UI-001 (my work), UI-002 (participant), UI-004 (capture), UI-011 (screening); FR-002–FR-005, FR-020–FR-023, FR-030–FR-033, FR-037. |
| **Workflows** | WF-01, WF-02, WF-04, WF-08. |
| **What would make them reject it** | Another login; duplicate entry; a dashboard that shows data but cannot act; a workflow that does not match the visit. |

#### R4 — Research nurse ("the visit owner")

| Field | Description |
|---|---|
| **Context** | Runs study procedures at the visit: consent support, samples, assessments, vitals, questionnaires, documentation. May also be the person who completes the eCRF. In smaller sites, R2 and R4 are the same person. [INFERRED; role boundaries vary] |
| **Goal** | Complete every required procedure in the visit window and hand clean data to the coordinator/data manager without a second pass. |
| **What the day looks like** | Visit checklist, sample collection and labelling, source documentation, eCRF completion, follow-up tasks. Interruptions from clinic duties are normal. [INFERRED] |
| **Constraints** | Clinical care comes first; study tasks are fitted around it. Keyboard access and speed matter; a form that requires a mouse is a tax on every visit. [INFERRED] |
| **Design hypothesis** | "At the end of the visit I want the study data done, not a pile of forms to finish later." [DESIGN HYPOTHESIS] |
| **Success looks like** | Visit checklist drives the form; AI-proposed values are clearly labelled as unverified; accept/correct/reject is fast and keyboard-first; the audit trail is automatic. |
| **Screens and FRs** | UI-002, UI-004, UI-005; FR-022–FR-026, FR-030–FR-032, FR-037, FR-050–FR-053. |
| **Workflows** | WF-01, WF-07, WF-08. |
| **What would make them reject it** | Unverified AI values that look like confirmed data; a form that is slower than the current one; losing entered data on a timeout. |

#### R3 — Treating clinician ("the accountable reviewer")

| Field | Description |
|---|---|
| **Context** | Sees the patient in clinic; decides eligibility; may delegate data entry but remains clinically accountable alongside the PI. In oncology, also the person who acts on safety findings. [VERIFIED for investigator responsibility, S1; delegation detail GK] |
| **Goal** | Confirm that what the study records is clinically true, and act quickly when the patient's condition or safety changes. |
| **What the day looks like** | Clinic, multidisciplinary meetings, procedures. Study review is a short, high-value interruption, not a data-entry session. [INFERRED] |
| **Constraints** | Very limited time; needs the evidence next to the value; cannot read a 20-field form to find one discrepancy. |
| **Design hypothesis** | "Show me only what needs my clinical judgement, with the source next to it. Do not make me re-read the whole record." [DESIGN HYPOTHESIS] |
| **Success looks like** | Review queue sorted by clinical risk and due date; one-click evidence; sign-off with an auditable e-signature; AE/SAE escalation in the same flow. |
| **Screens and FRs** | UI-002, UI-005, UI-006; FR-021, FR-025, FR-026, FR-051–FR-053. |
| **Workflows** | WF-01, WF-02, WF-08. |
| **What would make them reject it** | Being asked to verify fields that do not need clinical judgement; no clear "accepted by whom and when"; safety reporting separated from the clinical view. |

#### R5 — Clinical data manager ("the quality gate")

| Field | Description |
|---|---|
| **Context** | Owns data cleaning, query management, coding, external data reconciliation and database lock. Works across sites and studies. [VERIFIED for CDM scope, S23] Dutch academic EDC options include Castor (used by six UMCs, including Erasmus MC [S19]) and LogiqSuite (four-eyes data control and real-time study monitoring [S20]). |
| **Goal** | Deliver a complete, consistent, documented dataset that can be locked and analysed, without an endless query loop. |
| **What the day looks like** | Reviews validation output, issues and answers queries, reconciles external data (labs, imaging), checks coding, chases sites, prepares lock. [VERIFIED, S23] |
| **Constraints** | Query volume is high and query yield is low. In one large dataset, **42% of queries led to a data change**, automatic queries were less efficient than manual ones (32% vs 65%), and all queries changed only **1.7% of data points** [VERIFIED, S8]. Monitoring strategy also shifts workload: targeted SDV produced about **4× more queries per study** than full SDV (132 ± 101 vs 34 ± 26) [VERIFIED, S9]. |
| **Design hypothesis** | "Do not send me a query I can answer from the evidence. Show me the source, the rule, the history and the site, and let me resolve a batch." [DESIGN HYPOTHESIS] |
| **Success looks like** | Query queues by site/field/age; source evidence attached; root-cause view; fewer queries per 100 fields; faster cycle time; a lock checklist that is actually complete. |
| **Screens and FRs** | UI-006, UI-008, UI-001; FR-031, FR-033–FR-035, FR-038, FR-057, FR-064. |
| **Workflows** | WF-02, WF-03 (mapping review), WF-09. |
| **What would make them reject it** | A wall of low-value alerts; no batch actions; no provenance; an export that cannot be reproduced. |

### 3.3 Secondary personas

| ID | Persona | Context and goal | What the MVP must give them | Main FRs |
|---|---|---|---|---|
| **R1** | Principal investigator | Accountable for trial conduct and data integrity [S1]. Needs a trustworthy, low-effort view of safety, recruitment, site performance and open issues, plus sign-off. | Study dashboard with exceptions first; review/sign-off queue; audit-ready evidence; no patient identifiers beyond need. | FR-002, FR-026, FR-064 |
| **R7** | Trial designer / researcher | Converts a protocol into study configuration, eligibility, visits and eCRFs. Needs versioning and amendment control. | Read/configure path for the study used in the MVP; clear version and effective-date display. Full designer is later. | FR-010–FR-018 |
| **R6** | Hospital data engineer / steward | Connects sources, maps terminology and keeps pipelines healthy. Dutch hospitals have diverse IT systems and variable EHR configuration, and much information is unstructured [VERIFIED, S15]. PLUGIN standardises to FHIR and unlocks via vantage6, with 28 hospitals connected [VERIFIED, S16]. | Connection status, mapping review queue, error/retry log, lineage. | FR-040–FR-046 |
| **R10** | Admin / compliance officer | Must prove IAM, consent, retention and audit are controlled. | Role/permission admin, consent status, audit search, retention policy view. | FR-001, FR-027, FR-038, FR-063 |
| **R11** | Monitor / auditor | Verifies source and process; needs read-only access to source, eCRF and audit trail without disrupting the site. | Read-only source/eCRF comparison, audit trail, issue history. | FR-028, FR-038, FR-064 |

### 3.4 Deferred personas

| ID | Persona | Why deferred | What to keep ready now |
|---|---|---|---|
| **R8** | Biostatistician / bioinformatician | Needs analysis-ready exports and cohort tooling, not the first capture loop. | Versioned dataset export, provenance, documented schema (FR-035, FR-067). |
| **R9** | Molecular tumour board member | High clinical value but a separate module; ESMO recommends structured reports, interdisciplinary review and follow-up [S10]. | Clinical/genomic data model and decision-record fields (FR-070–FR-076). |
| **R12** | Sponsor / funder | Aggregate reporting only; no patient-level need in MVP. | Study-level metrics and role-scoped dashboard (FR-002, FR-060). |
| **R13** | Patient / caregiver | eConsent/ePRO is optional and adds regulatory and accessibility scope; rare-cancer patients are geographically dispersed and decentralised elements can reduce burden but raise digital-inclusion risk [S14]. | Consent data model, withdrawal state, ePRO-ready participant record (FR-027, FR-080–FR-082). |

### 3.5 Role conflicts to keep visible

| ID | Conflict | Why it matters | D5 position |
|---|---|---|---|
| C-D5-1 | 04 §1 lists the PI first; the burden evidence points to R2/R4/R5. | Designing for the PI would optimise the wrong screen. | [CONFLICT] Resolve for design: R2/R4 first, R1 as accountable owner. Keep 04 numbering. |
| C-D5-2 | In some sites the coordinator enters data; in others the nurse or clinician does; in others a central trial bureau does. | A hard-coded role model will not deploy. | [CONFLICT] Make role-to-task assignment configurable per study/site. Validate with T09 (Q-D5-01). |
| C-D5-3 | ICH makes the investigator responsible, but delegation is allowed and common [S1]. | "Who signed" and "who entered" are different questions. | Model both actor and accountability; audit trail records both. |
| C-D5-4 | Functional roles overlap: a small site may have one person as R2+R4; a large site may split R2/R5. | Personas must not become permissions. | Separate persona (design) from role (authorisation). D7 owns the permission matrix. |

### 3.6 Segment view: where these roles actually sit

The same role label can mean very different capacity in different organisations. This matters for onboarding, pricing and the minimum viable workflow.

| Segment | Typical roles present | What they need from the product | Design / commercial implication |
|---|---|---|---|
| **Academic UMC** (e.g. Erasmus MC) | All R1–R13, often a trials bureau, data steward and MTB | Integration with existing EDC/EHR, governance, audit, research IT support | Highest capability, highest integration bar; Castor is likely installed [S19] |
| **Regional / general hospital** | R2 and R4 often combined; R3 part-time; no local data steward | Simple onboarding, low local IT, shared support, a worklist that fits a small team | Minimise configuration; do not require a local admin; remote support model |
| **Specialist cancer centre / network** | R9, R8, R1, R5, a trials unit | MTB view, cohort and genomic data, cross-site collaboration | Later module; strong anchor for rare-cancer networks [S12, S13] |
| **Sponsor / CRO** | R12, R5, monitors (R11) | Aggregate oversight, query oversight, audit access | Read-only, role-scoped views; not the first build |
| **Patient / caregiver** | R13 | Clear information, consent, ePRO, withdrawal | Deferred; hybrid and accessible by design [S14] |

All segment descriptions except the Castor fact are **[INFERRED]** from the role definitions and the Dutch hospital landscape; T09 must validate them.

---

## 4. Jobs-to-be-Done

### 4.1 The job map

The platform supports nine jobs across the study lifecycle. The MVP covers jobs J1–J5 and the evidence half of J6–J7.

| Job | Job statement | Main roles | MVP |
|---|---|---|---|
| J1 | **Find and screen** — When a new patient arrives, I want to know quickly whether they fit a study, so I can offer the option without delaying care. | R2, R3, R7 | Must |
| J2 | **Consent and enrol** — When a patient is eligible, I want consent recorded correctly and the participant created, so the study starts on a valid basis. | R2, R3, R10 | Must (status); eConsent later |
| J3 | **Capture the visit once** — When a study visit happens, I want the required data captured from the source, so I do not transcribe it twice. | R4, R2 | Must |
| J4 | **Verify AI-proposed values** — When the system proposes a value, I want to see the evidence and accept/correct/reject it, so the data is trustworthy and attributable. | R3, R4, R5 | Must |
| J5 | **Clean and resolve** — When data is missing or inconsistent, I want to resolve it from evidence in a batch, so the dataset becomes lockable. | R5, R2 | Must |
| J6 | **Oversee and sign off** — When I am accountable for the study, I want exceptions and sign-off in one view, so I can act without reading every record. | R1, R3 | Should |
| J7 | **Report safety** — When a safety event occurs, I want to capture and escalate it inside the timeline, so the patient is protected and the record is complete. | R3, R4, R5 | Should |
| J8 | **Decide in the tumour board** — When a patient is profiled, I want clinical, genomic and trial evidence in one view and a recorded decision. | R9, R3 | Could |
| J9 | **Reuse the data** — When the study ends, I want a documented, reproducible dataset for analysis and secondary use. | R5, R8 | Could |

### 4.2 JTBD by role

| Role | Job statement (When … I want … so I can …) | Current workaround | Success measure | FRs |
|---|---|---|---|---|
| **R1** | When I review a study, I want the exceptions and safety signals first, so I can meet my oversight duty in minutes, not hours. | Emails, spreadsheets, ad-hoc reports, site calls. | Time to review a study; number of issues found before monitoring; sign-off turnaround. | FR-002, FR-026, FR-064 |
| **R2** | When a patient is due, I want one worklist of screening, visits and queries, so I can finish each visit on time and avoid missed items. | Local trackers, calendars, EDC reminders, memory. | Missed assessments per visit; time to complete a visit; open queries per participant. | FR-002–FR-005, FR-020–FR-023, FR-033 |
| **R3** | When I am asked to review a value or an eligibility decision, I want the source evidence and the clinical context in one place, so I can decide and sign without hunting. | Paper/PDF source, EHR tabs, messages from the coordinator. | Review time per case; correction rate; time to eligibility decision. | FR-013, FR-021, FR-026, FR-051–FR-053 |
| **R4** | When I run a visit, I want the checklist to drive the form and the source to pre-fill it, so I do not re-type data after the patient leaves. | Paper source, then EDC entry; copy/paste; dual screens. | Time per form; duplicate-entry count; data available at end of visit. | FR-022, FR-023, FR-030–FR-032, FR-052 |
| **R5** | When data fails a check, I want the evidence, the rule and the history together, so I can resolve it once and not re-query. | Query listings, emails to sites, spreadsheets, manual reconciliation. | Query rate per 100 fields; query cycle time; re-query rate; time to lock. | FR-031, FR-033–FR-035, FR-038, FR-057 |
| **R6** | When I connect a source, I want to see mapping, lineage, failures and retries, so I can keep the pipeline trustworthy without reading logs. | Interface engines, custom scripts, tickets to IT. | Time to onboard a FHIR source; mapping error rate; pipeline uptime. | FR-040–FR-046 |
| **R7** | When I design a study, I want to reuse versioned modules and preview the participant workflow, so the study is operable before the first patient. | Word protocol, EDC build, manual consistency checks. | Build time; number of amendments caused by design errors. | FR-010–FR-018 |
| **R8** | When I need an analysis dataset, I want a versioned export with documented provenance, so the analysis is reproducible. | Ad-hoc extracts, manual documentation, analyst memory. | Time to reproduce an analysis; number of undocumented changes. | FR-060–FR-068 |
| **R9** | When a case reaches the MTB, I want clinical, variant and trial evidence in one view and a structured decision record, so the recommendation is consistent and auditable. | Slides, PDFs, multiple databases, separate report. | Time from result to discussion; proportion with actionable recommendation; decision documented. | FR-070–FR-076 |
| **R10** | When I am audited, I want to show who had access, what changed and why, so I can evidence compliance without reconstructing history. | Log extracts, manual evidence packs. | Time to produce an audit pack; number of missing evidence items. | FR-001, FR-027, FR-038, FR-063 |
| **R11** | When I verify a site, I want read-only source-to-eCRF comparison and the audit trail in one pass, so I can focus on risk, not retrieval. | On-site chart review, screenshots, paper. | SDV time per participant; findings per visit; time to close findings. | FR-028, FR-038, FR-064 |
| **R12** | When I fund or sponsor a study, I want aggregate progress without patient-level data, so I can report without breaching privacy. | Periodic reports, meetings. | Reporting cycle time; data freshness. | FR-002, FR-060 |
| **R13** | When I consider or join a trial, I want clear information, easy consent and a simple way to report outcomes or withdraw, so participation fits my life. | Paper information, phone calls, clinic visits. | Consent comprehension; ePRO completion; withdrawal handled correctly. | FR-027, FR-080–FR-082 |

### 4.3 The core job, stated once

> **When a patient is seen for a study visit, I want the study data captured once from the clinical source and verified by a human, so the site spends its time on patients and the sponsor receives data it can trust.**

This is the job MVP B exists to do. Every screen in the first release should be traceable to it.

---

## 5. Pain points

### 5.1 Pain-point register

Severity: **Critical** = blocks trust, safety or adoption; **High** = major time or quality cost; **Medium** = friction; **Low** = annoyance. Frequency is per visit/participant/study as stated.

| ID | Pain point | Who | Evidence | Severity | Frequency | Current workaround | Design implication | FRs |
|---|---|---|---|---|---|---|---|---|
| **P1** | Duplicate data entry / transcription from EHR or paper into the eCRF | R2, R4 | ICH E6(R3) says avoid unnecessary transcription [S1]. Up to 70% of data entered into EDC systems originates from EHRs and other sources, according to a vendor expert quoted by ACRP [VERIFIED as a statement, S7; not an independent measurement]. | Critical | Every visit | Copy/paste, dual screens, paper source forms | Pre-fill from source with evidence; make acceptance the default action | FR-030–FR-032, FR-037, FR-050–FR-054 |
| **P2** | Too many systems and context switches | R2, R4, R5 | Coordinators use an average of 14 systems/apps (8 internal, 6 external; range 8–20); one visit used 8 systems + 2 paper resources [S6]. | Critical | Every visit | Alt-tab, printed lists, local trackers | One worklist; embedded evidence; no new login | FR-004, FR-005, FR-036, FR-041 |
| **P3** | Low-yield queries and reconciliation churn | R5, R2 | 42% query efficacy; automatic queries 32% vs manual 65%; all queries changed 1.7% of data points [S8]. Targeted SDV produced ~4× more queries than full SDV [S9]. | High | Daily/weekly | Batch query answers, email, calls | Evidence-linked queries; root-cause grouping; suppress low-value checks | FR-031, FR-033, FR-057 |
| **P4** | AI output without provenance or a clear verified state | R3, R4, R5, R10 | Regulators require attributable, traceable source records and audit trails [S1]; AI traceability requires model/config/input/output/reviewer [FR-058]. No public evidence that current extraction tools expose spans consistently [INFERRED]. | Critical | Every AI value | Manual check of source; trust the model or reject the feature | Evidence span; confidence; explicit "AI proposal — not verified"; immutable review record | FR-051–FR-053, FR-058, FR-059 |
| **P5** | Missed visits/assessments and protocol deviations | R2, R4, R1 | Visit windows and required assessments are protocol-critical (FR-014, FR-023). Missed assessments are a recognised source of protocol deviation and a common monitoring finding [GK, high confidence]; no Dutch baseline is available. | High | Per visit | Checklists, calendars, memory | Visit-driven forms; outstanding-item list; escalation | FR-014, FR-022, FR-023, FR-064 |
| **P6** | Unit, calculation and language mismatches | R2, R4 | Coordinators perform conversions (lab units), calculations (e.g. BSA), and translations (pathology wording) before entry [S6]. | High | Many visits | Calculator, local conversion sheet, manual translation | Unit-aware fields; calculated fields with formula provenance; Dutch/English labels | FR-031, FR-043, FR-050 |
| **P7** | Rare-cancer recruitment is slow and dispersed | R1, R2, R7 | Rare cancers are ~24% of EU cancers in 2000–07 (RARECAREnet 2017 [S24]); an earlier estimate is 22% and 541,000 new cases/year (EU27, 1988–2002 data [S12]); the EU+UK figure often quoted is ~650,000/year [S25]. Five-year survival is 47% vs 65% for common cancers, and single centres cannot accrue enough patients [S12]. Basket/umbrella/platform designs and registries help [S13]. | High | Study lifetime | Manual chart review, referrals, networks | Explainable eligibility; cross-site screening; cohort definitions | FR-013, FR-017, FR-060, FR-076, FR-079 |
| **P8** | PI oversight is squeezed into fragments of time | R1, R3 | ICH assigns accountability for conduct and data integrity to the investigator [S1]; clinical schedules leave little room for study review [INFERRED]. | High | Weekly | Email, meetings, ad-hoc reports | Exception-first dashboard; sign-off queue; mobile-tolerant review | FR-002, FR-026 |
| **P9** | Consent is complex, granular and revocable | R2, R3, R10 | Consent must be written, dated and signed; electronic means only as national law allows; withdrawal at any time without detriment [S2, S22]. | Critical | Per participant and on amendment | Paper ICF, scanned PDFs, local registers | Consent status per purpose; re-consent tasks; withdrawal propagation | FR-027, FR-063, FR-082 |
| **P10** | MTB evidence is scattered and turnaround is long | R9, R3 | ESMO recommends interdisciplinary MTBs, structured reports and follow-up [S10]. In a 34-study meta-analysis, the 9 studies that used similar definitions reported median turnaround of 12–115 days [S11]. | Medium (deferred) | Per case | Slides, PDFs, multiple databases | One case view; evidence cards; structured decision | FR-070–FR-076 |
| **P11** | Source connection and mapping are slow and fragile | R6 | Dutch hospitals have diverse IT systems, variable EHR configuration and much unstructured information; exchange is complex and labour-intensive [S15]. PLUGIN standardises to FHIR and connects 28 hospitals [S16]. | High | Per site | Custom interfaces, manual mapping, tickets | Connector health; mapping review; lineage; retries | FR-040–FR-046 |
| **P12** | Monitoring is expensive and often low-yield | R5, R11 | In earlier work cited in S8, full SDV updated only ~1.1% of data. Targeted SDV left 0.78% residual error on key data but 1.47% on overall data, and shifted workload to queries [S8, S9]. | Medium | Per monitoring cycle | On-site review, manual sampling | Risk-based views; source comparison; audit trail | FR-028, FR-038, FR-064 |
| **P13** | Patient participation burden and digital exclusion | R13 | Rare-cancer patients are geographically dispersed; decentralised/hybrid elements can reduce travel but need digital inclusion safeguards [S14]. | Low (deferred) | Per patient | Travel, phone, paper questionnaires | Hybrid design; accessibility; no smartphone-only path | FR-080–FR-082 |

### 5.2 Conflicts in the evidence

| ID | Conflict | Position in D5 |
|---|---|---|
| **C-D5-5** | "eSource/EHR-to-EDC saves time" vs "AI extraction adds review work". Savings are real in integrated transfer (61% elapsed-time reduction in a single-site case study of 52 patients [S4]), but AI extraction still needs a human decision for every value. | Treat **net review time per accepted value** as the metric. Do not reuse the 61% as a product promise. Measure both capture time and verification time. |
| **C-D5-6** | "Fewer queries" vs "targeted monitoring creates more queries". S4 says eSource can reduce the volume of automated and manual queries and the need for transcription; targeted SDV produced ~4× more queries per study [S9]. | Optimise query **yield and cycle time**, not raw query count. Design root-cause grouping and evidence-rich queries. |
| **C-D5-7** | "Electronic consent is allowed" vs "national law decides". CTR permits electronic means, but the procedure must be described and authorised per Member State [S2, S22]. | MVP records consent **status and evidence**, but does not require an e-signature flow. eConsent is a later, validated module. |
| **C-D5-8** | "Central pooling" vs "federated analysis" changes the export workflow. | WF-09 is designed so both are possible; T12/T13 decide. Do not hard-code one model into the UI. |
| **C-D5-9** | **Rare-cancer share and case count.** D2 uses 24% (RARECAREnet 2017, EU 2000–07) and 650,000/year (EU+UK, EPIC/IARC). The EORTC 2013 paper used in D5 gives 22% and 541,000/year (RARECARE, EU27 1988–2002). These are different periods and regions, not a contradiction. | Use 24% as the current headline; show 22%/541,000 when citing the older EORTC paper; state region and years whenever a number is used. |

### 5.3 Top five for MVP B

| Rank | Pain | Why it wins | Requirement anchor |
|---|---|---|---|
| 1 | P1 duplicate entry | Directly attacked by capture-once and AI pre-fill; clearest time saving | FR-030–FR-032, FR-050–FR-054 |
| 2 | P4 AI without provenance | Trust is the adoption gate for AI; without it, reviewers reject the feature | FR-051–FR-053, FR-058 |
| 3 | P2 system sprawl | Defines whether the product is used at all | FR-004, FR-005, FR-036 |
| 4 | P3 query churn | Determines whether data managers see value after capture | FR-033, FR-057 |
| 5 | P5 missed assessments | Direct quality and safety impact, visible to the PI | FR-014, FR-022, FR-023 |

---

## 6. Critical workflows

### 6.1 Workflow index

| ID | Workflow | Trigger | Main roles | Screens | FRs | MVP |
|---|---|---|---|---|---|---|
| **WF-01** | Visit eCRF with AI-pre-populated values | A study visit is due or completed | R4, R2, R3, R5 | UI-002 → UI-005 → UI-004 | FR-022, FR-030–FR-032, FR-037, FR-050–FR-054, FR-058 | **Must** |
| **WF-02** | Resolve a discrepancy between source and eCRF | Validation rule, monitor finding or reviewer doubt | R5, R2, R3, R11 | UI-006 → UI-002 | FR-028, FR-031, FR-033, FR-038 | **Must** |
| **WF-03** | Connect a new FHIR source and approve mappings | A new site or source is added | R6, R5, R10 | UI-007, UI-008 | FR-040–FR-046 | Should |
| **WF-04** | Screen new patients against cohort eligibility | New diagnosis or referral | R2, R3 | UI-011, UI-002 | FR-013, FR-017, FR-021, FR-076 | Should |
| **WF-05** | Tumour board reviews a profiled patient and records a decision | Molecular result is available | R9, R3 | UI-010 | FR-070–FR-076 | Could |
| **WF-06** | PI checks study progress across sites | Weekly oversight or a signal | R1 | UI-001 | FR-002, FR-064 | Should |
| **WF-07** | Consent and re-consent | Eligibility, amendment or withdrawal | R2, R3, R10, R13 | UI-013, UI-002 | FR-027, FR-063, FR-082 | Should (status) |
| **WF-08** | Capture and escalate an adverse event / SAE | Clinical event during or after a visit | R3, R4, R5 | UI-002, UI-004, UI-006 | FR-025, FR-038 | Should |
| **WF-09** | Lock and export an analysis-ready dataset | Study close or interim analysis | R5, R8, R10 | UI-006, UI-009 | FR-034, FR-035, FR-038, FR-067 | Could |

### 6.2 WF-01 — Visit eCRF with AI-pre-populated values

**Purpose:** Complete a study visit with data taken from the source, verified by a human, without a second transcription step. This is journey 1 in 05 §4 and the centrepiece of the MVP demo.

**Trigger:** A visit reaches its window, or the visit is completed and source documents are available.

**Actors (RACI):** R2 accountable for visit coordination; R4 responsible for completion; R3 consulted for clinical values; R5 consulted for data quality; R1 informed. The system supports extraction but never decides.

**Preconditions:** Participant is consented and enrolled; visit schedule and eCRF version are effective; source document is authorised and retrievable; user has role and attribute access.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | R2/R4 | Open the participant and the due visit | UI-002; participant ID, visit, window | Wrong participant or visit | Pseudonymous ID, visit label, window, second identifier |
| 2 | System | Show required items and source documents | Visit template; FHIR/document source | Source unavailable | Clear "source missing" state; do not invent values |
| 3 | System | Propose values with evidence span, confidence and code | Extraction output; FR-051, FR-053 | Wrong value or wrong span | Label "AI proposal — not verified"; show span; abstain when evidence is insufficient |
| 4 | R4/R3 | Accept, correct, reject or defer each value | UI-005; verdict + reason | Rubber-stamping | Keyboard-first verdicts; reasons for correction; batch only for repetitive low-risk fields |
| 5 | System | Write accepted value to the eCRF and record provenance | FR-038, FR-058 | Value enters locked data without review | No value is "confirmed" until a human acts; immutable audit record |
| 6 | R4 | Complete remaining fields and submit the visit | UI-004; validation rules | Missing required field | Inline validation; outstanding-item list; save/resume |
| 7 | System | Update quality status and notify R5 if needed | UI-006; query state | Silent failure | Explicit status; retry-safe; audit |
| 8 | R3/R1 | Review and sign off where required | UI-002/UI-006 | Sign-off without review | Review queue; e-signature with meaning |

**Outputs:** Completed visit eCRF; verified values with source spans; audit trail; open issues list.

**Regulatory / quality constraints:** Source records must be attributable, legible, contemporaneous, original, accurate and complete; changes traceable and explained [S1]. Unnecessary transcription avoided [S1]. AI must not make treatment decisions and must not write back to the EHR (04 §2.6 hard rule).

**Design implications:** One screen must hold source, proposal, target and verdict (UI-005). The visual state for "proposed" must be unmistakably different from "verified" (05 §1). The default path must be fast for the common case and safe for the rare case.

**Current-state pain:** P1, P2, P4, P6.

**Success measures:** Time per completed form; review time per accepted value; acceptance/correction/rejection rate per field; number of fields with evidence; zero unverified values in locked data.

### 6.3 WF-02 — Resolve a discrepancy between source and eCRF

**Purpose:** Resolve a data-quality issue once, with evidence, and leave a record that satisfies a monitor and an auditor.

**Trigger:** A validation rule fires, a monitor raises a finding, or a reviewer doubts a value.

**Actors (RACI):** R5 accountable and responsible for query resolution; R2 responsible for the site answer; R3 consulted; R11 consulted (monitor); R10 informed for audit.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | System | Group findings by participant, field, rule and site | UI-006 | Duplicate or low-value alerts | Root-cause grouping; suppress noisy checks |
| 2 | R5 | Triage: query, correct, close or escalate | Query state | Query sent without evidence | Require linked source or rule |
| 3 | R5 | Send a query with the evidence and the expected action | Query record | Vague query | Structured reason code; source link |
| 4 | R2/R3 | Answer from the source, or correct the eCRF | UI-006/UI-002 | Answer without source | Source reference required for critical fields |
| 5 | R5 | Verify and close; or re-query with a reason | Audit trail | Re-query loop | Re-query reason; cycle-time metric |
| 6 | R11 | Sample or review closed queries read-only | UI-006 | Monitor cannot see history | Full audit and source link |
| 7 | R10 | Audit access and changes | UI-012 | Missing evidence | Immutable log |

**Outputs:** Resolved query with evidence; updated eCRF; audit trail; quality metrics.

**Constraints:** Audit trail must show who, what, when and why [S1]; queries are a quality signal, not a punishment. Query yield is low in current practice [S8], so the design must reduce noise, not just route it faster.

**Design implications:** Batch actions; evidence panel; reason codes; age and cycle-time visibility; no dead ends.

**Current-state pain:** P3, P12.

**Success measures:** Query rate per 100 fields; query yield; cycle time; re-query rate; proportion of queries with a source link.

### 6.4 WF-03 — Connect a new FHIR source and approve mappings

**Purpose:** Add a hospital source and make its data usable without bespoke code, with human approval of mappings and visible lineage.

**Trigger:** A new site joins, or a new source system is authorised.

**Actors (RACI):** R10 accountable for access/DPIA; R6 responsible for connection; R5 responsible for mapping approval; R7 consulted for study data needs.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | R6 | Register the source and credentials | UI-007 | Wrong endpoint or scope | Endpoint test; least privilege |
| 2 | System | Discover resources and profile the data | FHIR metadata; sample only | Silent gaps | Coverage report; no real patient data in test |
| 3 | R6 | Map source fields to standard concepts | UI-008; FR-043 | Wrong concept | Suggested mapping + human approval |
| 4 | R5 | Review and approve mappings | Mapping version | Unapproved mapping used | Versioned, approved-only mappings |
| 5 | System | Run a conformance test and a dry run | FR-041, FR-044 | Pipeline passes but data wrong | Test suite; sample comparison |
| 6 | R6 | Monitor health, failures and retries | UI-007; FR-045 | Silent failure | Alerts; retry; lineage |
| 7 | R10 | Record access basis and retention | UI-012 | Unauthorised access | Policy enforcement; audit |

**Outputs:** Connected source; approved mappings; lineage; monitoring.

**Constraints:** FHIR R4/mCODE and terminology mapping are P0 [FR-040, FR-043]. Dutch hospitals differ in IT and EHR configuration [S15]; PLUGIN's model (standardise to FHIR, unlock via vantage6, 28 hospitals) is a real reference [S16]. Source provenance is required per value (FR-046).

**Design implications:** A configuration console, not a developer tool; mapping suggestions with human approval; plain-language errors.

**Current-state pain:** P11.

**Success measures:** Time to connect a conformant source; mapping error rate; pipeline uptime; proportion of values with lineage.

### 6.5 WF-04 — Screen new patients against cohort eligibility

**Purpose:** Find eligible patients quickly and explainably, without a black-box score, across a dispersed rare-cancer population.

**Trigger:** A new diagnosis, referral or updated molecular result.

**Actors (RACI):** R2 responsible for the screening list; R3 accountable for eligibility; R7 consulted for criteria; R1 informed.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | System | Surface potential candidates from authorised sources | UI-011; FR-013, FR-076 | False negatives or privacy leak | Explainable criteria; access control |
| 2 | R2 | Review criterion by criterion | Eligibility view | Missing data treated as "no" | Met / unmet / unknown, with source |
| 3 | R3 | Confirm eligibility or record a clinical exception | Decision record | Undocumented override | Reason required; audit |
| 4 | R2 | Offer participation and start consent | UI-002/UI-013 | Approaching the wrong patient | Care-team confirmation; no direct patient contact without approval |
| 5 | System | Record screen failure reason | Registry | Lost learning | Structured reasons; aggregate view |

**Outputs:** Screening decision with evidence; screen-failure record; audit.

**Constraints:** No black-box scores [FR-076]; eligibility must be explainable. Rare-cancer recruitment needs networks and small-population workflows [S12, S13].

**Design implications:** Criterion cards; unknown state distinct from unmet; no auto-contact; site-scoped visibility.

**Current-state pain:** P7.

**Success measures:** Time per screened patient; proportion of decisions with complete evidence; screen-failure reasons captured; eligible-to-consented conversion.

### 6.6 WF-05 — Tumour board reviews a profiled patient and records a decision

**Purpose:** Bring clinical, genomic, imaging and trial evidence into one case view and produce a structured, auditable recommendation.

**Trigger:** A molecular profiling result is available.

**Actors (RACI):** R9 responsible for the recommendation; R3 accountable for the treating decision; R8 consulted for interpretation; R10 informed for consent/data use.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | System | Assemble the case: history, variants, prior treatment, trials | UI-010; FR-070–FR-076 | Missing or stale data | Freshness timestamp; source links |
| 2 | R8/R9 | Review variant evidence and actionability | Evidence cards | Unstructured or biased evidence | Evidence levels; source citation; no black box |
| 3 | R9 | Discuss in the board | Meeting view | Decision not captured | Structured report template |
| 4 | R9 | Record recommendation and alternatives | Decision record | Ambiguous decision | Required fields; e-signature |
| 5 | R3 | Accept, modify or reject in the care plan | Care-plan link | Recommendation mistaken for order | Explicit "recommendation, not order" |
| 6 | R9/R5 | Follow up on implementation and outcome | Registry | No learning loop | Follow-up fields; quality indicators |

**Outputs:** Structured MTB report; decision record; follow-up status.

**Constraints:** ESMO recommends interdisciplinary expertise, a structured report, follow-up and quality indicators including turnaround and trial enrolment [S10]. Median turnaround varies widely [S11]. This is a later module; MDR scope must be decided before building decision support [NFR-04].

**Design implications:** Composition layer over existing viewers; no custom genomics browser in MVP; record the decision, not just the discussion.

**Current-state pain:** P10.

**Success measures:** Time from result to discussion; proportion with actionable recommendation; proportion enrolled in a trial; decision documentation completeness.

### 6.7 WF-06 — PI checks study progress across sites

**Purpose:** Give the accountable investigator a trustworthy, exception-first view so oversight takes minutes.

**Trigger:** Weekly review, a safety signal, a monitoring finding or a site concern.

**Actors (RACI):** R1 accountable; R2/R5 consulted for detail; R10 informed for audit.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | System | Show study status: enrolment, sites, open issues, safety, data completeness | UI-001 | Vanity metrics; stale data | Freshness; definitions; drill-down |
| 2 | R1 | Review exceptions first | Exception queue | Missing the important signal | Risk-based ordering; no wall of green |
| 3 | R1 | Open a participant or issue | UI-002/UI-006 | Unauthorised data exposure | Role/attribute access; minimum necessary |
| 4 | R1 | Assign an action or sign off | Task/decision | Action lost | Task with owner and due date; audit |
| 5 | System | Record oversight evidence | Audit trail | No evidence of oversight | Immutable log |

**Outputs:** Oversight record; actions; sign-off.

**Constraints:** Investigator accountability for conduct and data integrity [S1]; access must be role- and attribute-based [FR-001]. One study may span sites with different permissions [FR-005].

**Design implications:** Exceptions over totals; definitions visible; one-click drill-down; mobile-tolerant.

**Current-state pain:** P8.

**Success measures:** Time to complete a study review; issues detected before monitoring; sign-off turnaround; proportion of actions closed on time.

### 6.8 WF-07 — Consent and re-consent

**Purpose:** Ensure participation has a valid, current and revocable basis, and that the data workflow respects it.

**Trigger:** Eligibility, protocol amendment, participant withdrawal, or a change in data use.

**Actors (RACI):** R10 accountable for policy; R3 responsible for the consent discussion; R2 responsible for documentation; R13 consulted/participating.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | R3/R2 | Confirm capacity and provide information | UI-013/UI-002 | Incomplete information | Checklist; approved version |
| 2 | R3/R2 | Obtain and document consent | Consent record | Missing signature or date | Required fields; version; witness if needed |
| 3 | System | Record consent per purpose and version | FR-027 | Over-broad use | Granular purposes; expiry/review date |
| 4 | R2 | Trigger re-consent on amendment | Task | Missed re-consent | Amendment impact list; due dates |
| 5 | R13 | Withdraw or change consent | UI-014 (later) | Withdrawal not propagated | Immediate state change; downstream flags |
| 6 | R10 | Audit consent and use | UI-012 | Unverifiable history | Immutable record |

**Outputs:** Valid consent record; re-consent tasks; withdrawal state.

**Constraints:** Consent must be written, dated and signed; electronic means only as national law allows; withdrawal without detriment [S2, S22]. The CTR requires the procedure to be described and authorised per Member State [S22].

**Design implications:** Status-first in MVP; no e-signature requirement; clear separation of "consent recorded" from "consent verified". Do not block the pilot on eConsent.

**Current-state pain:** P9.

**Success measures:** Proportion of participants with current consent; re-consent completion; withdrawal propagation time; audit completeness.

### 6.9 WF-08 — Capture and escalate an adverse event / SAE

**Purpose:** Protect the participant and meet reporting clocks without a separate safety silo.

**Trigger:** An adverse event or serious adverse event is identified during or after a visit.

**Actors (RACI):** R3 accountable and responsible for clinical assessment and causality; R4 responsible for documentation; R5 consulted for reconciliation and data quality; R1 informed; sponsor safety function informed.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | R3/R4 | Identify and record the event | UI-004/UI-002 | Under-reporting | Prompt in visit flow; free-text plus structured fields |
| 2 | R3 | Assess seriousness and causality | AE form | Inconsistent assessment | Decision support (not decision-making); definitions |
| 3 | System | Start the clock and notify the safety owner | Alert/task | Late reporting | Timestamp; escalation; no silent queue |
| 4 | R3/R5 | Complete the SAE report and follow-up | SAE record | Missing information | Required fields; follow-up task |
| 5 | R5 | Reconcile with the eCRF and source | Query/link | Duplicate or conflicting records | Single participant timeline |
| 6 | R10/R11 | Audit the trail | Audit log | No evidence | Immutable record |

**Outputs:** AE/SAE record; escalation evidence; follow-up; audit.

**Constraints:** The investigator reports an SAE to the sponsor **not later than 24 hours** after obtaining knowledge, unless the protocol says otherwise [S3]. The sponsor reports fatal/life-threatening SUSARs **within 7 days** and other SUSARs **within 15 days** [S2, S21]. ICH E6(R3) requires source records and traceability [S1]. The platform does not replace the sponsor's pharmacovigilance system.

**Design implications:** Safety must be reachable from the participant view; clocks visible; escalation named; no dead-end form. This is a **should**, not a must, for the first demo, but the data model must support it from day one.

**Current-state pain:** P5 (missed events), P2 (separate safety systems).

**Success measures:** Time from event awareness to report; proportion of reports complete at first submission; overdue items; reconciliation errors.

### 6.10 WF-09 — Lock and export an analysis-ready dataset

**Purpose:** Turn cleaned study data into a documented, reproducible dataset, with provenance and access control.

**Trigger:** Interim analysis, study close, or a data-access request.

**Actors (RACI):** R5 responsible for lock; R8 responsible for analysis needs; R10 accountable for access; R1 informed.

**Steps**

| # | Actor | Action | System / data | Failure mode | Control |
|---|---|---|---|---|---|
| 1 | R5 | Run the lock checklist | UI-006 | Hidden open items | Automated checklist across queries, SDV, coding, reconciliation |
| 2 | R5 | Freeze the dataset version | Versioned snapshot | Silent post-lock change | Immutable snapshot; reason for any unlock |
| 3 | R5/R8 | Generate the export with schema and provenance | FR-035, FR-067 | Irreproducible extract | Versioned definitions; checksum; documentation |
| 4 | R10 | Approve access and use | Policy | Unauthorised reuse | Purpose-bound access; audit |
| 5 | R8 | Analyse in a secure workspace or receive an approved export | UI-009/FR-068 | Data leakage | Controlled environment; disclosure control |
| 6 | R10 | Retain and dispose per policy | Retention record | Premature deletion | Retention rules; legal hold |

**Outputs:** Locked dataset; export package; access record.

**Constraints:** CDISC ODM/SDTM export is P0 [FR-035]. OMOP mapping is P1 [FR-065]. Federated and central models are both possible [FR-061, FR-062]; T12/T13 decide. Health-RI's data journey (catalogue, access service, secure processing environments, EHDS 2029) is the Dutch context [S17]. A Dutch common cancer data model reuses openEHR, FHIR, OMOP and CDISC [S18].

**Design implications:** The UI can be simple; the metadata must be rigorous. Do not promise a dataset that cannot be reproduced.

**Current-state pain:** P3, P12.

**Success measures:** Time to lock; number of post-lock changes; time to reproduce an analysis; access decisions documented.

### 6.11 Role × workflow matrix (RACI)

R = responsible, A = accountable, C = consulted, I = informed, – = no role.

| Role | WF-01 | WF-02 | WF-03 | WF-04 | WF-05 | WF-06 | WF-07 | WF-08 | WF-09 |
|---|---|---|---|---|---|---|---|---|---|
| R1 PI | I | I | I | I | I | A | I | I | I |
| R2 Coordinator | A | R | I | R | – | C | R | I | – |
| R3 Clinician | C | C | – | A | A | – | R | A/R | – |
| R4 Nurse | R | I | – | – | – | – | C | R | – |
| R5 Data manager | C | A/R | R | I | – | C | I | C | R |
| R6 Data steward | – | – | R | – | – | – | – | – | – |
| R7 Designer | C | – | C | C | – | – | C | – | – |
| R8 Biostatistician | – | – | – | – | C | – | – | – | R |
| R9 MTB | – | – | – | – | R | – | – | – | – |
| R10 Compliance | I | I | A | I | I | I | A | I | A |
| R11 Monitor | I | C | – | – | – | I | I | – | I |
| R12 Sponsor | – | – | – | – | – | I | – | – | I |
| R13 Patient | – | – | – | – | – | – | C | – | – |

### 6.12 Role × screen matrix (first release)

| Screen | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R10 | R11 |
|---|---|---|---|---|---|---|---|---|---|
| UI-001 Research dashboard | Read | Use | Read | Read | Use | – | Read | Read | Read |
| UI-002 Participant workspace | Read | Use | Use | Use | Read | – | – | Read | Read |
| UI-004 Data capture | – | Use | Use | Use | Read | – | – | – | Read |
| UI-005 AI extraction review | – | Use | Use | Use | Use | – | – | Read | Read |
| UI-006 Data quality workbench | Read | Use | Use | – | Use | – | – | Read | Use |
| UI-007 Integration monitor | – | – | – | – | Read | Use | – | Read | Read |
| UI-008 Mapping workspace | – | – | – | – | Approve | Use | Read | Read | Read |
| UI-011 Screening list | Read | Use | Use | – | – | – | Use | – | Read |
| UI-012 Administration | – | – | – | – | – | – | – | Use | Read |
| UI-013 Consent management | Read | Use | Use | Read | Read | – | – | Use | Read |

Full action-level permissions are D7's role–permission matrix, not D5.

---

## 7. Cross-workflow design requirements

### 7.1 The human-in-the-loop pattern

Every AI-supported workflow uses the same four-part pattern, derived from FR-051–FR-053 and FR-058:

1. **Propose** — the system shows a value, a confidence and a source span. It abstains when evidence is insufficient.
2. **Explain** — the source is visible next to the proposal, with the exact span and the document/record identifier.
3. **Decide** — a named human accepts, corrects, rejects or defers, with a reason where required.
4. **Record** — the decision, actor, time, model version/config, input reference and output are stored immutably.

No exception. A value that has not passed step 3 is never shown as confirmed clinical data (05 §1).

### 7.2 Trust and visual state

| State | Meaning | Visual rule (hand-off to D7) |
|---|---|---|
| Proposed | Machine output, unverified | Distinct accent, "AI proposal — not verified", evidence visible |
| Accepted | Human confirmed | Neutral confirmed state; reviewer and time visible |
| Corrected | Human changed the value | Show original, corrected value, reason |
| Rejected | Human declined the value | Value not used; reason retained |
| Abstained | Not enough evidence | Empty, with "insufficient evidence" and a manual path |
| Stale | Source or mapping changed | Block confirmation until re-reviewed |

### 7.3 Language and accessibility

- **Dutch and English** are required [NFR-08]. Dutch source documents and Dutch clinical wording are first-class, not a translation afterthought.
- **WCAG 2.2 AA** is required [NFR-08]; keyboard-first for high-volume entry (05 §1).
- **Plain language** for errors and queries: say what is wrong, where, and what to do next.
- **No colour-only status** (for example, AI vs verified).

### 7.4 Speed and interruption tolerance

- Save and resume on every form; never lose entered data on a timeout.
- A visit can be completed in short bursts between clinical tasks.
- Batch actions for repetitive, low-risk fields, but not for safety-critical or high-risk fields.
- Every list has a useful empty state and a recovery path.

### 7.5 Data minimisation and role scope

- Show the minimum necessary data for the task; the PI does not need every field, the monitor needs read-only evidence, the sponsor needs aggregates.
- Cross-site views must not expose unauthorised data [FR-005].
- Pseudonymous IDs are the default in research views [FR-020]; re-identification is a controlled, audited action.

---

## 8. Product implications

### 8.1 What D5 means for the next deliverables

| Deliverable | Implication |
|---|---|
| **D6 requirements matrix (T10)** | Add role and workflow columns; use WF-01…WF-09 to derive acceptance criteria; keep the FR IDs unchanged. Prioritise FR-030–FR-033, FR-050–FR-054, FR-038 and FR-051–FR-053. |
| **D7 UX (T11)** | Design UI-002, UI-005, UI-006, UI-008 and UI-011 first (05 §5). Use the role × screen matrix and the six visual states. |
| **D13 MVP (T17)** | Scope the MVP to WF-01 plus WF-02 and a thin WF-06; keep WF-08 in the data model. |
| **D15 open questions (T19)** | Import Q-D5-01…Q-D5-14. |
| **T09 interview guide** | Convert the design hypotheses and Q-D5 items into an interview guide and a stakeholder list. No outreach until Gate 0. |

### 8.2 MVP user scope

| Priority | Scope | Rationale |
|---|---|---|
| **Must** | WF-01 visit capture with AI pre-fill and human verdict; WF-02 discrepancy resolution; audit trail; thin WF-06 PI view | The core job and the trust model |
| **Should** | WF-03 source connection status; WF-04 screening list; WF-07 consent status; WF-08 AE/SAE capture | Required for a credible pilot, not for the first demo |
| **Could** | WF-05 MTB; WF-09 export/lock; eConsent signature; patient portal | Later modules with separate regulatory scope |
| **Won't (first release)** | Treatment recommendations; EHR write-back; a full eCRF builder; a full protocol authoring tool; a custom genomics browser | Out of scope by the hard rule and by build-vs-buy logic |

### 8.3 Success metrics and measurement plan

| Metric | Definition | Baseline source | First target [INFERRED] |
|---|---|---|---|
| Time per completed eCRF form | Median elapsed time from opening to submission | Site observation | 30% lower than the site's current process |
| Review time per accepted value | Seconds per value from proposal to verdict | Instrumented UI | ≤ 20 s for common fields |
| Acceptance / correction / rejection rate | Per field and per site | Instrumented UI | Track, do not target a single number; correction rate is the quality signal |
| Fields with evidence | Proportion of AI-proposed values with a usable span | Instrumented UI | 100% of proposals |
| Query rate | Queries per 100 fields | Data manager baseline | 25% lower, with no loss of critical findings |
| Query cycle time | Median open-to-close time | Query log | 30% lower |
| Time from visit to data available | Visit date to eCRF completion | System log | Same day for routine visits |
| Missed assessments | Required items not completed in window | Visit record | 50% lower |
| PI review time | Minutes per study review | Observation | ≤ 15 min for a stable study |
| Audit completeness | Changes with actor/time/reason where required | Audit log | 100% |

These targets are product hypotheses, not commitments. They must be baselined during the controlled pilot (08 §3, phase 3).

### 8.4 Anti-requirements (what the user does not need)

- A new generic dashboard that cannot act.
- A second place to type the same value.
- An AI score without evidence.
- A treatment recommendation or a "best trial" ranking.
- A patient-facing app in the first release.
- A replacement for the hospital's EDC when integration is possible (FR-036).
- A new identity provider when hospital SSO exists.

### 8.5 Adoption risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| "System 15" | Coordinators already use ~14 systems [S6] | Integrate; embed; do not add a login |
| Trust in AI | One bad value destroys confidence | Evidence, confidence, abstention, human verdict, audit |
| Role mismatch | Task ownership varies by site | Configurable role-to-task mapping |
| Extra work for data managers | Query churn can increase [S9] | Root-cause grouping; suppress low-value checks |
| Regulatory uncertainty | AI decision support may be a medical device [NFR-04] | Keep AI as documentation support, not treatment advice; decide MDR scope before build |
| Dutch-language quality | Dutch notes and letters are the source | Evaluate per field and per site in Dutch; do not assume English performance |
| Small-site capacity | Rare-cancer sites are small and dispersed [S12] | Low-cost deployment; minimal local IT; shared services |

---

## 9. Open questions for D15 (T19)

Each question states why it matters and how it can be answered. Gate 0 approval is required before any interview.

| ID | Question | Why it matters | Who can answer | Method |
|---|---|---|---|---|
| **Q-D5-01** | At Dutch sites, who actually enters and signs study data: coordinator, research nurse, clinician, or a central trial bureau? | Determines the primary persona and permission model. | R2, R4, R5, R1 | Interviews / observation (Gate 0) |
| **Q-D5-02** | Which EDC and EHR systems are installed at the target sites in 2026, and which are politically entrenched? | Integration-first depends on the installed base; Castor is used by six Dutch UMCs including Erasmus MC [S19]. | R6, R5, IT | Desk research + interviews |
| **Q-D5-03** | What is the current baseline time per eCRF form and per query cycle, per site? | Needed to prove the value claim. | R2, R5 | Time study / system logs |
| **Q-D5-04** | What review time per AI-proposed field is acceptable to clinicians and nurses? | Defines the UX target and the business case. | R3, R4 | Usability test |
| **Q-D5-05** | Is Dutch-language extraction acceptable for regulatory source data, or is an English-only workflow required? | Affects model choice, evaluation and validation. | R3, R5, R10 | Interviews + document review |
| **Q-D5-06** | Does the site require hospital-hosted/on-prem deployment, or is an EU cloud acceptable? | Changes architecture and onboarding. | R6, R10, IT | Interviews + D8 |
| **Q-D5-07** | How is consent managed today, and is electronic consent accepted under Dutch implementation practice? | Determines whether eConsent is in scope. | R10, R2, CCMO guidance | Desk research + interviews |
| **Q-D5-08** | What does PI sign-off mean in practice, and is an electronic signature required? | Defines the accountability model and audit evidence. | R1, R10 | Interviews |
| **Q-D5-09** | How are queries currently raised, answered and escalated, and by whom? | Needed to design WF-02 around real practice. | R5, R2 | Interviews / observation |
| **Q-D5-10** | How often do MTBs meet, and what tooling do they use? | Sets the scope and timing of WF-05. | R9, R3 | Interviews |
| **Q-D5-11** | What data-sharing agreements and access processes exist across sites? | Determines whether WF-09 is central or federated. | R10, R6, R8 | Document review + interviews |
| **Q-D5-12** | What accessibility and digital-inclusion constraints apply to patients (language, device, connectivity)? | Prevents a patient portal that excludes the people it should serve. | R13, patient representatives | Interviews (Gate 0) |
| **Q-D5-13** | Which tasks are safety-critical enough to forbid batching or automation? | Prevents a speed feature from becoming a safety defect. | R3, R5, R10 | Clinical review |
| **Q-D5-14** | What is the minimum evidence set a monitor or auditor will accept for an AI-assisted value? | Defines the audit record and the review UI. | R11, R10 | Interviews + regulatory review |

---

## 10. Sources

All URLs accessed 2026-11-21 unless a different access date is stated.

| ID | Source | Publisher / date | Used for |
|---|---|---|---|
| **S1** | [ICH E6(R3) Guideline for Good Clinical Practice, Step 4 final](https://database.ich.org/sites/default/files/ICH_E6%28R3%29_Step4_FinalGuideline_2025_0106.pdf) | ICH, adopted 6 Jan 2025; effective 23 Jul 2025 | Source records, audit trail, avoidance of transcription, roles and delegation |
| **S2** | [Regulation (EU) No 536/2014 (Clinical Trials Regulation)](https://eur-lex.europa.eu/eli/reg/2014/536/2014-05-27/eng) | European Union, 27 May 2014 (consolidated) | Informed consent, withdrawal, SUSAR timelines |
| **S3** | [Clinical Trials Regulation (EU) No 536/2014 in practice](https://health.ec.europa.eu/document/download/f5ad2a13-4a41-4ada-81a1-2854783c75c0_en?filename=mp_ctr-536-2014_guide_en.pdf) | European Commission, March 2024, v05 | SAE 24-hour investigator reporting; SUSAR 7/15 days |
| **S4** | [Real-time Perspectives on the Transition to eSource: SCDM Best Practice Consensus Recommendations](https://www.jscdm.org/article/id/442) | Journal of the Society for Clinical Data Management, 22 Sep 2025 | eSource benefits; 61% data-entry time reduction and 208 CRC hours saved in a single-site case study of 52 patients (section "Case study: Sponsor-identified technology in action") |
| **S5** | [Automated Quantification of a Research Data Coordinator Workload](https://www.aaci-cancer.org/Files/Admin/CRI/2025/132-Poster-Automated-Quantification-of-a-Research-Data-Coordinator-Workload-for-Staff-Retention-and-Staffing-Planning.pdf) | AACI CRI poster, 15 May 2025 | 75% of RDC time on data entry or query resolution (poster Results; 4-week diary, single institution) |
| **S6** | [Clinical Research Coordinator User Experience Across Multiple Electronic Systems](https://www.aaci-cancer.org/Files/Admin/CRI/2024/73-poster-Clinical_Research_Coordinator_User_Experience_Across_Multiple_Health_Information_and_Electronic_Data_Capture_Systems.pdf) | AACI CRI poster, 7 May 2024 | 14 systems on average (8 internal + 6 external, range 8–20); 8 systems + 2 paper resources for one visit; conversions, calculations, translations (poster Results and Figures 2–4; 5 interviews, single institution) |
| **S7** | [EHR-to-EDC Integration: Learnings from Site Experiences](https://acrpnet.org/2026/04/01/ehr-to-edc-integration-learnings-from-site-experiences) | ACRP, 1 Apr 2026 | Up to 70% of EDC data originates from EHRs and other sources (vendor expert quote, not an independent measurement); manual entry burden; supervised assistive workflow |
| **S8** | [Risk-based Quality Management in CDM](https://www.jscdm.org/article/20/galley/40/download) | Journal of the Society for Clinical Data Management, 5 Mar 2021 | 42% query efficacy; 32% automatic vs 65% manual; 1.7% of data points changed (Results, query efficacy). The 1.1% full-SDV update is cited in S8 as background from earlier work, not its own finding. |
| **S9** | [Impact of targeted monitoring on data quality and data-management workload](https://pmc.ncbi.nlm.nih.gov/articles/PMC6955406) | Prospective comparative study, 2019/2020 | Targeted SDV produced ~4× more queries (132 ± 101 vs 34 ± 26 per study; §3.1); CRA hours 140 vs 317 (§3.2 Workload and cost analysis); residual error 0.78% on key data vs 1.47% overall |
| **S10** | [ESMO Precision Oncology Working Group recommendations on molecular tumour boards](https://www.annalsofoncology.org/article/S0923-7534(25)00080-8/fulltext) | Annals of Oncology, June 2025 | MTB structure, structured report, follow-up, quality indicators |
| **S11** | [Systematic review and meta-analysis of molecular tumour board data](https://www.nature.com/articles/s41698-025-00865-1) | npj Precision Oncology, 2 Apr 2025 | 34 studies, 12,176 patients; 20.8% received MTB-recommended therapy; turnaround 12–115 days across the 9 studies with similar definitions (Results, turnaround paragraph) |
| **S12** | [International clinical trials setting for rare cancers: the EORTC perspective](https://pmc.ncbi.nlm.nih.gov/articles/PMC3660157) | ecancermedicalscience, 21 May 2013 | 541,000 new diagnoses/year, 22% (EU27, RARECARE 1988–2002 data; Introduction/Challenges, RARECARE paragraph); 5-year survival 47% vs 65%; need for multicentre networks |
| **S13** | [Designing Clinical Trials for Patients With Rare Cancers: Connecting the Zebras](https://ascopubs.org/doi/10.1200/EDBK-25-100051) | ASCO Educational Book, 14 Apr 2025 | Basket, umbrella, platform and registry-based designs; low incidence and heterogeneity |
| **S14** | [Patient-centred and fit-for-purpose clinical trials in rare cancers](https://www.thelancet.com/journals/eclinm/article/PIIS2589-5370(26)00445-1/fulltext) | eClinicalMedicine, 1 Oct 2026 | Geographically dispersed patients; decentralised/hybrid elements; digital inclusion |
| **S15** | [PLUGIN: infrastructuur voor efficiënte en veilige gegevensuitwisseling in de zorg](https://iknl.nl/projecten/plugin) | IKNL, 19 Nov 2025 | Dutch IT diversity, variable EHR configuration, unstructured information; FHIR + vantage6 |
| **S16** | [PLUGIN meets real-world Dutch health data (slides)](https://www.devdays.com/wp-content/uploads/2025/06/250604_MelleSieswerda_PLUGIN-meets-real-world-Dutch-health-data.pdf) | Melle Sieswerda, 4 Jun 2025 | 28 hospitals connected; ML/AI extraction of morphology and stage as next steps |
| **S17** | [Health-RI Data Journey](https://www.health-ri.nl/en/data-journey) | Health-RI, current | National catalogue, data access service, secure processing environments, EHDS 2029 |
| **S18** | [Dutch National Cancer Data Node (NCDN-NL) slides](https://www.health-ri.nl/sites/healthri/files/2025-12/NCDN-NL%202025-12-08%20%281%29.pdf) | Health-RI, 8 Dec 2025 | Common cancer data model reuses openEHR/FHIR/OMOP/CDISC; researcher needs: findable, interoperable, quality (slides "Common cancer data model" and "Lessons learned"). Link re-checked 2026-11-21: HTTP 200; parentheses are encoded. |
| **S19** | [Castor EDC — FAIR Metroline](https://fairmetroline.org/castor-edc) | FAIR Metroline, current | Castor used by Amsterdam UMC, Erasmus MC, Leiden UMC, Maastricht UMC+, Radboudumc, UMCG |
| **S20** | [A data management system for precision medicine](https://journals.plos.org/digitalhealth/article?id=10.1371/journal.pdig.0000464) | PLOS Digital Health, 9 Jan 2025 | LogiqSuite eCRF, four-eyes data control, real-time study monitoring |
| **S21** | [SUSARs — CCMO](https://english.ccmo.nl/investigators/clinical-trials-with-medicinal-products-ctr/conduct-of-study-ctr/safety-reporting/susar) | CCMO, 8 Jun 2026 | SUSAR 7/15-day timelines and 8-day follow-up |
| **S22** | [CTR Questions & Answers v7.2](https://health.ec.europa.eu/document/download/bd165522-8acf-433a-9ab1-d7dceae58112_lv) | European Commission, 27 Mar 2026 | Electronic consent is independent of medium; procedure must be described and authorised |
| **S23** | [Clinical Data Management: Process & Systems](https://casrai.org/guides/clinical-data-management) | CASRAI, current | CDM scope: edit checks, queries, coding, reconciliation, SDV, database lock |
| **S24** | [RARECAREnet: rare cancers are not so rare (Gatta et al.)](https://europepmc.org/article/MED/28687376) | Lancet Oncology, Aug 2017 (DOI 10.1016/S1470-2045(17)30445-X) | 24% of all cancers in the EU, 2000–07; cross-checked in D2 §2 item 7 |
| **S25** | [EPIC/IARC rare cancer statistics](https://epic.iarc.fr/research/rarecancer) | IARC, current | ~5.1 million people living with a rare cancer in Europe; ~650,000 new cases/year (EU + UK); cross-checked in D2 §2 item 7 |

---

## Appendix A — Glossary

| Term | Meaning |
|---|---|
| **AE / SAE** | Adverse event / serious adverse event. |
| **CDISC ODM / SDTM** | Standards for trial data exchange and tabulation. |
| **eCRF** | Electronic case report form. |
| **EDC** | Electronic data capture system. |
| **EHR / EPD** | Electronic health record / elektronisch patiëntendossier. |
| **FHIR** | Fast Healthcare Interoperability Resources (HL7 standard). |
| **mCODE** | Minimal Common Oncology Data Elements (FHIR profiles). |
| **MTB** | Molecular tumour board. |
| **OMOP CDM** | Observational Medical Outcomes Partnership Common Data Model. |
| **PI** | Principal investigator. |
| **SDV** | Source data verification. |
| **SUSAR** | Suspected unexpected serious adverse reaction. |
| **Terminology mapping** | Mapping local codes and text to standards such as SNOMED CT, LOINC, ICD-O-3. |

## Appendix B — Traceability

| Source requirement | Where D5 covers it |
|---|---|
| 04 §1 roles R1–R13 | §3.1 role map; §3.2–3.4 personas |
| 04 §2 FR-001…FR-082 where defined (76 distinct IDs; numbering has gaps) | §4 JTBD, §5 pain register, §6 workflows, §8 implications. UI-001…UI-014 are from 05 §3. |
| 04 §3 NFR-01–NFR-12 | §7 explicitly cites NFR-04 and NFR-08; other NFRs are referenced only where relevant. D5 does not restate all NFRs. |
| 05 §4 journeys 1–6 | WF-01, WF-02, WF-03, WF-04, WF-05, WF-06 |
| 05 §1 principles | §7.2 trust states, §7.3 language/accessibility, §7.4 speed |
| 05 §2 portals | §3 role map; §6.12 role × screen |
| 05 §5 UX deliverables | §8.1 hand-off to D7 |
| 08 §7 D5 | This document |
| 09 §5 definition of done | Sources with access dates, labels, conflicts, FR IDs, T21 review, open questions |

## Appendix C — Review checklist for T21

- [ ] Every factual claim has a source URL and an access date, or an explicit [GK]/[INFERRED]/[DESIGN HYPOTHESIS] label.
- [ ] No invented numbers. S4, S5, S6, S8, S9 and S11 figures match the cited text.
- [ ] No real user quotes are presented as quotes; design hypotheses are labelled.
- [ ] Conflicts C-D5-1…C-D5-9 are visible and not resolved by omission.
- [ ] Requirement IDs match 04 (FR-xxx only; no invented IDs).
- [ ] Roles R1–R13 are all covered.
- [ ] Journeys 1–6 from 05 §4 are covered; WF-07–WF-09 are labelled as additions.
- [ ] No personal contact data; no real patient data.
- [ ] Open questions Q-D5-01…Q-D5-14 are ready for D15.

**Re-check note (from QA, 2026-11-21):** the first QA pass did not independently re-fetch S2, S3, S10, S13–S23. The T21 re-check should spot-check the 24 h / 7 d / 15 d safety clocks (S2, S3, S21) and the Castor UMC list (S19).
