# D13 — Strategic option scoring, MVP comparison and recommended MVP

**Task:** T17 ([CEL-1745](/CEL/issues/CEL-1745)) · **Owners in spec:** Product + CEO · **Accountable agent:** PM · **Goal:** G7
**Status:** Draft v2. T21 fact-check ([CEL-1827](/CEL/issues/CEL-1827)) returned PASS WITH FINDINGS (0 High, 5 Medium, 4 Low). All nine findings are closed in this version (§14). Gate 2 decision sits with the Board ([CEL-1750](/CEL/issues/CEL-1750)).
**Date:** 2026-11-22
**Inputs:** 00 (rules), 02 (intel), 08 §1–2 (options and MVPs), 09 §2 and §5 (role brief and definition of done), D3 and D4 (competitors and gaps; access date 2026-11-21), D6 (requirements matrix), D8 (reference architecture), D10 (AI evaluation), D11 (regulatory draft v2), D12 (build-vs-buy, T16).
**Evidence access date:** 2026-11-21 for competitor facts (inherited from D3 and D4). This document adds no new web research.
**Labels:** per 00. Scores in §3–§5 are `[INFERRED]` design judgements. The sources contain no price or person-day data, so cost is relative (S / M / L), as in D12. Person-days and money belong to D14.

**Naming note.** 08 §1 lists strategic options A–E. 08 §2 lists MVPs A–D. D8 uses "Option B/C/D" for deployment shapes. In this document, "option" means a strategic option from 08 §1, and "MVP" means a candidate from 08 §2. Strategic option C and MVP B describe the same capability (AI-assisted capture).

---

## 1. Decision summary

**Recommendation:** build **MVP B+**. It is the AI-assisted data capture MVP from 08 §2 (MVP B), with the thin admin pieces it needs to run. It sits on top of the EDC that each site already uses. It does not replace that EDC.

**What it does, in plain terms:**
1. A research nurse or monitor logs in by role.
2. The system reads a pathology, MRI or clinical letter for one study (glioblastoma) and proposes values for the trial form.
3. Each proposed value shows the exact sentence it came from and how confident the system is. When the report does not say, the system answers "not stated".
4. A human accepts, corrects, rejects or defers each value. Only checked values are written to the site's EDC.
5. Every step is logged. The audit chain can be verified.
6. Checked data can be exported as CDISC ODM or SDTM, with provenance.

**Why this option:**
- Strategic option B scores highest across the three weightings tested in §4 (34 of 50 at equal weights). Option C is second, at 31. The lead is 1–5 points across the weightings, so B and C are close.
- MVP B+ is the capability of strategic option C (AI-assisted capture) delivered inside option B's orchestration model. The option score supports B as the operating model. The MVP choice rests on the MVP comparison in §5 and the differentiation argument below.
- It is the only option that carries the one gap our capability analysis calls differentiating: Dutch document-to-eCRF extraction with evidence and review (D4 §4, G1).
- It is not a medical device on the current analysis (D11 §3.2). Its validation burden is high but known.
- Most of the stack is mature and permissively licensed (D12 §1).

**What it is not:**
- Not a replacement for Castor, OpenClinica, REDCap or LogiqSuite (option A is rejected, §4).
- No trial matching, eligibility pre-screening, tumour-board or genomics features. These are MDR-sensitive or out of MVP scope (D11 §3.2; D6 NFR-04).
- No federated analysis, no OMOP cohort tools. These move to Phase 2 or later.
- No real patient data until Gate 3.

**Conditions the recommendation depends on:**
1. A written write path into at least one EDC used by Dutch sites (Castor, OpenClinica or REDCap). Vendor write-API support for Castor and LogiqSuite is not public (D4 Q2, D6 C-D6-6). Fallback: an ODM hand-off file with provenance, imported by the site.
2. Extraction quality on a Dutch synthetic set meets the thresholds in §8 before any pilot. The current evidence is on a synthetic set from the same generator, and it does not show Dutch clinical accuracy (D10 §6).
3. The CTO rules on the form-engine point (X7, D12 §4) before Gate 2.

