# D14 — Roadmap, milestones, staffing, cost ranges and risks

**Company:** Celestial Growth. This project applies the company’s edge computing and ML tooling mission to site-local research data capture.

**Task:** T18 ([CEL-1746](/CEL/issues/CEL-1746)) · **Owners in spec:** CEO + Product + CTO · **Accountable agent:** CEO · **Goal:** G7
**Status:** v2. T21 findings addressed. The Board’s conditional direction for Gate 2 covers local, synthetic work once the final deliverables are complete. Outreach and Claude API use are outside that scope. [Gate 2 record](/CEL/issues/CEL-1750#comment-2fd05e3b-f0a0-4e0b-9d0c-1a19117d3c86)
**Date:** 2026-11-22
**Inputs:** 00 (rules), 02 (intel), 08 §3 (phases) and §4 (cost template), 08 §8 (3, 6 and 12 month deliverables), 09 §2–§5, D8 §8–§10 (phasing, scaling, spikes), D10 §6–§7 (evaluation), D11 §1, §5, §7 (DPIA, validation), D12 §1 and §3 (build list, effort sizes), D13 v2 (recommended MVP B+, risks, open questions).
**Evidence access date:** 2026-11-22 for internal documents. This document adds no new web research.
**Labels:** per 00. **Every duration, staffing figure, person-day figure and euro figure in this document is `[INFERRED]`.** The sources contain no price, rate or person-day data (D12 §2, D13 header). The planning ranges use the assumptions in §2. Confirm rates and supplier prices before committing funds.

---

## 1. Summary (read this first)

- **What we plan:** MVP B+ from D13. It is AI-assisted data capture on top of the site's existing EDC, for one glioblastoma study, on synthetic data until Gate 3.
- **Phases:** 0 (pre-build decisions and approvals) → 1 Technical PoC → 2 Research MVP → 3 Controlled pilot at one hospital → 4 Production, multicentre → 5 Advanced modules, each behind its own gate.
- **First real-data pilot:** starts around months 7–10 after Gate 2 and ends around months 13–18, subject to separate approvals and site readiness. The EDC write path, hospital agreement, DPIA and Gate 3 can move both dates later (§6).
- **Team:** about 3.6–5.5 FTE in Phase 1, about 5.5–7.8 FTE in Phase 2 and about 4.3–7.5 FTE in the pilot. Production needs about 6.8–11.3 FTE `[INFERRED]` (§4).
- **Labour cost, cumulative to the end of the pilot (levels 1–3):** about **€0.7M–2.0M**. To a production multicentre release (levels 1–4): about **€1.6M–4.6M**. Non-labour costs and contingency come on top (§5). `[INFERRED]`
- **First feasibility and demand checks:** Use the Phase 1 synthetic PoC to test whether the workflow is technically viable at about €0.1M–0.4M in labour. Vendor and site questions can test demand and integration fit if the Board separately approves outreach under Gate 0.
- **Decisions for the Board at Gate 2:** see §9.

---

## 2. Assumptions behind every figure

| # | Assumption | Value used | Label | What changes if it is wrong |
|---|---|---|---|---|
| A1 | Scope | MVP B+ as defined in D13 §6. One study (glioblastoma), one EDC, one hospital in the pilot | From D13 | Level 3 adds controlled real-data pilot work after Gate 3. Level 4 extends beyond MVP B+ with more EDCs, at least three sites, and OMOP ETL and DQD. Its estimate has greater uncertainty. |
| A2 | Geography | Team in the Netherlands or EU, working in Dutch and English | `[INFERRED]` | Lower-cost regions cut rate; Dutch text work still needs Dutch speakers |
| A3 | Blended day rate | **€700–1,000 per person-day**, fully loaded (salary plus overhead, or contractor rate) | `[INFERRED]` — no source. Must be checked against quotes or benchmarks (§8, D14-Q1) | Cost scales linearly with the rate |
| A4 | Productive days | 18 person-days per FTE per month | `[INFERRED]` | Fewer days stretch the timeline |
| A5 | Range method | Low cost = low person-days × €700. High cost = high person-days × €1,000. This gives a wide range on purpose | Method | — |
| A6 | Hosting | Local execution for Level 1. EU cloud for central parts when needed and Docker Compose per site (D8 §8) | From D8 | A Kubernetes demand from a site moves the Phase 4 infra line up (D8 §9) |
| A7 | Licences | Core stack is permissive OSS (D12 §1). EDC licences are held by the sites, not by us | From D12 | A paid EDC write API (D13 R1) adds an unsourced cost |
| A8 | Starting point | Phase 0 work (D2–D13) and demo v3 exist. Demo is not the target architecture (D8 §1.6) | From D8, D13 | Less reuse adds backend days in Phase 1 |
| A9 | Agents vs people | Figures are human-equivalent effort. Agents can do part of the drafting and code work. Validation sign-off, the hospital contract and the QMS need named people | `[INFERRED]` | Heavy agent use may lower Phase 1–2 days; it does not lower Phase 3–4 regulatory days |
| A10 | Levels | Cost levels 1–4 from 08 §4 map to roadmap Phases 1–4 and are **incremental**. Level 3 does not include level 2 | Method | — |

---

## 3. Phased roadmap

### 3.1 Phase numbering conflict (flagged)

08 §3 and D8 §8 number the phases differently. This document uses 08 §3.

| 08 §3 (used here) | D8 §8 | Comment |
|---|---|---|
| 0 Discovery and validation | 0 (now): demo | Same period |
| 1 Technical PoC | Part of D8 "1: single-site pilot" (the build part) | D8 does not split PoC from pilot |
| 2 Functional MVP (research MVP) | Part of D8 "1" | Same |
| 3 Controlled pilot | D8 "1" (pilot site live) | Same exit idea |
| 4 Production readiness | D8 "2: multi-site" | D8's ≥3 sites trigger is used for Phase 4 |
| 5 Advanced | D8 "3: modules" | Same |

### 3.2 Phases, milestones and exit criteria

Months count from the Gate 2 decision (month 0). Ranges are `[INFERRED]`.

| Phase | Months | Scope | Milestones | Exit criterion | Gate |
|---|---|---|---|---|---|
| **0 Discovery and validation** | before month 0 | D2–D13 and synthetic demo v3. CTO ruling on X7 (D13-Q3). Confirm spike sequencing (§7). | M0.1 Record CTO ruling on X7. M0.2 Record Gate 2 decision and scope. Prepare vendor and site questions for separate Gate 0 review. | Approved MVP decision (08 §3) | Gate 2. Separate Gate 0 approval before any outreach. |
| **1 Technical PoC** | 0 → 3–4 | Target stack per D8 §7. D8 spikes 1–4 (HAPI vs Medplum, node bundle, policy engine, audit anchoring), contingent on Gate 2 acceptance of the proposed sequence (§7). D13-S1 Dutch extraction spike on a Dutch synthetic set. Review UI in React. One EDC adapter against a sandbox, or the ODM hand-off fallback. Eval harness per D10 §6 | M1.1 Spikes done, stack pinned. M1.2 Verify the sandbox write path or ODM fallback. Seek a vendor answer (D13-Q4) if separate Gate 0 approval is granted. M1.3 Agree the reviewer-time baseline during D13-S1 (D13-Q6). M1.4 One end-to-end flow on synthetic data: document → proposal with span → review → EDC or ODM → audit verify | Demo on synthetic data on the target architecture, with automated tests (08 §3) | — |
| **2 Research MVP** | 3–4 → 7–10 | All D13 §6.1 rows. Pending D10 checks (AC-6, AC-7, AC-10, repeats of AC-8, AC-9). Use the baseline agreed in M1.3. Start with the model and deployment choice from D14-Q5. Validation plan, URS and FS (D11 §7). DPIA brought to a decision-ready state (D11 §5.6). Pilot-site technical assessment. Hosting provider chosen (D13-Q10) | M2.1 Feature-complete on synthetic data. M2.2 AC-B1 to AC-B9 pass (D13 §9). M2.3 Pilot site and EDC named. M2.4 DPIA, legal basis, WMO and AI Act assessments, and hosting scope ready for Gate 3 | Internal acceptance tests pass (08 §3) | Gate 3 request at the end |
| **3 Controlled pilot** | 7–10 → 13–18 | One hospital. Real connector (CSV or HL7v2 first, D8 R1). Real EDC write path or ODM hand-off. IQ, OQ and PQ (D11 §7). External security test. User testing. Measure time saved per CRF | M3.1 Gate 3 passed: real data allowed. M3.2 Node installed at the site. M3.3 PQ on site-representative data. M3.4 Measured reviewer time vs baseline (AC-B10) | Measured efficiency gain, no critical findings (08 §3) | Gate 3 |
| **4 Production readiness** | 13–18 → 25–36 | QMS and a validated release. ≥3 sites (D8 §9 trigger). Helm when needed (D8 §9). OMOP ETL and DQD (D8 §8, D12 row 12). More EDCs. Support and documentation | M4.1 QMS in place. M4.2 Second and third site live. M4.3 Validated release | Validated release (08 §3) | Board decision on funding |
| **5 Advanced** | after Phase 4, or in parallel only if funded | Federated analysis (vantage6), imaging, genomics, matching, ePRO, protocol AI (D12 rows 14–16, 23) | Per module | Per-module intended purpose and approvals (08 §3). Matching needs an MDR route first (D11 §3.3) | Own gate per module (NFR-04) |

Phase 3 requires Gate 3 approval for real data. Phase 2 prepares the DPIA, agreements and site assessment for the Gate 3 request. Any contact with a hospital or vendor requires separate Gate 0 approval. The Board’s current direction covers local, synthetic work.

### 3.3 What exists at 3, 6 and 12 months (08 §8)

| Point | Realistic deliverable | Not yet there |
|---|---|---|
| **3 months** | PoC on the target stack with one end-to-end synthetic flow (M1.4). Spike results. Dutch synthetic extraction scores from D13-S1. Sandbox write-path or ODM fallback evidence | Production model and deployment choice due before Phase 2. Real data requires Gate 3 |
| **6 months** | Research MVP close to feature-complete on synthetic data. Validation plan and DPIA drafts. Pilot site in discussion (needs Gate 0) | Internal acceptance may still be running. No real data |
| **12 months** | Optimistic: Gate 3 passed and the pilot started at one site. Pessimistic: research MVP accepted, pilot waiting on the hospital agreement, DPIA or Gate 3 | No measured time saving yet in the pessimistic case. No multicentre release in either case |

### 3.4 Schedule view

```mermaid
gantt
  title MVP B+ roadmap (months after Gate 2; INFERRED ranges, low end shown)
  dateFormat  X
  axisFormat  %s
  section Gates
  Gate 2 decision           :milestone, 0, 0
  Gate 3 request            :milestone, 7, 7
  section Phases
  1 Technical PoC           :p1, 0, 3
  2 Research MVP            :p2, 3, 7
  DPIA, agreements, site prep:prep, 3, 7
  3 Controlled pilot        :p3, 7, 13
  4 Production readiness    :p4, 13, 25
```

The chart uses the faster scenario and assumes Gate 3 is granted when requested. In the slower planning scenario, Phase 3 ends at month 18 and Phase 4 at month 36. Approval delays can move those dates later.

---

## 4. Staffing

FTE ranges per phase `[INFERRED]`. Roles follow the work in §3, not the agent org chart in 09 §1.

| Role | Ph 1 | Ph 2 | Ph 3 | Ph 4 | Notes |
|---|---|---|---|---|---|
| Product lead / PM (clinical workflow) | 0.5 | 0.5–1 | 0.5–1 | 1 | Owns scope, the reviewer-time baseline (D13-Q6) and site relations |
| UX designer | 0.25–0.5 | 0.5 | 0–0.25 | 0.25–0.5 | Review UI (UI-005) is the key screen |
| Frontend engineer (React) | 0.5–1 | 1 | 0.25–0.5 | 0.5–1 | |
| Backend / platform engineer (Python, FastAPI, Temporal) | 1 | 1–1.5 | 0.5–1 | 1–1.5 | |
| Interoperability / data engineer (FHIR, ODM, SDTM, connectors) | 0.5 | 0.5–1 | 0.5–1 | 1–1.5 | HiX or Epic NL work lands here (D13 R3) |
| AI / ML engineer | 0.5–1 | 0.5–1 | 0.5–1 | 0.5–1 | Dutch extraction and eval harness (D10 §6) |
| QA / test engineer | 0.25 | 0.5 | 0.5 | 0.5–1 | |
| Quality, validation and privacy lead | 0–0.25 | 0.5 | 0.5–1 | 1–1.5 | GAMP 5, DPIA, QMS (D11 §5, §7) |
| Security / DevOps | 0–0.25 | 0.25–0.5 | 0.25–0.5 | 0.5–1 | NEN 7510 controls (D11 §6) |
| Site integration engineer | — | — | 0.5 | 0.5–1 | Hospital IT, node install, onboarding |
| Clinical advisor (research nurse or data manager) | 0.1–0.25 | 0.25 | 0.25 | 0–0.25 | Part-time. Labels the Dutch synthetic set and judges reviewer burden |
| **Total FTE (rounded to one decimal)** | **3.6–5.5** | **5.5–7.8** | **4.3–7.5** | **6.8–11.3** | |

**Hire order** `[INFERRED]`: backend, AI/ML and interoperability first (Phase 1 risk sits in extraction quality and the write path). Quality and validation lead before Phase 2 starts, because validation evidence must be built along with the code, not after it (D11 §7). Site integration engineer only after a pilot site is named (M2.3).

**Hospital-side effort is not in these figures.** The pilot site needs to commit time from IT, its data protection officer, research staff and the relevant ethics or regulatory reviewers. Agree who pays for that work in the pilot agreement (§6, R-S2).

---

## 5. Cost ranges (08 §4 template)

### 5.1 Labour, person-days per cost line and level

Levels: (1) synthetic prototype = Phase 1. (2) research MVP = Phase 2. (3) controlled hospital pilot = Phase 3. (4) production multicentre platform = Phase 4. Each level is **incremental**. Levels 3–4 extend beyond the synthetic MVP B+ delivery: L3 adds the controlled one-site pilot and L4 adds multicentre production capabilities. All figures `[INFERRED]`.

| Cost line | L1 Synthetic prototype | L2 Research MVP | L3 Controlled pilot | L4 Production multicentre | Main driver (source) |
|---|---|---|---|---|---|
| Discovery | 10–20 | 10–20 | 10–20 | 20–40 | Outreach preparation and reviewer-time baseline design |
| UX | 15–30 | 20–40 | 15–30 | 30–60 | Review UI, role screens (D7) |
| Frontend | 30–50 | 50–90 | 30–60 | 80–160 | React portals replace the Flutter demo (D8 §8) |
| Backend | 35–60 | 60–110 | 50–100 | 150–300 | Modular monolith; audit, workflow, purpose gate (D12 rows 9, 10, 17) |
| FHIR integration | 15–30 | 20–40 | 30–60 | 60–120 | HAPI vs Medplum spike and façade (D8 spike 1) |
| EDC integration | 15–30 | 30–60 | 30–60 | 60–120 | Write path unverified (D13 R1); one EDC per level 1–3 |
| Data engineering | 15–25 | 25–45 | 40–80 | 120–240 | ODM/SDTM export; site connector; OMOP ETL in L4 (D12 rows 7, 12) |
| AI | 25–45 | 40–80 | 50–100 | 100–200 | D13-S1 spike; eval harness; real Dutch text eval in L3 (D10 §6) |
| Security | 5–15 | 15–30 | 30–60 | 60–120 | NEN 7510 controls (D11 §6) |
| QA | 15–25 | 30–55 | 40–70 | 100–200 | AC-B1 to AC-B10 (D13 §9) |
| Regulatory validation | 5–15 | 30–60 | 60–120 | 150–300 | GAMP 5, IQ/OQ/PQ, DPIA, QMS (D11 §5, §7) |
| Infrastructure | 5–15 | 15–30 | 30–50 | 80–160 | Node bundle, EU hosting, Helm at ≥3 sites (D8 §9) |
| Maintenance | 0 | 5–15 | 20–40 | 100–200 | Patching, N and N-1 node versions (D8 R3) |
| Onboarding | 0 | 5–10 | 15–30 | 60–120 | Training material, site training |
| Hospital integration support | 0–5 | 5–15 | 40–90 | 120–240 | L4 assumes support for three sites, including the original pilot site, at about 40–80 days each. HiX and Epic NL effort is open (D13 R3). |
| **Total person-days** | **190–365** | **360–700** | **490–970** | **1,290–2,580** | |
| Check: FTE × months × 18 (§4, §3.2) | 3.6–5.5 FTE × 3–4 mo = 194–396 | 5.5–7.75 × 4–6 = 396–837 | 4.25–7.5 × 6–9 = 459–1,215 | 6.75–11.25 × 12–18 = 1,458–3,645 | Low line totals for L1, L2 and L4 are about 2–12% below the check. L3 low is within the check range. High totals are within the ranges when the longer durations are used. |

The staffing check uses the unrounded FTE sums and paired scenarios from §3.2. The faster scenario spans 3, 4, 6 and 12 months by phase. The slower scenario spans 4, 6, 8 and 18 months. The pilot check allows up to nine months for scheduling headroom. These durations avoid mixing the start of one scenario with the end of another. The person-day estimate by cost line in the table drives the labour cost.

### 5.2 Labour cost in euros

Rule A5: low = low days × €700; high = high days × €1,000. Shown to the nearest €0.1M for planning. Cumulative figures use unrounded amounts, so the displayed increments may not add up to the displayed totals.

| Level | Person-days | Labour cost | Cumulative from L1 |
|---|---|---|---|
| L1 Synthetic prototype | 190–365 | **€0.1M–0.4M** | €0.1M–0.4M |
| L2 Research MVP | 360–700 | **€0.3M–0.7M** | €0.4M–1.1M |
| L3 Controlled hospital pilot | 490–970 | **€0.3M–1.0M** | €0.7M–2.0M |
| L4 Production multicentre | 1,290–2,580 | **€0.9M–2.6M** | €1.6M–4.6M |

### 5.3 Non-labour costs

| Item | L1 | L2 | L3 | L4 | Label |
|---|---|---|---|---|---|
| EU hosting and environments | Unsourced if needed | €5k–20k | €15k–50k | €50k–150k per year | L1 assumes local execution. L2–L4 `[INFERRED]` |
| External security test (pen test) | — | — | €15k–40k | €20k–50k per year | `[INFERRED]` |
| Legal and privacy counsel (DPIA, controllership, site contracts; D11 §1 item 1) | — | €10k–30k | €20k–60k | €30k–80k | `[INFERRED]` |
| GPU or inference hardware per site | — | Unsourced if needed | Unsourced | Unsourced | Deployment choice and pricing due before Phase 2 (D8-Q6, D13-Q7). |
| EDC vendor write-API or integration fees | — | Unsourced | Unsourced | Unsourced | Open: D13 R1, D13-Q4. Not estimated |
| SNOMED CT and vocabulary licences | — | — | — | Unsourced | Open: D8-Q10 (D12 row 13). Not estimated |
| Hosted EU model API (if chosen) | — | Unsourced | Unsourced | Unsourced | Not evaluated (D10 §3). Not estimated |
| NEN 7510 certification audit | — | — | — | Unsourced | Not estimated |
| **Contingency on labour** | 20% | 20% | 30% | 30% | `[INFERRED]`. Higher from L3 because R1–R4 in D13 are still open |

Price each unsourced item before the Board funds the level that needs it. Use published pricing where available. Obtain separate Gate 0 approval before contacting a vendor.

### 5.4 What the Board funds first

Propose **level 1 only** for initial funding, at about €0.1M–0.4M in labour plus 20% labour contingency. The estimates assume local execution. Confirm the blended rate before committing funds. The CTO rules on X7 before Gate 2. The Phase 1 PoC tests the synthetic write path and Dutch extraction quality. At the Phase 1 exit, decide whether to fund level 2 using those results and any vendor evidence gathered with separate Gate 0 approval. `[INFERRED]`

---

## 6. Risks to the roadmap

D13 §10 is the full R1–R11 product risk register. The table below shows their schedule or cost implications and adds project risks under R-S.

| # | Risk | Effect on roadmap | Rating | Mitigation | Owner |
|---|---|---|---|---|---|
| D13 R1 | No public write API for Castor or LogiqSuite | Phase 1 adapter may only reach the ODM fallback. EDC line moves to the high end | High | Use a local sandbox in Phase 1. Seek vendor confirmation only with separate Gate 0 approval | CTO |
| D13 R2 | Dutch extraction accuracy unmeasured | A failed D13-S1 stops level 2 spend | High | D13-S1 inside Phase 1. Level 2 funding depends on it | AI |
| D13 R3 | No public HiX or Epic NL connector | Hospital support and data engineering in L3 move to the high end | High | CSV and HL7v2 first (D8 R1) | CTO |
| D13 R4 | DPIA, legal basis, retention open | Gate 3 slips; Phase 3 start slips | High | Start DPIA and counsel review in Phase 2 | Regulatory |
| R-S1 | Gate 3, WMO and AI Act assessments, and hospital agreement lead time open | Pilot can start after the planned months 7–10 and end after the planned months 13–18 | High | Prepare the assessments (D14-Q8 and Q9) in Phase 2. Identify the site and work on agreements after Gate 0 approval. | CEO |
| R-S2 | Hospital IT and research staff capacity | Node install and PQ wait on site queues | Medium–High | Agree site effort in the pilot agreement | Product |
| R-S3 | Day-rate assumption (A3) is wrong | All euro figures scale with it | Medium | Get real quotes before level 1 spend (D14-Q1) | CEO |
| R-S4 | Hiring Dutch-speaking AI and interop staff takes time | Phase 1 slips by the hiring lead time | Medium | Use contractors for Phase 1 | CEO |
| R-S5 | Scope expands into matching or a full native eCRF | Matching adds regulatory work (D11 §3.3). A full eCRF changes the build estimate | Medium | Hold the D13 §6.2 scope. Review any scope change at the relevant gate | Product |
| D13 R5 | Clinician-facing output changes the intended purpose | Classification and validation work can delay release (D11 §2.2) | Medium | Keep output research-only and review any clinician-facing change | Regulatory + Product |
| D13 R6 (formerly R-S6 for late validation) | Validation burden and AI change control | Late evidence causes pilot rework. Model, prompt or provider changes add QA and AI effort in L3–L4 | Medium–High | Start validation in Phase 2 and rerun the D10 evaluation after changes | Regulatory + AI |
| D13 R7 | Hosting provider and NEN 7510 scope open | Unconfirmed scope can delay Gate 3. Supplier changes can increase hosting and onboarding costs | High | Confirm provider, certification scope and cost in Phase 2 (D14-Q12) | CTO + Regulatory |
| D13 R8 | Local model licence and hash missing | An unresolved licence or missing version record can force a model change and repeat evaluation | Medium | Record the licence and pin the approved model hash before the pilot (D14-Q13) | CTO |
| D13 R9 | Demo scores could overstate Dutch extraction quality | Readiness claims may fail at Phase 1 exit | Medium | Report synthetic scores with their limits, run D13-S1 and complete pending D10 checks | AI |
| D13 R10 | The demo uses a different architecture | PoC schedule depends on rebuilding the flow on the reference stack | Medium | Use the demo as input to D13-S1. Verify the entire flow in M1.4 | CTO |
| D13 R11 | Open X7 ruling on the thin form renderer | Gate 2 decision or PoC scope can move | Medium | Record the CTO ruling before Gate 2 (M0.1, D14-Q15) | CTO |

---

## 7. Source conflicts and planning assumptions

1. **Phase numbering.** 08 §3 and D8 §8 differ (§3.1). D14 uses 08 §3.
2. **Cost line "regulatory validation" vs D11 scope.** D11 §7 describes validation for the platform. D14 budgets validation for the work described at each level, including controlled pilot work in L3 and multicentre release work in L4. Phase 5 modules need their own validation budget.
3. **Effort scale.** D12 rates effort S/M/L. D14 turns this into person-days. No source links S/M/L to days. The mapping is this document's judgement.
4. **"Synthetic prototype" level.** Demo v3 already exists on synthetic data. Level 1 estimates the new PoC on the target architecture (D8 §1.6).
5. **Architecture spike timing.** D8 §10 asks for four hands-on spikes before Gate 2. 09 §4 requires Gate 2 before build work. This estimate includes them in Phase 1. Ask the Board to record acceptance of the sequence before Phase 1 starts. Moving the spikes earlier would require a separate change to the gate sequence and a Phase 0 cost allocation.
6. **X7 timing.** Draft v1 put the X7 ruling in Phase 1. D13 §1 and R11 and D12 §4 call for a CTO ruling before Gate 2. The decision is now a Phase 0 milestone. Any follow-on build work remains subject to Gate 2.

---

## 8. Open questions for D15 (T19)

| # | Question | Owner | Close by |
|---|---|---|---|
| D14-Q1 | What is the real blended day rate for the team (A3)? Get at least two quotes or salary benchmarks | CEO | Gate 2 funding checkpoint, before committing level 1 spend |
| D14-Q2 | How long do the pilot hospital’s contract, DPIA review and METC or WMO assessment take? | Product + Regulatory | M2.3 (needs Gate 0) |
| D14-Q3 | What hospital-side effort will the pilot site commit (IT, DPO, research nurse)? | Product | M2.3 |
| D14-Q4 | Do we hire, contract, or use agents for each Phase 1 role (A9)? | CEO | Gate 2 |
| D14-Q5 | Which production extraction model and deployment option should we use? Does a site need inference hardware, what does it cost, and who pays? (D8-Q6, D13-Q7) | CTO + AI | Before Phase 2 |
| D14-Q6 | Does any EDC vendor charge for write-API access? (D13-Q4) | CTO | Gate 0 answer |
| D14-Q7 | Who funds further work, and which Phase 1 results support a level 2 decision? | Board | Phase 1 exit for level 2. Later levels at their funding gates. |
| D14-Q8 | Does WMO apply to a retrospective study, or does the Dutch code of conduct govern it? (D13-Q8, D11 Q5) | Regulatory | Gate 3 |
| D14-Q9 | Does the AI Act research exclusion apply to a live hospital deployment? (D13-Q9, D11 Q6) | Regulatory | Gate 3 |
| D14-Q10 | What reviewer-time baseline will the clinical team accept, and when will it be measured? (D13-Q6) | Product + Clinical | During D13-S1 in Phase 1 |
| D14-Q11 | Can the hospital run an outbound-only node on Docker Compose, or does it require Kubernetes or a VM image? (D8-Q5, D8-Q8) | Product | Prepare for Gate 0. Confirm with the site after separate outreach approval. |
| D14-Q12 | Which EU host covers the required certification scope, and what is the spend for the pilot? (D8-Q4, D13-Q10) | Regulatory + CTO | Assess in Phase 2. Confirm scope and required spend approval before Gate 3 or any earlier paid commitment. |
| D14-Q13 | What licence and exact model hash can we record for the pilot deployment? (D13 R8, D11 Q8) | CTO | Before pilot |
| D14-Q14 | Will the Board accept running D8 spikes 1–4 in Phase 1, or authorize a separate pre-gate scope? (§7) | Board + CTO | Before approving the Phase 1 sequence |
| D14-Q15 | What thin form renderer, if any, does the CTO approve under X7? (D13-Q3, D12-Q1) | CTO | Before Gate 2 |

---

## 9. Decisions for the Board at Gate 2 ([CEL-1750](/CEL/issues/CEL-1750))

1. Accept the phased roadmap in §3.2 for MVP B+.
2. Fund **level 1 only** (§5.4). Decide on level 2 at the Phase 1 exit.
3. Confirm the Phase 1 sequencing for the D8 spikes and record the CTO’s X7 ruling (D14-Q14 and Q15). Keep work local and synthetic under the conditional Board direction. Vendor or site contact requires a separate Gate 0 decision.
4. Accept the staffing shape in §4 for Phase 1, and decide hire vs contract vs agents (D14-Q4).
5. Confirm the blended rate (D14-Q1) before committing funds. Confirm approvals for later-phase data and spend at Gate 3 and the relevant funding decisions.

---

## 10. Definition of done check (09 §5)

- [x] **Sources cited with access date.** Internal documents only, read 2026-11-22. No new web facts.
- [x] **Evidence labels present.** All durations, FTE, person-days and euro figures are `[INFERRED]` (header, §2). Non-estimated items are marked "Unsourced".
- [x] **Conflicts flagged, not hidden.** §7, including the phase numbering conflict.
- [x] **Requirement and acceptance references checked.** NFR-04 against 04 and D6, UI-005 against D6, and AC-B1–AC-B10 against D13 §9. D8-Q6 and D8-Q10 match D8 §10.
- [x] **Reviewed by Fact-Checker.** T21 returned PASS WITH FINDINGS. v2 addresses all ten findings. [T21 verdict](/CEL/issues/CEL-1828#comment-abe4d015-01d9-40b8-82c1-30f450ce0827)
- [x] **Open questions added to D15.** D14-Q1–Q15 are in the initial [D15 register](D15_open_questions_register.md). T19 consolidates the remaining workstreams. [T19](/CEL/issues/CEL-1747)
