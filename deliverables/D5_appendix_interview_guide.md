# D5 Appendix — Interview Guide and Stakeholder Types (T09)

**Task:** T09 ([CEL-1736](/CEL/issues/CEL-1736)) — Interview guide + list of stakeholder types
**Parent deliverable:** D5 — Users, jobs-to-be-done, pain points and critical workflows (`deliverables/D5_users_workflows.md`, T08, [CEL-1735](/CEL/issues/CEL-1735))
**Owner:** Head of Product · **Accountable agent:** PM
**Prepared:** 21 November 2026 · All sources accessed 2026-11-21 unless stated.
**Review:** T21 ([CEL-1749](/CEL/issues/CEL-1749))
**Status:** Rev 3 — T21 pass 2 returned PASS WITH MINOR FIXES ([CEL-1772](/CEL/issues/CEL-1772)); N1–N4 applied. Ready for Gate 0 review. **No outreach has been made and none may start until the Board approves Gate 0 (09 §4).**
**Read with:** 00 (rules), 02 (Yamicc intel), 04 §1 (user roles), 05 §4 (critical journeys), 09 §3–§5 (task, gates, definition of done), D5 §3–§9.

**Evidence labels** (from 00, as extended in D2/D3/D5): [VERIFIED] a cited public source supports the claim · [PARTLY VERIFIED] part of the claim is supported · [CLAIMED-B/C] stated in source-pack input B or C, not independently verified · [GK] general domain knowledge, verify before relying · [INFERRED] reasoning, not fact · [CONFLICT] sources or definitions disagree · [DESIGN HYPOTHESIS] a hypothesis stated for testing, not a real user quote.

> **Gate 0 notice.** This appendix is a plan and a set of instruments. It is not permission to contact anyone. Any interview, observation session, diary study or concept test with a real person requires written Board approval under Gate 0 (09 §4). Any publication of quotes or findings outside the project requires Gate 3. This document deliberately contains **no personal names, e-mail addresses, phone numbers or named target organisations**; stakeholder groups are described by type and role only, in line with 00 rule 3. Public-source authors and organisation names that appear in a cited source title or URL are citation metadata, not recruitment targets or contact data; no contact details are included.

---

## 0. Recommendation first

1. **Run one programme, not thirteen separate studies.** All thirteen roles in 04 §1 share one core interview spine (context → a real recent episode → systems and handoffs → burden → trust and evidence → baseline → close) plus a short role-specific module. This keeps cross-role comparison possible and keeps the burden on each participant to about 65 minutes. **Confidence: high** (design judgement; the time budget in §6.1 must be piloted).

2. **Interview the daily users first.** D5 §0 recommends designing for R2 (study coordinator), R4 (research nurse), R3 (treating clinician) and R5 (clinical data manager), with R1 as accountable owner. Wave 1 therefore covers R2, R4, R3, R5 and R1; the secondary and deferred roles follow in Waves 2–3 (§5.2). This tests the D5 role-priority decision before the requirements matrix (D6) hardens around it.

3. **Use concrete episodes, not opinions.** Every core question asks for the last real visit, the last real query or the last real sign-off, and asks the participant to show the artefact (screen, form, tracker) with data removed. Self-reported process descriptions are unreliable [GK]; observed and artefact-supported steps are what D6 and D7 can build on.

4. **Do not demo the product in Wave 1.** The first wave measures the current state. Showing screens early anchors answers and inflates enthusiasm. Concept tests with the D5 trust states and review queue belong to Wave 4, after synthesis (§8). **Confidence: high.**

5. **Target 30 core interviews across 10–12 organisations, with quotas, saturation rules and explicit negative cases.** Small, convenience-only samples are the main threat to validity. The programme includes small sites, non-adopters of AI, one sponsor, one patient organisation and two patients or caregivers, and stops on a pre-declared saturation rule (§5.3).

6. **Interviewing patients or caregivers is a separate gate with a separate ethics decision.** Patient and caregiver sessions may involve health information and vulnerable people. Run them only after Gate 0 plus written legal/privacy sign-off on the protocol, preferably through a patient organisation speaking at programme level (§4.3). Do not record identifiable health details.

7. **This appendix closes none of the D5 open questions by itself.** It converts Q-D5-01…Q-D5-14 into testable instruments and states which stakeholder type answers each one. The questions stay open in D15 (T19, [CEL-1747](/CEL/issues/CEL-1747)) until the Board approves Gate 0 and the sessions are complete.

---

## 1. Purpose, scope and what success means

### 1.1 Purpose

This appendix does four things:

1. **Defines the stakeholder types** to include in the user-research programme, with priority, target counts, recruitment route and the questions each type can answer (§5).
2. **Provides the instruments**: screener, consent script, core interview guide, role modules, observation protocol, note and evidence templates, coding frame (§6–§10).
3. **States the rules**: Gate 0 and Gate 3 compliance, privacy and data handling, interview ethics, conflict-of-interest exclusion, recording and retention (§4).
4. **States how findings become product evidence**: analysis method, evidence grading, update rules for D5 and D6/D7/D15, and a traceability matrix from D5 questions to instruments (§8, §10).

### 1.2 In scope

- Discovery interviews with professional stakeholders in their professional role.
- Optional observation of a study visit or a data-review session, with consent.
- Optional review of blank or de-identified artefacts (forms, trackers, worklists).
- Wave 4 concept tests of the evidence-linked review pattern from D5 §7.1–§7.2.

### 1.3 Out of scope

- Any contact before Board Gate 0 approval.
- Clinical research on patients; any request for patient records, images or genomic data.
- Any use of non-synthetic data in the product (Gate 3).
- Competitive intelligence interviews with Yamicc, its partners or its hospital contacts. That is a separate question for D2/D3 and would need its own Board approval and conflict-of-interest review; it is explicitly excluded from this programme.
- Sales, procurement or pricing negotiations.
- Usability testing of a built product. That belongs to a later phase and a separate protocol.

### 1.4 Success criteria

| Criterion | Target | Why it matters |
|---|---|---|
| Coverage of D5 open questions | All 14 Q-D5 items have at least one planned source | Prevents an evidence gap becoming a design guess |
| Role coverage | ≥2 participants for each primary role; ≥1 for each secondary; ≥2 across R8, R9, R12 and R13 combined | Supports the D5 role priority |
| Organisation coverage | ≥3 academic UMCs, ≥2 regional/general hospitals, ≥2 specialist centres/networks | Tests the segment view in D5 §3.6 |
| Negative cases | ≥3 negative cases: at least one AI-avoiding clinician or nurse, one paper-first coordinator, one site that rejected a similar platform | Guards against enthusiasm bias |
| Saturation | No new codes in 3 consecutive sessions per role cluster | Declared stopping rule |
| Artefact evidence | ≥60% of sessions include at least one shown artefact | Moves beyond self-report |
| Traceability | Every finding has participant type, session ID, evidence type and confidence | Auditable synthesis for T21 |
| Ethics | 100% documented consent; zero identifiers in stored notes | Protects participants and the company |

---

## 2. What the programme must answer

The programme exists to answer the D5 open questions and to test the D5 design hypotheses. It is not open-ended discovery.

### 2.1 Questions inherited from D5 §9

| ID | Question (short form) | Primary stakeholder types | Instrument |
|---|---|---|---|
| Q-D5-01 | Who actually enters and signs study data at Dutch sites? | R1, R2, R4, R5, research office | Core + R1/R2/R4/R5 modules; observation |
| Q-D5-02 | Which EDC/EHR systems are installed in 2026, and which are entrenched? | R5, R6, research IT | Core, R5/R6/IT modules |
| Q-D5-03 | What is the baseline time per eCRF form and per query cycle? | R2, R4, R5 | Baseline questions IQ-19, IQ-26, IQ-27; optional time study |
| Q-D5-04 | What review time per AI-proposed field is acceptable? | R3, R4 | IQ-16, IQ-17; Wave 4 concept test |
| Q-D5-05 | Is Dutch-language extraction acceptable for regulatory source data? | R3, R5, R10 | IQ-04, M3-06, M4-06, R5/R10 modules |
| Q-D5-06 | Does the site require on-premise hosting, or is EU cloud acceptable? | R6, R10, research IT, research office/legal | M6/M10/M14/M15 modules |
| Q-D5-07 | How is consent managed today, and is eConsent accepted? | R10, R2, ethics/CCMO | IQ-22, R10 module |
| Q-D5-08 | What does PI sign-off mean in practice, and is an e-signature required? | R1, R10 | IQ-30, R1/R10 modules |
| Q-D5-09 | How are queries raised, answered and escalated? | R5, R2 | IQ-14, IQ-26, IQ-27, R5 module |
| Q-D5-10 | How often do MTBs meet, and what tooling do they use? | R9, R3 | M9, M3-07 |
| Q-D5-11 | What data-sharing agreements and access processes exist across sites? | R1, R6, R8, R10, R12, research office, network lead | M1-06, M8/M10/M12/M15/M17 modules |
| Q-D5-12 | What accessibility and digital-inclusion constraints apply to patients? | R13, patient organisation | R13/patient-org modules |
| Q-D5-13 | Which tasks are safety-critical enough to forbid batching or automation? | R1, R3, R5, R9, R10, ethics secretariat | IQ-12, M1/M3/M5/M9/M10/M16 modules |
| Q-D5-14 | What is the minimum evidence set a monitor or auditor will accept? | R11, R10 | IQ-18, R11 module |

