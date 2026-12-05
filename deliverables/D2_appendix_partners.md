# D2 Appendix — Yamicc Partner Profiles (T03)

Prepared: 21 November 2026 · Owner: Research · Status: revised after T21 fact-check (CEL-1758)
Append to `deliverables/D2_yamicc.md`. Task reference: 02 §3, 09 §3 (T03), 09 §5.
**Merge dependency:** `D2_yamicc.md` is the T01 output and was not yet present in `deliverables/` when this revision was made; merge this appendix when T01 lands.
All sources public; access date 21 November 2026. No outreach was made (Gate 0).

**Labels:**
- **[VERIFIED]** — confirmed by the cited public source or registry.
- **[CLAIMED]** — asserted by a vendor, press report, or self-reported profile; not independently confirmed.
- **[INFERRED]** — analyst reasoning, not fact.

No other label is used in this appendix.

---

## 1. Recommendation (read this first)

**Bottom line:** Yamicc's partner stack is real but thin. It has one mature commercial component (ORTEC LogiqSuite), one early-stage AI startup (Cori Clinical), one low-code delivery partner (MxBlue | SUPERP, *named as a builder* of the case-management layer), and one data consultancy (Koalitix) that the annual report shows was paid for consultancy. The one layer Yamicc owns itself — the Datahub — was a mock-up at the March 2026 demo [VERIFIED: S1; 02 §3b]. That remains the central fact for D2: **Yamicc coordinates partners; it has not demonstrated a validated, integrated product.**

| Partner | Yamicc role (public) | Maturity | Recommended posture for our platform | Confidence |
|---|---|---|---|---|
| **ORTEC Logiqcare — LogiqSuite** | eCRF / medical data management [VERIFIED: S1] | Production (commercial) | **Integrate, do not rebuild.** Use as the reference eCRF/EDC and as a buy-vs-build benchmark. | High |
| **Cori Clinical** | AI protocol authoring / review [VERIFIED: S1] | Pilot / early commercial [INFERRED, based on press-reported customer claims] | **Watch and benchmark.** Do not rebuild in the MVP. Possible partner, not a dependency. Directly overlaps our future FR-019. | High on overlap; medium on product depth |
| **MxBlue \| SUPERP** | Named as a builder of Yamicc Clinical Case Management [VERIFIED: S1, S2]; the Mendix base is [INFERRED] | Delivery capability production; clinical product demonstrated only | **Do not adopt as a platform dependency.** Treat as evidence of low-code lock-in [INFERRED]. | High |
| **Koalitix** | Named partner; paid consultancy per the annual report. Exact scope not public [VERIFIED: S1, S15] | Consultancy proven commercially; clinical/GxP unproven; its new data platform is pre-production | **Data-layer partner candidate only.** Require clinical governance evidence before any patient data. | Medium |

**Net recommendation to CTO/Product:** Do not copy Yamicc's stack. Reuse the mature EDC layer (or a cheaper open alternative), keep the orchestration and evidence-linked AI review layer as our own differentiator, and avoid Mendix-class lock-in. This **is consistent with** strategic option B in 08 §1 and MVP candidate B in 08 §2, rather than a full replacement (option A). 08 §2 still requires Strategy to test that view; this appendix does not adopt it.

**What would change this recommendation:** audited partner contracts showing deeper integration than public evidence; independent validation of Cori's accuracy claims; LogiqSuite pricing that is uneconomic for academic rare-cancer studies; or production evidence for Koalake in a regulated healthcare setting.

---

## 2. Scope and method

