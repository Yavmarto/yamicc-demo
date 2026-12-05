# D12 — Build-vs-buy matrix

**Task:** T16 ([CEL-1743](/CEL/issues/CEL-1743)) · **Owners in spec:** Product + CTO · **Accountable agent:** PM · **Goal:** G7
**Status:** Draft v2. T21 fact-check (CEL-1818) passed with corrections; corrections applied. Build scope needs CTO sign-off on the X7 point (§4) before Gate 2.
**Inputs:** 00 (rules), 02, 08 §5 (matrix template), 09 §3 (T16 dependencies T05, T10, T13), `D3_s2_open_source_assessments.md` (D3 §2), `license_register.md`, `D4_capability_gap.md` (gaps C01–C13, G1–G6, §5 anti-gap list), `D6_requirements_matrix.md` (FR/NFR IDs, X7 ruling), `D8_reference_architecture.md` (stack, §7).
**Evidence access date:** 2026-11-21 for every component fact (inherited from D3 §2). This document adds no new web research.
**Labels:** per 00. The Functional completeness, Integration effort, Security maturity, Validation burden, Dev effort, Op cost and Recommendation cells are `[INFERRED]` design judgements, not quotes, unless a cell carries its own source tag. No hands-on spike has run.

---

## 1. Recommendation (read this first)

1. **Build only the narrow layer that no supplier owns.** That is G1 (Dutch document→eCRF extraction with evidence spans, abstention and review), G2 (EDC write-back adapter with provenance), G5 (Dutch connector framework), G6 (consent and purpose rules), the hash-chained audit core (FR-038), G4 (validation evidence) and a thin hospital node package (G3). This matches D4 R1–R3, R5 and D6 §1. `[INFERRED]`
2. **Reuse permissive, maintained components** for every commodity layer: HAPI FHIR or Medplum, Keycloak, Temporal, Superset, OpenTelemetry, SurveyJS, the OHDSI stack (phase 2). Spike HAPI vs Medplum before pinning (D8 spike 1).
3. **Integrate, never rebuild, the EDC** (Castor, LogiqSuite, REDCap, OpenClinica). Build only an adapter (D4 §5, FR-036).
4. **Defer** AI diagnostics, trial matching, imaging, multi-omics analysis and federated analysis to phase 2 or later, behind their own gates (NFR-04).
5. **Keep copyleft and non-OSI tools out of the core.** OpenStudyBuilder, DataSHIELD, OpenSAFELY, Metabase, Airbyte, Camunda 8, REDCap and OncoKB are used only behind a service boundary, as reference, or not at all (D3 §1 item 2).

---

## 2. Scale used in the matrix

| Column | Scale | Meaning |
|---|---|---|
| Functional completeness | Full / Partial / Weak / None | Fit for our use case, not for the product's whole market |
| Integration effort | S / M / L | Work to connect to our stack and to Dutch sites |
| Security maturity | Strong / Partial / Unverified | `[INFERRED]` from maturity and licence only; no security audit or CVE review was done |
| Validation burden | Low / Medium / High | Share of the NEN 7510 / Annex 11 evidence set the component adds (D8 §3, NFR-11) |
| Dev effort | S / M / L | Relative build effort, not person-days (person-days belong to D14) |
| Op cost | Low / Medium / High / Unsourced | Relative run cost. No price was sourced; no number is given |

---

## 3. The matrix

### 3.1 Capability rows (D4 gap IDs in brackets)

