# D9 — Canonical model decision record + standards strategy

**Task:** CEL-1739 (T12) · **Owner:** Interop & Data Standards · **Goal:** G5 · **Status:** Draft v2 — T21 findings (CEL-1790) A–E applied; re-check of changed lines requested · **Date:** 2026-11-21
**Inputs:** 06 §1–2, §4; 04 (FR-020..038, 040..049, 060..066, 073..075, NFR-06/09); 02 §3b; D3 §2 (`D3_s2_open_source_assessments.md`: tool table lines ~97–98 for HAPI/Medplum, §3.2 OHDSI/OMOP, §5 spike table; `license_register.md` §4 for vocabulary licensing); `backend_architecture.md`.
**Labels:** per 00. No new web access was made for this draft: every statement about a standard or product is `[GK]` (general knowledge, verify before relying) unless it cites a repo file. Access date for T21 checks cited below: 2026-11-21. **`[GK]` items carry no URL: treat as `[UNVERIFIED]` until sourced (see §9, Q3, Q9).** Sourced so far: FHIR R4 = 4.0.1, https://hl7.org/fhir/R4/ (200 on 2026-11-21, via T21).

---

## 1. Decision (DR-01)

**Adopt option (a): a FHIR R4–native operational store is the canonical model. OMOP CDM and CDISC (ODM / SDTM / ADaM) are derived, versioned, re-creatable views. Option (b) and (c) are rejected.** `[INFERRED]`, consistent with the 06 §1 leading option.

Two refinements to plain (a), because FHIR alone does not fit trial data:

1. **Study definition is canonical in CDISC ODM-shaped form, not FHIR.** The *form/data-element library* (FR-016, FR-030, FR-032, FR-035) is stored as versioned ODM-compatible definitions with CDASH-style element names. It is exposed to FHIR as `Questionnaire` (rendered) and `ResearchStudy`. Reason: SDTM/ODM need item OIDs, codelists and form versions that `Questionnaire` carries only awkwardly. `[GK]`
2. **Collected values are canonical as FHIR resources.** A verified eCRF value is an `Observation` (or `Condition`, `Procedure`, `MedicationAdministration` where a clinical resource fits) with `derivedFrom` → source document and a `Provenance`. Form-level capture is also kept as `QuestionnaireResponse` so the form version and visit context survive.

Why (a): FHIR is the only candidate that is both the hospital ingestion format (FR-040, SMART/Bulk) and a clinical-semantics model; the AI evidence-span requirement maps onto `Provenance`/`Observation.derivedFrom`/`DocumentReference`; `AuditEvent` and `Consent` are first-class (FR-027, FR-038). OMOP loses trial context (visits, forms, versions) and is lossy for free text/genomics; CDISC is a reporting model, not an operational one. `[GK]`/`[INFERRED]`

### Options compared
| Criterion | (a) FHIR-native + derived OMOP/CDISC | (b) Own model + mappers | (c) OMOP-centric |
|---|---|---|---|
| Hospital ingestion (FR-040/041) | Native, zero hop | Mapper per source | Needs FHIR→OMOP first |
| Trial semantics (visits, forms, versions) | Partial (`ResearchStudy/Subject`, `Questionnaire`); gaps covered by ODM definitions (refinement 1) | Full | Poor |
| Provenance / audit / consent | Resources exist | Build everything | Weak |
| Cohort / federated analytics (FR-061..066) | Derived OMOP | Derived OMOP | Native |
| Regulatory submission (FR-035) | Derived SDTM/ADaM | Derived | Derived, longer path |
| Build effort, small team (NFR-12) | Lowest: reuse HAPI/Medplum (D3 tool table); fits NFR-12 (low cost) | Highest, plus lock-in | Medium |
| Main risk | FHIR modelling drift; profile sprawl | Re-inventing standards | Information loss on ingest |

**Revisit triggers:** (i) FHIR server spike (D3 §5 spike table, owner CTO+Engineer) fails performance or profile-validation needs; (ii) a pilot site can only deliver OMOP, not FHIR; (iii) CDISC definition store proves unable to round-trip with `Questionnaire`.

