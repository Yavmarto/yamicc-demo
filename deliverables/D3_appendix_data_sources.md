# D3 Appendix — Data Source Register (03 §3)

**Task:** T06 · **Owner:** Research · **Accountable agent:** Researcher
**Output:** appendix to D3 · **Prepared:** 21 November 2026
**Status:** QA re-check passed (CEL-1765); two small fixes applied; final for T06.
**Scope:** the data sources and networks in 03 §3 only. Commercial vendors (03 §1) are in `d3_competitive_landscape.md` (T04); open-source components (03 §2) are in the T05 output. This appendix does not repeat them.

All public sources accessed **2026-11-21** unless a different date is stated. **Exception:** elixir-europe.org returned HTTP 403 to automated fetch; the ELIXIR claims rely on public search snippets and are marked unconfirmed. Evidence labels follow 00: **[VERIFIED]** public source supports the claim · **[CLAIMED]** source is a vendor/operator claim, not independently tested · **[GK]** general domain knowledge, verify before relying · **[INFERRED]** reasoning, not fact · **[CONFLICT]** sources disagree.

---

## 0. Recommendation (read this first)

1. **Use two public metadata sources now: ClinicalTrials.gov API v2 and the EU CTIS public portal. Use them for protocol and eligibility text, not for patient data.** Both are public and need no patient-level agreement. ClinicalTrials.gov has a documented, keyless REST API and daily refresh. CTIS has a public portal and an undocumented, unauthenticated JSON interface. **Confidence: high on access; medium on CTIS stability.**
2. **Treat every Dutch patient-level source as request-only and partner-only. Do not make any of them an MVP dependency.** Hartwig, DRUP, NKR, PALGA and PROFILES are high-value, but access takes weeks to months, needs a named Dutch collaborator or data-access committee, and triggers Gate 0 (outreach) and Gate 3 (non-synthetic data). **Confidence: high.**
3. **Use the NKR synthetic dataset for pre-Gate-3 workflow and software testing, not for GBM modelling — and submit the request only after Board approval.** IKNL states that a synthetic NCR dataset exists for research and software development, contains no real patients, and mimics NCR structure and some statistical patterns. The public description says this first version is a **breast-cancer subset**, with other tumour types planned [S49], so confirm scope before relying on it for glioblastoma or rare-cancer extraction. It is still the lowest-risk way to test record-level assumptions, data contracts and OMOP mapping before Gate 3. **Confidence: high on existence; low-to-medium on fitness for our specific extraction task.**
4. **Use international genomic and trial repositories as benchmarks, not as platform data.** AACR GENIE, NCI GDC/TCGA, ICGC ARGO, EGA, Project Data Sphere and Pattern Data Commons are strong for model evaluation and external comparison. They do not provide prospective, multi-hospital eCRF capture, and several are non-EU or have small rare-cancer subsets. **Confidence: high.**
5. **Treat Health-RI and EHDEN as infrastructure and partnership bets, not as databases to ingest.** Health-RI is building the Dutch national catalogue, data-access service and secure processing network for EHDS (target 2029). EHDEN is a federated OMOP network of 187 data partners. Both are strategically important; neither gives us a 2026 patient-level feed. **Confidence: high.**
6. **Do not plan the MVP around any source in this register. The register confirms the product gap: no source supplies production-grade, multi-hospital, Dutch-language EHR/document → eCRF capture with evidence-linked AI review.** Sources can validate and benchmark that product; they are not the product. **Confidence: high.**

**What would change this recommendation**
- The Board approves real patient data (Gate 3) and a Dutch hospital partner supplies a prospective source feed → controlled sources move from "validate" to "integrate".
- IKNL/Hartwig/DRUP approve a named collaboration with Erasmus MC or another consortium partner → molecular-cohort work can start earlier; access timing is the only unknown.
- Health-RI's Data Access Service and SPE network go live for our use case before EHDS 2029 → a national, governed route replaces bilateral requests.
- CTIS publishes an official API contract, or its public interface changes → production use becomes viable; today it is prototype-only.
- The NKR synthetic dataset proves too weak for AI evaluation → use AACR GENIE and GDC open tiers as the benchmark set, and re-scope the Dutch validation to a later gate.

---

## 1. Decision-relevant findings

1. **None of the 20 sources is a trial-execution system.** They are registries, biobanks, genomic archives, trial-metadata registries, federated networks or standards bodies. The closest functional overlap with ReDiReCCT-GB is DRUP/Hartwig (molecular matching) and EORTC (trial data), and neither offers a reusable eCRF platform. This supports the platform thesis; it also means no source can be used as a shortcut to the MVP. [VERIFIED for source types; INFERRED for strategic implication]
2. **The NKR synthetic dataset is a useful near-term asset, but its scope is narrower than the name suggests.** It is intended for software and analysis-script development, and IKNL warns that its results are not clinical or statistical evidence. The public description says this first version is a **breast-cancer subset**, with other tumour types planned; confirm whether a GBM/rare-cancer extract can be produced. That makes it useful for workflow, data-contract and OMOP mapping tests, not for GBM-specific model claims. [VERIFIED existence and scope, S7/S8/S49]
3. **Hartwig's access process changed on 1 September 2026.** The licence agreement was replaced by General Terms & Conditions, the request process was simplified, and DOIs were introduced. Any access plan based on pre-September 2026 assumptions is stale. Hartwig still requires a Data Access Request, Board approval and a Google Cloud Platform account. [VERIFIED, S2/S3]
4. **03 §3 is wrong or stale on DRUP's hospital count.** 03 says "49-hospital network"; ClinicalTrials.gov currently lists **36 locations**. The CPCT page lists participating hospitals, but the CPCT and CT.gov lists are **not identical**, and the CT.gov record was last updated in **2024-01**. Use 36 as the registry count, note the stale record, and verify with CPCT/NKI before Gate 1. [VERIFIED, S4/S5; CONFLICT with 03]
5. **"Pattern Data Commons" is real, not a phantom.** 03 §3 correctly marked it `[CLAIMED-C] unknown`. It is the Rare Cancer Research Foundation's open-source rare-cancer commons. The public **development-host dashboard** reports 66,789 participants, 76,689 samples, 80 datasets, 36 disease types and 22 assay types, with a separate 68-participant Pattern-consented cohort. The official RCRF page confirms the commons but not the counts. It is relevant to rare cancers, but the unique Pattern cohort is small and the licence terms are not stated on the public pages. Monitor; do not depend. [CLAIMED counts, S28; VERIFIED existence, S29/S30; GK on licence]
6. **EHDEN is now a foundation, not only an IMI project.** The project ended in 2024; the EHDEN Foundation continues the network. The data-partner page lists **187 data partners in 29 countries** and a portal with catalogue and feasibility dashboards. Older project-wide figures on the 2024 wrap-up page are not repeated here because I could not re-verify them against the cited page. It is a strong federated RWE partner, but data stays with the partners. [VERIFIED network size, S16; INFERRED on strategic fit]
7. **Health-RI is the long-term Dutch route, not a 2026 source.** The National Health Data Catalogue is an MVP; the Data Access Service is being improved; the SPE network is being built around MyDre and partner environments. EHDS implementation is targeted for 2029. Engage now; do not promise a 2026 feed. [VERIFIED, S13/S14/S15/S47]
8. **CTIS gives us the most useful public protocol corpus, but its API is not a contract.** The public portal is live and the community-documented API is unauthenticated, but EMA publishes no official schema. Use it behind a replaceable adapter, with the RSS feed and portal as fallbacks. [VERIFIED, S33/S34; INFERRED on production risk]