| # | Capability (D6 IDs) | Existing products | Open-source alternatives (D3 §2) | License / class (register) | Maintenance (as of 2026-11-21) | Functional completeness | Integration effort | Security maturity | Validation burden | Dev effort | Op cost | Recommendation |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Document→eCRF extraction with evidence spans, confidence, abstention (FR-050–054, FR-059) [G1] | Castor Catalyst (vendor claim; Dutch quality not public); IgniteData Archer Intelligence (US, no NL evidence) | None suitable for Dutch clinical text `[INFERRED]` | Commercial | n/a | Partial (no Dutch evidence) | M–L | Unverified | High | L | Unsourced (model/API cost) | **Build** narrow layer; gate on Castor Catalyst spike (D4 Q1) |
| 2 | Review UI with accept/correct/reject and audit (FR-052, FR-058; UI-005) [G1] | None with per-field span review across EDCs | React + TypeScript (permissive `[GK]`) | Own code | n/a | None | M | Own code | Medium | M | Low | **Build** (on React/shadcn `[GK]`) |
| 3 | EDC write-back adapter with idempotent write and provenance (FR-036, FR-046, FR-054) [G2] | Castor REST (write scopes not public); LogiqSuite REST (write not public); OpenClinica ODM/REST; REDCap API | None neutral `[INFERRED]` | Vendor APIs; REDCap EULA (E); OpenClinica CE LGPL-3.0 (B) | Vendor APIs | Partial | M–L (write access unverified, D4 Q2) | Unverified | High | M | Low | **Build** adapter only; integrate each EDC |
| 4 | eCRF form engine, validation, versioning, export (FR-030–032, FR-035) | Castor, LogiqSuite, REDCap, OpenClinica, Medidata, Veeva | SurveyJS (MIT, v3.2.7, Active); LHC-Forms (NLM terms, 44.3.1, Active); Form.io renderer (MIT, v5.7.0; server commercial `[GK]`) | Mixed (see Register §2) | Active | Full in EDCs | S (integrate) | EDC: vendor claims | Low (EDC) | S (integrate); M only if thin renderer needed | Low | **Integrate EDC**; thin renderer only per §4 (X7) |
| 5 | Protocol-authoring AI (FR-012, FR-019, FR-056) [C02] | Cori Clinical (early commercial; Erasmus MC claim vendor-sourced) | OpenStudyBuilder (GPL-3.0 overall; v2.12.0, Active) — metadata, not drafting | Cori: commercial; OpenStudyBuilder: class C | Active | Partial | M (partner) | Unverified | Medium | — | Unsourced | **Defer or partner**; do not build |
| 6 | FHIR R4 server, Bulk, Provenance (FR-040, FR-046) [C06] | — | HAPI FHIR (Apache-2.0, v9.0.0, 2026-11-18, Active); Medplum (Apache-2.0, v5.2.18, Active) | A | Active | Full | S–M | Partial (vendor-level) | Medium | S | Low–Medium | **Reuse**; spike HAPI vs Medplum (D8-Q1) |
| 7 | Dutch EHR connectors: HiX, Epic NL; CSV and HL7v2 first (FR-041, FR-045) [G5, C04] | OpenClinica Unite (Epic/Cerner, US); IgniteData Archer (US); Epic research module (single weak mention, `[INFERRED]`) | HAPI/Medplum give FHIR endpoints, not HiX connectors | A (FHIR); connectors are own code | Active | None public for HiX | L | Unverified | High | L | Medium | **Build** connector framework; CSV/HL7v2 first (D8 R1); Gate 0 for site access |
| 8 | Identity, SSO, MFA (FR-001) | No product gap | Keycloak (Apache-2.0, 26.8.2, Active) | A | Active | Full | S | Partial | Medium | S | Low | **Reuse** |
| 9 | Consent, purpose and institution access rules (FR-027, FR-063) [G6] | Generic EDC access controls `[INFERRED]` | OpenFGA or Cerbos — **not assessed in D3 §2** `[UNVERIFIED]` | Unverified | Unverified | Partial | M | Unverified | High | M | Low | **Build** rules; **reuse** a policy engine after licence and spike check (D8-Q2) |
| 10 | Durable workflow across systems (FR-006) | Castor/OpenClinica site workflows (inside one suite) | Temporal (MIT, v1.32.2, Active); Camunda 8 (Camunda License 1.0, non-OSI) | Temporal: A; Camunda 8: E | Active | Full | S | Partial | Low | S | Low–Medium | **Reuse Temporal**; avoid Camunda 8 |
| 11 | Dashboards and embedded BI (FR-002) | Vendor study dashboards | Superset (Apache-2.0, 6.1.0, Active); Metabase (AGPL-3.0, v0.65.6) | Superset: A; Metabase: D | Active | Full | S | Partial | Low | S | Low | **Reuse Superset**; Metabase only as a separate service, or not at all |
| 12 | OMOP CDM, cohort tools, data quality (FR-064–066, FR-043) [C05] | OHDSI tools; Health-RI | CDM v5.5.0 (Apache-2.0, Active); Atlas v2.15.0 (Slowing); WebAPI v3.0.1 (Active); DQD v2.9.1 (Active); Achilles v1.7.2 (2023, Slowing); WhiteRabbit v1.0.0 (2024, Slowing); Usagi v1.4.3 (2021) | A (Apache-2.0 for all listed) | Mixed (see Achilles, Usagi) | Full for OMOP; Usagi needs replacing | M | Partial | Medium | M (phase 2) | Low–Medium | **Reuse** (phase 2); Usagi as reference only |
| 13 | Terminology services and vocabularies (FR-043, FR-073) | HAPI terminology module (`[GK]`) | Snowstorm (not in D3 §2 `[UNVERIFIED]`); Athena (repo has no licence; vocabularies have upstream terms) | HAPI module [GK]; Snowstorm [UNVERIFIED]; Athena E (repo has no licence); vocabularies: data terms | Athena active (data) | Partial | M | Unverified | Medium | S | Medium (licence fees possible) | **Reuse software**; the licence is the real cost (SNOMED NRC route, D8-Q10) |
| 14 | Federated analysis (FR-061) [C12] | — | vantage6 (Apache-2.0; v5.1.0 tag, GA unconfirmed; v4.15.4 published 2026-11-09); DataSHIELD (GPL-3.0, Active); OpenSAFELY (GPL-3.0; model reference) | vantage6: A; DataSHIELD, OpenSAFELY: C | Active | Partial | L (phase 2) | Unverified | Medium | L | Medium | **Defer to phase 2; reuse vantage6**; DataSHIELD only behind a service boundary |
| 15 | Imaging viewer and archive (FR-078) [C09] | PACS (hospital) | OHIF Viewer (MIT, v3.13.15); XNAT (BSD-2-Clause, 1.10.2) | A | Active | Full | M (phase 2+) | Unverified | Medium | M | Medium | **Defer**; reuse OHIF and XNAT if needed |
| 16 | Genomics and tumour-board evidence (FR-071, FR-074, FR-075) [C10] | cBioPortal (hosted); OncoKB (paid for commercial, clinical and API use) | cBioPortal (Apache-2.0 post Oct 2026; v7.1.2 tag is AGPL-3.0); igv.js (MIT, v3.8.9); CIViC data (server code dormant, data active) | cBioPortal: A (pinned post-change) or D (old tag); OncoKB: E | Mixed | Partial | M–L (phase 3) | Unverified | High (if clinical use, MDR) | L | Medium | **Defer to phase 3**; reuse cBioPortal (pinned), igv.js, CIViC; OncoKB only if a protocol requires it |
| 17 | Hash-chained audit trail (FR-038, NFR-02) | Castor/EDC audit (vendor); demo hash chain (internal, CEL-1774) | OpenTelemetry for telemetry only | Own code | n/a | Partial (demo) | S–M | Own code, demo-proven | High | M | Low | **Build** core; reuse OTel for telemetry. EDC audit does not cover AI or review actions |
| 18 | Validation evidence for AI-assisted capture (NFR-11, FR-058, FR-059) [G4] | Validated EDC suites (Part 11 / Annex 11) but no AI validation package | None | n/a | n/a | None | M (process) | n/a | High | M (ongoing) | Medium (people time) | **Build** evidence and process (D11 owns the plan) |
| 19 | Hospital node packaging and outbound-only sync (FR-047, NFR-07, FR-061–063) [G3] | EU cloud EDCs (Castor, LogiqSuite, Viedoc) | Postgres, Keycloak, Temporal and HAPI reused inside the node; Docker Compose | Mixed (reused parts) | Active | Partial | M | Unverified | High | L | Medium per site | **Build** thin node bundle on reused parts |
| 20 | Telemetry and integration monitoring (FR-045) | — | OpenTelemetry Collector (Apache-2.0, v0.165.0, Active); Grafana stack not assessed `[UNVERIFIED]` | A (OTel) | Active | Full | S | Partial | Low | S | Low | **Reuse OTel**; check Grafana licence (D8-Q7) |
| 21 | Object store for documents and batches | Hosting provider S3 | MinIO (AGPL `[GK]`, unverified) | Unverified | Unverified | Full | S | Unverified | Medium | S | Low–Medium | **Decide** at D8-Q3; keep the S3 interface |
| 22 | Secrets and pseudonym-key vault | Hosting KMS | HashiCorp Vault (licence change `[UNVERIFIED]`); OpenBao | Unverified | Unverified | Full | S | Unverified | High | S | Low | **Decide** at D8-Q7 before any pseudonym key is stored |
| 23 | Patient portal, AI diagnostics, trial matching (FR-076, NFR-04) [C07, C08] | Tempus, Flatiron (US) | Mostly none in scope | — | — | — | — | — | High (MDR) | — | — | **Defer / ignore** for MVP (D4 §5) |