---

## 2. Where each transformation happens

```
Hospital node (inside site)                          Central (only what policy permits)
 HL7v2 / CSV / FHIR R4 / docs                         
   │ connector                                        
   ▼                                                  
 [T1] normalise → local FHIR store (identifiable)    
   │ [T2] de-identify / pseudonymise (07, NEN 7510)   
   ▼                                                  
 pseudonymised FHIR ──[T3] FHIR→OMOP ETL (local)──▶ local OMOP ──▶ federated (vantage6 / Strategus)
   │                                                  
   └──[T4] push approved subset ─────────────────────▶ central FHIR (pseudonymised research store)
                                                       │ [T5] FHIR+ODM → CDASH/SDTM → ADaM
                                                       │ [T6] FHIR → OMOP (central, where pooling allowed)
                                                       ▼ [T7] export (ODM / SDTM / FHIR Bulk)
```

| # | Step | Location | Input → output | Loss risk | Control |
|---|---|---|---|---|---|
| T1 | Normalise | Hospital node | HL7v2/CSV/proprietary FHIR → FHIR R4 profiled | Medium (unmappable fields, free text) | Source value kept verbatim in `extension`/`DocumentReference`; reject report |
| T2 | De-identify | Hospital node | Identifiable → pseudonymised | By design (identifiers, dates) | Reversible only inside site; key not exported (07) |
| T3 | FHIR→OMOP | Hospital node | FHIR → OMOP CDM | **High** (see §4) | `*_source_value` + `*_source_concept_id` always populated |
| T4 | Share subset | Hospital→central | Pseudonymised FHIR | Low | Consent-filtered; `Provenance` per batch |
| T5 | Trial tabulation | Central | FHIR + ODM def → SDTM → ADaM | Medium (derivations) | Spec versioned; define-xml equivalent |
| T6 | Central OMOP | Central, optional | FHIR → OMOP | High | Same ETL package as T3, same version |
| T7 | Export | Central | Any view → files | Low | Schema + `mappingVersion` in manifest (FR-035) |

**Rule:** T3 and T6 run *the same versioned ETL package*; the site and the centre never hold diverging OMOP logic. `[INFERRED]`

---

## 3. FHIR strategy

### 3.1 Resources (06 §1 "to evaluate" → decision)
| Resource | Use | Decision |
|---|---|---|
| ResearchStudy / ResearchSubject | Study, arms, participant status (FR-020/021) | **Adopt**; lifecycle states in extension if R4 status codes are too coarse |
| Questionnaire / QuestionnaireResponse | Rendered eCRF + captured form instance, form version pinned | **Adopt** |
| Observation | Verified point values (labs, MGMT status, KPS…) | **Adopt** |
| Condition | Diagnosis, histology, grade/stage (FR-070, FR-073) | **Adopt**, mCODE `PrimaryCancerCondition` where applicable |
| MedicationAdministration | Treatment exposure (FR-024) | **Adopt** (not `MedicationStatement`, to separate given vs reported) |
| Procedure, Specimen | Surgery, biobank link | **Adopt** |
| Provenance | Origin of every derived value, incl. AI proposal (model, prompt version, evidence span) | **Adopt — mandatory** |
| AuditEvent | Operational audit export; system of record stays the hash-chained log (see §7) | **Adopt as export/interchange**, not the only store |
| Consent | Granular, revocable (FR-027) | **Adopt**; FHIR `Consent` is weak for machine enforcement, enforcement lives in authz (OpenFGA/Cerbos) `[GK]` |
| DocumentReference | Source docs; span anchors via extension | **Adopt** |
| Genomics | HGVS in `Observation` (genomics reporting IG) or GA4GH Phenopackets | **Defer to P2** (FR-071); no decision yet |