### 2.2 Design hypotheses to test

Every row below is a **[DESIGN HYPOTHESIS]** until a session confirms or refutes it. The *Source in D5* column refers to D5 sections; Q-D5 references are labelled. A refuted hypothesis is a valuable output, not a failure.

| ID | Hypothesis | Source in D5 | Falsified if … |
|---|---|---|---|
| HG-01 | R2 and R4 carry most capture work; R1 is accountable but not a daily user. | §0.1, §3.2 | Daily users say the PI or clinician does most entry |
| HG-02 | Duplicate transcription is the largest avoidable burden. | P1, §0.2 | Participants rank another burden above it |
| HG-03 | A new portal adds burden; an embedded worklist is preferred. | P2, §8.5 | Participants ask for a standalone portal and reject embedding |
| HG-04 | Clinicians accept AI proposals only with visible evidence and an explicit unverified state. | P4, §7.1–7.2 | Clinicians accept values without evidence or state labels |
| HG-05 | A review time of ≤20 s per common field is plausible; the upper rejection limit is unknown and must be measured. | §8.3 | Observed or stated thresholds differ materially; record both the accept and the reject threshold |
| HG-06 | Dutch source text must be handled natively for source-grade use. | Q-D5-05, §7.3 | Sites accept an English-only or translation-first workflow |
| HG-07 | Sites integrate rather than replace the installed EDC/EHR. | FR-036, FR-041, D5 §3.2 | Sites want replacement, or cannot integrate at all |
| HG-08 | PI sign-off is currently light-touch and varies by site. | Q-D5-08 | Sign-off is uniform and formally enforced |
| HG-09 | Query churn comes from low-context queries, not only rule volume. | P3, §5.2 | Rules alone explain the churn |
| HG-10 | Consent is mostly paper/PDF plus a local register; eConsent is not routine. | P9, C-D5-7 | eConsent is already standard at target sites |
| HG-11 | Cross-site data access is agreement-specific; central pooling cannot be assumed. | C-D5-8, Q-D5-11 | Sites already share a pooled research data platform |
| HG-12 | Small sites lack local IT/admin capacity and need shared support. | §3.6 | Small sites have dedicated research IT |
| HG-13 | Batching is acceptable for routine fields and forbidden for safety-critical fields. | §7.4, Q-D5-13 | Sites accept batching everywhere, or nowhere |
| HG-14 | Monitors need the source span, actor, time and model version to accept an AI-assisted value. | P4, Q-D5-14 | A lighter evidence set is accepted |

---

## 3. Method and evidence standard

### 3.1 Design

- **Semi-structured interviews**, 65 minutes, one interviewer and one note-taker for the first three sessions per wave, then one interviewer where resourcing requires it [GK].
- **Critical-incident technique**: ask for a specific recent episode, reconstruct the timeline, and probe decisions and artefacts [GK].
- **Contextual observation** (optional): 2–3 half-days per participating site, shadowing a visit or data-review session, with written consent.
- **Artefact review**: blank forms, screenshots with data removed, tracker structures. No patient-identifiable content is collected.
- **Concept tests in Wave 4 only**, using low-fidelity evidence cards and the six D5 trust states, never a working product.

### 3.2 Analysis frame

- **Deductive codes** from D5: roles R1–R13, jobs J1–J9, pains P1–P13, workflows WF-01…WF-09, trust states, segments.
- **Inductive codes** for anything D5 did not anticipate.
- **Evidence grading** per finding: `[OBSERVED]` seen in a session or artefact · `[REPORTED]` stated by a participant · `[DOCUMENTED]` shown in a document · `[TRIANGULATED]` supported by ≥2 independent sources · `[CONFLICT]` participants disagree.
- D5's labels are kept for external claims. Interview findings add four session grades — OBSERVED, REPORTED, DOCUMENTED, TRIANGULATED — and never present a participant statement as a verified fact. [CONFLICT] stays the header label for disagreement between participants.

### 3.3 What the programme cannot establish

- Prevalence. A quota sample of 30 core sessions cannot estimate how common a practice is across Dutch sites.
- Causal time savings. Baseline times are self-reported unless a time study is separately approved.
- Regulatory acceptance. Only regulators and ethics committees can confirm eConsent, AI documentation or hosting acceptance; interviews inform, they do not decide.
- Willingness to pay. This is a user-research programme, not a pricing study.

### 3.4 Why these questions: the burden evidence behind them

The guide does not invent its focus. The D5 evidence base sets the priorities that the questions test:

- **Capture and query load.** Research data coordinators report spending about **75% of their time on data entry or query resolution** [VERIFIED, S5], and coordinators use **an average of 14 systems and applications**, with one visit needing 8 systems plus 2 paper resources [VERIFIED, S6]. Both are single-institution, non-Dutch poster studies; use them to size the problem, not to promise a Dutch baseline. This is why the core guide spends most of its time on the real visit, the systems and the handoffs.
- **Query churn.** In one large dataset **42% of queries led to a data change**, and all queries changed only **1.7% of data points** [VERIFIED, S8]; targeted SDV produced about **4× more queries per study** than full SDV (132 ± 101 vs 34 ± 26) [VERIFIED, S9]. This is why IQ-14 and the R5 module ask what makes a query useful, not only how many there are.
- **Dutch integration reality.** Dutch hospitals have diverse IT systems and variable EHR configuration [VERIFIED, S15]; PLUGIN standardises exchange to FHIR and connects **28 hospitals** [VERIFIED, S16]; Castor is used by **six Dutch UMCs** [VERIFIED, S19]. This is why ST-06, ST-14 and ST-15 exist.
- **Rare-cancer scale.** Rare cancers are **24% of EU cancers** (2000–07) [VERIFIED, S24], with about **650,000 new cases/year in the EU and UK** [VERIFIED, S25]. This is why screening, cross-site eligibility and small-site capacity are probed (M2-01, M2-06, HG-12).

---

## 4. Ethics, privacy and Gate 0

### 4.1 Gate 0: what the Board is asked to approve

Before any contact, the PM submits one Gate 0 package to the CEO for Board decision (09 §4). The package contains:

1. Scope: this appendix, the stakeholder-type list, target counts and waves.
2. Organisation types and selection criteria; no named individuals and no contact details.
3. Interviewers and note-takers, with roles, training and conflict-of-interest declarations.
4. Consent script, data-handling plan, recording and retention rules.
5. Draft invitation text and the professional recruitment route (via official research offices, not private channels).
6. Timeline, effort estimate and any cost. No incentives are planned; any incentive is a separate Board decision.
7. Risks and stop conditions, including how a privacy incident is reported.
8. The Gate 3 boundary: interview material may inform internal deliverables, but no quote or finding may be published externally without separate approval.

**Approval state: not requested in this heartbeat.** This appendix is the input to that request, not the request itself.

### 4.2 Lawful basis and data protection