**Decisions for the Board at Gate 2 (CEL-1750):**
1. Choose MVP B+ as the Phase 1–2 scope.
2. Move FR-021 (screening and enrolment) and FR-022 (full participant timeline) from P0 to P1 for this MVP (§5.2). D6 says P0 means "essential for the selected MVP", so this is a scope decision, not an editorial change. Owner: Product. Approver: Board.
3. Accept the narrow build list in D12 §1.
4. Approve Gate 0 outreach for the vendor write-API question and the Castor Catalyst evaluation (D12 Q2, Q3).
5. Keep Phase 1–2 on synthetic data. Real data needs Gate 3.
6. Narrow the FR-063 purpose and institution gate to the extraction and export endpoints for Phase 1–2 (§5.2). Owner: Product, with Regulatory (D13-Q2). Approver: Board. FR-027 (P1, eConsent) depends on the same consent model and is not in MVP B+.

---

## 2. Strategic options evaluated (08 §1)

| Option | Description (08 §1 wording, short form) |
|---|---|
| **A** | Full replacement of trial software |
| **B** | Orchestration and automation layer over existing EDC, EHR and research tools |
| **C** | AI-native data capture and validation product |
| **D** | Federated research data infrastructure |
| **E** | Combination (scored here as all phases at once; §4 notes the sequenced version) |

08 §1 says: "Do not assume A is best." This section tests that rule. The scores below put A last in every weighting.

---

## 3. Scoring method

- Ten criteria from 08 §1. Each is scored 1–5, where **5 is the most favourable to the project**. So low cost scores 5, and low risk scores 5.
- Equal weights are the baseline. Two alternative weightings test whether the ranking depends on the weights (§4.2).
- Scores are `[INFERRED]`. The per-option rationale in §4.1 cites sources for the main claims. Most individual cells have no source anchor and are design judgements. Only cells the rationale names are sourced. No cell is presented as fully sourced.

---

## 4. Strategic option scoring

### 4.1 Scores (equal weights)

| Criterion (5 = most favourable) | A | B | C | D | E |
|---|---|---|---|---|---|
| Development cost (5 = lowest) | 1 | 4 | 3 | 2 | 1 |
| Time to market (5 = fastest) | 1 | 4 | 3 | 1 | 1 |
| Regulatory burden (5 = lowest) | 1 | 4 | 3 | 2 | 2 |
| Integration complexity (5 = lowest) | 2 | 2 | 3 | 1 | 2 |
| Adoption barriers (5 = lowest) | 1 | 4 | 3 | 2 | 3 |
| Open-source availability (5 = most) | 2 | 4 | 2 | 4 | 3 |
| Defensibility (5 = strongest) | 1 | 3 | 4 | 3 | 4 |
| Technical risk (5 = lowest) | 1 | 2 | 2 | 2 | 1 |
| User value (5 = highest) | 2 | 4 | 5 | 3 | 4 |
| Sustainability (5 = best) | 1 | 3 | 3 | 3 | 2 |
| **Total (max 50)** | **13** | **34** | **31** | **23** | **23** |

**Rationale per option** (evidence in brackets):