### 3.2 Components we will not use in the core

| Component | Why not | Use mode if needed |
|---|---|---|
| tranSMART | Dormant (core 2024, ETL 2018) | None (D3 §1 item 4) |
| Appsmith | Low-code lock-in against the 03 §4 position | Internal tooling only |
| Form.io server | Commercial platform | Renderer only (MIT) |
| Airbyte | ELv2; blocks hosted-service offering | Separate service if connector breadth wins |
| Camunda 8 | Non-OSI | Only if BPMN is mandatory, after legal review |
| REDCap, OncoKB | Non-OSI; licence-gated | External integration only |
| Metabase | AGPL-3.0 | Separate service, or replace with Superset |

---

## 4. Open decision: the X7 form-engine point (for CTO)

D6 §4.1 says FR-030–032 and FR-035 stay P0. They are met by the integrated EDC. We build a thin form renderer and export adapter **only** where no EDC API exists, or where the review screen must write into a local sandbox. D6 leaves a CTO revisit open if an EDC write API is unavailable.

**PM recommends; the CTO decides (D12-Q1).** Keep the thin-renderer scope as written in D6 §4.1. The renderer would be SurveyJS (MIT) or LHC-Forms, chosen by spike (D3 §5). No eCRF builder or rule engine. **Effect if the CTO reverses this:** the form engine moves from Integrate to Build (dev effort from S to L, validation burden from Low to High). `[INFERRED]`