- Interviews collect professional-role opinions and process descriptions. **Proposed basis, for privacy-officer approval:** consent (GDPR Art. 6(1)(a)) [S26]; where a participant volunteers special-category information, Art. 9(2)(a) explicit consent [S26]. Because interviewees are employees, consent may not be freely given; the privacy/compliance function and legal adviser must confirm the basis before Gate 0 is submitted. This is not legal advice.
- **Data minimisation:** collect only what answers the question matrix. Do not ask for patient cases, patient identifiers, staff performance data or commercially confidential contract terms.
- **No patient data:** if a participant begins to describe an identifiable patient, the interviewer stops the detail and records only the process point.
- **Storage:** transcripts pseudonymised with a session ID (for example `S-UMC1-R2-03`). The key linking session ID to person is held separately with restricted access.
- **Retention:** audio deleted within 30 days of transcript verification; transcripts retained until project close plus 12 months, then deleted. Retention is recorded in the consent script.
- **Access:** named project roles only. No upload of transcripts to third-party tools without a Gate 3 review.
- **Rights:** access, correction, withdrawal of consent at any time, and deletion are explained in the consent script. Withdrawal before synthesis removes the transcript. After synthesis, findings are already aggregated and cannot be attributed back or removed; no further use is made of that participant's material. The script names the controller and the right to complain to the Dutch supervisory authority (Autoriteit Persoonsgegevens).
- **Dutch and English:** sessions run in the participant's preferred language; Dutch quotes are translated for the deliverable and the original is retained with the transcript [GK].
- **Small-cell rule:** where a cell has fewer than three participants (ST-07, ST-08, ST-09, ST-11, ST-12 and ST-15…ST-20), report only a merged cluster (for example "specialist clinical roles") and never role + segment + site together. This limits re-identification from a role and session ID.
- **Art. 13 checklist for the privacy review:** controller identity and contact · purposes and proposed basis · recipients and processors · retention · rights (access, correction, erasure, restriction, objection, withdraw consent) · right to complain to the Autoriteit Persoonsgegevens · whether provision is contractual or voluntary · any automated decision-making (none planned).

### 4.3 Ethics review of the programme itself

- Professional interviews about work processes are generally not medical research under the WMO [GK, to confirm]. The internal privacy/compliance function reviews scope before Wave 1 as part of the Gate 0 package. Any contact with an ethics or regulatory secretariat (ST-16) is a stakeholder interview inside Wave 2 and is covered by the same Gate 0 approval; it is not a pre-approval step.
- **Patient and caregiver sessions are treated as higher risk.** They require Gate 0, a written legal/privacy opinion and, if the advice requires it, a formal ethics assessment by the relevant METC, or the CCMO where the WMO applies [S27]. The default design avoids collecting health details by interviewing patient-organisation staff at programme level rather than individual patients.
- **Recording** is optional. If a participant declines, the note-taker produces a detailed anonymised note instead. Consent is recorded separately for recording and for quoting.
- **No incentives** without Board approval; reimbursement of travel is a Board decision, not an interviewer decision.

### 4.4 Conflict of interest

- Exclude vendor employees selling a competing EDC, employees of Yamicc or its partners, and anyone in a commercial relationship that could bias the answer. Route any competitor-intelligence need to D2/D3 under separate approval.
- Interviewers declare any current or former employer relationship with a target organisation type.
- The PM does not interview their own manager, direct colleagues or anyone in a reporting relationship.

---

## 5. Stakeholder types

### 5.1 How to read the list

- **ST ID** is the recruitment unit. One person may match two ST types; recruit for the primary role and record the secondary role.
- **Segment** uses D5 §3.6: academic UMC, regional/general hospital, specialist cancer centre/network, sponsor/CRO, patient/caregiver.
- **Priority:** P1 = Wave 1; P2 = Wave 2; P3 = Wave 3; P4 = optional/deferred.
- **Target n** is a planning target, not a quota to fill at any cost. Saturation stops a cell early; a missing type is recorded as a gap for D15.
- **Gatekeeper** is the professional route used after Gate 0 approval: research office, trial bureau, IT department, patient organisation, network secretariat. No private contact data is collected in this document.

### 5.2 Stakeholder-type register

| ST | Stakeholder type | Role (04 §1) | Segment | Why we speak to them | Target n | Priority | Gatekeeper / route | Key Q-D5 |
|---|---|---|---|---|---|---|---|---|
| **ST-01** | Principal investigator, oncology | R1 | Academic UMC, specialist centre | Accountability, sign-off, oversight cadence, safety escalation | 2 | P1 | Hospital research office / trial bureau | 01, 03, 08, 11, 13 |
| **ST-02** | Study coordinator | R2 | Academic UMC, regional hospital | Daily capture, screening, scheduling, queries, workarounds | 3 | P1 | Trial bureau lead | 01, 02, 03, 09 |
| **ST-03** | Treating clinician (medical oncologist, neuro-oncologist, surgeon) | R3 | Academic UMC, regional hospital | Eligibility, review, correction, AE decisions, trust in AI | 3 | P1 | Clinical department / research office | 01, 04, 05, 08, 10, 13 |
| **ST-04** | Research nurse | R4 | Academic UMC, regional hospital | Visit execution, eCRF completion, sample workflow | 3 | P1 | Trial bureau / nursing lead | 01, 03, 04, 05 |
| **ST-05** | Clinical data manager | R5 | Academic UMC, central trial bureau | Queries, validation, provenance, lock, export | 3 | P1 | Trial bureau / data management lead | 02, 03, 05, 09, 13 |
| **ST-06** | Hospital data engineer / data steward | R6 | Academic UMC, regional hospital | FHIR reality, mapping, pipeline health, hosting | 2 | P2 | Hospital IT / research IT | 02, 06, 11 |
| **ST-07** | Trial designer / researcher | R7 | Academic UMC, specialist centre | Protocol-to-study build, versions, eligibility logic | 1 | P2 | Trial bureau / research office | 02, 03 |
| **ST-08** | Biostatistician / bioinformatician | R8 | Academic UMC, network | Export reproducibility, cohort access, central vs federated | 1 | P3 | Research office / network secretariat | 11 |
| **ST-09** | Molecular tumour board member | R9 | Specialist centre | MTB cadence, evidence sources, decision record | 1 | P3 | MTB secretariat | 10, 13 |
| **ST-10** | Admin / compliance officer, privacy officer (FG) | R10 | Academic UMC, regional hospital | IAM, consent, retention, audit evidence, DPIA, AI governance | 2 | P2 | Privacy office / research office | 05, 06, 07, 08, 11, 13, 14 |
| **ST-11** | Monitor / auditor | R11 | Sponsor/CRO, independent | SDV practice, evidence acceptance, remote review | 1 | P2 | Sponsor quality lead | 14 |
| **ST-12** | Sponsor / funder | R12 | Sponsor/funder, charity | Aggregate reporting, oversight, data rights | 1 | P3 | Programme/grant office | 11 |
| **ST-13** | Patient / caregiver | R13 | Patient/caregiver | Information, consent comprehension, ePRO burden, withdrawal | 2 | P3 (separate gate) | Patient organisation | 12 |
| **ST-14** | Research IT / information manager | Non-user (R6-adjacent) | Academic UMC, regional hospital | Integration architecture, vendor constraints, security review, hosting | 1 | P2 | Hospital IT management | 02, 06 |
| **ST-15** | Research office / legal and contracts | Non-user (R10-adjacent) | All site segments | Site activation, data-sharing agreements, DPA, timelines | 1 | P2 | Hospital research office | 06, 07, 11 |
| **ST-16** | Ethics / regulatory secretariat, CCMO-facing | Non-user (R10-adjacent) | National | WMO scope, eConsent acceptance, AI documentation, submission route | 1 | P2 | Ethics committee secretariat | 05, 07, 08, 13 |
| **ST-17** | Rare-cancer network / registry lead | Non-user (R8/R10-adjacent) | Specialist network | Cross-site identifiers, common data model, access process | 1 | P3 | Network secretariat | 11 |
| **ST-18** | Patient-organisation representative | Non-user (R13-adjacent) | Patient/caregiver | Recruitment, language, inclusion, trust, ePRO design | 1 | P3 | Patient organisation | 12 |
| **ST-19** | EDC / integration vendor contact | Non-user (supplier) | Supplier | Integration surface, realistic mapping effort, roadmap constraints | 1 (optional) | P4 | Existing institutional contract owner | 02, 06 |
| **ST-20** | Hospital procurement / finance | Non-user | All site segments | Business case, contract route, cost constraints | 1 (optional) | P4 | Hospital procurement | — |

**Total planned:** 30 core professional sessions plus up to 2 optional supplier/procurement sessions, plus 6–8 Wave 4 concept tests. ST-13 and ST-18 are patient-facing and carry the separate gate (§4.3).

Role accountability follows ICH E6(R3) [S1]; consent, withdrawal and trial conduct follow the CTR [S2]; the Dutch research-ethics route runs through CCMO [S27].

### 5.3 Sampling and saturation