- **A — 13.** Replaces EDCs that six Dutch UMCs already use (D3 §3.1). Building an EDC or eCRF form engine is on the anti-gap list (D4 §5). A new system needs full validation (D11 §7.2). Adoption would require migrating live studies.
- **B — 34.** Connectors and orchestration built on reused parts: Temporal, Superset, OpenTelemetry (D12 rows 10, 11, 20). The main weakness is integration. Write access to Castor and LogiqSuite is not public (D4 Q2), and no public HiX connector is known (D12 row 7). Defensibility is only moderate, because an EDC vendor could add similar automation.
- **C — 31.** The strongest on defensibility and user value. Only G1 (extraction with evidence, abstention and review) is a differentiating gap (D4 §4). Castor Catalyst already claims 99.16% accepted values, but that is a vendor claim with no Dutch evidence (D3 §3.1). No open-source tool covers Dutch clinical text (D12 row 1). Validation burden is high (D12 row 18). As a standalone product it would also need its own eCRF, which D4 §5 excludes.
- **D — 23.** Good open-source reuse (vantage6 Apache-2.0; D12 row 14). Governance and consent are heavy. Controllership between hospitals is unresolved (R-REG-04, High; D11 §5.3). Each analysis needs its own DPIA. Value is mostly in Phase 2 or later.
- **E — 23 (all phases at once).** Carries A's, D's and matching's costs together. The sequenced version (§5) avoids most of that cost. E is not recommended as a single scope.

### 4.2 Sensitivity check

| Weighting | A | B | C | D | E | Rank order |
|---|---|---|---|---|---|---|
| Baseline (equal) | 13 | **34** | 31 | 23 | 23 | B, C, D = E, A |
| Commercial: defensibility and user value ×2 | 16 | **41** | 40 | 29 | 31 | B, C, E, D, A |
| Risk-averse: development cost, regulatory, technical risk, sustainability ×2 | 17 | **47** | 42 | 32 | 29 | B, C, D, E, A |

**Reading the result:**
- A is last in every weighting. Nothing supports "A is best".
- B and C are the top two in every weighting. The gap between them is small in the commercial case (41 vs 40).
- The choice between B and C therefore does not rest on the scores alone. It rests on two facts from the sources. First, only C's extraction capability (G1) is differentiating (D4 §4). Second, that capability cannot reach a site without an integration path (D12 §1). So the recommendation is **B as the operating model, with C's extraction as its first and only product module.** This is not E in full.

---

## 5. MVP comparison (08 §2)

### 5.1 Scores (5 = most favourable)

| Criterion | MVP A — Trial ops cockpit | MVP B — AI-assisted capture | MVP C — Multicentre research platform | MVP D — Execution + ingestion + matching |
|---|---|---|---|---|
| Differentiation (D4 gap IDs covered) | 2 (C01 partial) | **5** (G1, G2) | 2 (C05 closed for FAIR outputs; OHDSI tools exist) | 2 |
| Plain P0 covered, of 24 (D6; `[INFERRED]` mapping) | 9 → **2** | 16 → **4** | 12 → **3** | 20 → **5** |
| Regulatory exposure (5 = lowest) | 4 (not a device; GDPR, NEN 7510) | 4 (not a device; AI literacy; IP-08 re-check) | 2 (controllership open; Q5, Q6, Q12) | 1 (IP-10 likely Class IIa) |
| Open blockers before pilot (5 = fewest) | 4 | 3 (EDC write path; Dutch accuracy; Gate 3) | 1 (several High items) | 1 |
| Integration dependency (5 = lowest) | 3 (external EDC, licence gate) | 2 (write API unverified; Dutch EHR connectors) | 2 (hospital FHIR and Dutch connectors) | 1 |
| Development effort (5 = lowest) | 3 | 2 (extraction is M–L, review is M; D12 rows 1–2) | 2 | 1 |
| Validation burden (5 = lowest) | 3 | 2 (GAMP 5 on extraction; D11 §7.2) | 3 | 1 |
| User value to a site | 2 (no capture; no measured outcome) | **5** (cuts manual entry; measurable) | 3 | 3 |
| **Total (max 40)** | 23 | **27** | 18 | 15 |

Coverage counts are `[INFERRED]`. D6 does not map FRs to MVPs. Only MVP B's count is itemised (§5.2, 8 gaps out of 24). The counts for A, C and D are judgements from the 08 §2 descriptions. Their FR lists were not compiled, so treat those counts as not reproducible.

Conversion rule for the 1–5 score: score = ceil(covered ÷ 24 × 5). This gives 9 → 2, 16 → 4, 12 → 3, 20 → 5.