- Baseline: the partner table in 02 §3b (Mendix Zorg Connect demo, 26 March 2026). 02 cites two personal LinkedIn profiles; this appendix uses the Yamicc company page post [S1], which names all four partners, plus ORTEC Logiqcare's own post [S2]. Both are public but may require a LinkedIn login; short quotes are recorded in §7.
- Conflict with 02: 02 §3b rates Cori as "Demo"; this appendix says "Pilot / early commercial" only because press reports repeat Cori's own customer claims [S8, S9]. If those claims are held to the stricter standard, Cori is still at **Demo**. The disagreement is flagged, not hidden.
- Method: vendor sites, public filings, peer-reviewed papers and trade press. Vendor marketing metrics stay as [CLAIMED]. No partner contracts, pricing or validation dossiers are public.
- Maturity scale: Announced → Demonstrated → Pilot → Production → Validated. "Validated" means independent clinical/regulatory validation for the intended use, not vendor self-certification.
- Where a claim rests on a LinkedIn or vendor page that needs a login, the appendix states that and quotes the relevant line in §7.

---

## 3. Partner profiles

### 3.1 ORTEC Logiqcare — LogiqSuite

**Identity.** ORTEC Logiqcare B.V. is the healthcare software unit spun out of ORTEC, a Dutch data-science and optimisation company active since the early 1980s [CLAIMED: S4, vendor about page]. LinkedIn lists the B.V. as founded in 2025 with 11–50 employees [CLAIMED: S19, self-reported]. This is a new legal wrapper around an existing product line, not a new product.

**Role in Yamicc.** Integrated eCRF / medical data management [VERIFIED: S1]. ORTEC Logiqcare's own post corroborates as a vendor statement [CLAIMED: S2] and says it is bringing LogiqSuite together with partner solutions "to help build the Yamicc platform" [CLAIMED: S2, vendor post].

**What LogiqSuite is (vendor descriptions).**
- Three configurable cloud applications: LogiqCare (care), LogiqScience (research), LogiqAnalytics (analytics) [CLAIMED: S3].
- eCRF and ePRO; registries, cohorts and clinical trials; case management; test requests; configurable access control; audit trails and sign-off [CLAIMED: S3].
- Technical surface: REST API, CSV/JSON import/export, TLS 1.2, OIDC/SAML; Microsoft Azure in the EEA; Power BI for analytics [CLAIMED: S5, vendor security document].
- Also ships clinical decision support (U-Prevent) as MDR-compliant software as a medical device, separate from the EDC role [CLAIMED: S3, S20].

**Compliance.** Vendor states GDPR, GCP, ISO 27001 and NEN 7510/7512/7513, with Azure EEA hosting [CLAIMED: S5; certificates not independently sighted].

**Evidence of real use (strongest of the four partners).**
- RESOLVE consortium: LogiqSuite as eCRF/registry platform, data from 60 hospitals in two randomised trials, plus two blood-cancer registries across 8 countries [CLAIMED: S6, vendor announcement].
- PROSPERA trial: U-Prevent plus LogiqSuite in a primary-care cardiovascular study [CLAIMED: S21, vendor case write-up].
- AIDPATH CAR-T platform and an acute stroke-triage application use LogiqSuite as data infrastructure [CLAIMED: S4].
- Peer-reviewed evaluation in *PLOS Digital Health* (Jan 2025) across seven precision-medicine projects in oncology, cardiovascular, pulmonology and pre-hospital triage [VERIFIED: S7].

**Maturity: Production (commercial).** It is the only partner with named multi-site deployments, a peer-reviewed evaluation and an MDR-adjacent product line. It is not "validated" in the sense of an outcome trial of the platform itself.

**Fit to our requirements.** Directly covers FR-030–FR-038 (EDC/form/validation/audit/export) and is explicitly named in FR-036 as an external EDC to integrate rather than replace. Its stated hosting and compliance posture is consistent with NFR-02 and NFR-05 **per the vendor statement** [CLAIMED: S5].

**Risks.** Proprietary, hosted on Microsoft Azure, and analytics-centred on Power BI [CLAIMED: S5, vendor document]. Per-study pricing and "Azure-only" exclusivity are not public; do not assume them. If LogiqSuite were made the mandatory EDC it would conflict with NFR-09 (open core) and NFR-12 (low cost); data portability depends on API/export completeness, which is not publicly documented.