- **Sampling matrix, not a convenience list.** Fill cells by role × segment. If a cell cannot be filled through the approved route, record the gap and its effect on confidence rather than substituting a convenient but non-representative person.
- **Negative and atypical cases.** Include at least one coordinator or nurse who avoids AI tools, one paper-first coordinator, and one site that rejected a similar platform. These cases are more informative than enthusiastic early adopters [GK].
- **Stopping rule.** A *role cluster* is the set of sessions for one primary role (R1–R13), not one segment. A cluster stops when three consecutive sessions add no new codes and the target is met. Do not stop a multi-participant cluster below two participants. Single-participant cells (ST-07, ST-08, ST-09, ST-11, ST-12 and ST-15…ST-20) are exempt and are reported only under the small-cell rule (§4.2).
- **Wave sizing.** Wave 1: 14 sessions (including 2 pilots). Wave 2: 9. Wave 3: 7. Wave 4: 6–8 concept tests.
- **Pilot.** The first two Wave 1 sessions are pilots: review the guide, timing, consent flow and notes before continuing. Pilot data may be used if consent covers it and the guide did not change materially.

---

## 6. Interview guides

### 6.1 Session structure and time budget

A booked slot is 70 minutes: 65 minutes of segments plus 5 minutes for late start and close-out.

| Segment | Questions | Time | Purpose |
|---|---|---|---|
| A. Setup and consent | Consent script §9.2 | 5 min | Confirm consent, recording, anonymity, right to withdraw |
| B. Role context | IQ-01 | 5 min | Establish role, site type, study load, team |
| C. Critical episode | IQ-02, IQ-03, IQ-04, IQ-05, IQ-06 | 13 min | Reconstruct one real recent visit, case, query or integration, including gaps and handoffs |
| D. Systems and handoffs | IQ-07, IQ-08, IQ-09, IQ-10 | 9 min | Tools, copies, authority, failures |
| E. Burden and workarounds | IQ-11, IQ-12, IQ-13, IQ-14 | 8 min | Repeat work, workarounds, low-yield work |
| F. Trust, evidence, audit | IQ-15, IQ-16, IQ-17, IQ-18 | 10 min | Verification, AI expectations, monitor evidence |
| G. Baseline | Two of IQ-19, IQ-26, IQ-27, IQ-28, IQ-29 | 4 min | Times, volumes, reporting effort |
| H. Role module | M-questions for the primary type | 8 min | Role-specific depth (§6.3) |
| I. Close | IQ-24, IQ-25 | 3 min | Referral types, follow-up consent, questions |
| **Total** | | **65 min** | Segments only; the 5-minute gap to the 70-minute slot is late-start and close-out buffer |

Consent questions (IQ-22, IQ-23) sit in the modules for R1, R2, R3, R10, R13, ST-16 and ST-18, inside segment H. The short version drops segment G (4 min) and reduces H to those consent questions where they apply (4 min instead of 8), so it runs 53–57 minutes; book 60.

**Core subset by stakeholder type.** Not every question applies to every type. Use this table to keep the session inside the budget and to avoid asking a sponsor to describe a study visit.

| Stakeholder types | Segments | Notes |
|---|---|---|
| ST-01–ST-05 (clinical and site roles) | A–I, full core + module | Segment C uses the last visit/case; segment G picks the role's baseline questions |
| ST-06, ST-07, ST-14–ST-17 (data, IT, research office, ethics, network) | A–H, I | Segment C uses the last integration, study build, audit or access request instead of a visit |
| ST-12 (sponsor) | A, B, D (reporting and oversight only), F, G, H, I | No clinical episode |
| ST-13, ST-18 (patient, patient organisation) | A, B, F, H (consent and access), I | Separate gate (§4.3); no systems or audit questions |
| ST-19, ST-20 (supplier, procurement) | A, B, D, F, H, I | Optional |

**Numbering note:** IQ numbers are grouped by theme, not by delivery order. Deliver them in the segment order above.

### 6.2 Core guide (core set; use the subset table in §6.1)

Ask the questions in order. Probes are optional. Do not read the hypothesis or the D5 answer.

| ID | Question | Probes | Answers | Evidence to capture |
|---|---|---|---|---|
| IQ-01 | Please describe your role and the studies you support. | How long in role? Team size? How many active studies? | Context | Role, segment, study count |
| IQ-02 | Walk me through the most recent study visit or case you handled, from the day before to when the data was complete. | Who, where, when; what started it; what finished it | Q-01, Q-03 | Timeline, artefacts |
| IQ-03 | At each step, where did the information come from and where did you put it? | EHR, paper, EDC, e-mail, spreadsheet | HG-02 | Source→destination map |
| IQ-04 | What did you have to look up, convert, calculate or translate? | Units, codes, language, criteria | HG-06, Q-05 | Examples, screens |
| IQ-05 | What did you do when something was missing, ambiguous or conflicting? | Who did you ask; how long did it take | HG-02 | Escalation path |
| IQ-06 | Who else touched this data, and how did it reach them? | Handoffs, sign-off, re-entry | HG-01 | Handoff map |
| IQ-07 | Which systems did you use, and why each one? | Internal/external; login count | HG-03, Q-02 | System list |
| IQ-08 | Which system is authoritative when two disagree? | Precedence rule; who decides | HG-07 | Conflict examples |
| IQ-09 | What do you copy from one system to another? Show me if you can, with data removed. | Copy/paste; re-keying | HG-02 | Screenshot (de-identified) |
| IQ-10 | Tell me about the last time a handoff failed. What happened? | Delay, error, rework, patient impact | HG-01, HG-09 | Incident timeline |
| IQ-11 | Which steps, if any, repeat information you already entered elsewhere? | Same value entered twice | HG-02 | Task list |
| IQ-12 | What workarounds, if any, have you built? Show me the structure, not the data. | Spreadsheet, tracker, reminder | HG-02, HG-13 | Tracker structure |
| IQ-13 | If you had one hour less per week, what would you stop doing? | Priority; what is safe to batch | HG-13 | Ranked list |
| IQ-14 | What makes a query useful or useless? | Context, evidence, timing, wording | HG-09 | Recent query examples |
| IQ-15 | How do you know a value is correct? Show me the last time you checked the source. | Who checks; how often | HG-04 | Verification step |
| IQ-16 | If a system proposed a value from a clinical note, what would you need to see before accepting it? | Span, confidence, author, time, model | HG-04, Q-04 | Required evidence list |
| IQ-17 | What would make you reject an AI proposal outright? | Wrong value, no source, wrong language | HG-04, HG-05 | Rejection reasons |
| IQ-18 | What must a monitor or auditor see to accept that value later? | Actor, time, source, reason, model version | HG-14, Q-14 | Evidence set |
| IQ-19 | How long does one eCRF form take, and how long from visit to complete data? How do you know? | Estimate plus basis | Q-03 | Baseline estimate and source |
| IQ-26 | How many queries do you handle in a normal week, and what share are resolved first time? | Per study or per site; estimate plus basis | Q-03, Q-09 | Query volume baseline |
| IQ-27 | How long does a query take from opening to closing, including waiting on others? | Median and worst case; what causes delay | Q-03, Q-09 | Query cycle-time baseline |
| IQ-28 | What do you do first when a visit or query list arrives? | Order, trigger, reminder | HG-03 | Worklist behaviour |
| IQ-29 | Which reports or trackers do you produce for others, and how long does that take? | For PI, sponsor, monitor, manager | Q-03 | Reporting effort |
| IQ-20 | What would prove to you and your manager that a new tool works? | Metric, proof, timeframe | HG-05 | Success definition |
| IQ-21 | What would make you refuse to use a new tool? | Login, speed, trust, workflow fit | HG-03, HG-04 | Rejection conditions |
| IQ-22 | How is consent recorded, amended and withdrawn today? | Paper, scan, register, eConsent | HG-10, Q-07 | Process map |
| IQ-23 | What consent evidence must the system hold? | Per purpose; re-consent; withdrawal | HG-10 | Evidence list |
| IQ-24 | Who else should we speak to, and what should we have asked? | Role types, not names | Sampling | Referral types |
| IQ-25 | May we contact you again for a short concept test? | Separate consent | Ethics | Consent flag |
| IQ-30 | Tell me about the last study or data sign-off you gave. What did you check, what did it mean, and what record did you sign? | Meaning of sign-off; who else; paper or electronic | HG-08, Q-08 | Sign-off definition and evidence |