### 5.2 MVP B+ — resolving the P0 gaps

MVP B as written in 08 §2 covers 16 of the 24 plain P0 requirements in D6. The eight it misses are listed below. D6 §0 says P0 means "essential for the selected MVP", so each one needs an explicit decision.

| FR (D6 title, short) | Decision for MVP B+ | Reason |
|---|---|---|
| FR-002 Study dashboard | **Include, thin** | Superset is reused (D12 row 11). Shows open review items and enrolment per site. |
| FR-003 Task management | **Include, thin** | The review queue (UI-005) is a task list. Owner, due date and audit are required (D6). |
| FR-006 Event-driven workflow orchestration | **Include, thin** | Temporal states for extract → review → write-back (D12 row 10). |
| FR-010 Study configuration | **Include, thin** | Sites, roles and form version for the one study. Needed so every value has a form version. |
| FR-021 Screening, enrolment, screen failure | **Move to P1; not in MVP** | B does not enrol participants. Enrolment stays in the site system. Product decision needed. |
| FR-022 Participant timeline | **Move to P1; not in MVP** | The evidence view shows source-linked values per field. A full chronological timeline is not needed to test the capture workflow. Product decision needed. |
| FR-035 Export, ODM and SDTM | **Include** | Needed for the evidence path. Demo v3 already exports ODM and FHIR (CEL-1727 document "features", item 8). |
| FR-063 Purpose and institution access governance | **Include, at the extraction and export endpoints** | Data leaves the node only at these points. Query-time enforcement across cohort views is Phase 2, because B has no cohort views. Product decision (Gate 2, §1 item 6). FR-027 (P1) interacts. |

**Result:** MVP B+ covers all 22 remaining plain P0 requirements (`[INFERRED]`), including FR-058 and FR-059. It also covers the AI rows FR-051–053 (P0*). D6 §4.2 requires FR-058 and FR-059 to be confirmed explicitly. This document confirms them, because MVP B+ includes AI.

### 5.3 Why not the other MVPs

- **MVP A alone.** Covers 9 of 24 P0 requirements and has no differentiation. Captures no data, so it cannot show the measured time saving required for the Phase 3 exit (08 §3).
- **MVP C alone.** Depends on Dutch EHR connectors that have no public source (D8 R1, Low confidence; D12 row 7). Carries open controllership and legal questions (D11 Q1, Q5, Q6, Q12). OMOP is Phase 2 work in D8.
- **MVP D.** Covers 20 of 24 P0 requirements, but its matching scope is IP-10. D11 classifies that as likely Class IIa or higher, which is out of MVP scope (NFR-04; D11 §3.3). It also needs the highest effort and the most integrations.

---

## 6. MVP B+ scope

### 6.1 In scope (Phase 1 PoC and Phase 2 functional MVP; synthetic data only until Gate 3)

