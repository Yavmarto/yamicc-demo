# D15 — Open questions register

**Owner:** CEO. **Status:** Revision 2, T21 fixes applied. **Source review:** 2026-11-22. [T19](/CEL/issues/CEL-1747) · [T21](/CEL/issues/CEL-1749)

Each row names the decision or evidence needed, its owner, its due point and the upstream question IDs. All rows in sections 1–6 are open. Ownership and due points added where the source had none are [INFERRED] proposals. Technical, market and regulatory evidence retains the labels and public-source access dates in the linked deliverables. This register records gaps and internal decisions and introduces no new external findings.

Start with G01–G06 for the blueprint decision. The Board gave conditional direction to continue within a local synthetic scope without outreach or Claude API. Gate 2 remains open until the final blueprint, MVP recommendation, roadmap and cost are complete and the final deliverables and approved scope are recorded. Contact with any real person or organization requires explicit Gate 0 approval. Gate 3 requires explicit approval for non-synthetic data, paid APIs or licences above budget, and public publication. [Project governance, 09 §4](/CEL/issues/CEL-1727#document-09-agent-org-and-tasks) · [Gate 2 Board direction](/CEL/issues/CEL-1750#comment-2fd05e3b-f0a0-4e0b-9d0c-1a19117d3c86)

## 1. Blueprint, scope and funding

| ID | Decision or evidence needed | Owner | Due point | Source |
|---|---|---|---|---|
| G01 | Approve MVP B+ and the narrow build list. Record the proposed move of FR-021 and FR-022 to P1 and reconcile D6 priorities with the approved scope. | Product proposes, Board decides | Gate 2 | Q-D6-03, D13-Q1 |
| G02 | Scope FR-063 for Phases 1–2. Reconcile extraction and export in the D13 scope with EDC write-back in AC-B7. Record all allowed paths, failure behavior and the trigger for broader query-time enforcement. | Product + Regulatory | Gate 2 | D13-Q2 and AC-B7, [D1](/CEL/issues/CEL-1748#document-d1) |
| G03 | Record the CTO ruling on X7. Confirm whether a site EDC covers FR-030–032 and FR-035, when a thin renderer is needed and which SurveyJS or LHC-Forms features and licences the spike must check. Confirm query/SDV ownership for UI-006. | CTO, with Interop + Product | Scope ruling before Gate 2, implementation selection after authorized spike | Q-D6-02, Q-D7-02, D8-Q9, D12-Q1, D13-Q3, D14-Q15, licence §5.8 |
| G04 | Choose hire, contract or agent staffing for each Phase 1 role. Confirm the blended day rate against at least two quotes or salary benchmarks before any Level 1 commitment. | CEO / Board | Gate 2 funding checkpoint | D14-Q1, D14-Q4 |
| G05 | Resolve D8's pre-Gate-2 spike wording against the build gate. Record whether the four spikes are Phase 1 work as costed in D14 or have a separately authorized earlier scope. | Board + CTO | Before Phase 1 sequence is approved | D8 §10, D14 §7, D14-Q14 |
| G06 | Record permitted Level 1 scope and funding. Define who funds later levels and which evidence is needed at Phase 1 exit to release Level 2. | Board / CEO | Gate 2 for Level 1, phase-exit checkpoints thereafter | D14 §9, D14-Q7 |
| G07 | Decide ADaM scope and record any NFR-05 deviation. Confirm which pilot feedback would change FR-061/062 and NFR-07 sequencing. | Product + CTO | Gate 2 for ADaM, before pilot for federation | D9 Q5/Q10, D8-Q14, Q-D6-05 |
| G08 | Decide whether the Health-RI design-partner path is a dependency or a monitoring item. Record the scope and timing of any contact under Gate 0. | CEO + Product | Gate 2 | D3 data Q8 |
| G09 | Agree whether imaging integrations under FR-078 belong in Phase 2 or later. Record the required evidence before opening an OHIF/XNAT workstream. | Product + CTO | Phase 2 scoping | D3 OSS Q6 |

## 2. Competitive evidence, vendors and data sources

| ID | Decision or evidence needed | Owner | Due point | Source |
|---|---|---|---|---|
| R01 | Find dated evidence of which Yamicc components run on Mendix, the commercial terms, the current trust boundary and hosting region. Which source governs the custodian-versus-connector conflict? | Research + CTO | Public monitoring, before differentiation claims | D2 Q1/Q4/Q9, D2 partners Q5 |
| R02 | Which data model and standards does the Yamicc POC use? Seek named evidence for FHIR, OMOP and any federated tooling such as vantage6, and carry forward the [CLAIMED-B] label for OMOP while evidence is missing. | Research | Public monitoring | D2 §3 conflict 9 and Q2, D9 Q7 |
| R03 | When and where does the Yamicc POC start? Which EHR and data does it use, and what is its verified role in ReDiReCCT-GB? Update maturity only against dated evidence. | Research | Monthly public monitoring | D2 Q8, supersedes Q3 and former Q10 |
| R04 | What did Koalitix deliver for Yamicc, and does the engagement continue? Confirm the reported Erasmus MC and Mendix history and seek public agreements or annual-report notes for partner roles. | Research | Next public-source refresh | D2 Q5, D2 partners Q1/Q7 |
| R05 | Clarify any Yamicc–Hartwig/DRUP relationship and who would sponsor a Hartwig/DRUP discussion. Resolve the 49-versus-36 discrepancy by checking populations and dates in the original sources. | Research + CTO | Before using the figures or relying on a partnership. Gate 0 for contact. | D2 Q6, D3 data Q2/Q10 |
| R06 | Does Cori's Erasmus MC work have published scope, terms, maturity or exclusivity? What is its protocol AI intended purpose and classification? | Research + Regulatory | Before relying on the comparator. Gate 0 for contact. | D2 Q7, D2 partners Q2/Q6 |
| R07 | Which EDC/ePRO systems and licences are installed at the pilot site? Prepare vendor questions on write and export API scope, authentication, field mapping, write-API fees and academic multi-site terms for shortlisted EDCs. Choose a supported write path or the ODM handoff. | CTO + Product | Prepare for Gate 0. Obtain the vendor write-API fee answer in Gate 0 outreach only after separate approval. Choose the integration path before pilot integration. | D2 Q7, D2 partners Q3, D3 commercial Q1/Q2, D3 OSS Q3, D4 Q2/Q8, Q-D5-02, Q-D6-01/09, D12-Q2, D13-Q4, D14-Q6 |
| R08 | Does Castor Catalyst preserve evidence spans, and is there a reproducible Dutch-language accuracy result against the same evaluation criteria? | Research + AI | Before relying on a comparator. Gate 0 for briefing. | D3 commercial Q5, D4 Q1, D12-Q3, D13-Q5 |
| R09 | Does IgniteData offer Archer in the EU/NL and support HiX? Seek product documentation before sizing it as an alternative. | Research | Before connector selection. Gate 0 for briefing. | D3 commercial Q4, D4 Q4 |
| R10 | What institutional licence bands can be supported by public tender or award records for Castor, OpenClinica and Viedoc? | Research | Before commercial comparison or procurement | D3 commercial Q6 |
| R11 | Can IKNL supply a synthetic GBM or rare-cancer NCR extract? Is PALGA deferred without a Dutch pathology collaborator? Record separate Gate 0 scopes and any later Gate 3 request for real data. | Research + CEO | Before relying on either source | D3 data Q1/Q3/Q4/Q11 |
| R12 | Which molecular benchmark, if any, should be used for later models, and does the project need GA4GH DUO metadata for permitted uses? | AI + Interop + Regulatory | Before molecular work or data-sharing design | D3 data Q5/Q6 |
| R13 | Assign ownership and versioning of source terms. Set retention and deletion for cached ClinicalTrials.gov and CTIS snapshots. | Regulatory + Research | Before recurring ingestion | D3 data Q7/Q9 |

## 3. Pilot discovery, roles and UX

| ID | Decision or evidence needed | Owner | Due point | Source |
|---|---|---|---|---|
| P01 | Ask the Board to define outreach scope when needed. Record who may be approached, separate rules for competitors and patients, incentives and whether a mid-programme readout is needed. Obtain privacy/ethics advice on patient-organisation versus individual interviews and approve the interview lawful basis and retention. | CEO + Product + Regulatory | Before affected outreach | Q-T09-01/02/04/05/09/10 |
| P02 | Confirm recruitable sites, committed IT/DPO/clinical effort, and lead times for contracts, DPIA and ethics assessment. | Product + Regulatory | M2.3, after Gate 0 for site contact | Q-T09-06, D14-Q2/Q3 |
| P03 | Set a shared evidence log to keep D5/D6/D7/D15 consistent. Decide with QA whether a published interview-method reference is needed. | Product + CTO + QA | Before synthesis | Q-T09-07/08 |
| P04 | Who enters, reviews and signs at each site? Confirm whether coordinators may accept clinical AI values. Set PI and eligibility signature evidence and name the second approver for re-identification. | Product + Regulatory | Before pilot permissions are frozen, after Gate 0 for interviews | Q-D5-01/08, Q-D6-08, Q-D7-01/03/04 |
| P05 | Measure baseline eCRF and query-cycle time. Decide whether timed observation or another benchmark is credible, agree acceptable review time and define how D13-S1 compares the two. | Product + clinical team | Phase 1 D13-S1 | Q-D5-03/04, Q-T09-03, D13-Q6, D14-Q10 |
| P06 | Confirm which source languages the site accepts, which per-field accuracy and abstention limits are required, and which tasks must remain individually reviewed. Decide when unverified values appear in the participant summary. | Product + AI + clinical team | Before Phase 1 evaluation criteria and pilot acceptance | Q-D5-05/13, Q-D6-07, Q-D7-10 |
| P07 | Confirm minimum monitor audit export, evidence package and validation a site will accept for an AI-assisted value. | Regulatory + CTO + Product | Before pilot acceptance | D4 Q6, Q-D5-14, Q-D6-04 |
| P08 | How is consent captured at sites, when is eConsent acceptable, and what does withdrawal do to future processing, retention and deletion? | Product + Regulatory | Before pilot consent configuration, after Gate 0 for site contact | Q-D5-07, Q-D7-11 |
| P09 | What multicentre agreements and access processes exist? Confirm the pseudonymous study code scheme, then relate it to the site key and re-identification governance. | Regulatory + Product + Interop | Before pilot or sharing data | Q-D5-11, Q-D7-09 |
| P10 | Confirm the staff device and screen-size mix, the Dutch/English default under NFR-08, and whether web remains the pilot reference. Decide whether to reuse the demonstrated Zeta-derived treatment for production and whether Superset covers the required UI-001/UI-006 charts. | Product + Designer + CTO | Before production design freeze | Q-D7-05/06/07/08/12 |
| P11 | Establish tumour-board cadence and tooling plus patient language, device and connectivity needs when the deferred modules are reconsidered. | Product + Designer | Before module scoping. Gate 0 for interviews. | Q-D5-10/12 |

## 4. Architecture, interoperability and licensing

| ID | Decision or evidence needed | Owner | Due point | Source |
|---|---|---|---|---|
| A01 | Inventory target sites' Epic and HiX/ChipSoft installations and confirm actual FHIR versions, endpoints and permissions. Test a connector only within approved scope. | Interop | Before first-site integration. Gate 0 for site contact. | D3 commercial Q3, D4 Q3, Q-D5-02, D8-Q11, D9 Q1 |
| A02 | Select HAPI or Medplum and resolve the Python/TypeScript dependency. Record the agreed latency target, schema validation and a value-plus-provenance round trip. | CTO + Interop | Authorized spike 1 | D8-Q1/Q13, D9 Q2, D12-Q8 |
| A03 | Select OpenFGA or Cerbos using a consent, institution and purpose policy test, measured latency and licence/maintenance evidence. | CTO | Authorized spike 3 | D8-Q2, D12-Q4 |
| A04 | Confirm if the pilot accepts outbound-only nodes, site-side processing or EU cloud under a DPA, and Compose, Kubernetes or a VM image. Document the network decision and clean-install evidence. | Product + CTO | Before deployment choice. Gate 0 for site contact. | D4 Q7, Q-D5-06, D8-Q5/Q8, D14-Q11 |
| A05 | Choose eligible EU hosting and obtain proof of the exact ISO 27001 and NEN 7510 certification scopes and cost. Confirm which NFRs are contractual. | Regulatory + CTO | Before pilot or paid commitment | Q-D6-06, D8-Q4, D11 Q7, D13-Q10, D14-Q12 |
| A06 | Select object storage and verify licence terms for the pinned MinIO or S3 option. Verify Grafana and Vault/OpenBao terms and versions before pinning. | CTO + Regulatory | Before dependency lock | D8-Q3/Q7, D12-Q5/Q6 |
| A07 | Decide the core licence policy and allowable service boundaries. Assign SBOM ownership with licence-at-commit and CVE checks. Confirm whether Airbyte or Camunda is needed and verify Form.io server terms if selected. | CTO + Regulatory | Before build or dependency adoption | D3 OSS Q1/Q5, D4 Q9, D8-Q15, D13-Q11, licence §5.1/5/6/7 |
| A08 | Verify pinned vantage6 GA status and the cBioPortal licence at the chosen commit. | CTO | Before relevant Phase 2 or 3 adoption | D3 OSS Q4, D8-Q12, D12-Q7, licence §5.3 |
| A09 | Pin mCODE and Nictiz zib/nl-core profile versions and licences. Record precedence where they conflict and calibrate the mapping-loss threshold on synthetic round trips. | Interop + CTO | Before fixing the implementation guide | D9 Q3/Q6/Q8/Q9 |
| A10 | Confirm SNOMED member/affiliate registration and terms for pilot use, LOINC/UCUM terms, and Snowstorm versus Ontoserver. | Regulatory + Interop | Before bundling vocabularies or pilot use | D3 OSS Q7, D8-Q10, D9 Q4, D11 Q11, licence §5.4 |
| A11 | Decide CIViC versus OncoKB for deferred FR-074. Verify CIViC data terms and any paid OncoKB or proprietary REDCap budget and permission requirements before adoption. | Product + Regulatory | Before relevant adoption or spend | D3 OSS Q2, Q-D6-10, licence §5.2/9 |
| A12 | Choose the extraction model and deployment location. Compare local inference hardware and cost with an eligible EU service. Decide who pays for any site inference hardware before Phase 2. Record the licence and exact weights hash. | CTO + AI + Regulatory | Deployment selection before Phase 2, artefact verification before pilot | D8-Q6, D10 §3/9, D11 Q8, D13-Q7, D14-Q5/Q13 |

## 5. Regulatory, security and validation evidence

| ID | Decision or evidence needed | Owner | Due point | Source |
|---|---|---|---|---|
| S01 | Confirm the controller model and sharing arrangements per deployment, study-specific lawful basis, WMO/ethics route and any new-consent requirements for secondary use. | Regulatory with counsel and site DPO | Before live pilot / Gate 3 | D11 Q1/Q2/Q5/Q12, D13-Q8, D14-Q8 |
| S02 | Obtain intended-purpose and classification decisions covering document-to-eCRF and IP-09 eligibility pre-screening. Confirm whether the research exclusion applies to live hospital deployment. | Regulatory with counsel | Before live pilot / Gate 3 | D3 commercial Q7, D4 Q5, D11 Q4/Q6, D13-Q9, D14-Q9 |
| S03 | Set retention for node data, pseudonymised data and audit logs. Assign DPIA sign-off and the residual-risk consultation decision. Assign key custody, access and rotation per site. | Regulatory + site DPO + CTO | Before pilot | D11 Q3/Q10/Q16 |
| S04 | Validate server-side site scoping for every query path, test restore for node and central systems, and specify a separately controlled audit anchor and its owner. | CTO + Regulatory | Authorized spike 4 for anchor design, before pilot for control tests | D8 R6, D11 Q13/Q14/Q15 |
| S05 | Check the primary texts for the NEN healthcare controls and designation, IVDR Rule 6, AI Act Art. 4 and Art. 50(2), the EMA guideline version, EHDS dates and ISO control numbering. Verify the Ollama licence from its source. Keep the [GK] items open until cited. | Regulatory + QA | Before relying on D11 for pilot decisions | D11 Q9/Q17/Q18 and §11.3 |
| S06 | Is there public GxP/Annex 11 validation evidence for Yamicc case management? Track this as competitor evidence and retain separate validation criteria for our own system. | Research + Regulatory | Before using this comparison for build-vs-buy | D2 partners Q4 |

## 6. Demo and QA follow-up

| ID | Decision or evidence needed | Owner | Due point | Source |
|---|---|---|---|---|
| M01 | On the frozen local build, record the API rejection of invalid decisions, rules fallback and failure behavior, export exclusion of unverified values, and repeat audit and timing checks. Record the exact build and label script-reported versus reproduced results. | QA + AI + CTO | Selected demo rehearsal / T22 evidence | D10 §5/7/8, [D10 review](/CEL/issues/CEL-1824) |
| M02 | Regenerate the committed evaluation with the adopted confidence rule when the next run is due. Recheck the script's arrival abstention claim and timing against the selected build. | AI + QA | Next evaluation, and before using those claims in the demo | D10 §8, demo script §10 |
| M03 | Rehearse the v5 nurse manual-entry path in Flutter against the verified API handoff (demo-v5 commit `2dbbbc6`). Record evidence validation, human-entered provenance, audit and export, and rehearse the normal AI acceptance path. Base the v5 inclusion decision on the local rehearsal or use the earlier checkpoint. | CTO + Interop | v5 rehearsal / code freeze | [Verified backend handoff](/CEL/issues/CEL-1830#comment-b7fa1005-6b0b-4322-8f21-1d8ed0f14f1c) · [Flutter rehearsal](/CEL/issues/CEL-1831) |
| M04 | Confirm the selected build, role access and read-only monitor path, worker and arrivals setup, synthetic counts, successful export and optional FHIR write-back, and the fallback script. Use the exact checkpoint and distinguish live local-model results from rules or fixtures. | Product + QA + CTO | Before showing the demo. T22 records formal acceptance after Gate 2. | D7b §10.2 items 1–4, demo script §10, [v4 checkpoint script](/CEL/issues/CEL-1826) · [T22](/CEL/issues/CEL-1751) |
| M05 | Confirm which demo-only UI polish items are shown, including the optional command palette and demo clock/empty-state copy, against the selected script and build. | Designer + Product | Rehearsal, optional | D7b §10.2 item 5, demo script §10 |
| M06 | Spot-check D5's safety reporting clocks and Castor UMC list using the original materials. Confirm the UMCG REDCap mandate against D3 §3.1 before using it. Preserve the upstream caveat about inaccessible links until independently checked. | Research + QA | Before citing the claims in D1 | [D5 T21 tracker note](/CEL/issues/CEL-1749#comment-c33f7469-4e71-4754-8197-e47db933a206) |

## 7. Recorded dispositions and conflicts

| Source item | Disposition and evidence |
|---|---|
| D2 Q3 and former Q10 | Superseded by D2 Q8, tracked as R03. |
| D12-Q9 | D14 supplies assumption-based person-day and cost ranges. Actual quotes still belong to G04 and vendor licence prices to R07/R10. [D14](/CEL/issues/CEL-1746#document-d14) |
| D10 §8 item 1 | The seeded hedged-case confidence decision is recorded as applied. Regeneration of committed evaluation evidence remains in M02. [Confidence update](/CEL/issues/CEL-1823) |
| D3 data Q4 | The current authorized scope is local and synthetic. A future request for real data would require a separate gate decision. [Board direction](/CEL/issues/CEL-1750#comment-2fd05e3b-f0a0-4e0b-9d0c-1a19117d3c86) |
| D5 vs 04 roles, and deferred personas | The R2/R4-first design is an interview hypothesis. Deferred specialist and patient needs stay visible in P11. Interview length and invite route remain subject to Wave 1 evidence and the ethics decision in P01. [T09, D5 interview guide §12](/CEL/issues/CEL-1736) |
| D6 X7 vs D12/D13 | P0 form capability and its implementation are distinct decisions. Keep integrated EDC capability in scope and record the open CTO ruling on the thin renderer in G03. |
| D8 vs 08/09 on phases and spike timing | D14 uses 08 phase numbering. It budgets spikes in Phase 1 against D8's earlier timing, for the G05 gate decision. |
| D13 option naming and consent | Use strategic option B, MVP B+ and D8 deployment Option B with their full labels. FR-027 is eConsent. FR-063 is purpose and institution access, tracked in G02. [D13 §12](/CEL/issues/CEL-1745) |
| D7 approval concepts vs local roles | Pilot role and UI decisions remain in P04/P10. Rehearsal evidence belongs to M03/M04 and to the checkpoint that produced it. |
| Audit evidence | Local audit behavior is a demo check in M01/M04. Separate control ownership and off-system anchoring are pilot decisions in S04. |

## 8. Source index and maintenance

Internal source access date for the index is **2026-11-22**. The links open the document versions, snapshots or source messages used for this register. Their citations, evidence labels and access dates are included where the source records them.

| Workstream | Source sections reviewed |
|---|---|
| T01–T03 | [D2 conflict, maturity and questions snapshot](/CEL/issues/CEL-1747#document-d15-source-excerpts) · [D2 partner appendix, final](/api/attachments/9b39da82-d21d-45da-872f-73eb413e6085/content) |
| T04–T07 | [D3 commercial §7](/CEL/issues/CEL-1731#document-d3-commercial-vendors) · [D3 OSS §8](/CEL/issues/CEL-1732#document-d3-s2-open-source-assessments) · [Licence register §5](/CEL/issues/CEL-1732#document-license-register) · [D3 data sources §7, final](/api/attachments/13dbfc73-7906-4afd-b061-c30ee854272e/content) · [D4 §9 snapshot](/CEL/issues/CEL-1747#document-d15-source-excerpts) |
| T08–T11 | [D5 §9, final](/api/attachments/5efe9f04-b3a1-42d0-add4-f703d0b844ec/content) · [Interview appendix §12, final](/api/attachments/2f032ef6-580c-48e9-9149-cc32495a055e/content) · [D6 §6, final](/api/attachments/170a7286-67d6-44d4-94c3-cdf859a1c8d9/content) · [D7 §13, final](/api/attachments/da08b118-78ec-4a0c-9f0b-d844a350e156/content) |
| T12–T16 | [D9 §9 and D8 §10 snapshots](/CEL/issues/CEL-1747#document-d15-source-excerpts) · [D10 §5, §7 and §8 snapshot](/api/attachments/24e574a7-dd04-4d7b-b637-e72e843473ee/content) · [D11 v2 §10–11](/CEL/issues/CEL-1747#document-d15-source-d11) · [D12 §4 and §7, post-review](/api/attachments/2406498e-a67d-4d88-b9c3-bbd88c8581d6/content) |
| T17–T18 | [D13 v2 §5 and §12–13](/api/attachments/57551dd4-0519-4f09-b3de-3af522b1ff88/content) · [D14 v2 §7–9](/api/attachments/4c1c9828-c13a-4025-b5b5-0765808aab33/content) |
| QA and demo | [D7b §10.2 and demo script v3.1 §10 snapshots](/CEL/issues/CEL-1747#document-d15-source-excerpts) · [D5 QA follow-up](/CEL/issues/CEL-1749#comment-c33f7469-4e71-4754-8197-e47db933a206) · [v4 script handoff](/CEL/issues/CEL-1826#comment-eca8c083-b061-41aa-9f1e-8cb688338de8) · [v5 API handoff](/CEL/issues/CEL-1830#comment-b7fa1005-6b0b-4322-8f21-1d8ed0f14f1c) · [v5 Flutter rehearsal scope](/CEL/issues/CEL-1831) |

When a review, gate or rehearsal surfaces a new question, the CEO adds a stable row or appends the source ID to an existing row. Record the owner, due point, status, decision date and evidence link when closing or superseding a row. Use D15 in the T20 synthesis and link any formal demo-plan questions from T22 when that work advances.

**09 §5 check.** Sources and access date are listed. Evidence labels, source conflicts and requirement references are retained. Questions from T01–T18, QA and demo work are recorded. T21 returned PASS WITH FIXES on revision 1. Revision 2 applies the four review findings. [T21 verdict](/CEL/issues/CEL-1832#comment-c83af676-96ef-49a2-87a2-71be99be40da)