**Notes for the interviewer**
- Ask "what happened", then "what did you do", then "why". Do not ask "would you like …".
- When a participant gives a generalisation, ask for the last concrete example.
- When a participant says "it depends", ask what it depends on and get two contrasting cases.
- Silence is allowed; do not fill it with suggestions.
- Never correct the participant's process or describe the product as the answer.

### 6.3 Role modules

Each module adds 4–7 questions after the core. Use only the module that matches the primary role; record secondary-role answers against the core.

#### ST-01 / R1 — Principal investigator

| ID | Question | Answers |
|---|---|---|
| M1-01 | How do you currently judge whether a study is safe and on track? What do you look at, and how often? | HG-01, Q-08 |
| M1-02 | Tell me about the last sign-off you gave. What did you check, and what did it mean? | HG-08, Q-08 |
| M1-03 | Which decisions can only you make, and which do you delegate? | HG-01, Q-01 |
| M1-04 | How do you learn about a safety event, and how fast? | Q-13 |
| M1-05 | What would you never allow to be automated or batched? | HG-13, Q-13 |
| M1-06 | What do you need to see from another site to trust its data? | Q-11, Q-14 |

#### ST-02 / R2 — Study coordinator

| ID | Question | Answers |
|---|---|---|
| M2-01 | How do you decide which patients to screen, and what do you check? | Q-01, HG-01 |
| M2-02 | How do you track visit windows and outstanding items today? | HG-02, HG-03 |
| M2-03 | Tell me about the last missed or late assessment. What caused it? | P5 |
| M2-04 | How many studies and systems are you juggling on a normal day? | Q-02, HG-03 |
| M2-05 | When a query arrives, what do you need to answer it without leaving your screen? | Q-09, HG-09 |
| M2-06 | Who covers for you when you are away? | HG-12 |
| M2-07 | What would help a new tool fit into your day? | HG-03 |

#### ST-03 / R3 — Treating clinician

| ID | Question | Answers |
|---|---|---|
| M3-01 | How long does an eligibility decision take, and what do you need? | Q-01 |
| M3-02 | When you review study data, which fields need clinical judgement and which do not? | HG-04, HG-05 |
| M3-03 | Show me how you would check a proposed value against the source. | HG-04 |
| M3-04 | How are adverse events captured and escalated today? | Q-13 |
| M3-05 | How much time can you give to review per patient, realistically? | HG-05, Q-04 |
| M3-06 | What would make you trust, or stop trusting, an AI-extracted value? | HG-04, Q-05 |
| M3-07 | How does a tumour board decision reach the patient record, and what does it contain? | Q-10, Q-13 |

#### ST-04 / R4 — Research nurse

| ID | Question | Answers |
|---|---|---|
| M4-01 | Walk me through the visit checklist and the eCRF side by side. Where do they diverge? | HG-02 |
| M4-02 | When during the visit do you complete study data, and why then? | HG-02 |
| M4-03 | What do you do if the visit is interrupted or the system times out? | P5, D5 §7.4 |
| M4-04 | How do sample and lab workflows connect to the form? | P6 |
| M4-05 | What input method do you use under time pressure (keyboard, mouse, voice)? | HG-05 |
| M4-06 | What would help you decide whether a proposed value is safe to accept? | HG-04, Q-05 |

#### ST-05 / R5 — Clinical data manager

| ID | Question | Answers |
|---|---|---|
| M5-01 | Which checks generate the most queries, and which generate useful ones? | HG-09, Q-09 |
| M5-02 | Show me the last query you answered from evidence. What did you need? | HG-09 |
| M5-03 | How do you group, batch or escalate queries today? | HG-09, HG-13 |
| M5-04 | What does your lock checklist contain, and what usually blocks lock? | P3, Q-14 |
| M5-05 | What makes an export reproducible for a statistician? | Q-11 |
| M5-06 | How do you reconcile external data (labs, imaging, genomics)? | P6, Q-02 |
| M5-07 | Which sites or systems cause the most rework, and why? | HG-07, HG-12 |

#### ST-06 / R6 — Hospital data engineer / steward

| ID | Question | Answers |
|---|---|---|
| M6-01 | Which source systems exist, and which can expose FHIR today? | Q-02, HG-07 |
| M6-02 | Who owns terminology mapping, and how is it versioned? | HG-07 |
| M6-03 | Tell me about the last pipeline failure and how it was found. | P11 |
| M6-04 | What hosting and network constraints apply to a research platform? | Q-06 |
| M6-05 | What does a new source onboarding actually take, in weeks and people? | Q-02 |
| M6-06 | What evidence would you need to trust a mapping? | Q-14 |

#### ST-07 / R7 — Trial designer / researcher

| ID | Question | Answers |
|---|---|---|
| M7-01 | How does a protocol become an operable study today? | Q-02 |
| M7-02 | Where do design errors surface, and what do they cost? | P5 |
| M7-03 | How are amendments handled after first patient in? | Q-02 |
| M7-04 | Which parts of study build would you reuse across trials? | HG-03 |
| M7-05 | How do you validate that the eCRF matches the protocol? | Q-14 |

#### ST-08 / R8 — Biostatistician / bioinformatician

| ID | Question | Answers |
|---|---|---|
| M8-01 | How do you get an analysis dataset today, and how long does it take? | Q-11 |
| M8-02 | What documentation makes an analysis reproducible for you? | Q-11, Q-14 |
| M8-03 | Do you need central pooling or federated access, and why? | HG-11, Q-11 |
| M8-04 | What cohort or survival queries are hardest today? | Q-11 |
| M8-05 | What would you refuse to accept in an exported dataset? | Q-14 |

#### ST-09 / R9 — Molecular tumour board member

| ID | Question | Answers |
|---|---|---|
| M9-01 | How often does the MTB meet, and who prepares the case? | Q-10 |
| M9-02 | What sources do you use, and where do they conflict? | Q-10 |
| M9-03 | What does a good decision record contain? | Q-10, Q-14 |
| M9-04 | How long from result to discussion, and where is the delay? | Q-10 |
| M9-05 | What clinical or genomic data must never be summarised away? | Q-13 |

#### ST-10 / R10 — Admin / compliance / privacy officer

| ID | Question | Answers |
|---|---|---|
| M10-01 | How do you approve access today, and how do you prove it later? | Q-14 |
| M10-02 | How is consent stored, versioned and withdrawn? | HG-10, Q-07 |
| M10-03 | What retention rules apply to research data and audit logs? | Q-14 |
| M10-04 | What would a DPIA for this platform need to cover? | Q-06, Q-07 |
| M10-05 | What AI documentation would you require before pilot use? | Q-05, Q-13 |
| M10-06 | What hosting evidence would you accept (EU cloud, on-prem, NEN 7510)? | Q-06 |
| M10-07 | Which tasks must never be automated or batched? | HG-13, Q-13 |

#### ST-11 / R11 — Monitor / auditor

| ID | Question | Answers |
|---|---|---|
| M11-01 | How do you select what to verify, and how much do you verify? | Q-14 |
| M11-02 | What do you compare, and in which system? | Q-14 |
| M11-03 | What evidence do you need to accept an AI-assisted value? | HG-14, Q-14 |
| M11-04 | How do you record and follow up findings? | Q-14 |
| M11-05 | What would make remote review acceptable to you? | Q-06, Q-14 |

#### ST-12 / R12 — Sponsor / funder

| ID | Question | Answers |
|---|---|---|
| M12-01 | What progress do you need to see, and how often? | Q-11 |
| M12-02 | What patient-level data do you need, if any? | Q-11 |
| M12-03 | What evidence makes a study report trustworthy? | Q-14 |
| M12-04 | What would make you fund or refuse a platform like this? | HG-03 |

#### ST-13 / R13 — Patient / caregiver (separate gate)

| ID | Question | Answers |
|---|---|---|
| M13-01 | How did you learn about the trial, and what was unclear? | Q-12 |
| M13-02 | How was consent explained, and what did you need to understand? | Q-12 |
| M13-03 | What information or task would be hard to do online? | Q-12 |
| M13-04 | What would make you trust or distrust a digital study tool? | Q-12 |
| M13-05 | How would you want to withdraw, and what should happen then? | Q-12, Q-07 |

#### ST-14 — Research IT / information manager

| ID | Question | Answers |
|---|---|---|
| M14-01 | What is the integration architecture for research data today? | Q-02, Q-06 |
| M14-02 | Which vendor or security constraints decide what can be connected? | Q-06 |
| M14-03 | What does a security review of a new platform require? | Q-06 |
| M14-04 | What breaks most often between EHR and research systems? | P11 |
| M14-05 | How long does a new integration take, and what drives that? | Q-02 |