**Requirement hooks (04):** this register is evidence for **FR-040** (FHIR R4 APIs), **FR-041** (Dutch EHR connector adapters), **FR-042** (controlled retrieval), **FR-046** (source provenance), **FR-071** (Hartwig molecular imports) and **NFR-05** (GA4GH/standards). It introduces **no new requirement IDs**.

**Data currency:** several figures are undated on the cited page (EHDEN, BBMRI-ERIC, EORTC, ELIXIR, GA4GH). Treat them as the latest published figure, not as a 2026-11-21 measurement. Where the source states a release or update date, that date is given.

---

## 2. Summary register

Verdict vocabulary from 03: **Direct competitor · Adjacent · Building block · Data source · Ignore.** For this appendix, "Data source" means a source we might request or query; "Building block" means infrastructure/standards we would integrate; "Network" means a partnership route, not a database.

| ID | Source | Type | Access model | Patient-level? | Refresh | Verdict | Confidence |
|---|---|---|---|---|---|---|---|
| DS-01 | Hartwig Medical Foundation | Clinical-genomic database (NL) | Data Access Request + Board + GCP | Yes, controlled | Continuous (routine diagnostics) | **Data source** (partner candidate) | High |
| DS-02 | DRUP (NCT02925234) | Prospective pan-cancer trial (NL) | Collaboration; CT.gov summary public | Yes, via collaboration | Ongoing trial | **Data source** (collaboration-only) | High |
| DS-03 | Netherlands Cancer Registry (NKR/IKNL) | Population cancer registry (NL) | Data request + privacy/scientific review | Yes, pseudonymised | Continuous registration; periodic releases | **Data source** | High |
| DS-04 | PALGA | Nationwide pathology databank (NL) | Portal request + pathologist co-sign + committees | Yes, pseudonymised excerpts | Weekly | **Data source** | High |
| DS-05 | PROFILES (IKNL) | Patient-reported outcomes registry (NL) | NCR data request + registration | Yes, pseudonymised | Per cohort | **Data source** | High |
| DS-06 | Health-RI | National health-data infrastructure (NL) | Catalogue + Data Access Service + SPE | Via data holders | MVP / building | **Building block** | High |
| DS-07 | EHDEN | Federated OMOP network (EU) | Partner studies; data stays local | Yes, federated | Continuous network | **Building block / partner** | High |
| DS-08 | AACR Project GENIE | Public clinico-genomic registry (international) | Registration + terms (cBioPortal/Synapse) | Yes, de-identified | Twice yearly (Jan/Jul) | **Data source** (benchmark) | High |
| DS-09 | NCI GDC / TCGA | Cancer genomics repository (US) | Open tier; controlled via dbGaP | Yes, controlled | Periodic releases | **Data source** (benchmark) | High |
| DS-10 | EGA | Controlled genomic/phenotypic archive (EU) | DAC approval + data access agreement | Yes, controlled | On deposit | **Data source** (controlled) | High |
| DS-11 | ICGC ARGO | International cancer genomics (global) | DACO approval | Yes, controlled | Data releases (14.0, Mar 2026) | **Data source** (benchmark) | High |
| DS-12 | Project Data Sphere | Historical trial patient-level data (global) | Free registration + platform agreement | Yes, de-identified | Periodic | **Data source** (benchmark / external controls) | High |
| DS-13 | Pattern Data Commons (RCRF) | Rare-cancer data commons (US-led) | Open data + controlled cohorts; API key | Yes, mixed | Ongoing | **Data source** (watch) | Medium |
| DS-14 | ClinicalTrials.gov API v2 | Trial metadata registry (global) | Public, keyless REST API | No | Daily (Mon–Fri) | **Data source / building block** | High |
| DS-15 | EU CTIS | Trial metadata + documents (EU) | Public portal; undocumented public JSON | No | Continuous | **Data source / building block** | High access, medium stability |
| DS-16 | EURACAN / ERNs | Rare-cancer clinical networks (EU) | Membership / collaboration | No direct data | N/A | **Network** | High |
| DS-17 | EORTC | International cancer trials organisation | Membership; data-sharing request | Yes, via request | Ongoing | **Network / data source** | High |
| DS-18 | BBMRI-ERIC | Biobank infrastructure (EU) | Directory; access via biobanks | Samples + data via biobanks | Continuous | **Network / building block** | High |
| DS-19 | ELIXIR | Life-science data infrastructure (EU) | Services via national Nodes | Via Nodes | Continuous | **Network / building block** | High |
| DS-20 | GA4GH | Standards body (global) | Public standards | No | Rolling | **Building block** (standards) | High |

---

## 3. Detailed register

### 3.1 Dutch clinical-genomic and registry sources

#### DS-01 — Hartwig Medical Foundation
- **Verdict:** Data source; partner candidate. **Confidence: high** on access facts, medium on timing.
- **Type / coverage:** [VERIFIED] Whole-genome sequencing (WGS) plus clinical and treatment-outcome data for **over 8,000 patients** with metastatic cancer in the Netherlands. RNA-seq is available for a subset. Hartwig describes it as the largest database of its kind for metastatic tumour WGS [CLAIMED]; the patient count is [VERIFIED] and the database grows through routine diagnostics. [S1]
- **Data types:** somatic and germline variants, structural variants, copy number, LINX output, aligned CRAM, RNA-seq FASTQ (tumour only, not all samples), clinical metadata, pre- and post-biopsy treatment and response. [S2]
- **API / access:** no public bulk API. Data Access Request (DAR) via BizzMine; scientific and data-access review; Board approval; General Terms & Conditions; Google Cloud Platform account for delivery. Researchers do not need to be affiliated with a contributing hospital. [S2]
- **Licence / terms:** controlled access under Hartwig General Terms & Conditions (from 1 Sep 2026), Guiding Principles, Rules of Procedure, Publication Policy and, where applicable, EU Standard Contractual Clauses. Patient consent is the basis. Not an open licence. [S2/S3]
- **Patient-level availability:** yes, controlled and project-specific.
- **Refresh:** continuous through routine diagnostics; the data catalogue shows an anonymised up-to-date subset. [S1]
- **Quality:** high for molecular data (single standardised pipeline, paired tumour/normal); clinical depth is treatment/outcome metadata, not full longitudinal EHR. [VERIFIED/INFERRED]
- **AI suitability:** high for molecular-cohort selection, variant interpretation and biomarker discovery; medium for note extraction (no Dutch clinical notes); low for eCRF workflow.
- **Trial suitability:** high for molecular eligibility and ReDiReCCT-GB-like cohort design; not a trial-execution system.
- **GDPR:** personal data; consent-based; controller/processor terms and cross-border SCCs apply; DPIA and DUA needed. Defer legal analysis to D11. [GK]
- **Overlap with Yamicc:** high on the molecular/ReDiReCCT-GB thesis; low on platform workflow. More useful as a partner than as an ingest target.
- **Action:** after Gate 0/3 approval, request the current documentation pack and a scoping call; do not submit a DAR in this phase. Re-check terms because they changed in Sep 2026.
- **Sources:** [S1], [S2], [S3].