**Recommendation.** **Integrate, do not rebuild.** Treat LogiqSuite as the mature reference implementation for the eCRF layer and as the price/feature benchmark for REDCap, OpenClinica and Castor in T04/D12. Confidence: **high**.
*Change trigger:* if academic multi-site licensing is uneconomic, or export/API limits block open-data requirements, choose an open EDC for the low-cost path and keep LogiqSuite only for sites already standardised on it.

---

### 3.2 Cori Clinical

**Identity.** London-based AI company founded in 2025, ~13 employees [CLAIMED: S19, LinkedIn self-reported]. Raised a $4M seed round in October 2026 led by Breega, with Enzo Ventures, Heartfelt, Together Ventures and Bynd [VERIFIED: S8, S9]. Founders: Jorn Jansen Schoonhoven (CEO) and Patricio Fernández (CTO) [VERIFIED: S8]. Vendor states ISO/IEC 27001 certification, GxP alignment and regional hosting [CLAIMED: S10].

**Role in Yamicc.** AI support for writing and reviewing research protocols [VERIFIED: S1].

**What Cori is (vendor descriptions).**
- A "living blueprint" workspace: a Knowledge Hub built from the sponsor's protocols, past trials, budgets and SOPs, enriched with external registry and regulator intelligence (FDA, EMA, MHRA, ICH) [CLAIMED: S10].
- Modules: feasibility and strategy, design/schedule of assessments, risk register, bid and budget, regulatory package, compliance review [CLAIMED: S10].
- The Knowledge Hub is mapped to CDISC USDM v4.0 (a machine-readable study-design standard); integrations are named with Word and Veeva [CLAIMED: S10].
- Positioning is explicitly "AI-guided: it drafts, the clinical team decides", with decisions saved with evidence and approver [CLAIMED: S10].