| Capability | Requirements | Build / reuse / integrate (D12) |
|---|---|---|
| Login by role, identity, SSO and MFA | FR-001 | Reuse Keycloak (row 8) |
| Thin study dashboard | FR-002 | Reuse Superset (row 11) |
| Manual entry fallback when extraction is absent or abstains | FR-037 | Covered by the EDC form path (D12 row 4) and the review UI (row 2) |
| Review queue as tasks | FR-003 | Build, on reused workflow. Not in D12 as a row; new in D13 |
| Workflow states | FR-006 | Reuse Temporal (row 10) |
| Study configuration: sites, roles, form version | FR-010 | Build (thin). Not in D12 as a row; new in D13 |
| Pseudonymised participant records | FR-020 | Build. Not in D12 as a row; new in D13 |
| Dynamic forms (EDC form, or thin renderer per §9 item 3) | FR-030–032 | Integrate EDC (row 4); thin renderer only per D12 §4 |
| FHIR R4 ingestion (pilot-site connector) | FR-040–043 | Reuse HAPI or Medplum (row 6; spike pending) |
| Dutch connector framework; CSV and HL7v2 first | FR-041, FR-045 | Build (row 7) |
| Document → eCRF extraction with evidence spans, confidence, abstention | FR-050–054 | **Build (G1)** (row 1) |
| Human review: accept, correct, reject, defer | FR-052, UI-005 | **Build (G1)** (row 2) |
| EDC write-back with provenance and idempotent write | FR-036, FR-046 | **Build adapter (G2)** (row 3) |
| Export, ODM and SDTM | FR-035 | Build, on reused libraries. D12 row 4 covers EDC integration only; export is new in D13 |
| Audit chain, AI traceability | FR-038, FR-058 | **Build core** (row 17) |
| Validation evidence for AI-assisted capture | NFR-11, FR-059 | **Build (G4)** (row 18) |
| Eval harness: accuracy, FP/FN, abstention, reviewer burden, per field and per site | FR-059 | Build (D10 §6). D10 only; not in D12 |
| Consent and purpose gate at extraction and export | FR-063 | Build rules (row 9) |
| Telemetry and integration monitoring | FR-045 | Reuse OpenTelemetry (row 20) |
| Hospital node bundle, outbound-only sync | FR-047, NFR-07 | Build thin bundle (row 19) |

### 6.2 Explicitly excluded from MVP B+

| Excluded | Reason | Reference |
|---|---|---|
| Trial matching, eligibility pre-screening, cohort ranking | MDR-sensitive; IP-09 and IP-10 need classification before build | D11 §3.2; FR-013, FR-076; NFR-04 |
| AI diagnostics, treatment recommendation | Outside MVP; MDR | D4 §3 C07; D12 row 23 |
| Tumour-board evidence, genomics viewers, OncoKB | Phase 3; OncoKB licence-gated | D12 row 16 |
| Imaging viewer and archive | Phase 2+ | D12 row 15 |
| Federated analysis | Phase 2; controllership open | D12 row 14; D11 §5.3 |
| OMOP CDM, cohort tools, terminology server | Phase 2 | D12 rows 12–13; D8 §8 |
| Protocol-authoring AI | Defer or partner; do not build | D12 row 5 |
| Patient portal and ePRO (FR-027 eConsent, IP-13) | P1 or later; EORTC questionnaire copyright unresolved | D11 §8; 07 §6 |
| Native eCRF builder, rule engine | Excluded; EDC stays system of record | D4 §5; D12 §4 |
| Airbyte, Camunda 8, Metabase core, REDCap bundling | Licence or non-OSI | D12 §3.2 |
| Real patient data, real hospital connection | Gate 3 | 09 §4 |
| Clinician-facing output | Would move IP-08 into a device review | D11 §2.2 |

---

## 7. Architecture for MVP B+

Source: D8 §7 (Phase 1 stack) and §8 (Phase 1 scope). D8 Phase 1 is one site and one node. MVP B+ follows the same scope.

- **Shape.** One hospital node holds identifiable data, runs extraction and review, and keeps the audit chain. The site's EDC stays the system of record and receives values through the adapter.
- **Stack (D8 §7):** React and TypeScript; SurveyJS only if the thin renderer is needed; Python and FastAPI as a modular monolith; PostgreSQL; HAPI FHIR or Medplum (spike pending, D8-Q1); Keycloak; Temporal; Postgres outbox (no broker); MinIO or S3 (D8-Q3); Superset; OpenTelemetry to Grafana (Grafana licence unchecked, D8-Q7).
- **Local extraction model.** `qwen2.5:7b-instruct` via Ollama in the demo (D10 §3). The production model is not chosen. Hosted EU API models are not evaluated (D10 §3). The Ollama licence and model hash are not recorded (D11 Q8, §8.1). Per-site GPU need is open (D8-Q6).
- **Reuse from demo v3 (D8 §8):** FastAPI app and role checks; hash-chained audit; AI provider interface with span check. Not carried over: the relational `ecrf_value` and `extraction` tables, and the Flutter app. D8 §1.6 is explicit that "the demo is not this architecture."