#### DS-02 — DRUP (NCT02925234)
- **Verdict:** Data source, collaboration-only; partner candidate. **Confidence: high** on trial facts, medium on data access.
- **Type / coverage:** [VERIFIED] prospective, non-randomised Dutch pan-cancer trial of approved targeted drugs in patients with an actionable profile. 1,610 treated patients, 37 drugs, July 2016–May 2024; 39.1% had rare cancers; 36 locations on ClinicalTrials.gov. **Caveat:** the CT.gov record was last updated in 2024-01, and its location list differs from the CPCT hospital list; confirm the current site list with CPCT/NKI. [S4/S5/S6]
- **Data types:** molecular profile, drug match, response, PFS/OS, toxicity; WGS by Hartwig. [S4]
- **API / access:** no open patient-level API. Trial summary is public on ClinicalTrials.gov. Patient-level access requires collaboration with the sponsor/coordinating investigators (NKI, CPCT, Hartwig). [VERIFIED/INFERRED]
- **Licence / terms:** not an open dataset; study-specific agreements and publication rules. [INFERRED]
- **Patient-level availability:** via collaboration only.
- **Refresh:** ongoing; completion estimated 2027-12 (CT.gov). [S5]
- **Quality:** high for molecular matching and prospective follow-up; selected trial population, not a population registry. [VERIFIED]
- **AI suitability:** high for molecular-trial matching logic and response prediction; low for note extraction.
- **Trial suitability:** high as a design and partnership model for ReDiReCCT-GB; not a reusable eCRF.
- **GDPR:** personal data; trial consent and agreements; DPIA/DUA. [GK]
- **Overlap with Yamicc:** closest functional overlap in the register; competitor/partner boundary is political, not technical.
- **Action:** open a partnership conversation after Gate 0 approval; fix the 49-vs-36 hospital conflict in D2 now.
- **Sources:** [S4], [S5], [S6].

#### DS-03 — Netherlands Cancer Registry (NKR / IKNL)
- **Verdict:** Data source. **Confidence: high.**
- **Type / coverage:** [VERIFIED] population-based registry of all individuals newly diagnosed with cancer in the Netherlands **since 1989**, from diagnosis to completion of primary treatment. National coverage; hospital data supply is contractual. [S7]
- **Data types:** incidence, tumour characteristics, stage, primary treatment, limited follow-up; linked data possible with CBS, PALGA and cohorts. [S7]
- **API / access:** no public patient-level API. Data request form; IKNL review; privacy board (CvT) and scientific committee where applicable; delivery in a secure environment. Published lead times: basic figures ~2 weeks; standard ~3 months; complex ~4 months; standard linkage ~4 months; new/complex linkage ~6 months. [S7/S8]
- **Licence / terms:** IKNL General Terms and Conditions; non-exclusive, non-transferable right of use; term and conditions are set in the agreement (do not assume a fixed number of years); purpose limitation; no third-party sharing without a new request; standard requests free, non-standard work quoted. [S7/S8]
- **Patient-level availability:** yes, pseudonymised, in a secure environment.
- **Refresh:** continuous registration; periodic releases/publications. [VERIFIED]
- **Quality:** high coverage and completeness for diagnosis/primary treatment; limited granularity for longitudinal trial workflows. [VERIFIED/INFERRED]
- **AI suitability:** medium for cohort characterisation and feasibility; medium-low for extraction training (structured fields, not notes); high for synthetic-data generation if the synthetic set is fit.
- **Trial suitability:** high for feasibility counts and denominator; low for prospective eCRF.
- **GDPR:** personal data; GDPR/UAVG; controller IKNL; DPIA, DUA and secure processing. [GK]
- **Overlap with Yamicc:** complementary; no workflow overlap.
- **Action:** request the **synthetic NCR dataset** first, after Gate 0/3 approval; it is available in NKR format or OMOP-CDM variants [S49]. Confirm that the available extract is breast-cancer-only and whether a GBM/rare-cancer extract can be produced; then decide whether a real NKR request is justified. [S7/S8/S49]
- **Sources:** [S7], [S8].

#### DS-04 — PALGA
- **Verdict:** Data source. **Confidence: high.**
- **Type / coverage:** [VERIFIED] Dutch nationwide pathology databank; excerpts and full anonymised reports; FFPE tissue blocks; national coverage; updated **weekly**. [S9/S10]
- **Data types:** structured pathology excerpts, narrative reports, SNOMED terminology, molecular determinations; linkage to NKR/PHARMO/cohorts. [S9]
- **API / access:** Palga portal request; must collaborate with a Dutch pathologist; Scientific Council and Privacy Committee review; authentication form signed by applicant, project lead and pathologist; secure download. [S9]
- **Licence / terms:** data-use conditions; purpose limitation; no third-party sharing; publication in a peer-reviewed journal is mandatory, including negative results; national data requests are generally free, but labs may charge for tissue/services. [S9/S10]
- **Patient-level availability:** yes, pseudonymised; tissue samples possible.
- **Refresh:** weekly. [S10]
- **Quality:** high volume and national coverage; narrative text is variable and requires curation; excerpts need manual review. [VERIFIED/INFERRED]
- **AI suitability:** high for Dutch pathology text/NLP if access is approved; medium for structured extraction; low for clinical workflow.
- **Trial suitability:** high for pathology eligibility and cohort enrichment; medium for endpoint adjudication; not an eCRF.
- **GDPR:** personal data; GDPR/UAVG; privacy committee; DPIA/DUA; publication obligation. [GK]
- **Overlap with Yamicc:** complementary; strong validation source for pathology extraction.
- **Action:** identify a Dutch pathologist collaborator only after Gate 0 approval; do not submit a request now.
- **Sources:** [S9], [S10].

#### DS-05 — PROFILES (IKNL)
- **Verdict:** Data source. **Confidence: high.**
- **Type / coverage:** [VERIFIED] population-based patient-reported outcome (PRO) registry for cancer survivors, built with IKNL and Tilburg University; multiple cancer cohorts; data archive with studies, publications and concepts. [S11/S12]
- **Data types:** PROMs/QoL, clinical and demographic data, survey waves; normative population data on request. [S11]
- **API / access:** no public API. Data available after an approved **NCR data request**; registration and personal account; download from the Data Archive. [S11/S12]
- **Licence / terms:** free for non-commercial scientific research after approval; personal use only; no copying to others; acknowledgement and citation required; commercial use only under conditions and payment. [S12]
- **Patient-level availability:** yes, pseudonymised.
- **Refresh:** per cohort/survey wave.
- **Quality:** high for PRO constructs; survey response bias and cohort-specific coverage. [VERIFIED/INFERRED]
- **AI suitability:** medium for PRO-based phenotyping; low for note extraction.
- **Trial suitability:** medium for QoL endpoints and survivorship research; not an eCRF.
- **GDPR:** personal data; GDPR/UAVG; NCR request and privacy review; DPIA/DUA. [GK]
- **Overlap with Yamicc:** complementary; relevant to patient-reported endpoints, not core trial execution.
- **Action:** include in a future NCR request only if a QoL/PRO use case is funded.
- **Sources:** [S11], [S12].

### 3.2 Dutch and European infrastructure