**Evidence of use (press reports of Cori's own statements).**
- Erasmus MC is named as a customer; the platform supported two trials in neurosurgery and neuro-oncology [CLAIMED: S8 and S9 both report this as Cori's statement]. A QA re-check initially read S8 as silent; direct re-fetch on 21 Nov 2026 confirms the sentence is present in Tech.eu as well as Tech Funding News. The label is [CLAIMED] because the underlying source is Cori, not an independent record.
- Cori says it works with two of the world's five largest enterprise CROs; the article states they are not named and it is not confirmed whether they are paying customers [CLAIMED: S9].
- Vendor internal claims: at least 33% lower average trial set-up cost, and an AI reviewer that flagged 82% of "avoidable" protocol errors in an internal benchmark [CLAIMED: S11; methodology not published].

**Maturity: Pilot / early commercial [INFERRED].** There is a press-reported deployment at Erasmus MC [CLAIMED: S8, S9], but no independent evaluation, no regulatory acceptance evidence and no published accuracy study. Under 02's stricter rule this is "Demonstrated", not "Pilot"; the conflict is noted in §2. Treat the 33%/82% figures as marketing until replicated.

**Fit to our requirements.** Overlaps FR-019 (AI-assisted protocol drafting and review, currently P2), and parts of FR-011/FR-012/FR-018 (protocol management, structured extraction, amendments). It also demonstrates the "source-grounded, human-decides" pattern we want in FR-051/FR-052/FR-058, so it is a useful UX and governance benchmark even if we never buy it.

**Competitive read (analysis).** Cori reports selling to Erasmus MC, the anchor institution for Yamicc's ReDiReCCT-GB glioblastoma trial [VERIFIED: S18; CLAIMED: S8, S9]. If true, the "protocol AI partner" also sells directly to the same clinical stakeholders. That is **disintermediation** — the partner reaching the end customer directly and bypassing the coordinator. This is an [INFERRED] risk for Yamicc, not a proven fact. The public evidence does not show exclusivity; any moat from partnership announcements is unproven [INFERRED].

**Risks.** Regulatory-intelligence lock-in; LLM provenance and change control; EU AI Act and MDR scope for protocol/design support (to be confirmed by Regulatory in D11, not assumed here); data residency; startup funding risk.

**Recommendation.** **Watch and benchmark; do not rebuild for the MVP.** If FR-019 is promoted from P2, evaluate Cori as a partner or benchmark before building. Do not treat it as a dependency of our platform. Confidence: **high on overlap, medium on product depth**.
*Change trigger:* published independent validation, regulator acceptance, or a transparent accuracy methodology would raise confidence; a confirmed exclusive Yamicc licence would lower the competitive risk.

---

### 3.3 MxBlue | SUPERP

**Identity.** MxBlue B.V. (founded 2017) is the Mendix specialist within SUPERP, a Dutch IT group of 500+ specialists founded in 1999, based in De Meern/Utrecht [CLAIMED: S12, vendor page]. ~33 employees on LinkedIn and 40+ Mendix makers claimed by SUPERP [CLAIMED: S19, S12; self-reported/vendor]. Certified Mendix partner and holder of the Mendix Delivery Excellence Certificate (June 2025) [VERIFIED: S13].

**Role in Yamicc.** Named as a builder of Yamicc Clinical Case Management, the central layer connecting trials and patient cases, "with MxBlue/SUPERP" [VERIFIED: S1; S25 corroborates as a public comment; 02 §3b]. The claim that the layer is built **on Mendix** is [INFERRED] from the partner type and Yamicc's demo context; 02 conflict #1 still lists the Mendix base as unconfirmed.

**Evidence of capability.** Strong commercial delivery record in SAP-adjacent Mendix applications (e.g. Jumbo, PVH, Refresco cases [CLAIMED: S22]) and a Mendix-audited delivery process [VERIFIED: S13]. **No public evidence of a clinical, GxP-validated or regulatory-grade application was found** in the sources searched (mxblue.nl, superp.nl, the Mendix partner directory, LinkedIn) [INFERRED: not found]. This is an absence of evidence, not proof of inability.

**Maturity: delivery capability production; clinical product demonstrated only.** The clinical case-management layer was shown at demo level [VERIFIED: S1], not as a production deployment.

**Fit to our requirements.** Mendix could accelerate a throwaway demo, but conflicts with NFR-09 (open core / documented APIs), NFR-12 (no mandatory proprietary licences) and the explicit differentiation against low-code lock-in in 03 §4 and 08 §6. Low-code change control and validation evidence for GxP would also need to be demonstrated, not assumed. "GxP" here means the good-practice regulations for computerised clinical systems, including **Annex 11** (EU GMP) and **21 CFR Part 11** (US electronic records).

**Risks.** Platform licensing and exit cost; scarce Mendix skills outside the partner; validation of generated changes; supplier concentration. For Yamicc specifically, Mendix plus a proprietary EDC creates a two-layer lock-in risk [INFERRED].

**Recommendation.** **Do not adopt as a platform dependency.** Use MxBlue as evidence of how Yamicc assembled its case-management layer and of its low-code lock-in posture [INFERRED]. Confidence: **high**.
*Change trigger:* only if the CTO explicitly chooses speed over lock-in for a disposable prototype; even then, keep Mendix out of the product core.

---

### 3.4 Koalitix

**Identity.** Koalitix Technology B.V., Rotterdam; KvK 84987715; founded 2021; ~13 employees (11–50 band) [CLAIMED: S14, OpenKvK/LinkedIn; OpenKvK returned HTTP 403 to the QA automated re-check, so the registry entry was not independently re-verified]. Services: data engineering, data warehousing, BI/report automation, low-code apps (Mendix and Power Apps), AI; healthcare is a listed industry [CLAIMED: S14, S23]. The founding team came from Mendix, and Mendix's CEO is quoted as a reference on Koalitix's site [CLAIMED: S14, S24; vendor marketing].

**Role in Yamicc.** Named as a partner, but its role was never stated publicly [VERIFIED: S1]. Two public facts narrow it:
- Yamicc's 2025 annual report states **€85,525 was paid to Koalitix BV for consultancy activities in 2025**; €72,800 of that amount "had not been spent in 2025" and "will be spent in 2026" [VERIFIED: S15, printed p.31 / PDF p.32]. That means roughly €12.7K was spent in 2025; the fee should not be read as fully delivered work.
- Koalitix Technology is registered at **Westewagenstraat 60 4, 3011 AT Rotterdam**. Yamicc's public contact address is **Westewagenstraat 60**, Rotterdam [CLAIMED: S14, S16]. The two entries share a street address; whether the building is multi-tenant is not public. The report names "Koalitix BV" and the registry names "Koalitix Technology B.V."; the match is by name only [INFERRED].

The paid fee is a solid fact. The shared address is a fact. **No working relationship or building occupancy is inferred from the address**; Q1 asks for the scope.

**Product direction.** Koalitix is building **Koalake**, an EU-sovereign data platform (Airflow, dbt, DuckDB, LLM-on-data), with v1 in invite-only rollout in 2026 [CLAIMED: S17, vendor post]. It is early and has no public healthcare production reference.

**Maturity: consultancy proven commercially; clinical/GxP unproven; Koalake pre-production.** Its likely contribution is data foundation, pipelines, BI and perhaps early Datahub-adjacent work [INFERRED].

**Fit to our requirements.** Plausible build partner for FR-040–FR-046 (interoperability, mapping, monitoring) and FR-065/FR-067 (OMOP, versioned datasets), and for EU-sovereign hosting (NFR-02/NFR-07). Not a fit for regulated clinical logic or validated AI without evidence.

**Risks.** Small-vendor and key-person concentration; emerging platform; unclear separation between advice and product; scope undisclosed. Koalake's open-source core is attractive for NFR-09 but immature.

**Recommendation.** **Keep as a data-layer partner candidate and monitor Koalake.** Require NEN 7510/ISO 27001 and GxP evidence before any patient-data engagement, and require a written scope before relying on it. Confidence: **medium**.
*Change trigger:* production evidence for Koalake in a regulated healthcare setting, or a public statement of the Yamicc scope, would raise confidence. If the fee's scope remains unclear, treat the relationship as unverified in D2.

---

## 4. Cross-cutting findings

1. **Yamicc owns only the unproven layer.** It supplies orchestration and the Datahub; the Datahub was a mock-up EHR at the March 2026 demo [VERIFIED: S1; 02 §3b]. Four partners supply the rest. The differentiator is therefore the one component with no production evidence.
2. **No exclusivity is shown.** Cori reports Erasmus MC as a customer [CLAIMED: S8, S9]; ORTEC publicly works with hospital consortia [CLAIMED: S6]. Yamicc's "ecosystem" is a convening role, not a controlled supply chain [INFERRED].
3. **The stack carries lock-in risk.** The Mendix component is [INFERRED]; the proprietary EDC (LogiqSuite) is [VERIFIED]. The combination is a lock-in risk [INFERRED]. Azure is LogiqSuite's hosting choice, not evidence that Yamicc itself is hosted on Azure. Koalitix is a consultancy, not a platform layer. Our NFR-09/NFR-12 openness and low-cost goals are a credible contrast.
4. **Clinical validation evidence is thin outside ORTEC.** No GxP validation package, IQ/OQ/PQ (installation/operational/performance qualification) or Annex 11 evidence was found in public sources for Cori, MxBlue or Koalitix clinical work [INFERRED: not found].
5. **Report the Koalitix facts, not an inference.** The €85,525 fee and the €72,800 unspent in 2025 are [VERIFIED: S15]; the shared street address is [CLAIMED: S14, S16]; the name match is [INFERRED]. The scope is unknown. Q1 captures the gap; no further inference is made here.
6. **Requirements mapping.** This appendix informs FR-019 (protocol AI, P2), FR-036 (integrate external EDC), FR-040–FR-046 (interoperability), and NFR-02/NFR-09/NFR-12. It does not change any requirement priority by itself; that is Product's call in D6.

---

## 5. Implication for the competitive position (feeds D3/D4)

- **Where Yamicc is genuinely ahead:** a named clinical anchor (ReDiReCCT-GB at Erasmus MC) [VERIFIED: S18], a convening network, and an eCRF partner whose integration was shown in the March 2026 demo [VERIFIED: S1]. ORTEC's own post is a vendor statement [CLAIMED: S2]. Production use inside Yamicc is not shown.
- **Where it is weak:** the Datahub and the absence of named open standards [VERIFIED: S1; 02 §3b]; multi-site EHR integration, validated AI and cost transparency [INFERRED].
- **Where we can differentiate without rebuilding mature software:** evidence-linked AI extraction and human review (FR-050–FR-058), open APIs and export (NFR-09), low-cost academic deployment (NFR-12), and Dutch EHR/Dutch-language strength [INFERRED; to be tested in T04/T05].
- **Do not compete on:** protocol authoring in the MVP (Cori is ahead and funded), or eCRF form engines (ORTEC/REDCap/OpenClinica are mature).

---

## 6. Open questions for D15

| # | Question | Why it matters | Owner |
|---|---|---|---|
| Q1 | What exactly did Koalitix deliver for €85,525 in 2025, and is any of it the Datahub? | Defines whether Yamicc's data layer is partner-built or still a mock-up | Research / T19 |
| Q2 | Is Cori's Erasmus MC work paid, a pilot, or a free evaluation? Is there any exclusivity with Yamicc? | Sets the real competitive overlap | Research / T19 |
| Q3 | Does LogiqSuite licensing work for academic, multi-site, rare-cancer studies, and how complete is its export API? | Decides integrate-vs-open-EDC | Research + CTO / T16 |
| Q4 | Is there GxP/Annex 11 validation evidence for the case-management layer? | Determines whether a low-code layer can enter a regulated path | Regulatory / T15 (QA can assist) |
| Q5 | Does the Yamicc platform store patient data centrally, or only orchestrate partner systems? | Trust boundary and differentiation (federated vs central) | CTO / T13 |
| Q6 | What is Cori's intended purpose and regulatory classification for protocol AI? | EU AI Act / MDR scope, and whether we can reuse the pattern | Regulatory / T15 |
| Q7 | Are partner agreements public or filed anywhere (e.g. annual report notes)? | Verifies roles without outreach (Gate 0) | Research / T19 |

---

## 7. Source register

Access date for all rows: **21 November 2026**.

| # | Claim | Source | Label | Quote / note |
|---|---|---|---|---|
| S1 | Four partners named; demo components and roles; Datahub mock-up | https://nl.linkedin.com/company/yamicc (company page post, 26 Mar 2026) | [VERIFIED] | "A special thank you to our partners MxBlue \| SUPERP, Cori Clinical, ORTEC Logiqcare, and Koalitix… Yamicc Datahub — een mock-up EPD". Post is not individually addressable; login may be required. |
| S2 | ORTEC LogiqSuite is being brought together with partners to build the Yamicc platform | https://linkedin.com/company/ortec-logiqcare (company page post) | [CLAIMED] | "By bringing our advanced medical data management system, LogiqSuite, together with the solutions of a powerful team of partners, we're helping to build the Yamicc platform". Login may be required. |
| S3 | LogiqSuite components, eCRF/ePRO, CDSS | https://logiqcare.com/medical-data-management | [CLAIMED] | Vendor product description. |
| S4 | ORTEC Logiqcare identity, spin-off, product history, AIDPATH/stroke use | https://logiqcare.com/about | [CLAIMED] | Vendor about page. |
| S5 | LogiqSuite security/architecture: Azure, REST, OIDC/SAML, Power BI, certifications | https://logiqcaresiteprodcontent.blob.core.windows.net/wpcontent/wp-content/uploads/2025/11/LogiqSuite-Architecture-and-Security-Documentation_20251111.pdf | [CLAIMED] | Vendor security document; certifications not independently sighted. |
| S6 | RESOLVE: 60 hospitals, two RCTs, 8-country registries | https://ortec.com/nl-nl/nieuws/funding-research-consortium-resolve | [CLAIMED] | Vendor announcement. |
| S7 | Peer-reviewed LogiqSuite evaluation, seven projects | https://journals.plos.org/digitalhealth/article?id=10.1371%2Fjournal.pdig.0000464 | [VERIFIED] | Peer-reviewed paper, Jan 2025. |
| S8 | Cori identity, $4M seed, founders, Erasmus MC, two neuro trials | https://tech.eu/2026/10/07/cori-clinical-secures-4m-seed-to-improve-clinical-trial-design-and-cut-delays | [VERIFIED] for funding/founders; [CLAIMED] for Erasmus MC | Direct re-fetch 21 Nov 2026 confirms "Its customers also include Erasmus MC… two clinical trials in neurosurgery and neuro-oncology." |
| S9 | Cori customers unnamed; paying status unconfirmed; Erasmus MC | https://techfundingnews.com/london-startup-cori-clinical-raises-4m-to-cut-the-cost-of-clinical-trial-protocol-amendments | [VERIFIED] for the reporting; [CLAIMED] for the customer claims | "Cori says it already works with two of the top five enterprise CROs… has not named them or said whether they are paying customers. It also counts Erasmus MC… among its customers." |
| S10 | Cori modules, CDISC USDM, Word/Veeva, AI-guided positioning, ISO/GxP claims | https://www.cori-clinical.com/platform ; https://www.cori-clinical.com/about | [CLAIMED] | Vendor pages; certifications not sighted. |
| S11 | Cori 33% cost and 82% error claims (internal, unpublished) | https://www.cori-clinical.com/news/cori-clinical-raises-4m-seed-round | [CLAIMED] | Vendor funding post. |
| S12 | MxBlue identity, 2017 founding, SUPERP group, De Meern, 500+ staff | https://www.mxblue.nl/en/our-history ; https://superp.nl/en/who-is-superp/our-group | [CLAIMED] | Vendor pages; staff counts self-reported. |
| S13 | Mendix certified partner and Delivery Excellence Certificate (June 2025) | https://partners.home.mendix.com/link/partners/1060 ; https://www.mxblue.nl/en/mxblue-superp-officially-recognised-for-delivery-excellence | [VERIFIED] | Mendix partner directory and MxBlue news. |
| S14 | Koalitix identity, KvK, address, services, Mendix background | https://openkvk.nl/company/hoofdvestiging-koalitix-technology-bv-84987715-51069989 ; https://koalitix.com/about-us | [CLAIMED] | OpenKvK returned HTTP 403 to QA's automated re-check; registry facts not independently re-verified. |
| S15 | €85,525 paid to Koalitix in 2025; €72,800 not spent in 2025, to be spent in 2026 | https://yamicc.org/wp-content/uploads/2026/06/Jaarrekening-2025-Stichting-Yamicc-Website.pdf | [VERIFIED] | Printed p.31 (PDF p.32): "€ 85,525 was paid to Koalitix BV for consultancy activities; € 72.800 … had not been spend in 2025. This amount will be spend in 2026." |
| S16 | Yamicc public address Westewagenstraat 60, Rotterdam | https://yamicc.org/ ; https://yamicc.org/about-us ; S15 | [CLAIMED] | Public site footer and annual report. |
| S17 | Koalake EU-sovereign data platform, v1 invite-only, open-source components | https://linkedin.com/company/koalitix (company page post, 2026) | [CLAIMED] | "Koalake, the European challenger of the big US data platforms… v1… invite only for now." Login may be required. |
| S18 | ReDiReCCT-GB at Erasmus MC | https://yamicc.org/what-we-do | [VERIFIED] | Yamicc public page. |
| S19 | Cori ~13 employees; ORTEC Logiqcare 11–50; MxBlue ~33; Koalitix ~13 | LinkedIn company pages (Cori, ORTEC Logiqcare, MxBlue, Koalitix) | [CLAIMED] | Self-reported headcount bands. |
| S20 | U-Prevent as MDR-compliant CDSS | https://logiqcare.com/clinical-decision-support-systems/ | [CLAIMED] | Vendor page. |
| S21 | PROSPERA trial uses U-Prevent plus LogiqSuite | https://www.u-prevent.com/news/how-logiqcare-supported-the-prospera-trial | [CLAIMED] | Vendor case write-up. |
| S22 | MxBlue cases: Jumbo, PVH, Refresco | https://www.mxblue.nl/ (cases section) | [CLAIMED] | Vendor case listings. |
| S23 | Koalitix services: data engineering, BI, low-code, healthcare | https://koalitix.com/ ; https://clutch.co/profile/koalitix | [CLAIMED] | Vendor site and directory profile. |
| S24 | Mendix CEO testimonial on Koalitix | https://koalitix.com/ | [CLAIMED] | Vendor marketing quote. |
| S25 | MxBlue/SUPERP contribution to the Yamicc Clinical Case Management demo | https://nl.linkedin.com/company/yamicc (comment on the S1 post) | [CLAIMED] | "Vanuit MxBlue \| SUPERP een steentje mogen bijdragen… Yamicc Clinical Case Management — één centrale laag die trials en patiëntcases verbindt." Login may be required. |

---

## 8. Confidence summary

- **High confidence:** the partner composition and roles as stated publicly; ORTEC's relative maturity; the named MxBlue/SUPERP builder role; the Koalitix fees; the Datahub mock-up.
- **Medium confidence:** Koalitix's exact scope; Cori's product depth beyond its own claims; whether the Mendix base is confirmed; whether any partner has exclusivity.
- **Low confidence / unknown:** contract terms, pricing, validation dossiers, deployment topology, building occupancy.
- **Human-only verification still open:** S1, S2, S17 and S25 are LinkedIn posts that need a login, and S14 (OpenKvK) returned HTTP 403 to automated fetch. Confirm the quoted lines and the KvK data before external release.

**What would change the recommendation:** see §1. Any partner contract, independent validation report, or production architecture disclosure would materially improve this assessment. Until then, the recommendation is to reuse the mature EDC layer, avoid the low-code dependency, and keep our own evidence-linked review layer as the differentiator.

---

## 9. Change log after T21 review (CEL-1758)

**Rev 3 (re-check pass):** vendor architecture/company facts moved to [CLAIMED] (S5, S12); Mendix component marked [INFERRED]; mixed labels split (S1/S2, S15/S14/S16, §5); §4.2 heading changed to "No exclusivity is shown"; human-only LinkedIn/OpenKvK checks recorded as a residual limitation.

Applied all requested fixes:
1. Erasmus MC claim: relabelled [CLAIMED] as a press report of Cori's statement; S8 and S9 both cited. Direct re-fetch confirmed S8 carries the Erasmus MC sentence (QA read it as silent).
2. Shared address: changed to "same street address"; added multi-tenant unknown; removed "co-located working relationship"; added name-match caveat.
3. €72,800 unspent: now states only ~€12.7K was spent in 2025.
4. 02 conflict: added §2 note on 02's "Demo" rating vs this appendix's "Pilot / early commercial", and on the 02 LinkedIn sources.
5. Label misuse: removed "[VERIFIED: absence]", mixed labels and [GK]; MxBlue role softened to "named as a builder" with the Mendix base [INFERRED].
6. Strategy refs: 08 §1 (options) and §2 (MVPs) cited separately; "consistent with", not "supports".
7. D15 owners: Q4 changed to Regulatory / T15 (QA can assist).
8. F1–F12: added S-numbers inline, register rows for previously uncited claims, quote snippets for LinkedIn posts, [CLAIMED] on vendor statements and self-reported counts, per-study pricing removed, lock-in stack corrected, neutral wording applied, jargon explained, and the D2 merge dependency noted.