---

## 8. Metrics

| Metric | Definition | Source | Status |
|---|---|---|---|
| Field-level macro-F1 | Per field and per provider, on a labelled set | D10 §6, AC-2 | Measured at 1.000 on 13 synthetic documents. Target ≥ 0.95. Synthetic caveat applies. |
| Span integrity | Span errors on the labelled set | D10 AC-1 | Measured: 0 |
| Hard-case pass | Seeded hard cases passed | D10 AC-3 | Measured: 4 of 4 |
| Abstention correctness | Abstains where evidence is absent; "not stated" is correct | D10 AC-4; FR-053 | Measured |
| Reviewer burden | Minutes per document or CRF page, human review vs manual baseline | FR-059 | **No baseline. Set in D13-S1.** |
| Per-site accuracy | Macro-F1 per site | FR-059 | Not measured. Needs site-level synthetic sets. |
| Provenance coverage | Share of written EDC values with a source span and an audit entry | FR-036, FR-038 | Target 100% (test) |
| Audit integrity | `/audit/verify` returns ok | D10 AC-8 | Measured once. Repeat pending. |
| Processing time | Per document and queue, on local hardware | D10 AC-9 | Per document max 45.1 s (budget 66 s). Queue within 6 min. |
| Real Dutch accuracy | Per field, on real Dutch text from a site | D4 Q1; FR-059 | Not measurable before Gate 3 |
| Time saved per CRF | Measured efficiency gain | 08 §3 Phase 3 exit | Phase 3 only |