#### DS-06 — Health-RI
- **Verdict:** Building block; strategic partner. **Confidence: high.**
- **Type / coverage:** [VERIFIED] the Dutch national health-data infrastructure. Components: National Health Data Catalogue (MVP), Data Access Service, network of Secure Processing Environments (SPEs), onboarding and ELSI support. Not a dataset owner. [S13/S14/S47]
- **Data types:** metadata about datasets held by data holders; access to data via holders; SPE-based analysis; aggregated output export.
- **API / access:** catalogue/API onboarding for data holders; data users search the catalogue and apply through the Data Access Service; SPE access after approval. [S13]
- **Licence / terms:** set by each data holder; Health-RI provides the trust framework and services. [VERIFIED/INFERRED]
- **Patient-level availability:** only inside approved SPEs; no central pooling.
- **Refresh:** MVP; expanding through 2026; EHDS implementation targeted for 2029. [S13]
- **Quality:** infrastructure-level; quality depends on onboarded holders. [INFERRED]
- **AI suitability:** potentially high for governed AI training/validation in SPEs; not yet a usable corpus. [S14]
- **Trial suitability:** medium-long term for multi-site access; not a trial system.
- **GDPR:** designed for GDPR/EHDS; SPE isolation, access control, audit; data holder remains controller. [S15]
- **Overlap with Yamicc:** high strategic overlap on multi-hospital, governed access; not a competitor.
- **Action:** engage as a design partner after Gate 0; align our data-access and audit model with the Health-RI Data Access Service and SPE requirements.
- **Sources:** [S13], [S14], [S15], [S47].

#### DS-07 — EHDEN
- **Verdict:** Building block / partner. **Confidence: high.**
- **Type / coverage:** [VERIFIED] European federated network of OMOP-standardised data sources; **187 data partners in 29 countries**; EHDEN Portal with catalogue and feasibility dashboards. Older project-wide figures on the 2024 wrap-up page are not repeated because I could not re-verify them against the cited page; re-check the portal before quoting. [S16]
- **Data types:** observational EHR/claims/registry data mapped to OMOP CDM; no central patient-level pool.
- **API / access:** federated analysis via OHDSI tools; data partner collaboration; portal catalogue and feasibility. [S16]
- **Licence / terms:** partner-specific; data remains with the data partner; no EHDEN-wide open licence. [VERIFIED/INFERRED]
- **Patient-level availability:** no central access; federated queries only.
- **Refresh:** continuous network; project ended 2024, foundation continues. [S17]
- **Quality:** OMOP conformance and DQD; heterogeneous source quality. [VERIFIED]
- **AI suitability:** high for federated model development and RWE; medium for rare cancers (coverage varies).
- **Trial suitability:** high for external control arms and feasibility; low for prospective eCRF.
- **GDPR:** federated model keeps data local; local controllership; DPIA per study. [GK]
- **Overlap with Yamicc:** complementary; strong partner for European RWE and federated analytics.
- **Action:** map Dutch EHDEN data partners against our target hospitals; explore one feasibility study after Gate 2.
- **Sources:** [S16], [S17].

### 3.3 International genomic and trial repositories

#### DS-08 — AACR Project GENIE
- **Verdict:** Data source; benchmark. **Confidence: high.**
- **Type / coverage:** [VERIFIED] public pan-cancer clinico-genomic registry from 19 international cancer centres. **v20.0-public (July 2026): 242,866 patients, 289,869 samples**; updated twice yearly (January and July). [S18/S19]
- **Data types:** targeted panel/genomic alterations, limited clinical attributes, some outcomes; cfDNA added in v20.0. [S18/S19]
- **API / access:** cBioPortal (interactive) and Synapse (download); account + terms of access. [S18]
- **Licence / terms:** terms of access apply; no re-identification. Check the access page for no-redistribution and attribution/version-citation terms before publishing. [S48]
- **Patient-level availability:** yes, de-identified.
- **Refresh:** twice yearly. [S18]
- **Quality:** high genomic breadth; clinical depth is limited and centre-dependent. [VERIFIED/INFERRED]
- **AI suitability:** high for benchmark/evaluation of variant and outcome models; medium for rare-cancer-specific models.
- **Trial suitability:** medium for external comparison; not a trial system.
- **GDPR:** de-identified but not zero-risk; DUA and cross-border review. [GK]
- **Overlap with Yamicc:** none operationally; useful benchmark.
- **Action:** use only as an evaluation set; do not imply clinical validity from GENIE results.
- **Sources:** [S18], [S19], [S48].

#### DS-09 — NCI Genomic Data Commons (GDC) / TCGA
- **Verdict:** Data source; benchmark. **Confidence: high.**
- **Type / coverage:** [VERIFIED] NCI repository for TCGA, TARGET, CPTAC and other programs; harmonised to GRCh38; open and controlled tiers. [S20/S21]
- **Data types:** somatic/germline variants, expression, methylation, copy number, clinical/biospecimen data; controlled low-level genomic data. [S20]
- **API / access:** GDC Data Portal and REST API; Data Transfer Tool; open access without login; controlled access via eRA Commons + dbGaP authorisation. [S20/S21]
- **Licence / terms:** NIH GDS policy; open data with accreditation; controlled data under dbGaP DUA. [S21]
- **Patient-level availability:** yes; controlled tier for identifiable/low-level data.
- **Refresh:** periodic harmonised releases; API. [S20]
- **Quality:** high curation and harmonisation; research cohorts, not NL clinical practice. [VERIFIED]
- **AI suitability:** high for benchmark and pre-training; domain shift to Dutch data is significant.
- **Trial suitability:** low for prospective trials; medium for retrospective validation.
- **GDPR:** US repository; de-identified/controlled; cross-border and DUA; not a GDPR substitute. [GK]
- **Overlap with Yamicc:** none operationally; benchmark.
- **Action:** use open tier for method development; no dbGaP request in this phase.
- **Sources:** [S20], [S21].

#### DS-10 — EGA (European Genome-phenome Archive)
- **Verdict:** Data source; controlled. **Confidence: high.**
- **Type / coverage:** [VERIFIED] EMBL-EBI/CRG archive for consented human genomic and phenotypic data under controlled access; distributed DAC model. [S22/S23]
- **Data types:** genetic, phenotypic and clinical datasets deposited by studies; no uniform schema.
- **API / access:** EGA account; dataset search; request access; Data Access Committee decision; Data Access Agreement; download. [S23]
- **Licence / terms:** dataset-specific DAA and DAC policy; no open licence; publication embargoes possible. [S22/S23]
- **Patient-level availability:** yes, controlled.
- **Refresh:** on deposit; no central refresh.
- **Quality:** study-dependent; high-value rare disease/cancer cohorts; metadata quality varies. [INFERRED]
- **AI suitability:** medium-high for rare-disease genomics; access friction is the limit.
- **Trial suitability:** low; research archive.
- **GDPR:** personal data; DAC/DPIA; cross-border; EGA security and audit. [GK]
- **Overlap with Yamicc:** complementary; possible rare-cancer data source after Gate 3.
- **Action:** search the EGA catalogue for GBM/rare-cancer cohorts only after a specific scientific question is funded.
- **Sources:** [S22], [S23].