#### ST-15 — Research office / legal and contracts

| ID | Question | Answers |
|---|---|---|
| M15-01 | What does site activation require, and how long does it take? | Q-11 |
| M15-02 | What data-sharing agreements are standard across sites? | HG-11, Q-11 |
| M15-03 | Who signs a DPA or processing agreement, and on what terms? | Q-06 |
| M15-04 | What slows down multi-site research most? | Q-11 |

#### ST-16 — Ethics / regulatory secretariat

| ID | Question | Answers |
|---|---|---|
| M16-01 | When is a study in scope of the WMO, and when is it not? | Q-07 |
| M16-02 | Is electronic consent accepted in practice, and under what conditions? | HG-10, Q-07 |
| M16-03 | What AI documentation does a submission need today? | Q-05, Q-13 |
| M16-04 | What would make a platform submission easier or harder? | Q-07 |

#### ST-17 — Rare-cancer network / registry lead

| ID | Question | Answers |
|---|---|---|
| M17-01 | How are patients identified across sites today? | Q-11 |
| M17-02 | What common data model and standards are in use? | Q-02, Q-11 |
| M17-03 | How does a researcher get access to network data? | HG-11, Q-11 |
| M17-04 | What would a platform need to join the network? | Q-06, Q-11 |

#### ST-18 — Patient-organisation representative

| ID | Question | Answers |
|---|---|---|
| M18-01 | How do patients hear about trials today, and what stops them? | Q-12 |
| M18-02 | What language and format work for this patient group? | Q-12 |
| M18-03 | What accessibility constraints are common? | Q-12 |
| M18-04 | What would the organisation need before recommending a digital tool? | Q-12 |

#### ST-19 / ST-20 — Supplier and procurement (optional)

| ID | Question | Answers |
|---|---|---|
| M19-01 | What is the integration surface, and what does a realistic mapping cost? | Q-02, Q-06 |
| M19-02 | Where does the product roadmap constrain integration? | Q-02 |
| M20-01 | How is a research platform procured and funded at a hospital? | Business case |
| M20-02 | What cost or contract evidence is needed before a pilot? | Business case |

### 6.4 Observation protocol (optional, same gate)

**Purpose:** compare what people say with what they do.

- Obtain written consent from the site and from each observed staff member. Do not observe a patient encounter without the site's ethics route and the patient's consent; if that is not in place, observe only the desk work around the visit.
- Two observers maximum; one records time, tool, action and handoff; the other asks clarifying questions only at natural breaks.
- Record timestamps: visit start, each system switch, first data entry, last data entry, form submission.
- Record interruptions and recovery.
- Never record patient identifiers; if a screen shows them, look away and note only the field type.
- Stop immediately if a participant or patient shows discomfort.
- Observation is not a performance assessment and is not shared with line managers.

### 6.5 Diary and artefact requests

Where a site agrees, ask for:
- a blank or fully de-identified eCRF page and visit checklist;
- the structure (not the content) of a local tracker or spreadsheet;
- a screenshot of the query list with identifiers removed;
- a sample data-management plan and lock checklist;
- a redacted data-sharing agreement template (route through legal, ST-15).

All artefacts are logged with source type, date and permission. Commercially confidential material is summarised, not copied.

---

## 7. Gate 0 execution plan (after approval only)

### 7.1 Sequence

1. Board approves Gate 0 and the package in §4.1.
2. PM recruits through the gatekeeper routes in §5.2; no private-channel contact.
3. Send the approved invitation and information sheet; book 70-minute slots for a 65-minute session.
4. Run the two pilot sessions; review guide, timing and consent.
5. Run Wave 1 (R1–R5); synthesise a short interim memo within 10 working days.
6. Run Wave 2 (R6, R7, R10, R11, IT, research office, ethics).
7. Run Wave 3 (R8, R9, R12, R13, network, patient organisation). Run ST-13 and ST-18 only after the patient-session gate in §4.3 is approved.
8. Run Wave 4 concept tests against the D5 trust states and review queue.
9. Update D5, D6, D7 and D15; hand the evidence log to T21.

### 7.2 Stop conditions

- A privacy incident or a participant request to stop.
- The Board pauses or withdraws Gate 0.
- A site withdraws permission.
- The programme exceeds the approved budget or effort.
- Any request to publish outside the project (Gate 3).

### 7.3 Roles in the programme

| Role | Responsibility |
|---|---|
| PM | Owns the programme, Gate 0 package, synthesis and D5 updates |
| Interviewer | Runs the session, follows the guide, protects consent |
| Note-taker | Captures notes, artefacts and timestamps |
| Fact-Checker / QA | Reviews the synthesis and traceability under T21 |
| Privacy / compliance | Reviews the protocol and any patient-facing component |
| CEO | Escalates Gate 0 and owns Board communication |

---

## 8. Analysis and update rules

### 8.1 Coding and synthesis

- Transcribe or expand notes within 3 working days; verify the transcript against the recording where consent allows.
- Code with the deductive frame (roles, J1–J9, P1–P13, WF-01…WF-09, trust states) plus inductive codes.
- Build a role × question matrix and a finding × evidence matrix.
- Write a synthesis memo of at most 8 pages: findings, confidence, conflicts, gaps, implications per D5 section.
- Keep a decision log: each change to D5/D6/D7 names the session IDs and evidence grade that caused it.

### 8.2 Confidence and change rules

| Situation | Action |
|---|---|
| A finding is triangulated (observation + interview + document) | Raise confidence; update D5 with evidence grade |
| A finding is reported by one participant only | Keep as [REPORTED]; do not change MVP scope |
| Participants conflict | Add or update a conflict entry; do not average |
| A D5 hypothesis is refuted | Update the recommendation and record the change in the decision log |
| A new pain or workflow appears | Add it with a new ID; do not renumber existing IDs |
| A requirement implication appears | Note it for D6; do not invent FR IDs |

### 8.3 Versioning

- D5 stays the parent deliverable. Interview findings produce a **rev 4** of D5 with a change log, or a dated addendum if the change is small.
- This appendix stays at rev 1 until Gate 0 changes the design; later revisions record what the pilot changed.
- D15 receives every answer, partial answer and new question, with the session IDs.

### 8.4 Quality gates for the synthesis

- 100% of findings trace to a session ID and an evidence grade.
- Every Q-D5 item is marked answered, partly answered, unanswered or blocked, with a reason.
- Every conflict in D5 C-D5-1…C-D5-9 is revisited explicitly.
- No quote is attributed to a person or organisation; use the role and session ID.
- T21 reviews the synthesis memo and the updated D5 sections before they are marked done.

---

## 9. Templates

### 9.1 Screener (10 questions)

1. Which role best describes your current work? (list R1–R13, IT, research office, ethics, network, patient organisation)
2. At what type of organisation do you work? (academic UMC, regional hospital, specialist centre, network, sponsor, patient organisation)
3. How long have you worked in this role?
4. How many active studies or data sources do you support?
5. Which systems do you use weekly for study data? (list, no credentials)
6. Have you used AI-assisted data entry or extraction in the last 12 months? (yes/no/unsure)
7. Do you personally enter, review or sign study data? (which)
8. Do you have a direct commercial relationship with an EDC vendor or with Yamicc or its partners? (conflict screen)
9. Are you willing to take part in a 65-minute interview (booked in a 70-minute slot) in Dutch or English?
10. May we contact you through this professional channel only? (yes/no)

### 9.2 Consent script (skeleton)

> You are invited to a research interview about how study data is captured and checked in your daily work. The controller is [organisation and contact, completed before Gate 0]. The purpose is to understand current practice so we can design better support. The session takes about 65 minutes, booked in a 70-minute slot. Participation is voluntary. You may skip any question, stop at any time, and withdraw your consent at any time without giving a reason. With your permission we record audio; otherwise we take notes. Notes are pseudonymised and stored with a session ID. We do not collect patient data or personal contact details beyond scheduling. Audio is deleted within 30 days of transcript verification. Transcripts are kept until project close plus 12 months. Findings are reported by role, merged into small clusters where the group is small, and never by name or organisation. You can ask for access, correction or deletion. Once findings are aggregated, we cannot remove your contribution, but we will not use your material further. You can complain to the Dutch supervisory authority (Autoriteit Persoonsgegevens). Do you consent to (a) the interview, (b) audio recording, (c) anonymous quotation inside the project? [Record each answer.]