---

## 5. Check against the D4 §5 anti-gap list

Every row marked Build must justify itself against D4 §5. The Build rows that touch that list:

| Build row | Anti-gap entry it touches | Justification |
|---|---|---|
| 3 EDC adapter | "An EDC or eCRF form engine" (no) | Adapter only. The EDC stays the system of record (FR-036) |
| 4 thin renderer | "An EDC or eCRF form engine" | Conditional, per §4. Not a form builder |
| 17 audit core | — | Not in §5. D6 FR-038 requires audit on AI and review actions, which EDC audit does not cover |
| 19 node bundle | — | Not in §5. Packages reused parts; no new database or identity product |

Rows 1, 2, 7, 9 and 18 were also checked against §5. None is a §5 product: row 7 is a connector framework, row 9 is consent rules, row 18 is validation process evidence, and rows 1 and 2 are the extraction and review layer (G1).

No Build row rebuilds a product listed in D4 §5.

---

## 6. Summary by decision

| Decision | Rows |
|---|---|
| **Build (narrow)** | 1, 2, 3, 7, 9 (rules), 17, 18, 19; 4 only if §4 is confirmed |
| **Integrate** | 4 (EDC), 3 (EDC side) |
| **Reuse** | 6, 8, 9 (policy engine, after check), 10, 11, 12, 13, 17 (OTel), 20 |
| **Defer** | 5, 14, 15, 16, 23 |
| **Decide before build** | 21 (object store), 22 (vault), 9 (policy engine licence) |

---

## 7. Open items → D15 (T19)

| # | Item | Owner | Close by |
|---|---|---|---|
| D12-Q1 | CTO ruling on X7 thin renderer (§4) | CTO | Before Gate 2 |
| D12-Q2 | Castor / LogiqSuite write-API access (D4 Q2) | CTO | Gate 0 vendor answer |
| D12-Q3 | Castor Catalyst Dutch accuracy (D4 Q1) | Research | Gate 0 briefing |
| D12-Q4 | OpenFGA vs Cerbos licence and spike (D8-Q2) | CTO | Spike 3 |
| D12-Q5 | MinIO vs provider S3 licence (D8-Q3) | CTO + Regulatory | Before storage choice |
| D12-Q6 | Vault / OpenBao and Grafana licences (D8-Q7) | CTO | Before build |
| D12-Q7 | cBioPortal pinned release and vantage6 GA (D8-Q12) | CTO | Before phase 2 / 3 |
| D12-Q8 | HAPI vs Medplum (D8-Q1) | CTO + Engineer | Spike 1 |
| D12-Q9 | Cost columns: no price source; person-day estimates belong to D14 | Product + CEO | T18 |

---

## 8. Definition of done check (09 §5)

- [x] **Sources cited with access date** — component facts from D3 §2 (2026-11-21); licence classes from `license_register.md`; gap IDs from D4; FR/NFR IDs from D6.
- [x] **Evidence labels present** — §1 and the 00 labels; `[UNVERIFIED]` and `[GK]` mark rows with no source.
- [x] **Conflicts flagged, not hidden** — X7 (§4); cBioPortal relicense (row 16); vantage6 GA (row 14); Epic research module weak evidence (row 7).
- [x] **Requirement IDs consistent with 04** — only IDs already used in D6 and D8.
- [x] **Reviewed by Fact-Checker** — T21 (CEL-1818): pass with corrections; corrections applied in v2.
- [x] **Open questions added to D15** — §7.

---

## 9. QA handoff (T21)

1. Check each Build row against D4 §5 (§5 above). Challenge any Build row that a listed product already covers.
2. Check that no `[UNVERIFIED]` or `[GK]` cell is presented as verified.
3. Check that the cost columns contain no invented figures.
4. Check the X7 wording: it must be a CTO decision, not a PM one.
5. Check every FR/NFR ID against `04` and D6.