#### DS-11 — ICGC ARGO
- **Verdict:** Data source; benchmark. **Confidence: high.**
- **Type / coverage:** [VERIFIED] international cancer genomics platform; **aims to analyse 100,000 donors** with high-quality clinical data [CLAIMED]; harmonised against GRCh38; **Data Release 14.0 (March 2026)** added 1,528 new donors [VERIFIED]. [S24/S25]
- **Data types:** WGS/WES/RNA-seq and clinical data; uniformly processed. [S24]
- **API / access:** ICGC DACO approval for controlled molecular data; score-client; programmatic APIs; data discovery/download. [S25]
- **Licence / terms:** DACO approval and publication guidelines; controlled access. [S25]
- **Patient-level availability:** yes, controlled.
- **Refresh:** periodic data releases (14.0 in 2026). [S24]
- **Quality:** high uniform pipelines; programme-specific clinical depth. [VERIFIED]
- **AI suitability:** high for pan-cancer benchmark; medium for rare cancers.
- **Trial suitability:** low for prospective trials.
- **GDPR:** international controlled access; DACO/DUA; cross-border. [GK]
- **Overlap with Yamicc:** none operationally; benchmark.
- **Action:** include in benchmark comparison if a genomic model is in scope; no DACO request now.
- **Sources:** [S24], [S25].

#### DS-12 — Project Data Sphere
- **Verdict:** Data source; benchmark / external controls. **Confidence: high.**
- **Type / coverage:** [VERIFIED] oncology clinical-trial data-sharing platform; PDS states **>150,000 patient-lives** [CLAIMED]; historical trial datasets, curated registries and synthetic controls. [S26]
- **Data types:** de-identified patient-level trial data, data dictionaries, imaging in some programs, SAS analysis tools. [S26]
- **API / access:** free registration; platform agreement; no formal research proposal required; NCI-provided datasets need separate NCI approval; access valid for one year. [S26/S27]
- **Licence / terms:** Cancer Research Platform Agreement; non-exclusive, revocable, non-transferable licence for research; dataset-specific supplemental terms. [S27]
- **Patient-level availability:** yes, de-identified.
- **Refresh:** periodic dataset additions. [S26]
- **Quality:** trial-grade for included studies; heterogeneous across sponsors; historical comparators may not match current standard of care. [VERIFIED/INFERRED]
- **AI suitability:** high for external-control methods and survival modelling; medium for NLP.
- **Trial suitability:** high for external control arms; not a prospective eCRF.
- **GDPR:** de-identified; platform terms; cross-border; no EU-specific governance. [GK]
- **Overlap with Yamicc:** none operationally; useful for external-control methodology.
- **Action:** use only as a methods benchmark until a specific external-control question exists.
- **Sources:** [S26], [S27].

#### DS-13 — Pattern Data Commons (Rare Cancer Research Foundation)
- **Verdict:** Data source; watch. **Confidence: medium** (existence high, licence/timing medium).
- **Type / coverage:** [VERIFIED] open-source rare-cancer data commons built by RCRF. The public **development-host dashboard** reports **66,789 participants, 76,689 samples, 80 datasets, 36 disease types, 22 assay types, 16,950 with clinical events**; a separate **Pattern-consented cohort of 68 participants/216 samples**; data harmonised across public and controlled-access cohorts. Treat the counts as operator-published dashboard figures, not an audited release. [CLAIMED, S28; VERIFIED existence, S29]
- **Data types:** clinical, genomic (panel/WES/WGS/RNA-seq/scRNA-seq), imaging and other assays; harmonised into a queryable commons. [S28]
- **API / access:** PatternQ client libraries (Python/R/Julia/Clojure) over a query service; API key from the dashboard; Datomic/Datalog queries; rate limits. [S30]
- **Licence / terms:** "open access data" stated; the specific dataset licence/terms are not stated on the public pages reviewed. Treat as permissioned/open with attribution until confirmed. [VERIFIED statement; GK licence]
- **Patient-level availability:** yes, mixed open/controlled.
- **Refresh:** ongoing; dataset-specific.
- **Quality:** small unique rare-cancer cohort; harmonisation is the selling point; limited sample size. [VERIFIED/INFERRED]
- **AI suitability:** medium for rare-cancer model development; low for broad benchmark.
- **Trial suitability:** low; research commons.
- **GDPR:** US-led commons; de-identified/controlled; cross-border and terms review. [GK]
- **Overlap with Yamicc:** high thematic overlap on rare cancers; small scale.
- **Action:** monitor; do not depend. If a rare-cancer model becomes a priority, request the data dictionary and terms before any use.
- **Sources:** [S28], [S29], [S30].

### 3.4 Public trial metadata

#### DS-14 — ClinicalTrials.gov API v2
- **Verdict:** Data source / building block. **Confidence: high.**
- **Type / coverage:** [VERIFIED] global trial registry; API v2 at `https://clinicaltrials.gov/api/v2`; no API key; JSON by default; CSV available; studies, metadata, search areas, enums, field-value stats, version. [S31/S32]
- **Data types:** trial ID, title, status, phase, enrollment, dates, sponsors, conditions, interventions, eligibility text, locations, outcomes; formatted text fields. [S32]
- **API / access:** public HTTPS GET; paging via `nextPageToken`; `pageSize` up to 1,000; `/studies/{nctId}`; `format=csv`; FHIR/RIS export for single studies. [S31/S32]
- **Licence / terms:** NLM terms; no key; attribute source. [S32]
- **Patient-level availability:** no.
- **Refresh:** daily Monday–Friday, generally by 09:00 ET; check `/version` `dataTimestamp`. [S32]
- **Quality:** self-reported registry data; incomplete fields; dates can be partial (`yyyy`/`yyyy-MM`). [S32]
- **AI suitability:** high for protocol/eligibility NLP and trial matching; public and reproducible.
- **Trial suitability:** high for design, landscape and eligibility; not patient data.
- **GDPR:** no personal data; low risk. [GK]
- **Overlap with Yamicc:** complementary; best zero-gate data for the demo and protocol AI.
- **Action:** use now for the protocol/eligibility prototype. Cache snapshots; never call the API at demo time.
- **Sources:** [S31], [S32].

#### DS-15 — EU Clinical Trials Information System (CTIS)
- **Verdict:** Data source / building block. **Confidence: high on access, medium on API stability.**
- **Type / coverage:** [VERIFIED] EU public portal for trials under Regulation (EU) 536/2014; public search and trial records. The **>11,050 trials** figure is a **community count**, not an EMA-published total; treat it as [CLAIMED]. [S33/S34]
- **Data types:** trial number, title, conditions, sponsor, phase, countries, status, endpoints, eligibility, documents; **no patient-level data**. [S33]
- **API / access:** public portal; undocumented JSON API at `https://euclinicaltrials.eu/ctis-public-api`; no authentication; `POST /search`, `GET /retrieve/{ctNumber}`, RSS updates, document download. EMA publishes no official schema. [S33/S34]
- **Licence / terms:** public regulatory information; EMA portal terms; verify reuse terms before publication. [GK]
- **Patient-level availability:** no.
- **Refresh:** continuous; RSS for latest 15 updates. [S33]
- **Quality:** regulatory-grade documents; structured fields vary; some older trials are incomplete. [VERIFIED/INFERRED]
- **AI suitability:** high for protocol/eligibility and document extraction; best public EU corpus.
- **Trial suitability:** high for design and regulatory context; not an execution system.
- **GDPR:** no patient-level data; documents may contain personal data of contacts — do not store personal contact details (00 rule 3). [GK]
- **Overlap with Yamicc:** complementary; strong input for protocol AI.
- **Action:** prototype behind an adapter; use the RSS/portal as fallback; do not treat the undocumented API as a production contract.
- **Sources:** [S33], [S34].