**Thresholds not in the sources:** the sources give no reviewer-time target and no accuracy threshold for Dutch real-world text. These must be set after D13-S1 (the Dutch extraction spike, not D8's spike 1) and before any pilot. This document does not invent them.

---

## 9. Acceptance criteria for MVP B+

Each criterion is testable on synthetic data unless marked Phase 3.

| ID | Criterion | Test | Requirements |
|---|---|---|---|
| AC-B1 | Every proposed value shows its exact source span | Automated check on the labelled set; zero span errors | FR-051; D10 AC-1 |
| AC-B2 | No value enters the EDC or the export without a human verdict | Accept on an abstained extraction returns 422; export includes verified values only | FR-052; D10 AC-6, AC-10 |
| AC-B3 | Abstention works when evidence is absent | Abstained fields show "not stated" and confidence 0.0 | FR-053; D10 AC-4 |
| AC-B4 | Field-level quality meets the threshold | Macro-F1 ≥ 0.95 on the labelled set, per provider | FR-059; D10 AC-2 |
| AC-B5 | Every AI-supported decision is traceable | Audit record holds model version, prompt ref, input, output, reviewer action, timestamps | FR-058; FR-038; D10 AC-8 |
| AC-B6 | Written EDC values carry provenance | Each write has a provenance record and is idempotent under retry | FR-036, FR-046 |
| AC-B7 | Data leaves the node only through the consent and purpose gate | Export and write-back blocked without a valid purpose and institution scope | FR-063 |
| AC-B8 | Pipeline survives model unavailability | With the local model stopped, the run completes on the fallback provider and records the fallback | D10 AC-7 (pending) |
| AC-B9 | Export is standards-based | ODM and SDTM output validates against the documented schema, with checksum | FR-035 |
| AC-B10 | Pilot outcome (Phase 3 only) | Measured reviewer time saved per CRF; no critical findings | 08 §3 Phase 3 |

Pending checks in D10 (AC-6 API run, AC-7, AC-10 and repeats of AC-8 and AC-9) must run before the Phase 2 gate.

---

## 10. Risks

| # | Risk | Evidence | Rating | Mitigation | Gate or owner |
|---|---|---|---|---|---|
| R1 | No public write API for Castor or LogiqSuite | D4 Q2; D6 C-D6-6; D12 row 3 | High | Gate 0 vendor question. OpenClinica and REDCap APIs are public. Fallback: ODM hand-off with provenance | Gate 0; CTO |
| R2 | Dutch extraction accuracy is unmeasured | D4 Q1; D3 §4.2; D10 §6 (synthetic only) | High | D13-S1 spike on a Dutch synthetic set. No accuracy claim without measurement | Research and AI |
| R3 | No public HiX or Epic NL connector | D8 R1 (Low confidence); D12 row 7 | High | CSV and HL7v2 first. Gate 0 for site access | CTO; Gate 0 |
| R4 | DPIA, Article 6 and 9 bases, retention open | D11 §5.1–5.2, §1 | High | Resolve before Gate 3 | Regulatory |
| R5 | Clinician-facing output would move IP-08 into MDR | D11 §2.2 | Medium | Scope rule: research-only output. Change control on any clinician view | Regulatory; PM |
| R6 | Validation burden (GAMP 5, AI change control) | D11 §7.2–7.3; D12 row 18 | Medium–High | Every model, prompt or provider change reruns the D10 eval | Regulatory; AI |
| R7 | Hosting provider and NEN 7510 scope open | D11 Q7; R-REG-09 | High | Choose provider before pilot | CTO; Regulatory |
| R8 | Local model licence and hash not recorded | D11 Q8, §8.1 | Medium | Record licence and pin hash before pilot | CTO |
| R9 | Demo results overstate accuracy | D10 §6: same generator produced gold set; AC-6, AC-7, AC-10 pending | Medium | Report as synthetic only; complete pending checks | AI |
| R10 | Demo is not the target architecture | D8 §1.6, §10 | Medium | Use demo only as input to D13-S1 | CTO |
| R11 | Native form requirements conflict with integrate-only stance | D4 §8.2 X7; D6 §4.1; D12 §4 | Medium | CTO ruling before Gate 2 (D12-Q1) | CTO |

---

## 11. Alternatives considered and rejected

| Alternative | Why rejected | Would change if |
|---|---|---|
| Option A (full replacement) | Scores 13. Anti-gap list (D4 §5). Adoption barrier; migration of live studies | Sites ask for a replacement EDC and an EDC write path does not exist |
| Option E in full (all phases at once) | Scores 23. Carries A, D and matching costs | Phase 2 is funded and the Board wants one architecture |
| MVP A alone | 9 of 24 P0 requirements; no capture, so no measured outcome | Board decides the cockpit must come first |
| MVP C alone | Dutch connectors unverified; controllership and legal items open | Controllership is resolved and a hospital partner provides FHIR data under approval |
| MVP D | Matching is IP-10 (likely Class IIa); highest effort | Regulatory route for IP-10 is decided and resourced |

---

## 12. Conflicts and inconsistencies flagged (not resolved here)

1. **FR-021, FR-022 priority.** D6 marks both P0. §5.2 proposes P1 for MVP B+. Product must decide, and D6 must change if it agrees.
2. **FR-027 vs FR-063 consent.** D12 row 9 cites both as consent and access rules. FR-027 is P1 (eConsent). FR-063 is P0 (purpose and institution access). §5.2 uses FR-063 only.
3. **X7 (native forms).** D4 §8.2 X7 says the integrate-only stance conflicts with P0 native form requirements (FR-030–032, FR-035). D12 §4 leaves the ruling to the CTO. MVP B+ depends on it.
4. **Hedged-case confidence (resolved).** D10 §8.1 previously showed 0.38, and the live engine showed 0.45. The seed was changed to 0.45 (commit 22db9a8), and D10 marks the item resolved after re-QA (commit bcc0f74). D13 cites 0.45.
5. **Demo timings.** D10 §8.3 gives demo-script timings that differ from measured ones (35–66 s vs 12.2–45.1 s). This document uses the measured values.
6. **REDCap mandate.** D4 §5 cites D3 §4.4 for "UMCG mandates REDCap". D3 §4.4 does not state it. The claim is in D3 §3.1. Raised for the D4 fact-check.
7. **Option naming.** D8 "Option B" (deployment shape) and 08 "option B" (strategic) are different things. Flagged in the naming note.

---

## 13. Open questions for D15 (T19)

| # | Question | Owner | Close by |
|---|---|---|---|
| D13-Q1 | Product: accept moving FR-021 and FR-022 to P1 for MVP B+? | Product | Gate 2 |
| D13-Q2 | Is the FR-063 gate at extraction and export endpoints enough for Phase 1–2? | Product + Regulatory | Gate 2 |
| D13-Q3 | CTO ruling on the thin form renderer (X7) | CTO | Gate 2 |
| D13-Q4 | Does Castor, LogiqSuite or REDCap offer a write API to Dutch sites? | CTO | Gate 0 vendor answer |
| D13-Q5 | Does Castor Catalyst produce measurable Dutch accuracy we can compare against? | Research | Gate 0 briefing |
| D13-Q6 | What reviewer-time baseline is acceptable for the pilot? | Product + Clinical | D13-S1 |
| D13-Q7 | Which production extraction model, and where does it run (GPU per site)? | CTO + AI | Before Phase 2 |
| D13-Q8 | Is a retrospective data-use study under WMO or the Dutch code of conduct? (D11 Q5) | Regulatory | Gate 3 |
| D13-Q9 | Does the AI Act research exclusion (Art. 2(6)) cover a live hospital deployment? (D11 Q6) | Regulatory | Gate 3 |
| D13-Q10 | Which hosting provider holds the NEN 7510 scope? (D11 Q7) | CTO + Regulatory | Before pilot |
| D13-Q11 | Is GPL or AGPL acceptable in the shipped product? (license register §5) | CTO | Before build |

---

## 14. Definition of done check (09 §5)

- [x] **Sources cited with access date.** Competitor facts: D3 and D4, access 2026-11-21. Component facts: D12, access 2026-11-21. Internal drafts: D6, D8, D10, D11 cited by section.
- [x] **Evidence labels present.** Scores are `[INFERRED]`. Coverage counts are `[INFERRED]`. Source facts carry their upstream labels.
- [x] **Conflicts flagged, not hidden.** §12.
- [x] **Requirement IDs consistent with 04 and D6.** FR titles in §5.2 and §6 checked against D6 (FR-001, 002, 003, 006, 010, 020–022, 030–032, 035–038, 040–043, 045, 046, 050–054, 058, 059, 063, 076). FR-076 is P2.
- [x] **Reviewed by Fact-Checker.** T21 ([CEL-1827](/CEL/issues/CEL-1827)): PASS WITH FINDINGS (0 High, 5 Medium, 4 Low). Arithmetic, P0 count and D12/D10/D11 references checked and correct. Findings 1–5 (Medium) and 6–9 (Low) are closed in v2: anchoring statement (§3); option-vs-MVP framing (§1); coverage counts and conversion rule (§5.1); traceability and FR-037 (§6.1); FR-063 and Product/Board ownership (§1, §5.2); Low items in §5.1, §10 R7, §12.4, §5.2.
- [ ] **Open questions added to D15.** Listed in §13. D15 does not yet exist (T19, [CEL-1747](/CEL/issues/CEL-1747), is blocked). These items move into D15 when T19 unblocks.

---

## 15. Next steps

1. T21 fact-check ([CEL-1827](/CEL/issues/CEL-1827)) is done. Findings closed in v2 (§14). Re-verification by T21 is requested before this issue is marked done (09 §3, T21 row).
2. Gate 2 (CEL-1750): Board decides the MVP and the FR priority changes in §1.
3. T18 (CEL-1746) builds roadmap, staffing and cost ranges on MVP B+.
4. T20 (CEL-1748) builds the executive summary and final strategic answer on this document and D14.