The final script is reviewed by privacy/compliance and approved with Gate 0.

### 9.3 Session note template

```
Session ID:            S-<segment>-<role>-<nn>
Date / duration:
Role type / segment:
Consent: interview [ ] recording [ ] quote [ ] follow-up [ ]
Artefacts shown:       (type, de-identified?)
Episode in focus:
Timeline (time, tool, action, handoff):
Pains observed / reported:
Workarounds:
Evidence needs:
Baseline estimates (and basis):
Hypotheses confirmed / refuted:
New codes:
Q-D5 items touched:
Follow-up needed:
```

### 9.4 Evidence log template

| Finding ID | Finding | Session IDs | Evidence grade | Supports / refutes | D5 section | Confidence | Action |
|---|---|---|---|---|---|---|---|
| F-001 | … | S-UMC1-R2-01, S-REG1-R4-03 | TRIANGULATED | HG-02 | P1 | High | Update D5 P1 |

### 9.5 Coding sheet template

| Code | Type (deductive/inductive) | Definition | Example (paraphrase, no identifiers) | Sessions | Count |
|---|---|---|---|---|---|
| R2-worklist | Deductive | Coordinator's daily task list | "Print the list each morning" | 3 | 3 |

### 9.6 Session log template

| Session ID | Date | Role type | Segment | Interviewer | Consent complete | Recording | Transcript verified | Coded |
|---|---|---|---|---|---|---|---|---|

---

## 10. Traceability

### 10.1 Task and source references

| Requirement | Where this appendix covers it |
|---|---|
| 09 §3 T09 — interview guide and stakeholder types, D5 appendix | Whole document; §5, §6 |
| 09 §4 Gate 0 — no outreach without approval | §0, §4, §7; no contact data present |
| 09 §4 Gate 3 — publication and non-synthetic data | §1.3, §4.1, §7.2 |
| 09 §5 definition of done | §10.2; sources, labels, conflicts, IDs, T21, D15 |
| 04 §1 roles R1–R13 | §5.2, §6.3 |
| 05 §4 journeys 1–6 | §6.3 modules test the journeys through the roles that run them |
| D5 §3 personas and segments | §5.2, §5.3, HG-01, HG-12 |
| D5 §4 jobs J1–J9 | §2.1, §6.2–6.3 |
| D5 §5 pains P1–P13 | §2.2, §6.2–6.3 |
| D5 §6 workflows WF-01…WF-09 | §6.3, §6.4 |
| D5 §9 Q-D5-01…Q-D5-14 | §2.1, §10.3, §12 |

### 10.2 Definition of done (09 §5)

| DoD item | Status in this appendix |
|---|---|
| Sources cited with access date | Yes — §11; claim-bearing sources carry dates |
| Evidence labels present | Yes — header; sessions add OBSERVED/REPORTED/DOCUMENTED/TRIANGULATED |
| Conflicts flagged, not hidden | Yes — §2.2 (HG items), §4.4 (conflict of interest), §12 (open questions and conflicts) |
| Requirement IDs consistent with 04 | Yes — R1–R13 from 04 §1; no new FR/NFR IDs invented |
| Reviewed by Fact-Checker | Pass 1 PASS WITH REQUIRED FIXES ([CEL-1771](/CEL/issues/CEL-1771)); pass 2 PASS WITH MINOR FIXES ([CEL-1772](/CEL/issues/CEL-1772)); N1–N4 applied |
| Open questions added to D15 | Listed for D15; import pending in T19 ([CEL-1747](/CEL/issues/CEL-1747)) — §12 states what stays open and how it maps to Q-D5-01…14 |

### 10.3 Question → stakeholder → instrument matrix

| Q-D5 | ST types | Instrument | Synthesis output |
|---|---|---|---|
| 01 | ST-01, ST-02, ST-03, ST-04, ST-05, ST-15 | Core + modules; observation | Role-to-task map per site; D5 §3 update |
| 02 | ST-05, ST-06, ST-14, ST-19 | Core + modules | Installed-base table; D6 integration implications |
| 03 | ST-02, ST-04, ST-05 | IQ-19, IQ-26, IQ-27; optional time study | Baseline range; D13 business case |
| 04 | ST-03, ST-04 | IQ-16/17; Wave 4 | Review-time threshold; D7 target |
| 05 | ST-03, ST-04, ST-05, ST-10, ST-16 | IQ-04, M3-06, M4-06, R5/R10 modules | Language requirement; D10 evaluation input |
| 06 | ST-06, ST-10, ST-14, ST-15 | Modules | Hosting and security constraints; D8 input |
| 07 | ST-10, ST-02, ST-16 | IQ-22; modules | Consent process map; D11 input |
| 08 | ST-01, ST-10 | IQ-30; modules | Sign-off definition; D6/D7 |
| 09 | ST-05, ST-02 | IQ-14, IQ-26, IQ-27; M5 | Query flow map; D7 UI-006 |
| 10 | ST-09, ST-03 | M9, M3-07 | MTB cadence and record; D13 scope |
| 11 | ST-01, ST-06, ST-08, ST-10, ST-12, ST-15, ST-17 | M1-06, M8/M10/M12/M15/M17 modules | Access model; D9/D13 |
| 12 | ST-13, ST-18 | M13, M18 | Inclusion constraints; D7 UI-014 |
| 13 | ST-01, ST-03, ST-05, ST-09, ST-10, ST-16 | IQ-12, M1/M3/M5/M9/M10/M16 modules | Automation boundaries; D10 safety controls |
| 14 | ST-11, ST-10 | IQ-18, M11 | Minimum evidence set; D7/D11 |

---

## 11. Sources

All URLs accessed 2026-11-21 unless a different date is stated. Only sources that carry a claim in this appendix are listed; D5 sources S1–S25 are reused by reference and keep their access dates.