### 3.2 Profiles
- **Base:** FHIR R4 (4.0.1). R5 not before ecosystem catches up; HAPI/Medplum support R5 (D3 tool table) but hospital endpoints are R4. `[GK]`
- **Oncology:** mCODE for Condition/Observation/Procedure/Medication (FR-040 requires it). mCODE is a **US Realm** IG (http://hl7.org/fhir/us/mcode/, 200 on 2026-11-21; T21 saw 'Release 1 — STU1' but could not read the version history, so the current STU is **unresolved**, Q9). No Dutch status known. `[GK]`
- **Dutch:** Nictiz zib-based FHIR profiles are a candidate for Patient/Observation/Condition. https://simplifier.net/organization/nictiz returned 200 (T21); `nl-core`/MedMij status, zib version and licence are **not verified**; the zib page URL tried returned 404. `[UNVERIFIED]`
- **CONFLICT (mCODE vs zib):** both profile Condition/Observation. Proposed precedence `[INFERRED]`: mCODE-derived for oncology content (FR-040), zib-derived for demographics/general clinical content; where both constrain one element the stricter wins and the difference is logged in the IG. Needs CTO confirmation (Q8).
- **Own IG:** one Implementation Guide published as FSH/SUSHI, versioned with semver, CI-validated with the HL7 validator. Limit to: study definition, AI provenance, pseudonym extension, source-value extension. Target ≤ 15 profiles in Phase 1 to avoid profile sprawl. `[INFERRED]`

### 3.3 Dutch EHR integration — assumptions to test, not facts (FR-041; all `[UNVERIFIED]`, no public source found)
| System | Expected interface | Plan |
|---|---|---|
| ChipSoft HiX | Assumed: HL7v2 and vendor APIs. FHIR support unknown | Connector via HL7v2/CSV first; FHIR if the site exposes it. Do **not** assume FHIR R4 Bulk |
| Epic (NL sites unknown) | Assumed: FHIR R4 + SMART. Bulk export unconfirmed | FHIR connector; synthetic data only (Gate 3) |
| Others / research warehouses | CSV, SQL extracts, OMOP already in some centres | CSV path; accept OMOP-in where it exists (revisit trigger ii) |
Consequence: the hospital node's connector layer, not the canonical model, absorbs vendor variation. FR-041 ("new hospital with FHIR R4 endpoint passes a conformance check") is achievable only for sites that expose FHIR; others need a per-site mapping project. `[INFERRED]` Confirmation requires site interviews → **Gate 0**.

### 3.4 Terminology service
- Terminologies: SNOMED CT, LOINC, ICD-10, ICD-O-3, NCIt, RxNorm/ATC, HGNC, HGVS (06 §1).
- Serve via FHIR terminology operations (`$lookup`, `$validate-code`, `$translate`, `$expand`) from one service. Candidates: Snowstorm (SNOMED), HAPI's terminology module, OHDSI Athena vocabularies for OMOP. `[GK]`
- **Licensing is separate from software licensing** (`license_register.md` §4). Per `license_register.md` §4 `[VERIFIED]` (https://www.snomed.org/get-snomed, T21 2026-11-21): in a member country use is free but registered via the National Release Centre; an affiliate licence applies outside member countries. That the Netherlands is a member is `[GK, verify]` (T21 could not confirm). No vocabulary is bundled in the repo until the register clears it.
- Code systems are pinned by version in every mapping (see §5).

---

## 4. OMOP and CDISC: derived views and known loss

### 4.1 FHIR → OMOP (T3/T6)
Targets: PERSON, VISIT_OCCURRENCE, CONDITION_OCCURRENCE, DRUG_EXPOSURE, PROCEDURE_OCCURRENCE, MEASUREMENT, OBSERVATION, SPECIMEN, NOTE (optional), plus Oncology extension tables for episode/stage (FR-065, FR-070). OHDSI route and Oncology extension (episode/episode_event) are `[GK]`, unsourced here; cross-check D3 §3.2.
| FHIR element | OMOP | Known loss |
|---|---|---|
| Observation (coded value) | MEASUREMENT / OBSERVATION by domain of the standard concept | Domain routing by vocabulary; ambiguous concepts |
| Condition + mCODE stage/histology | CONDITION_OCCURRENCE + Oncology extension | Stage/histology relations need extension tables |
| MedicationAdministration | DRUG_EXPOSURE | Dose forms, cycles, regimen grouping |
| QuestionnaireResponse | OBSERVATION (item-level) | Form version, skip logic, item grouping are lost |
| Provenance / AI evidence span | not representable | Lost entirely; kept only in FHIR |
| Consent | not representable | Enforced upstream; excluded rows never exported |
| Free text, imaging, VCF | NOTE / not covered | Out of scope for CDM |
OMOP is therefore **never an input** to the operational system.

### 4.2 FHIR/ODM → CDISC (T5)
- **Collection:** CDASH-aligned element names in the form library (FR-016/030).
- **Tabulation:** SDTM domains (DM, AE, MH, LB, VS, DS, EX, TU/TR/RS for oncology as needed) generated from `Observation`/`Condition`/… plus the ODM item→SDTM variable map. `[GK]`
- **Analysis:** ADaM is *not* produced in Phase 1; it needs study-specific SAP. Provide SDTM-ready datasets + define-style metadata first. `[INFERRED]` **Deviation:** 04 NFR-05 lists ADaM; deferring needs approval (Q10).
- **Loss risk:** derivations (e.g. study day, baseline flags), controlled-terminology versions, partial dates.
- **Scope limit (FR-035, P0 = ODM/SDTM export):** we deliver export, not submission readiness. **Do not claim submission readiness:** CDISC conformance is validated by external tools (e.g. Pinnacle 21 community/enterprise); licence/status to check. `[GK]`

---

## 5. Mapping versioning strategy
1. **Mapping spec = code.** Each mapping (T1, T3, T5) is a file (FHIR Mapping Language / SQL / YAML; FML fit for OMOP is `[INFERRED]`, untested) in git with semver `MAJOR.MINOR.PATCH`. MAJOR = output meaning changes; MINOR = new target; PATCH = fix.
2. **Pin the world.** Every mapping release records code-system versions (SNOMED edition date, LOINC, ICD-O-3 revision, Athena vocabulary version) and the profile IG version it targets.
3. **Stamp every derived row** with `mappingId`, `mappingVersion`, `sourceResourceId`, `sourceVersionId`, run id. In FHIR: `Provenance.entity` + `meta.tag`; in OMOP: a sidecar `etl_lineage` table keyed on row id; in SDTM: dataset-level metadata plus a lineage file.
4. **Re-derivable, not mutable.** A new mapping version creates a *new* derived snapshot; old snapshots are retained until policy removal. Diff report between versions is a release artefact.
5. **Change control** follows NFR-11 (validation readiness / release controls); a mapping change needs a re-run of the loss test suite (§6) and a reviewer on the diff.
6. **Study-form versions** (FR-032) are immutable once a participant has data; later changes create a new form version and an explicit migration mapping.

---

## 6. Information-loss detection
Loss is expected (§4); the requirement is that it is **detected, quantified and visible**, never silent. `[INFERRED]`
1. **Source retention.** Original value, original code and original system are copied to `*_source_value` (OMOP), `extension:source` (FHIR) and kept in the document store. Nothing is overwritten.
2. **Loss classes per target element:** `LOSSLESS`, `LOSSY-DOCUMENTED` (known, e.g. §4.1), `UNMAPPED` (dropped), `UNMAPPABLE-TERM` (no standard concept; concept 0 in OMOP). Each mapping declares its class per element.
3. **Reconciliation counts per run:** records in / mapped / dropped / concept-0 rate, per resource type and per site. Alert if a threshold (initially: >2% unmapped or any `UNMAPPED` growth vs previous version) is crossed. Thresholds are placeholders to calibrate on synthetic data.
4. **Round-trip tests** where reversible (FHIR→ODM→FHIR on form data): semantic diff must be empty except declared lossy fields.
5. **Golden sets:** synthetic patients (Synthea oncology modules `[UNVERIFIED]`; demo seed in `fhir-seed/`) with hand-verified expected OMOP/SDTM output, run in CI on every mapping change.
6. **Unmapped-term queue:** concept-0 and unmapped items go to the terminology review UI (UI-008, FR-043/044), with AI suggestions as proposals only (06 §3 use case 2).
7. **Dashboard:** loss/coverage per site and mapping version, available to the Interop owner and PI.

---

## 7. Relationship to the current demo (honest scope)
`backend_architecture.md` §2 describes a **relational demo model** (Postgres tables `ecrf_field`, `extraction`, `ecrf_value`, hash-chained `audit_event`). It is **not** FHIR-native, and the demo is synthetic and local. This is acceptable for a demo; it is **not** evidence that the canonical model works. Alignment path, not a claim of conformance:
| Demo | FHIR target |
|---|---|
| `ecrf_field` (with CDISC info) | ODM item def + `Questionnaire.item` |
| `ecrf_value` (+ verified by/at) | `Observation` + `Provenance` |
| `extraction` (span, model, prompt version) | `Provenance` + `DocumentReference` span extension |
| `source_document` | `DocumentReference` |
| `audit_event` (hash chain) | stays system of record; export as `AuditEvent` |
| `participant` (`GBM-NL-00x`) | `ResearchSubject` + `Patient` (pseudonymised) |
A FHIR façade over the demo for `Observation`/`Provenance` is a candidate Phase 1 spike, to test refinement 2 of §1.

---

## 8. Requirement traceability
| Req | Covered by |
|---|---|
| FR-016, FR-030, FR-032 | §1 refinement 1, §5.6 |
| FR-035 | §4.2, T7 |
| FR-038 | §3.1 Provenance/AuditEvent, §7 |
| FR-040, FR-041 | §3.2, §3.3 |
| FR-046 (source provenance) | §3.1 Provenance, §6.1 |
| FR-065 (OMOP mapping) | §2, §4.1 |
| FR-070–073 (oncology data, genomics, terminologies) | §3.1, §3.4, §4.1 |
| FR-043, FR-044, FR-055 | §3.4, §6.6 |
| FR-061..064 | §2 (T3/T6), §4.1 |
| FR-027 | §3.1 Consent |
| NFR-09 (openness), NFR-12 (low cost) | §1 option table, §3.2 limit on own profiles |
| NFR-11 | §5.5 |
| NFR-05 (ADaM) | §4.2, deviation Q10 |
(IDs corrected per T21, CEL-1790 §A.)

## 9. Open questions → D15
| # | Question | Owner | How to close |
|---|---|---|---|
| Q1 | Which FHIR version/endpoints do Erasmus MC and the other pilot sites actually expose (HiX, Epic)? | Interop → CEO | Gate 0 approval, then site contact |
| Q2 | HAPI vs Medplum for the canonical store | CTO + Engineer | Spike (D3 §5) |
| Q3 | Current mCODE and Nictiz profile versions and licences | Interop | Fact-check pass with sources + access dates |
| Q4 | SNOMED CT: NRC registration route in NL; is NL a member? | Regulatory | Confirm; record in `license_register.md` |
| Q5 | Is ADaM in Phase 1 scope? | Product | Per MVP decision (D13, Gate 2) |
| Q6 | Loss thresholds (2%) | Interop | Calibrate on synthetic data |
| Q8 | mCODE vs zib precedence (§3.2 conflict) | Interop + CTO | Confirm rule, record in IG |
| Q9 | Current mCODE STU, Nictiz zib/nl-core versions + licences | Interop | Source with URL + access date |
| Q10 | ADaM deferral vs NFR-05: approve deviation? | Product | Gate 2 |
| Q7 | Does Yamicc plan OMOP or FHIR as its own model? `[CLAIMED-B]` OMOP work only; D3/02 do not confirm | Research | Public sources only |

D15 does not exist yet; Q1–Q10 are handed to the T19 owner ([CEL-1747](/CEL/issues/CEL-1747)).

## 10. Limits of this draft
- Only T21's checks are sourced. Remaining `[GK]`/`[UNVERIFIED]` items need URL + access date; D9 meets 09 §5 only once Q3/Q9 are closed.
- No mapping was implemented or tested; §5 and §6 are a design, not measured results.