### 3.5 Networks and standards

#### DS-16 — EURACAN and the European Reference Networks (ERNs)
- **Verdict:** Network. **Confidence: high.**
- **Type / coverage:** [VERIFIED] EURACAN is the ERN for rare adult solid tumours: **100–102 highly specialised centres across 25 EU countries**, 12 ePAGs and scientific societies, covering 10 rare-cancer groups. ERNs: 24 networks launched in 2017, **900+ highly specialised teams in 300+ hospitals across 27 countries**. [S35/S36]
- **Data types:** no central patient-level database; expertise, guidelines, tumour boards, trials and registries via members.
- **API / access:** no public API; collaboration/membership.
- **Licence / terms:** network rules; no open data licence. [INFERRED]
- **Patient-level availability:** no direct; via member centres.
- **Refresh:** N/A.
- **Quality:** high clinical expertise; no structured data product. [VERIFIED]
- **AI suitability:** low direct; high for clinical validation and guideline input.
- **Trial suitability:** high for rare-cancer recruitment and expertise; not a data platform.
- **GDPR:** N/A for the network; member processing only. [GK]
- **Overlap with Yamicc:** high mission overlap on rare cancers; partnership route.
- **Action:** map EURACAN centres in NL/EU for future recruitment; no outreach before Gate 0.
- **Sources:** [S35], [S36].

#### DS-17 — EORTC
- **Verdict:** Network / data source (request-only). **Confidence: high.**
- **Type / coverage:** [VERIFIED] international cancer trials organisation. Its 2025 annual report states ~**4,200 members in 74 countries, 1,132 institutions**; **222,200 patients in database, 22,500 in follow-up**; ~140 active studies. Treat the counts as operator-reported [CLAIMED, S37].
- **Data types:** prospective trial data, translational data, imaging; patient-level via data-sharing request.
- **API / access:** no public API. Data-sharing policy v1.2 (effective 2026-07-03): research proposal, scientific/feasibility review, steering-committee approval, legal/GDPR check; data released after primary publication (exceptions with IDMC authorisation); administrative fee possible. [S38]
- **Licence / terms:** Terms of Use; study-specific constraints; publication and acknowledgement obligations. [S38]
- **Patient-level availability:** yes, via request.
- **Refresh:** ongoing trials.
- **Quality:** high trial-grade data; international, not NL-specific. [VERIFIED]
- **AI suitability:** medium-high for trial endpoints and imaging; access friction.
- **Trial suitability:** high for trial design and collaboration; not a reusable eCRF.
- **GDPR:** personal data; DPIA/DUA; EU-based. [GK]
- **Overlap with Yamicc:** trial-network overlap; partner rather than competitor.
- **Action:** consider a specific trial-data request only after Gate 2 and a funded question.
- **Sources:** [S37], [S38].

#### DS-18 — BBMRI-ERIC
- **Verdict:** Network / building block. **Confidence: high.**
- **Type / coverage:** [VERIFIED] European biobanking infrastructure: **23 member states, 6 observers, ~500 biobanks, 442 in the Directory, 29 Nodes (28 countries + IARC/WHO)**; Directory and sample/data portal. [S39/S40]
- **Data types:** biosamples and associated data; collection metadata; access via biobanks.
- **API / access:** Directory search; biobank-specific access policies; no central patient-level API. [S40]
- **Licence / terms:** biobank-specific; no central open licence. [VERIFIED/INFERRED]
- **Patient-level availability:** via biobanks only.
- **Refresh:** continuous directory updates.
- **Quality:** high sample quality; heterogeneous data. [INFERRED]
- **AI suitability:** low direct; high for biospecimen-linked research.
- **Trial suitability:** medium for translational endpoints; not an eCRF.
- **GDPR:** biobank-specific consent and GDPR; no central processing. [GK]
- **Overlap with Yamicc:** complementary; useful for tissue-based validation.
- **Action:** use the Directory to find NL GBM/rare-cancer collections; no outreach before Gate 0.
- **Sources:** [S39], [S40].

#### DS-19 — ELIXIR
- **Verdict:** Network / building block. **Confidence: high.**
- **Type / coverage:** [CLAIMED] European intergovernmental life-science data infrastructure; Hub + national Nodes; **23 member countries, 4 observers and EMBL-EBI** on the "Who we are" page, while ELIXIR News reports **Romania as the 25th member on 2026-11-18**. Automated fetch of elixir-europe.org returned 403; the count is **unconfirmed**. Use "23–25 members" until the site reconciles. [S41/S42/S43; CLAIMED; CONFLICT]
- **Data types:** databases, tools, compute, standards and training via Nodes; not a single patient-data store.
- **API / access:** services via Nodes; node-specific terms. [S42]
- **Licence / terms:** service-specific; many open-source tools, but verify each. [INFERRED]
- **Patient-level availability:** via Nodes/services only.
- **Refresh:** continuous.
- **Quality:** high infrastructure; heterogeneous services. [INFERRED]
- **AI suitability:** medium for tooling/compute; low as a data source.
- **Trial suitability:** low direct.
- **GDPR:** node/service-specific. [GK]
- **Overlap with Yamicc:** standards/infrastructure alignment; partner.
- **Action:** use as a standards and training pointer; not a data-access route.
- **Sources:** [S41], [S42], [S43].

#### DS-20 — GA4GH
- **Verdict:** Building block (standards). **Confidence: high.**
- **Type / coverage:** [VERIFIED] global standards alliance; relevant products: **Data Use Ontology (DUO)**, **Beacon** discovery API, **Data Passports/Passports**, Crypt4GH, Phenopackets. DUO v1.0 is maintained/production; Beacon v2.x is being wrapped up and v3.0 is in development. [S44/S45/S46]
- **Data types:** no data; machine-readable consent/use terms, discovery APIs, identity/authorisation.
- **API / access:** public specifications; implementations vary.
- **Licence / terms:** open standards; implementation licences vary. [VERIFIED/INFERRED]
- **Patient-level availability:** no.
- **Refresh:** rolling.
- **Quality:** high normative value; adoption varies. [VERIFIED]
- **AI suitability:** not applicable directly; enables compliant data discovery/access.
- **Trial suitability:** medium; DUO/Beacon can support multi-site discovery and consent matching.
- **GDPR:** supports GDPR-compliant governance; not a legal basis by itself. [GK]
- **Overlap with Yamicc:** high on governance/interoperability; adopt selectively.
- **Action:** align our consent/use metadata with DUO and our discovery layer with Beacon only if D9/D11 choose them; do not build a custom vocabulary first.
- **Sources:** [S44], [S45], [S46].

---

## 4. Fit to platform use cases