| ID | Source | Publisher / date | Used for |
|---|---|---|---|
| **S1** | [ICH E6(R3) Guideline for Good Clinical Practice, Step 4 final](https://database.ich.org/sites/default/files/ICH_E6%28R3%29_Step4_FinalGuideline_2025_0106.pdf) | ICH, adopted 6 Jan 2025; effective 23 Jul 2025 | Investigator accountability, delegation, source records and audit trail |
| **S2** | [Regulation (EU) No 536/2014 (Clinical Trials Regulation)](https://eur-lex.europa.eu/eli/reg/2014/536/2014-05-27/eng) | European Union, 27 May 2014 (consolidated) | Consent, withdrawal, trial conduct |
| **S5** | [Automated Quantification of a Research Data Coordinator Workload](https://www.aaci-cancer.org/Files/Admin/CRI/2025/132-Poster-Automated-Quantification-of-a-Research-Data-Coordinator-Workload-for-Staff-Retention-and-Staffing-Planning.pdf) | AACI CRI poster, 15 May 2025 | 75% of coordinator time on data entry or query resolution |
| **S6** | [Clinical Research Coordinator User Experience Across Multiple Electronic Systems](https://www.aaci-cancer.org/Files/Admin/CRI/2024/73-poster-Clinical_Research_Coordinator_User_Experience_Across_Multiple_Health_Information_and_Electronic_Data_Capture_Systems.pdf) | AACI CRI poster, 7 May 2024 | 14 systems on average; 8 systems + 2 paper resources for one visit |
| **S8** | [Risk-based Quality Management in CDM](https://www.jscdm.org/article/20/galley/40/download) | Journal of the Society for Clinical Data Management, 5 Mar 2021 | Query efficacy 42%; automatic vs manual query yield; 1.7% of data points changed |
| **S9** | [Impact of targeted monitoring on data quality and data-management workload](https://pmc.ncbi.nlm.nih.gov/articles/PMC6955406) | Prospective comparative study, 2019/2020 | Targeted SDV produced ~4× more queries (132 ± 101 vs 34 ± 26) |
| **S15** | [PLUGIN: infrastructuur voor efficiënte en veilige gegevensuitwisseling in de zorg](https://iknl.nl/projecten/plugin) | IKNL, 19 Nov 2025 | Dutch IT diversity, variable EHR configuration, FHIR + vantage6 |
| **S16** | [PLUGIN meets real-world Dutch health data (slides)](https://www.devdays.com/wp-content/uploads/2025/06/250604_MelleSieswerda_PLUGIN-meets-real-world-Dutch-health-data.pdf) | IKNL / PLUGIN project slides, 4 Jun 2025 (author name is embedded in the source URL) | 28 hospitals connected |
| **S19** | [Castor EDC — FAIR Metroline](https://fairmetroline.org/castor-edc) | FAIR Metroline, current | Castor used by six Dutch UMCs |
| **S24** | [RARECAREnet: rare cancers are not so rare](https://europepmc.org/article/MED/28687376) | Lancet Oncology, Aug 2017 | 24% of EU cancers, 2000–07 |
| **S25** | [EPIC/IARC rare cancer statistics](https://epic.iarc.fr/research/rarecancer) | IARC, current | ~650,000 new rare-cancer cases/year (EU + UK) |
| **S26** | [Regulation (EU) 2016/679 (General Data Protection Regulation)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) | European Union, 27 Apr 2016 (applicable 25 May 2018) | Lawful basis, consent, special-category data, data-subject rights |
| **S27** | [CCMO — Central Committee on Research Involving Human Subjects](https://english.ccmo.nl) | CCMO, current | Dutch research-ethics route for the programme and for patient sessions |

**Method statements** about interview technique, saturation, critical-incident questioning and member checking are [GK] and are not attributed to a single published source. If T21 wants a published methods reference, that is a D15 item, not a blocker.

---

## 12. Open questions and gaps for D15

The programme does not close these by planning. They remain open until Gate 0 and the sessions.

| ID | Open question | Why it stays open | Owner |
|---|---|---|---|
| Q-T09-01 | Will the Board approve Gate 0, and with what scope and conditions? | No outreach is permitted before approval (09 §4) | Board / CEO |
| Q-T09-02 | Does interviewing patients require a formal ethics assessment, or is a patient-organisation route sufficient? | Depends on the legal/privacy opinion and the METC/CCMO scope (§4.3) | Privacy/compliance function (§7.3) / CEO |
| Q-T09-03 | Is a time study needed to establish the baseline, or are self-reports acceptable for D13? | Prevalence and timing cannot be established from 30 core sessions | PM / Product |
| Q-T09-04 | Should Yamicc or partner staff ever be interviewed, and under what conflict rules? | Competitor intelligence is outside this programme; needs separate approval | CEO / Research |
| Q-T09-05 | What is the approved incentive and travel-reimbursement policy? | Incentives need a Board decision | Board / CEO |
| Q-T09-06 | Which sites can actually be recruited through research offices, and what is the realistic access time? | Unknown before Gate 0; affects the roadmap | PM / research office |
| Q-T09-07 | Should T21 require a published methods reference for interview technique and saturation? | Method claims are [GK] today (§11); this is a quality preference, not a blocker | QA / PM |
| Q-T09-08 | How will findings be stored so that D5 rev 4, D6, D7 and D15 stay consistent? | Needs a shared evidence log location and naming convention | PM / CTO |
| Q-T09-09 | Does the Board want a mid-programme readout before Wave 3? | Affects scheduling and the Gate 3 boundary | Board / CEO |
| Q-T09-10 | What retention period and lawful basis will the privacy officer approve? | This appendix proposes consent under Art. 6(1)(a) and 30 days for audio plus project close + 12 months for transcripts; both need approval | Privacy/compliance function (§7.3) / CEO |

**Conflicts to keep visible**

- **C-T09-1:** D5 recommends designing for R2/R4, while 04 §1 lists the PI first. The programme tests the D5 position (HG-01) rather than silently adopting it.
- **C-T09-2:** D5 defers R8/R9/R12/R13, yet Q-D5-10–12 need them. This appendix keeps them in Wave 3 as a thin path; D6 must not assume their requirements are settled.
- **C-T09-3:** A 65-minute interview is a compromise between depth and participant burden. If Wave 1 shows that 65 minutes is too short, the guide splits into two sessions rather than dropping the evidence sections.
- **C-T09-4:** Patient input is required by the product principle of accessibility, but carries the highest ethical and scheduling risk. The default is programme-level input from patient organisations, not individual patient interviews.

---

## 13. Change log

### Rev 3 — 21 November 2026, after T21 pass 2 ([CEL-1772](/CEL/issues/CEL-1772))

| QA item | Fix |
|---|---|
| N1 time budget | Removed the duplicated buffer claim; the total row now says the 65 minutes are segments only and the 70-minute slot adds late-start and close-out buffer |
| N2 short version | Short version now drops G and reduces H to the consent questions only, runs 53–57 minutes and books 60; consent questions stay for the roles that need them |
| N3 stale 60-minute figures | §7.1 step 3, screener Q9 and the invitation subject now say 65 minutes in a 70-minute slot |
| N4 missing IQ items | IQ-05 and IQ-06 moved into segment C; C is 13 minutes and D is 9 minutes, so the total stays 65 |

### Rev 2 — 21 November 2026, after T21 pass 1 ([CEL-1771](/CEL/issues/CEL-1771))

| QA item | Fix |
|---|---|
| R1 named organisation and author | §3.4 now says "six Dutch UMCs"; S19 row no longer names a hospital; S16 author moved to the source note; header and §4.1 state the citation-metadata carve-out |
| R2 invented 30 s threshold | HG-05 now states the upper limit is unknown and must be measured |
| R3 leading M14-05 | Rewritten as an open question on integration time |
| R4 Q-D5-08 mapping | Added IQ-30 (last sign-off) and remapped §2.1 and §10.3 |
| R5 counts and time | §3.3 and Q-T09-03 now say 30 core sessions; §6.1 gives a 65-minute budget in a 70-minute slot and an IQ-to-segment map; subset table by stakeholder type added |
| R6 consent/GDPR | Basis marked as proposed for privacy approval; 30-day deletion aligned; controller, withdrawal, complaint route and post-synthesis limits added; Art. 13 checklist added; small-cell rule added; METC/CCMO wording corrected |
| R7 Gate 0 contradiction | ST-16 scope check moved inside Gate 0; Wave 3 patient sessions gated explicitly |
| R8 leading questions | IQ-11, IQ-12, IQ-20, IQ-21, M2-07 and M4-06 neutralised; core subset per type added |
| F1 labels | HG rows marked [DESIGN HYPOTHESIS]; §3.4 evidence labelled with the single-institution caveat; confidence label corrected |
| F2 structure | §3.3 now precedes §3.4; §1.1 references corrected; evidence-grade wording corrected |
| F3 references | HG source column explained; M4-03 cites D5 §7.4 |
| F4 quotas | Quota wording clarified (R8/R9/R12/R13 combined); role cluster defined; single-participant cells exempted; negative cases made explicit |
| F5 matrix gaps | §2.1, §5.2 and §10.3 synchronised; M3-07 added for MTB links |
| F6 numbering | Numbering note added; delivery order defined by segment |
| F7 DoD | D15 row now says "listed; import pending" |
| F8 open questions | Q-T09-07 reworded; owners changed to the privacy/compliance function |

## Appendix A — Recruitment invitation (draft, for Gate 0 approval)

> Subject: Invitation to a 65-minute research interview on study data workflows
>
> We are preparing an independent blueprint for a clinical research platform for rare-cancer studies. We want to understand how study data is captured, checked and reported in daily practice, and where the current tools help or hinder. We are not selling anything and we are not evaluating you or your organisation.
>
> The interview takes about 65 minutes (booked in a 70-minute slot), in Dutch or English, at a time that suits you. Participation is voluntary and you may stop at any time. We do not ask for patient data or personal contact details. With your permission we record audio; otherwise we take notes. Findings are reported by role, never by name or organisation.
>
> If you are willing, please reply through this professional channel and we will send the information sheet and consent form. [Scheduling handled by the approved project alias.]

No invitation is sent until Gate 0 is approved.

## Appendix B — Review checklist for T21

- [ ] Gate 0 statement is present and unambiguous; no contact details in the document.
- [ ] Stakeholder types cover R1–R13 and the non-user groups needed for Q-D5-01…14.
- [ ] Every Q-D5 item maps to at least one stakeholder type and instrument (§2.1, §10.3).
- [ ] Core guide and role modules are answerable, non-leading and time-boxed.
- [ ] Observation protocol protects patients and staff; no identifiers are collected.
- [ ] Consent and retention rules are explicit and consistent with GDPR [S26].
- [ ] Sources carry URLs and access dates; method statements are labelled [GK].
- [ ] Conflicts C-T09-1…4 are visible.
- [ ] Requirement IDs match 04 §1; no invented FR/NFR IDs.
- [ ] Open questions are recorded for D15.
- [ ] No real user quotes; no invented numbers.
