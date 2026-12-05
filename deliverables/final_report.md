# D1 — Executive summary and strategic recommendation

**Celestial Growth · 22 November 2026 · Revision 2 · QA corrections applied**

## Executive summary

[INFERRED] Build **MVP B+**, a site-local, AI-assisted data capture module for one synthetic glioblastoma study. A research nurse reads the original Dutch or English report alongside proposed fields, checks the highlighted evidence, and accepts, corrects, rejects or defers each value. The hospital’s existing electronic data capture system (EDC) remains the study system of record. Send verified values through one supported adapter, with an auditable CDISC ODM file handoff where direct write-back is unavailable. Keep the study definitions, connectors and review rules modular so the same workflow can serve other specialties. This fits Celestial Growth’s edge computing and ML tools mission by testing inference and evidence handling within the site boundary. [Recommended MVP](/CEL/issues/CEL-1745) · [Reference architecture](/CEL/issues/CEL-1740)

[INFERRED] Fund the work in stages. The first investment should prove two things on synthetic data: that a reviewer can check the extracted fields efficiently and that the approved values can reach the site’s EDC with provenance. Use the results to decide whether to fund the research MVP. The Board’s Gate 2 direction is conditional on completion of the blueprint, MVP recommendation, roadmap and cost. The scope is local and synthetic. Outreach requires separate Gate 0 approval. Non-synthetic data, spend above budget on paid APIs or licences, and public publication each require explicit Gate 3 approval. Claude API use is outside the current scope. [Board decision record](/CEL/issues/CEL-1750#comment-2fd05e3b-f0a0-4e0b-9d0c-1a19117d3c86) · [Project governance](/CEL/issues/CEL-1727)

## Strategic answer

### Why this is the first product

[INFERRED] Orchestration led the D13 strategic options at 34/50 under equal weights, ahead of standalone AI capture at 31/50. The lead narrows to one point when user value and defensibility receive double weight. B+ combines the strongest operating model with the most valuable workflow to test. A trial operations cockpit would leave data entry untouched. A multicentre data platform would put governance and connectors on the critical path before proving value to site staff. The broad execution-and-matching option adds a separate medical-device classification question. Replacing entire trial systems would add migration and validation work. These scores reflect product judgement and should be tested through the workflow and demand checks below. [MVP comparison, D13 §§3–6](/CEL/issues/CEL-1745) · [Build-vs-buy, D12](/CEL/issues/CEL-1743)

### Where the product could differentiate

Public pages below were accessed 2026-11-22 unless otherwise dated. Vendor material establishes what the supplier describes. The product positioning column is a hypothesis.

| Comparator | Public evidence | Proposed positioning [INFERRED] |
|---|---|---|
| Castor | [VERIFIED] Castor describes Catalyst as AI extraction followed by human review. [Castor Catalyst](https://www.castoredc.com/catalyst-ai-clinical-data-extraction/) | Closest comparator. Test Dutch per-field quality, reviewer time, source-span fidelity and portability across EDCs. Seek a licensed site write path only after Gate 0. |
| OpenClinica | [VERIFIED] OpenClinica markets EHR-to-EDC integration. [OpenClinica Unite](https://www.openclinica.com/ehr-to-edc-integration/) | Compare site activation and document-to-field review alongside structured import. Integrate where OpenClinica is the incumbent. |
| REDCap | [VERIFIED] REDCap supports research databases, forms and surveys. [REDCap software](https://projectredcap.org/software/) | Keep REDCap as capture and study record where deployed. Add a site-local evidence review and transfer workflow through a permitted integration. |
| OHDSI | [VERIFIED] OHDSI publishes OMOP CDM for standardized observational data. [OMOP CDM documentation](https://ohdsi.github.io/CommonDataModel/) | Focus on prospective study capture and human verification. Derive OMOP views for later cohort analysis and reuse OHDSI tools there. |
| Yamicc | [VERIFIED] Yamicc reports a platform demonstration and names ReDiReCCT-GB as an example trial. [CLAIMED] D2’s S14 is a partner account accessible through a search index, with no stable record. It supplies the component-level evidence for case management, protocol-authoring AI, eCRF integration and a Datahub mock EHR. If S14 is excluded, all four component ratings fall to Announced. Yamicc’s own announcement separately supports the platform-level demo. Production use, live EHR connectivity and current hosting remain unconfirmed in the reviewed evidence. [Yamicc demo announcement](https://yamicc.org/kicking-off-2026-from-vision-to-impact/) · [Yamicc trial description](https://yamicc.org/what-we-do/) · [D2 maturity analysis and S14 caveat, accessed 2026-11-21](/CEL/issues/CEL-1729) | Compete on reproducible review evidence, site-local deployability and versioned interfaces. The distinction has to be demonstrated through an actual authorized site integration. |

[CONFLICT] The source pack ties Yamicc to Mendix through partner evidence. Its hosting and custody model remain unsettled. D2 §4 is the maturity baseline and supersedes the provisional 02 snapshot. Claims about OMOP, deployment and participation in the anchor trial stay open in D15 R01–R03. [D2 baseline](/CEL/issues/CEL-1729) · [Open questions](/CEL/issues/CEL-1747#document-d15)

### First demo and the minimum credible pilot

**First demo [INFERRED].** Open a pseudonymous participant record for the synthetic glioblastoma study. Load a synthetic pathology report and a FHIR fixture. Show a source-backed proposal and a field with insufficient evidence. Have a study nurse confirm or correct the first field, handle the second through abstention or documented manual entry, and send only verified values to the sandbox or ODM file. Switch to a read-only monitor view and trace the final field back to the source, model version and reviewer. Rehearse the export, audit verification and recorded fallback. Use the demo script and the verified checkpoint for what appears on screen. The v5 backend handoff is recorded, with the Flutter manual-entry rehearsal tracked separately in D15 M03–M04. [V4 demo script excerpt](/api/attachments/9b2fb8aa-3521-4a3e-b9e3-65e70be1ce20/content) · [Checkpoint and rehearsal record](/CEL/issues/CEL-1826) · [Rehearsal](/CEL/issues/CEL-1831)

**Evidence from the local demo [VERIFIED, internal].** D10 reports macro-F1 of 1.000 for both rules and local-model runs on 13 synthetic documents with gold labels produced by the same generator. This is a pipeline consistency result. Independent Dutch-language evaluation, reviewer time and site-level performance remain open. D15 M01–M04 track the pending checks and rehearsal evidence for the selected build. [AI evaluation, D10 §§6–8](/CEL/issues/CEL-1741) · [Open questions](/CEL/issues/CEL-1747#document-d15)

**Minimum credible hospital pilot [INFERRED].** One authorized Dutch hospital, one study, one source feed, one EDC or tested ODM import, and named research, monitoring, IT and privacy owners. Use a bounded, monitored evaluation with a manual fallback and approved reconciliation procedure. Before real data enters the node, obtain Gate 3 and site approvals, sign the site agreement, complete the study-specific DPIA and legal basis, settle controller responsibilities and retention, and review the ethics route and intended purpose. Verify role and site isolation, audit recovery and installation, operational and performance qualification. Compare total time per CRF against a manual baseline, including correction and reconciliation. Require verified-only transfer, traceable values, and measured efficiency gain with zero critical findings before expanding. Set the Dutch field-quality and reviewer-time criteria before starting the pilot. [Regulatory and validation, D11 §§3–7](/CEL/issues/CEL-1742) · [MVP acceptance, D13 §9](/CEL/issues/CEL-1745) · [Pilot plan, D14 §3](/CEL/issues/CEL-1746#document-d14)

### Biggest risks and cheap demand tests

| Risk | Evidence or mitigation |
|---|---|
| Hospital source access and EDC write-back | [UNVERIFIED] Actual Epic NL or HiX connectivity and write entitlements depend on the installation and contract. Prove the sandbox path, idempotent retries and a round trip with provenance. Test ODM import and reconciliation as the fallback. [D8](/CEL/issues/CEL-1740) · [D9](/CEL/issues/CEL-1739) · [D15 R07, A01](/CEL/issues/CEL-1747#document-d15) |
| Wrong values and expensive review | [INFERRED] Same-generator tests can miss Dutch wording, negation and absent evidence. Use an independently labelled synthetic holdout with per-field results, abstention checks and timed manual/review runs. Keep verification mandatory and pin model and mapping versions. [D10](/CEL/issues/CEL-1741) · [D15 P05–P06, A12](/CEL/issues/CEL-1747#document-d15) |
| Data governance, classification and validation | [INFERRED] D11 provisionally treats the narrowly defined research transcription workflow as outside medical-device scope. A live deployment requires review of intended purpose, privacy, AI Act applicability and validation with site and counsel. Keep eligibility decisions, diagnosis and treatment recommendations out of scope. [European Commission software qualification guidance](https://health.ec.europa.eu/latest-updates/update-mdcg-2019-11-rev1-qualification-and-classification-software-regulation-eu-2017745-and-2025-06-17_en) · [D11](/CEL/issues/CEL-1742) · [D15 S01–S05](/CEL/issues/CEL-1747#document-d15) |

[INFERRED] Before outreach, use a public protocol and timed internal synthetic walkthroughs to identify repeated fields, friction and measurable hypotheses. After separate Gate 0 approval, show the same workflow to research nurses, data managers, monitors and hospital IT or privacy staff. Ask where re-entry costs time, who can sign off, how the EDC accepts data, and whether the site would name an owner and commit staff time to a bounded evaluation. Seek a viable transfer path, evidence of time saved at acceptable quality, and a named site sponsor before increasing investment. [Users and workflows](/CEL/issues/CEL-1735) · [Interview guide](/CEL/issues/CEL-1736) · [D15 P01–P07, R07–R08](/CEL/issues/CEL-1747#document-d15)

## Blueprint evidence and completion checks

Internal sources were consulted 2026-11-22. D2–D4 public-source analysis carries its original access dates and evidence limits. D1 uses the source pack and QA-tracked deliverables below. The 04 requirements catalogue governs IDs and D15 owns unresolved questions.

| Deliverable | Evidence used in D1 |
|---|---|
| D2–D4 | [Yamicc baseline](/CEL/issues/CEL-1729), [commercial landscape](/CEL/issues/CEL-1731) and [open-source landscape](/CEL/issues/CEL-1732), and [capability gap](/CEL/issues/CEL-1734) |
| D5–D7 | [Roles and workflows](/CEL/issues/CEL-1735), [requirements](/CEL/issues/CEL-1737), and [UX and permissions](/CEL/issues/CEL-1738) |
| D8–D11 | [Reference architecture](/CEL/issues/CEL-1740), [data and standards](/CEL/issues/CEL-1739), [AI evaluation](/CEL/issues/CEL-1741), and [regulatory and security](/CEL/issues/CEL-1742) |
| D12–D15 | [Build-vs-buy](/CEL/issues/CEL-1743), [recommended MVP](/CEL/issues/CEL-1745), [roadmap and costs](/CEL/issues/CEL-1746#document-d14), and [open questions](/CEL/issues/CEL-1747#document-d15) |

The ten decisions below cite the corresponding D15 entries. Revision 2 applies the four required changes from the T21 verdict on revision 1. [Project source pack](/CEL/issues/CEL-1727) · [T21 tracker](/CEL/issues/CEL-1749) · [QA verdict](/CEL/issues/CEL-1833#comment-9e3f61de-012a-4161-a178-d07e89d8915a)

Evidence labels follow the source pack. **[VERIFIED]** means a public source supports the stated fact, such as a vendor’s description of its own offering. **[VERIFIED, internal]** identifies a result reported in the project’s synthetic test record. **[CLAIMED]** here identifies the component account that D2 could access only through the search index. **[UNVERIFIED]** flags an implementation detail that requires confirmation. **[INFERRED]** marks a recommendation, hypothesis or estimate. **[CONFLICT]** flags a disagreement or unresolved scope issue. [Evidence conventions](/CEL/issues/CEL-1727#document-00-readme-index) · [D2 maturity baseline](/CEL/issues/CEL-1729)

## 1. Product strategy

[INFERRED] Start with Dutch rare-cancer studies and the document-to-eCRF review loop. Sell the gain in coordinator time and traceability through the site’s installed EDC. Build defensibility through independent Dutch evaluation data, reliable connectors, portable mapping versions and validated review controls. Test deployment portability and total site cost before making those competitive claims. Extend to other specialties through study-specific field definitions and mappings. [D4 §4](/CEL/issues/CEL-1734) · [D13 §§4–6](/CEL/issues/CEL-1745)

## 2. Prioritized MVP specification

[INFERRED] The sequence below orders delivery within B+. The P0/P1 changes still require the decisions in section 8.

| Sequence | Deliverable and acceptance |
|---|---|
| 1 · Prove the review loop | Pseudonymous participant and versioned study form, authorized source ingest, exact spans, uncertainty and abstention, human verdict, manual fallback. FR-020, FR-037, FR-040–043, FR-050–054. Require zero span errors on the labelled demo set and synthetic macro-F1 ≥0.95 per provider. |
| 2 · Prove delivery and control | Role access, study-task queue, audit and model traceability, one idempotent EDC adapter or ODM handoff, verified-only export, schema-valid ODM and SDTM, and enforcement of site/purpose access. FR-001–003, FR-006, FR-010, FR-030–032, FR-035–038, FR-045–047, FR-058–059, FR-063. Require provenance for every transferred value, safe retry and tested rejection of unverified values. |
| 3 · Prove readiness | Demonstrate fallback when the local model is unavailable, repeat audit and timing checks and verify quality by site on representative synthetic fixtures. Complete D13 AC-B1–B9 for Phase 2. Run AC-B10 in the separately approved pilot. |

[CONFLICT] D6 still lists screening and enrolment (FR-021) and the full participant timeline (FR-022) at P0. D13 proposes P1. D13 §5.2 names extraction and export for the proposed FR-063 boundary, while AC-B7 also names write-back. Include write-back when Product and Regulatory enumerate and test all egress paths. Record the scope ruling in D15 G02. The X7 ruling on whether a thin renderer is needed remains with the CTO. [Requirements baseline](/CEL/issues/CEL-1737) · [D13 §§5.2, 6, 9](/CEL/issues/CEL-1745) · [D15 G01–G03](/CEL/issues/CEL-1747#document-d15)

## 3. Tech stack

[INFERRED] Use React and TypeScript for the target web UI, a Python/FastAPI modular monolith, PostgreSQL for application state and the audit/outbox, Keycloak for identity, Temporal for workflow, Superset for thin dashboards, and OpenTelemetry for telemetry. Package one node with Docker Compose. Pick HAPI FHIR or Medplum through the spike. Pin the storage, policy engine, model and licence choices after testing. Keep identifiable source documents and extraction in the site boundary. Retain FHIR R4 as the canonical operational data representation and ODM-compatible versioned form definitions as the study-definition authority. Derive OMOP for analytics and CDISC exports for study exchange and reporting. The current Flutter demo supplies review-loop evidence. The reference architecture requires its own PoC. [D8 §§7–10](/CEL/issues/CEL-1740) · [D9 §§1–6](/CEL/issues/CEL-1739) · [D10 §3](/CEL/issues/CEL-1741)

## 4. Component reuse plan

- **Build** the source-linked review UI, extraction and abstention logic, study-specific validation and purpose rules, provenance, audit verification, and the adapter and mapping logic between the node and EDC. [D12 §§1, 3](/CEL/issues/CEL-1743)
- **Reuse** identity, workflow, FHIR services, dashboards and telemetry. Reuse the demo’s API, evidence checks and audit patterns where they fit the target architecture. Verify licences before pinning components. [D8 §§7–10](/CEL/issues/CEL-1740) · [D12 §§1, 3](/CEL/issues/CEL-1743)
- **Integrate** one installed EDC and its forms, plus the authorized hospital source interface. Start with supported FHIR, CSV or HL7v2 according to the site. Use ODM for the documented file handoff. [D9 §3](/CEL/issues/CEL-1739) · [D13 §6](/CEL/issues/CEL-1745)
- **Avoid building** a generic EDC, form builder, trial management suite, protocol authoring system, identity provider, terminology server or bespoke cohort tool. Defer federated analytics, tumour boards, genomics and imaging viewers, eConsent and patient portal, and all eligibility ranking, diagnosis and treatment recommendations. Revisit each only with a clear use case and its required approvals. [D12 §§4–6](/CEL/issues/CEL-1743) · [D13 §6.2](/CEL/issues/CEL-1745)

## 5. UI screen inventory

[INFERRED] The first demo covers the shortest route through these screens. Phase 2 adds administrative and monitoring depth. Canonical UI IDs are from 05 and D7, with scope narrowed through D13.

| Screen | B+ scope and implementation |
|---|---|
| Sign-in and UI-001 Study dashboard | Keycloak sign-in with role and site context. Thin dashboard for open reviews and study status. |
| UI-002 Participant workspace | Pseudonymous participant, source evidence and form status. Full chronological timeline is subject to the FR-022 deferral decision. |
| UI-004 Data capture | Existing EDC form and manual-entry path. CTO resolves whether a thin renderer is needed. |
| UI-005 AI extraction review | Core custom screen and work queue. Source highlight, proposed value, confidence, abstention and explicit human verdict. |
| UI-006 Data quality and audit view | Thin validation and discrepancy status plus read-only audit and provenance for monitors. Keep formal EDC queries in the site EDC where available. |
| UI-007 Integration monitor and UI-008 Mapping | Status, failures, retries and versioned mapping evidence for the one connector. Use controlled configuration for the first flow. Defer the broader mapping workbench. |
| UI-012 Administration and UI-013 Consent Management | Use Keycloak for roles and site and study setup. The proposed B+ scope for UI-013 shows authorized purpose and its audit history under FR-063. Defer the full eConsent workflow under FR-027. |
| Export | Show approved records, destination or file, and reconciliation status within study operations. Keep ODM/SDTM transfer and audit trace accessible to authorized users. |

[D7 route map, permissions and reuse](/CEL/issues/CEL-1738) · [D13 MVP scope](/CEL/issues/CEL-1745)

## 6. Phased roadmap

[INFERRED] Months run from Gate 2. This report uses the roadmap numbering in 08 and D14. D8 groups Phases 1–3 into its single-site architecture stage.

| Phase | Milestone and exit |
|---|---|
| 0 · Discovery and decision | Complete the reviewed blueprint, record scope and Gate 2 decisions, and settle which spikes are permitted. |
| 1 · Technical PoC, months 0–3/4 | At month 3 aim for one synthetic run end to end, an independent Dutch synthetic evaluation, and sandbox EDC or ODM evidence. Confirm the manual-time baseline and document stack spike results. |
| 2 · Research MVP, months 3/4–7/10 | At month 6 aim for a nearly feature-complete synthetic MVP and draft validation and DPIA materials. Exit on AC-B1–B9, pilot-site readiness and the Gate 3 package. |
| 3 · Controlled pilot, months 7/10–13/18 | At month 12 an approved single-site pilot may be running. Otherwise expect an accepted synthetic MVP awaiting site agreements or Gate 3. Exit on measured efficiency gains and zero critical findings. |
| 4 · Multicentre production, months 13/18–25/36 | Validate the release, QMS and operations across at least three sites. Add connectors, derived OMOP and data-quality tooling as justified. |
| 5 · Advanced modules | Revisit federation and specialty workflows with module-specific evidence, intended purpose and approvals. |

[D14 roadmap and assumptions](/CEL/issues/CEL-1746#document-d14)

## 7. Rough cost estimate

[INFERRED] Labour planning ranges assume a Netherlands/EU team, 18 productive days per FTE-month, €700–1,000 per person-day fully loaded, local execution for Level 1, and one study, EDC and site through the pilot. These are planning figures. D14 separately estimates hosting, legal review and external security testing where applicable. GPU, API and vendor costs need quotes before commitments.

| Level | Planned FTE | Incremental labour | Cumulative labour |
|---|---:|---:|---:|
| 1 · Synthetic prototype | 3.6–5.5 | €0.1M–€0.4M | €0.1M–€0.4M |
| 2 · Research MVP | 5.5–7.8 | €0.3M–€0.7M | €0.4M–€1.1M |
| 3 · Controlled hospital pilot | 4.3–7.5 | €0.3M–€1.0M | €0.7M–€2.0M |
| 4 · Production multicentre | 6.8–11.3 | €0.9M–€2.6M | €1.6M–€4.6M |

[INFERRED] Recommend Level 1 funding only at the initial checkpoint, with the D14 planning contingency of 20% on labour. Levels 3–4 carry 30% labour contingency in D14. Confirm staffed roles, rate assumptions and cost of the approved tools before committing. [D14 §§2, 4–5](/CEL/issues/CEL-1746#document-d14)

## 8. Ten decisions before development

[INFERRED] Proposed decisions for the Board and responsible leads. For open technical choices, the decision before development is how to test and close the choice. D15 holds the owners, evidence and deadlines.

1. **Approve the product boundary.** Board and Product choose B+ for one synthetic study, single EDC and audit trail. Confirm the proposed FR-021 and FR-022 move to P1. D15 G01.
2. **Record the approval and funding boundary.** Board and CEO record Gate 2 scope after blueprint completion, permitted local synthetic work, Level 1 budget and staffing model, and the criteria for funding Level 2. D15 G04–G06.
3. **Set intended purpose and access enforcement.** Product and Regulatory define the research-only use and authorized site and purpose paths for extraction, export and EDC write-back. Confirm fail-closed behavior and the trigger for broader query-time enforcement. D15 G02, S02.
4. **Choose the form implementation.** CTO rules on X7, confirms the installed EDC owns forms, and specifies the conditions for a thin renderer. D15 G03.
5. **Choose the transfer proof.** CTO and Interop select a candidate EDC sandbox, agree the ODM fallback and map duplicate, retry and reconciliation tests. Vendor confirmation waits for Gate 0. D15 R07, A01.
6. **Agree evaluation and demand thresholds.** Product and AI agree how to measure reviewer time, per-field quality, abstention and evidence integrity, then define what would justify deeper demand testing. D15 P05–P07, R08.
7. **Set the spike order and acceptance.** Board and CTO place FHIR, node packaging, authorization and audit anchoring spikes within the approved scope and specify evidence for selecting the components. D15 G05, A02–A04, S04.
8. **Set the model and infrastructure constraints.** CTO and Regulatory establish local inference as the demo path, together with version and licence checks, hardware assumptions, dependency boundaries and criteria for a later deployment decision. D15 A05–A07, A12.
9. **Pin standards and export scope.** Interop and Product specify the FHIR profile and form versions, ODM and SDTM mappings, and information-loss checks. D15 A09 covers profile versions and mapping loss. D15 G07 covers ADaM timing and any NFR-05 deviation.
10. **Set the pilot entry conditions.** CEO, Product and Regulatory agree on a named site sponsor, site agreement, DPIA, legal and ethics route, validation evidence, and Gate 3 package. D15 P02 and S01–S05 cover the site and pilot controls. Treat any prospective site conversation as a separate Gate 0 decision under D15 P01.