| Use case | Best sources (now) | Best sources (later, gated) | Do not use |
|---|---|---|---|
| Protocol authoring / review AI | ClinicalTrials.gov API v2; CTIS public documents | EORTC protocols via collaboration | NKR/PALGA as protocol corpora |
| Eligibility text and trial matching | ClinicalTrials.gov; CTIS | DRUP/Hartwig molecular criteria | PDS/GENIE as eligibility text |
| Molecular cohort / biomarker work | Open GDC/TCGA; GENIE (benchmark) | Hartwig; DRUP; ICGC ARGO; EGA | NKR alone for molecular |
| Feasibility counts / site selection | NKR synthetic (breast-cancer subset; NKR/OMOP variants); NKR (gated) | EHDEN federated feasibility; PALGA | CT.gov counts as NL incidence |
| Dutch clinical/pathology extraction | NKR synthetic (breast-cancer subset) for structure; public Dutch text only | PALGA; NKR; PROFILES | GENIE/GDC for Dutch NLP |
| External control arms | PDS (methods); GENIE (benchmark) | EHDEN; EORTC | NKR as a substitute for trial data |
| Rare-cancer recruitment / expertise | EURACAN/ERNs (mapping) | Pattern Data Commons; DRUP; EORTC | CTIS alone |
| Governed multi-site access | Health-RI (design) | Health-RI catalogue/SPE; EHDEN | Bilateral DUAs only |
| Standards / consent metadata | GA4GH DUO/Beacon | ELIXIR/BBMRI services | Custom ontology first |

---

## 5. Access sequencing (proposal, subject to Gates 0/3)

| When | Action | Source | Gate | Owner |
|---|---|---|---|---|
| Now (zero-gate) | Build a cached snapshot of trial/eligibility records; prototype protocol/eligibility extraction | ClinicalTrials.gov API v2 | None (public) | Research + AI/ML Architect |
| Now (zero-gate) | Prototype CTIS document retrieval behind a replaceable adapter; record fallback | EU CTIS | None (public) | Research + AI/ML Architect |
| Now (zero-gate) | Draft the synthetic-data request and the data dictionary questions; do **not** submit | NKR synthetic | Gate 0/3 before contact | Research + PM |
| After Gate 0 | Ask IKNL for the synthetic NCR dataset and terms | NKR | Gate 0/3 | Research |
| After Gate 0 | Scoping call with Hartwig on DAR fit and current GTC | Hartwig | Gate 0/3 | Research + CTO |
| After Gate 0 | Partnership conversation with DRUP/NKI/CPCT | DRUP | Gate 0/3 | CEO + Research |
| After Gate 0 | Identify a Dutch pathologist collaborator for a PALGA request | PALGA | Gate 0/3 | Research |
| After Gate 2 | One EHDEN feasibility study in a funded indication | EHDEN | Gate 2/3 | Research + CTO |
| After Gate 2 | Health-RI design-partner engagement and SPE requirements | Health-RI | Gate 0/2 | CTO + Security |
| 2027+ | NKR/PALGA/PROFILES real-data requests for a funded study | NKR/PALGA/PROFILES | Gate 3 | Research |

No paid data, no paid API and no publication is proposed in this appendix. EORTC administrative fees, PALGA lab fees and IKNL non-standard work are the only known possible costs; none are requested here.

---

## 6. Risks and gaps

1. **Access timing is the main risk.** NKR publishes 3–6 month lead times for complex requests; Hartwig, PALGA, EORTC and EGA give no guaranteed turnaround. Do not put any of them on the Monday demo critical path. **Confidence: high.**
2. **No source supplies a reusable, prospective eCRF data feed to a third-party platform.** The platform must capture its own data. This is the central gap and the strongest argument for the MVP. **Confidence: high.**
3. **Dutch-language clinical text is scarce in public sources.** CT.gov/CTIS are English/multilingual protocol text; NKR/PALGA/PROFILES are Dutch but gated. The demo must use synthetic Dutch text, not scraped real notes. **Confidence: high.**
4. **Registry data is not trial data.** NKR covers diagnosis to primary treatment; PALGA is pathology; PROFILES is PROs. None substitutes for longitudinal trial endpoints. **Confidence: high.**
5. **Public API fragility.** CTIS is undocumented; ClinicalTrials.gov can change fields; cache and version every snapshot. **Confidence: medium-high.**
6. **Licence/DUO ambiguity.** Pattern Data Commons, CTIS reuse, and some EGA/ICGC datasets need a terms check before any publication. D11 should own the licence register. **Confidence: medium.**
7. **Small rare-cancer N.** Pattern's unique cohort is 68 participants; DRUP has 1,610 across 37 drugs; GENIE is broad but not rare-cancer-deep. Do not promise rare-cancer model performance from these alone. **Confidence: high.**
8. **Data quality varies.** Self-reported trial registries, narrative pathology, survey response bias, and historical external controls all need explicit quality flags in any model card. **Confidence: high.**
9. **NKR synthetic scope.** The public description says the first version is a breast-cancer subset; other tumour types are planned [S49]. Confirm before using it for GBM or rare-cancer extraction; if no GBM extract exists, use the demo task's synthetic GBM set ([CEL-1753](/CEL/issues/CEL-1753)) and keep NKR for structural/workflow/OMOP testing. **Confidence: medium.**

---

## 7. Open questions for D15 (T19)

1. Will the Board approve Gate 0 outreach to IKNL for the **synthetic** NCR dataset, and does that approval cover a future real NKR request?
2. Which Dutch hospital partner will sponsor a Hartwig/DRUP conversation, and who owns the relationship?
3. Is a Dutch pathologist collaborator available for PALGA, or do we defer PALGA to Phase 2?
4. Does the MVP need real patient-level data at all before Gate 3, or is synthetic + public metadata sufficient for the Monday demo and the AI evaluation?
5. Which benchmark does the AI/ML Architect want for molecular models: GENIE, GDC open tier, ICGC ARGO, or a combination?
6. Should we adopt GA4GH DUO for consent/use metadata now, or wait for D9/D11?
7. What is the retention and deletion policy for cached CT.gov/CTIS snapshots?
8. Does the project need a Health-RI design-partner agreement before Gate 2, or is monitoring enough?
9. Who owns the licence register for data sources (D11 vs D3), and how are source terms versioned?
10. Should the 49-vs-36 DRUP discrepancy be corrected in 03 §3 now and tracked in D2?
11. Can IKNL provide a GBM/rare-cancer synthetic extract, or is the synthetic NCR limited to breast cancer?

---

## 8. Sources

All accessed 2026-11-21 unless stated.

- [S1] Hartwig Medical Foundation — Database. https://www.hartwigmedicalfoundation.nl/en/data/database/
- [S2] Hartwig Medical Foundation — Data Access Requests. https://www.hartwigmedicalfoundation.nl/en/data/data-access-request/
- [S3] Hartwig Medical Foundation — "Requesting data ... is now easier", 2026-10-08. https://www.hartwigmedicalfoundation.nl/en/requesting-data-from-hartwig-medical-foundation-is-now-easier/
- [S4] CPCT — Drug Rediscovery Protocol (DRUP). https://cpct.nl/en/drup
- [S5] ClinicalTrials.gov — NCT02925234. https://clinicaltrials.gov/study/NCT02925234
- [S6] Verkerk et al., "Prospective evaluation of genomics-guided off-label treatment", Nature, 2026-04-15. https://doi.org/10.1038/s41586-026-10405-x
- [S7] IKNL — Data from the Netherlands Cancer Registry (English). https://iknl.nl/international/data-request
- [S8] IKNL — Data aanvragen uit de NKR (Dutch; lead times, synthetic dataset). https://iknl.nl/nkr/cijfers-op-maat/nkr-data-aanvragen
- [S9] PALGA — Submitting requests via the Palga portal. https://www.palga.nl/en_GB/for-researchers/submitting-requests
- [S10] Siebers et al., "The Dutch Nationwide Pathology Databank and its central role in health research", 2026-07-22. https://pmc.ncbi.nlm.nih.gov/articles/PMC13463248/
- [S11] PROFILES — Data dissemination. https://www.profilesregistry.nl/about-profiles-registry/data-dissemination/
- [S12] PROFILES — Rules and conditions. https://www.profilesregistry.nl/about-profiles-registry/rules-and-conditions/
- [S13] Health-RI — Data journey (catalogue, data access service, SPE). https://www.health-ri.nl/en/data-journey
- [S14] Health-RI — Network of secure processing environments. https://www.health-ri.nl/netwerk-van-veilige-verwerkingsomgevingen
- [S15] National Health Data Portal — SPE FAQs. https://www.healthdata.nl/en/process-data-spe-faqs
- [S16] EHDEN — Data Partners. https://www.ehden.eu/datapartners/
- [S17] EHDEN — "EHDEN project wraps-up: paves way for EHDEN Foundation", 2024-11-20. https://www.ehden.eu/ehden-project-wraps-up-paves-way-for-ehden-foundation/
- [S18] AACR Project GENIE — Data. https://aacrprojectgenie.org/data/
- [S19] AACR Project GENIE — News: v20.0-public is available (242,866 patients; 289,869 samples). https://aacrprojectgenie.org/news/
- [S20] NCI GDC — Data Access Processes and Tools. https://gdc.cancer.gov/access-data/data-access-processes-and-tools
- [S21] NCI GDC — Data Access Policies. https://gdc.cancer.gov/access-data/data-access-policies
- [S22] EGA — What is a DAC? https://www.ega-archive.org/access/data-access-committee/what-is-dac/
- [S23] EGA — How to request data. https://www.ega-archive.org/access/request-data/how-to-request-data/
- [S24] ICGC ARGO — Data Platform (home/releases). https://platform.icgc-argo.org/
- [S25] ICGC ARGO — Accessing and Downloading Data. https://docs.icgc-argo.org/docs/data-access/data-download/
- [S26] Project Data Sphere — FAQ. https://data.projectdatasphere.org/projectdatasphere/html/faq
- [S27] Project Data Sphere — Registration / Cancer Research Platform Agreement. https://data.projectdatasphere.org/projectdatasphere/html/registration
- [S28] Pattern Data Commons — public dashboard. https://data-commons.rcrf-dev.org/
- [S29] Rare Cancer Research Foundation — Data Commons. https://rarecancer.org/data-commons
- [S30] RCRF — PatternQ.jl (query access). https://github.com/RCRF/PatternQ.jl
- [S31] ClinicalTrials.gov — Data and API. https://clinicaltrials.gov/data-api
- [S32] ClinicalTrials.gov API v2 guide (live checks 2026-11-13). https://hyperresearch.ai/guides/clinicaltrials-gov-api
- [S33] CTIS public API — observed schema (live 2026-07-18). https://github.com/brunoamaral/gregory-ai/blob/main/docs/ctis-public-api-schema.md
- [S34] ctrdata README (reviewed 2026-11-02; CTIS >11,050 trials). https://github.com/rfhb/ctrdata
- [S35] EURACAN — About. https://www.euracan.eu/about-us/about-euracan
- [S36] EURACAN — Members and partners. https://www.euracan.eu/about-us/members-and-partners
- [S37] EORTC — Annual Report 2025. https://www.eortc.org/app/uploads/2026/06/EORTC_Annual_Report_2025_digital_site_version.pdf
- [S38] EORTC — Policy on Data Sharing, v1.2, effective 2026-07-03. https://www.eortc.org/app/uploads/2026/06/L-01-POL-01.pdf
- [S39] BBMRI-ERIC — Member States and National Nodes. https://www.bbmri-eric.eu/national-nodes/
- [S40] BBMRI-ERIC — Biobanks / Find Services. https://www.bbmri-eric.eu/biobanks/
- [S41] ELIXIR — Who we are. https://elixir-europe.org/about-us/who-we-are
- [S42] ELIXIR — Nodes. https://elixir-europe.org/about-us/who-we-are/nodes
- [S43] ELIXIR — "Romania becomes ELIXIR member", 2026-11-18. https://elixir-europe.org/news
- [S44] GA4GH — Our products. https://www.ga4gh.org/our-products/
- [S45] GA4GH — Data Use Ontology (DUO). https://www.ga4gh.org/product/data-use-ontology-duo/
- [S46] GA4GH — 14th Plenary Meeting Report, 2026-11. https://www.ga4gh.org/wp-content/uploads/2026/11/GA4GH-14th-Plenary-Meeting-Report.pdf
- [S47] Health-RI — About Health-RI. https://www.health-ri.nl/en/about-health-ri
- [S48] AACR Project GENIE — Access GENIE Data (terms and platforms). https://aacrprojectgenie.org/data/access-genie-data/
- [S49] IKNL — NCR synthetic dataset (scope: first version = breast cancer; NKR/OMOP variants). https://iknl.nl/en/ncr/synthetic-dataset

---

## 9. Conflicts flagged (not hidden)

| # | Conflict | Sources | How this appendix handles it |
|---|---|---|---|
| 1 | DRUP hospital count: 49 in 03 §3 vs 36 on ClinicalTrials.gov | 03 §3; [S4]/[S5] | Use **36**; note the 2024-01 CT.gov update and the differing CPCT list; correct in 03 §3 |
| 2 | ELIXIR member count: 23 on "Who we are" vs Romania as 25th member | [S41] vs [S43] | Use "23–25"; **unconfirmed** (site returned 403 to automated fetch, 2026-11-21); re-check manually |
| 3 | Pattern Data Commons: unknown in 03 §3 vs verified existence and operator-published counts | 03 §3; [S28]/[S29] | Resolved: exists; counts are [CLAIMED]; licence unverified |
| 4 | Hartwig access: old licence agreement vs new GTC from 2026-09-01 | [S2]/[S3] | Use current GTC; note change |
| 5 | CTIS API: public but undocumented; EMA publishes no schema | [S33]/[S34] | Treat as prototype-only |
| 6 | CTIS trial count: community count >11,050 vs no official count on page | [S34] | Label community count |

---

## 10. Definition of done (09 §5)

- [x] Sources cited with URL and access date (section 8).
- [x] Evidence labels present on claims.
- [x] Conflicts flagged, not hidden (section 9).
- [x] Requirement IDs: none invented; requirement hooks (FR-040/041/042/046/071, NFR-05) are stated in section 1.
- [x] Reviewed by Fact-Checker (T21 / CEL-1749) — first review 2026-11-21 (changes); re-check 2026-11-21 (pass with 2 small fixes, applied).
- [x] Open questions added to D15 input (section 7; T19 owns the register).
- [x] No personal contact details stored; no real patient data used; no outreach performed.
- [x] Plain-language recommendation first, then evidence.

---

*End of D3 appendix — data source register. This is a research input, not a build or procurement decision. The CTO/Board decide.*
