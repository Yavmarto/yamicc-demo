# D2 — Verified Yamicc Analysis

**Tasks:** T01 ([CEL-1728](/CEL/issues/CEL-1728)) — conflict table items 1–10 · T02 ([CEL-1729](/CEL/issues/CEL-1729)) — maturity rating per capability
**Owner:** Researcher · **Prepared:** 21 November 2026 · **Review:** T21 ([CEL-1749](/CEL/issues/CEL-1749))
**Status:** Draft for Gate 1. §2 (conflict resolutions) and §4 (maturity rating) are complete. §4 passed T21 with 7 fixes plus a 3-fix re-check ([CEL-1767](/CEL/issues/CEL-1767), PASS). §5 is a summary of the T03 appendix.

---

## 0. Recommendation first

**Yamicc is a credible ecosystem orchestrator, not yet a product competitor.** Treat it as a standard-setter and potential partner in Dutch rare-cancer research, not as a shipped platform to beat feature-for-feature.

1. **Compete on the verified gap, not on the narrative.** As of 21 Nov 2026 there is no public evidence of a live hospital EHR connection, a named interoperability standard, or multi-hospital production use. Demo commentary describes the March 2026 "Yamicc Datahub" as a **mock-up EPR** ([CLAIMED — non-stable source]); the Annual Report confirms only a *paper prototype* and an *initial technical demonstration*. Our wedge is production-grade, evidence-linked EHR/document → eCRF automation with human review (FR-050–FR-052, FR-036, FR-041). **Confidence: high** on the absence; **medium** on the mock-up detail.
2. **Name the standards publicly.** Yamicc says "open standards" but names none in any primary source. Publishing FHIR R4/mCODE + OMOP CDM + CDISC ODM/SDTM (FR-040, FR-065, FR-035) is a cheap, defensible differentiator. **Confidence: high.**
3. **Keep deployment optional (site-hosted or federated).** Yamicc's public documents do not commit to central cloud or federation, and their language shifted between 2024 and 2025. Do not assume they are federated; do not assume we are behind. **Confidence: medium.**
4. **Do not rebuild protocol-writing AI or an eCRF engine now.** Both are covered by Yamicc's named partners (Cori Clinical, ORTEC LogiqSuite); integrate instead (FR-036, FR-019 defer). **Confidence: medium-high.**
5. **Maturity check (§4, T02): no capability above Demonstrated (demo only).** Four capabilities are demo-only; none is in Pilot, Production or Validated. The gap we compete on is real today, not an artefact of one weak demo. **Confidence: high** that no Production or Validated capability exists publicly; **medium** on the demo detail (S14).

No escalation to CTO/CEO is required: this confirms the MVP-B direction in `08` §2 rather than changing it. Three facts are decision-relevant: the **Mendix dependency**, the **Erasmus MC anchor**, and the **absence of a named standards or deployment commitment**.

**What would change this recommendation:** a named hospital go-live with FHIR/OMOP detail; a published Yamicc architecture or data model; a Mendix customer case study with live users; or an announced Hartwig/DRUP partnership.

---

## 1. Method, scope and limits

- **Primary sources first:** yamicc.org (site, blog, ANBI, Supervisory Board, vacancy), the *Annual Report 2025* (signed 23 June 2026), the *Beleidsplan 2025*, partner press releases (MxBlue/SUPERP, ORTEC Logiqcare), the Mendix Zorg Connect event page, Erasmus MC staff pages, RARECARE/RARECAREnet literature, Koalitix and KvK data.
- **Access date for every source: 21 November 2026.** Publication dates are shown in §7 where the source states one.
- **Labels:** [VERIFIED] = confirmed in a public source cited here · [PARTLY VERIFIED] = part of the claim confirmed · [INFERRED] = reasoning, not fact · [UNVERIFIED] = no public source found · [CLAIMED] = stated in a public post or commentary without a stable page · [CLAIMED-B/C] = originates in source pack input B or C.
- **Gate 0 respected:** no contact with Yamicc, partners, hospitals or individuals. Only public sources were used.
- **Privacy:** no personal contact details are stored. Company registration numbers and business addresses only.
- **Limits:** the March 2026 demo was not attended; its content is known from Yamicc and partner posts. The 2026 POC scope and vendor contracts are not public. LinkedIn is seen only through public reposts and search indexes.

---

## 2. Conflict resolution table (02 §5, items 1–10)

### Item 1 — Tech base

| | |
|---|---|
| **Question** | Is the Yamicc Platform built on Mendix? |
| **Resolution** | **Yes — Mendix low-code is the build base, but every source is partner- or vendor-side. Yamicc's public 2026 materials (site, Annual Report 2025, vacancy) do not name Mendix as the platform; the Beleidsplan mentions Mendix only in the chair's biography.** |
| **Evidence** | MxBlue/SUPERP (undated; indexed Oct 2025): *"Begin 2026 starten Yamicc en SUPERP gezamenlijk met de verdere bouw en validatie van het platform, op basis van Mendix low-code technologie."* [VERIFIED]. Mendix Zorg Connect (26 Mar 2026) lists Roald Kruit as "Co-founder van Yamicc en Co-founder van Mendix" and Yamicc as customer speaker [VERIFIED]. Yamicc's Head of Product, Danny Roest, worked at Mendix for ~10 years; the chair co-founded Mendix [VERIFIED, yamicc.org/about-us]. Yamicc's site, Annual Report 2025 and Nov 2026 vacancy describe "low-code" generically without naming Mendix; the Beleidsplan names Mendix only in Roald Kruit's biography [VERIFIED, absence apart from that bio]. |
| **Confidence** | High that Mendix is involved; medium that it is the *sole* core base. The Nov 2026 "AI-native Architect" vacancy hires senior engineers to build hospital connectivity, data ingest and a data platform — not low-code modellers. That suggests a hybrid stack or an evolution away from pure low-code. |
| **What would change it** | A Mendix customer case study naming Yamicc, or a Yamicc-published architecture page. A direct partner call (Gate 0) would settle scope and licensing. |

### Item 2 — EHR integration

| | |
|---|---|
| **Question** | Is there a real hospital EHR connection or pilot? |
| **Resolution** | **No real EHR integration is publicly evidenced. Demo commentary describes the "Datahub" as a mock-up EPR. A first real-world POC is planned for 2026.** |
| **Evidence** | Public demo commentary on LinkedIn (Yamicc repost / MxBlue-SUPERP author, Mar 2026) called the "Yamicc Datahub" a mock-up EPR [CLAIMED — no stable page; seen via search index only. Not used as the basis of the conclusion; no verbatim quote retained]. Annual Report 2025: 2025 delivered a *"platform concept and paper prototype"* and an *"initial technical demonstration"*; the 2026 POC will *"validate the platform in real-world research environments"* [VERIFIED]. Erasmus MC became Yamicc's *"first strategic clinical collaboration partner"* in 2025 [VERIFIED]. Yamicc's own blog (8 Nov 2025) claims *"the expertise for automated data extraction and collection in hospitals systems"* but names no hospital or system [PARTLY VERIFIED]. |
| **Confidence** | High on "no live integration" (S10 alone sustains it). Medium on the mock-up detail, which rests on the non-stable post. |
| **What would change it** | A hospital go-live, a named EHR (Epic/HiX), an integration architecture, or a data-processing agreement. |

### Item 3 — Standards

| | |
|---|---|
| **Question** | Which standards (FHIR, OMOP, CDISC) does Yamicc actually use? |
| **Resolution** | **None is named publicly. "Open standards" is a marketing claim without a named specification. Input B's "OMOP discussed" is [UNVERIFIED].** |
| **Evidence** | yamicc.org/the-challenges: *"standardizes data across studies and hospitals, using open standards"* — no standard named [VERIFIED]. Absence of FHIR, OMOP, CDISC, HL7, SNOMED, DICOM and mCODE in the site, Annual Report 2025 and Beleidsplan (full-text check) [VERIFIED, absence]. Yamicc has an Integration Architect whose profile mentions *"shaping healthcare data standards and semantics"* without naming them [VERIFIED]. |
| **Confidence** | High on the absence of a public commitment. This is a **gap in Yamicc's public position**, not proof they use no standards internally. |
| **What would change it** | A published data model, implementation guide, conformance statement or job spec naming the standards. |

### Item 4 — Imaging / multi-omics / AI diagnostics

| | |
|---|---|
| **Question** | Are imaging, multi-omics and AI diagnostics core pillars? |
| **Resolution** | **Split verdict. Multi-omics (clinical + genetic) is stated. "Digital thread" and AI for recommendations/diagnostics are in the formal policy plan. Imaging/DICOM is not evidenced and drops to hypothesis.** |
| **Evidence** | Multi-omics: *"collection of comprehensive multi-omics datasets … ranging from clinical to genetic data"* [VERIFIED, about-us]. Beleidsplan Thema 3: *"De mogelijkheid om relevante data uit verschillende databases met data van verschillende aard aan elkaar te koppelen en te analyseren (digital thread)"* [VERIFIED]. Thema 4: *"AI & IT inzetten voor het verbeteren van medische aanbevelingen/diagnostiek"* [VERIFIED]. No mention of DICOM, radiology, imaging or an AI diagnostic product in any primary source [VERIFIED, absence]. Input C's "four pillars incl. … DICOM imaging" is [PARTLY VERIFIED]: digital thread and diagnostics yes; imaging no. |
| **Confidence** | High. Note the policy plan is a 2024/2025 *plan*, not delivery: these are roadmap themes, not demonstrated capability. |
| **What would change it** | An imaging workstream, a radiology partner, or a diagnostic model publication. |

### Item 5 — Deployment (central vs federated)

| | |
|---|---|
| **Question** | Is the platform centralised cloud or federated/distributed? |
| **Resolution** | **Unresolved publicly, and the strategy has drifted. The 2024 policy plan describes a data-custody platform with access tiers; the 2025 annual report says Yamicc will *not* become a central data owner. Input C's "centralized cloud" is [UNVERIFIED].** |
| **Evidence** | Beleidsplan: the platform will let data be managed in *"een privé omgeving, een collaboratieve omgeving en/of een publieke omgeving"*, and data *"kunnen louter beschikbaar worden gesteld vanuit de stichting"* under a Data Access Board [VERIFIED] — custody-oriented. Annual Report 2025 key learning: *"its role is not to become a central data owner, but rather to facilitate standardised data flows … across existing systems"* [VERIFIED] — connector-oriented. No cloud vendor, region, residency statement or federation tool is named [VERIFIED, absence]. Mendix's default is Mendix Cloud on AWS, but no evidence Yamicc uses it [INFERRED, low confidence]. |
| **Confidence** | Low on the factual answer; high that it is **not publicly committed**. |
| **What would change it** | A hosting/DPIA statement, a Mendix environment disclosure, or a federation announcement. |
| **Why it matters** | This is an open differentiator. If we ship site-hosted/federated (FR-047, FR-061/062), we can claim a property Yamicc does not publicly claim — but we must not tell the Board they are centralised, because that is unproven. |

### Item 6 — Co-founders

| | |
|---|---|
| **Question** | Were Erasmus MC neurosurgeons co-founders? |
| **Resolution** | **Corrected. Co-founders are Roald Kruit and Carli Wischhoff. No neurosurgeon is a co-founder. A neurosurgeon does sit on the board: Prof. Clemens Dirven, Secretary for Medical Affairs.** |
| **Evidence** | Financial Focus (3 Mar 2026): *"Kruit en Wischhoff richtten samen Stichting Yamicc op"* [VERIFIED]. Annual Report 2025 Table 2: Board = Roald Kruit (Chair), Bert van der Schelde (Treasurer & Governance), Clemens Dirven (Secretary for Medical Affairs) [VERIFIED]. Erasmus MC: Prof. Dr. C.M.F. Dirven is Professor and Chair of Neurosurgery [VERIFIED]. |
| **Confidence** | High. The "co-founded with Erasmus MC neurosurgeons" claim is wrong in form but right in substance: medical leadership is on the board, not in an advisory role. |
| **What would change it** | A KvK founding record or ANBI statute naming additional founders. (KvK public data does not list founders.) |

### Item 7 — Rare-cancer statistics

| | |
|---|---|
| **Question** | Is "~20% of cancers, 650k new patients/year" correct? |
| **Resolution** | **Supported, with one nuance: the best European estimate is ~24%, not 20%, and the 650,000 figure is for the EU + UK.** |
| **Evidence** | RARECAREnet (Gatta et al., *Lancet Oncol* 2017; 18:1022–39, DOI 10.1016/S1470-2045(17)30445-X): *"Rare cancers accounted for 24% of all cancers diagnosed in the EU during 2000–07"* [VERIFIED via Europe PMC PMID 28687376; Lancet and ScienceDirect full text also indexed]. Rare Cancer Advocates Network and EPIC/IARC: ~5.1 million people living with a rare cancer in Europe and **650,000 new cases per year** (EU + UK) [VERIFIED]. RARECARE 2011 (Gatta et al., *Eur J Cancer* 47:2493–511, DOI 10.1016/j.ejca.2011.08.008): 22% and 541,000 new diagnoses/year, EU27, 1995–2002 base [VERIFIED via Europe PMC PMID 22033323]. Yamicc's own site says "1 in 5" and 650,000 for the EU and UK; the "1 in 5" has no stated region, year or source [VERIFIED as Yamicc's wording]. |
| **Confidence** | High. "1 in 5" is a conservative round-down of ~24%; the 650k figure matches the accepted source. Note the IARC page attributes 24% to the 2011 paper — that attribution is loose; 24% belongs to the 2017 RARECAREnet update. Use RARECAREnet 2017 when we cite it in D1/D3. |
| **What would change it** | A newer pan-European incidence study. |

### Item 8 — Hartwig / DRUP relationship

| | |
|---|---|
| **Question** | Is Hartwig/DRUP a partner, competitor or unrelated? |
| **Resolution** | **Not a formal partner in any public source; adjacent and aligned. DRUP is the closest functional analogue to ReDiReCCT-GB. Hartwig supplies the WGS/database layer for DRUP and its scientific director endorses Yamicc.** |
| **Evidence** | Hartwig's methods page: samples in the Hartwig database come from CPCT-02, DRUP-01 and WIDE; CPCT-02/DRUP patients *"gave explicit consent for whole genome sequencing"*, and DRUP patients *"underwent a fresh baseline tumor biopsy for WGS"* shipped to Hartwig for sequencing [VERIFIED, S24]. DRUP is NKI/AvL-led; Hartwig's research page says "NKI/AvL and 35 participating hospitals", its methods page says 37 [VERIFIED, both — minor source discrepancy]. Yamicc's homepage quotes Edwin Cuppen, Scientific Director of Hartwig, positively about Yamicc filling a "missing link" [VERIFIED]. No joint project, MoU, or data-supply statement was found [VERIFIED, absence]. |
| **Confidence** | Medium-high. Absence of an announcement is not proof of no relationship. |
| **What would change it** | A joint publication, cohort, procurement or partner-page listing. |
| **Implication** | DRUP is the benchmark for a Dutch multi-hospital repurposing network; Hartwig is a potential data/sequencing supplier for us too (D3/D4, FR-071). |

### Item 9 — vantage6 use

| | |
|---|---|
| **Question** | Does Yamicc use vantage6 (Erasmus MC co-develops it)? |
| **Resolution** | **No public evidence. vantage6 has an author affiliated with Erasmus MC, but Yamicc does not mention it or any federated-analysis tool.** |
| **Evidence** | vantage6 v5.0.2 (23 Jun 2026, Apache 2.0; a newer version exists on Zenodo) lists one author affiliated with Erasmus MC, not the record as a whole [VERIFIED]. No Yamicc page, report or post mentions vantage6, DataSHIELD or federated analysis [VERIFIED, absence]. Yamicc's 2025 documents describe interoperability and data flows, not federated computation [VERIFIED]. |
| **Confidence** | Medium-high on absence. Note Erasmus MC ≠ Yamicc; do not transfer the capability. |
| **What would change it** | A vantage6 node, collaboration or paper involving Yamicc. |

### Item 10 — Koalitix role

| | |
|---|---|
| **Question** | What is Koalitix? |
| **Resolution** | **A paid Rotterdam data/BI consultancy, not a product component. It shares Yamicc's registered business address, has ex-Mendix data leadership, and presents an Erasmus MC healthcare case.** |
| **Evidence** | Koalitix Technology B.V., KvK 84987715, Rotterdam; a data engineering/BI/low-code consultancy (sources differ on 2021 vs 2022 founding). Its homepage states *"The Koalitix founders were directly responsible for setting up the data infrastructure and reporting framework at Mendix"* [VERIFIED, koalitix.com homepage]. Yamicc Annual Report 2025: *"In 2025 € 85,525 was paid to Koalitix BV for consultancy activities; € 72.800 of this amount had not been spend in 2025"* [VERIFIED, S10]. Koalitix's site shows a healthcare case with an Erasmus MC logo; it does not publish the work scope, and the detailed drug-repurposing quote could not be found on a stable page on re-check [PARTLY VERIFIED]. Shared address: Koalitix's site footer gives Westewagenstraat 60, Rotterdam; Yamicc's privacy page and ANBI page give Westewagenstraat 60, 3011 AT Rotterdam [VERIFIED, both separately]. |
| **Confidence** | High on role and payment. The exact work package is not public; a link to ReDiReCCT-GB is [INFERRED] and should not be relied on. |
| **What would change it** | A statement of work, a joint case study, or 2026 accounts showing continued spend. |

### Conflict table status

| # | Topic | Old status | New status |
|---|---|---|---|
| 1 | Tech base | Open | **Resolved (partner-sourced)** |
| 2 | EHR integration | Open | **Resolved (no live integration)** |
| 3 | Standards | Open | **Resolved (unnamed)** |
| 4 | Imaging / multi-omics / AI diagnostics | Open | **Partly resolved (imaging downgraded)** |
| 5 | Deployment | Open | **Unresolved — not publicly committed** |
| 6 | Co-founders | Open | **Resolved (corrected)** |
| 7 | Rare-cancer stats | Open | **Resolved (confirmed with nuance)** |
| 8 | Hartwig / DRUP | Open | **Resolved (no formal partnership)** |
| 9 | vantage6 | Open | **Resolved (no evidence)** |
| 10 | Koalitix | Open | **Resolved (paid consultancy)** |

---

## 3. Verified baseline — corrections and additions to `02`

These replace or extend `02` §1–§3. Each line is evidence-labelled; sources are in §7.

**Organisation and governance**
- [VERIFIED] Foundation (stichting), ANBI, KvK 95190112, RSIN 867034828, Westewagenstraat 60, Rotterdam. Founded 2024; first anniversary 9 Oct 2025.
- [VERIFIED] Co-founders: Roald Kruit, Carli Wischhoff. Board: Kruit (Chair), Bert van der Schelde (Treasurer & Governance), Prof. Clemens Dirven (Secretary for Medical Affairs; Professor and Chair of Neurosurgery, Erasmus MC).
- [VERIFIED] Three-tier governance: Board (Bestuur), Supervisory Board (Raad van Toezicht), Advisory Board, plus a Data Access Board (DAB) for data requests. Supervisory Board: Chris Polman (Chair), Hans van Leeuwen, Wiro Niessen.
- [VERIFIED] Core team of four at end-2025 (narrative). The notes state 6 employees (5.1 FTE); this brief uses "four core team" for the narrative and flags the difference. Plus 3 board, 3 supervisory, 8 advisory, 6 volunteers. 2026 roles include CTO (Erik Bottenberg), Head of Product (Danny Roest), Integration Architect (Tom Peeters), General Manager, Head of Legal & Information Security.

**Financials and funding (2025, first reporting period)**
- [VERIFIED] Total income €1,605,468; expenditure €1,265,652; operating surplus €339,816; plus €6,358 financial income = result €346,174; cash €625,868 at year-end. The €6,358 is why income minus expenditure does not equal the result.
- [VERIFIED] Donation agreement with Roint4Good BV for €1,600,137; €1,330,000 received in 2025; €270,137 received March 2026. Funding concentration is an explicit risk in the report.
- [VERIFIED] Yamicc committed to fund Erasmus MC Foundation's ReDiReCCT programme: €231,794 paid in 2025; €580,843 remaining (€353,225 in 2026, €227,618 in 2027).
- [VERIFIED] €85,525 paid to Koalitix BV for consultancy in 2025 (€72,800 carried to 2026).

**Platform status (as of 21 Nov 2026)**
- [VERIFIED] 2025: platform concept, paper prototype and an initial technical demonstration. 2026: live demos at the annual kick-off (Jan) and Mendix Zorg Connect (26 Mar). The 2026 "Platform POC program" is the first real-world validation phase.
- [PARTLY VERIFIED] Demo components named in Yamicc/partner public posts (S14): Yamicc Clinical Case Management, Cori Clinical (protocol AI), ORTEC LogiqSuite (eCRF), Yamicc Datahub, Koalitix. [CLAIMED — non-stable demo post] The Datahub was presented as a mock-up EPR; no stable page carries that description, so it is not used as load-bearing evidence.
- [VERIFIED] Target: GxP-compliant, secure, scalable clinical-research platform; "core architecture is in place, the first applications and partnerships are being built" (Nov 2026 vacancy).
- [VERIFIED] Strategic positioning has shifted from a data-custody platform (2024 policy plan, DAB-controlled release) to an interoperability facilitator that does not want to be a central data owner (2025 annual report).
- [VERIFIED] Second indication added: sarcomas. Third planned. Stated ambition: "the preferred platform in Europe".

**Maturity corrections to `02` §4**
- `02` says EHR access = "Demonstrated with mock data only" — correct. The mock-up detail is [CLAIMED] in demo commentary; the Annual Report independently supports only "paper prototype" and "initial technical demonstration".
- `02` says "AI diagnostics/digital thread = Roadmap or unconfirmed" — refine: **digital thread and AI diagnostics are formal policy-plan themes** (Beleidsplan Thema 3–4), but nothing is demonstrated; imaging is not mentioned at all.
- `02` says "FAIR/OMOP standardization = Announced" — refine: FAIR is announced; **OMOP is not named anywhere**; standardisation is unnamed.

---

## 4. Maturity rating per capability (T02 — final)

**Recommendation first.** **No Yamicc capability reaches Pilot on public evidence.** Four are Demonstrated, and every one of those is a scripted demo: case management, protocol-authoring AI, eCRF integration and the Datahub. **Nothing is in Production or Validated.** The only mature component in the stack is ORTEC LogiqSuite, which Yamicc integrates rather than owns. Rate Yamicc on its own layer, never on its partners' product maturity. The one layer Yamicc owns outright — the Datahub — is the least evidenced.

**Use downstream:** this section supersedes `02` §4 and is the maturity input to D3, D4, D13 and D15. `02` is not edited; §3 above records the corrections.

### 4.1 Rating standard

| Level | Meaning | Test that must pass |
|---|---|---|
| **Validated** | Independent validation for the intended use (GxP qualification, CE/MDR, NEN 7510 audit) | Audit or qualification report naming the product and intended use |
| **Production** | Routine use in operations by named users, with support and change control | Named live deployment plus support/uptime evidence |
| **Pilot** | Real use with real or realistic data at a named site, limited in scope and time | Named user organisation, scope and start date |
| **Demonstrated** | A working artifact shown publicly (demo, live walkthrough, screenshots) | Public demo record that names the component. Qualifier **demo only** = scripted, no named external user, no real data |
| **Announced** | A public claim that the capability exists or will be delivered, with no artifact | Claim on an official channel; no demo and no data |
| **Roadmap** | Named as a theme or ambition in a plan, with no artifact | Written intent in a plan, annual report or vacancy |
| **Unconfirmed** | No public statement or artifact for this specific capability | No claim or artifact about this capability across site, annual report, policy plan and partner posts |

Rules applied:
1. **Rate the Yamicc-attributable capability, not the partner's marketing.** A partner's production status does not transfer to Yamicc unless Yamicc's integration is in use.
2. **A scripted demo caps at Demonstrated.** It never counts as a Pilot.
3. **No rating above Pilot without a named user organisation and scope.**
4. **Absence of evidence caps a rating below Demonstrated.** Within that cap, use **Announced** when a public claim exists, **Roadmap** when written intent exists in a plan, and **Unconfirmed** only when neither does. Absence is not proof that the capability does not exist.
5. **Each rating carries a confidence level and an observable upgrade trigger.**

### 4.2 Rating table

| Capability | Owner / layer | Rating (21 Nov 2026) | Evidence | Confidence | Posture for us |
|---|---|---|---|---|---|
| Clinical case management | Yamicc, built with MxBlue/SUPERP | **Demonstrated — demo only** | Live demo at the 2026 kick-off (S6, platform level) and the 26 Mar 2026 Mendix Zorg Connect demo (S13, S14); no named user. Component named in [CLAIMED: S14] | Medium-high | **Compete.** This is the orchestration layer we also need; no production bar is set |
| Protocol-authoring AI | Cori Clinical (partner) | **Demonstrated — demo only** (Yamicc integration) | Presented in the March 2026 demo [CLAIMED: S14]; Cori product depth is T03 | High on overlap; medium on depth | **Do not rebuild (FR-019 defer).** Watch Cori; possible partner |
| eCRF / data capture | ORTEC LogiqSuite (partner) | **Demonstrated — demo only** (Yamicc integration); product is Production | Integration shown in the demo [CLAIMED: S14]; ORTEC has named multi-site deployments (§5) | High | **Integrate (FR-036).** Mature reference, not a rebuild target |
| Datahub / EHR access | Yamicc | **Demonstrated — demo only** (mock data per S14, [CLAIMED]) | Annual Report: "initial technical demonstration" (platform level); no live hospital link stated in S10 [CLAIMED: S14] | High that none is live; medium on mock-up | **Compete.** Live EHR connectivity is our wedge (FR-050–052) |
| FAIR data principles | Yamicc | **Announced** | Homepage claim that data is "made FAIR" (S1, S4); no artifact | High that it is only a claim | **Compete with evidence.** Publish FAIR outputs, not the slogan |
| Interoperability via open standards | Yamicc | **Announced — unnamed** | S4 and `02` §3a claim "open standards"; no specification named on site, Annual Report or Beleidsplan (S1–S5, S10, S11). **Named:** none | High on the absence of a name | **Compete.** Name FHIR R4/mCODE, OMOP and CDISC (FR-040, FR-065) |
| AI diagnostics / treatment recommendations | Yamicc | **Roadmap** | Beleidsplan Thema 4: "AI & IT … medical recommendations/diagnostics" (S11); no artifact | High | **Watch.** Not an MVP competitor; long horizon |
| Digital thread (cross-database linkage) | Yamicc | **Roadmap** | Beleidsplan Thema 3 (S11); no artifact | High | **Watch.** Adjacent to our linkage work (FR-065–067) |
| Imaging / DICOM / radiology | — | **Unconfirmed — not in stated scope** | No mention in any primary source (S1–S11) | High on absence | **Ignore for now.** Input C's imaging pillar is unsupported |
| Multi-omics collection and linkage | Yamicc | **Announced** (collection) / **Roadmap** (analysis) | About-us: "comprehensive multi-omics datasets … clinical to genetic" (S2); no artifact | Medium-high | **Watch.** Data-standard overlap, not a product |
| Multi-hospital live use | Yamicc | **Announced — no named site** | S3 claims datasets from "trials facilitated by Yamicc across multiple hospitals"; **live use: none public**, no site named | High that no site is named | **Compete.** Multi-site operation is a differentiator today |
| Hosting and deployment model | Yamicc | **Unconfirmed — not publicly committed** | 2024 custody plan vs 2025 "not a central data owner" (S10, S11); no hosting statement | Low on fact; high on "not committed" | **Do not claim they are centralised.** Keep our deployment optional (FR-047, FR-061–062) |
| GxP / validated platform | Yamicc | **Roadmap** | Vacancy states GxP as a target (S7); no validation package found | High | **Compete.** Validation evidence is a hard gap (D11, T15) |

**Evidence dependency (T21 fix 1).** The four Demonstrated ratings rest on **S14** (the March 2026 demo, known only through Yamicc/partner posts seen via search index) for the component-level claim, and on S6/S10 only at platform level: S6 names "a live demo of the Yamicc Platform" but no component, S13 is a speaker listing, and S10 says "initial technical demonstration" of the platform. **If S14 is rejected, all four fall to Announced**, and the headline — nothing above demo level — is unchanged. Treat the four as [CLAIMED] rather than [VERIFIED] until a stable record appears.

### 4.3 Two-axis view: partner product vs Yamicc integration

The single most misread fact about Yamicc is that its stack looks mature because its partners are. The two axes must not be merged.

| Component | Vendor product maturity | Yamicc integration maturity | Gap |
|---|---|---|---|
| ORTEC LogiqSuite | **Production** (commercial, named deployments, peer-reviewed evaluation — T03 §3.1) | **Demonstrated — demo only** | Integration shown once; no named study using it |
| Cori Clinical | **Pilot / early commercial** [CLAIMED customers], not validated; vendor-level, not §4.1 Pilot (T03 §3.2) | **Demonstrated — demo only** | Cori's maturity is its own; Yamicc has shown it once |
| Yamicc Clinical Case Management (MxBlue-built) | No product outside Yamicc | **Demonstrated — demo only** | Nothing beyond the demo |
| Yamicc Datahub | No product | **Demonstrated — demo only** (mock data per S14, [CLAIMED]) | No live connection stated |
| Koalitix / Koalake | Consultancy proven; Koalake pre-production (T03 §3.4) | **Not a platform capability** (paid consultancy) | Scope undisclosed |

### 4.4 Scorecard

| Rating | Count | Capabilities |
|---|---|---|
| Validated | **0** | — |
| Production | **0** | — |
| Pilot | **0** | — |
| Demonstrated (demo only) | **4** | case management, protocol AI, eCRF integration, Datahub |
| Announced | **4** | FAIR data, multi-omics collection, open standards (unnamed), multi-hospital use (no site) |
| Roadmap | **3** | AI diagnostics, digital thread, GxP target |
| Unconfirmed | **2** | imaging/DICOM, hosting model |

Thirteen platform capabilities, **zero** above demo level. That is the headline for Gate 1.

### 4.5 Anchor trial (ReDiReCCT-GB) — rated separately

| | |
|---|---|
| **Trial status** | **Started at Erasmus MC** [VERIFIED: S3]. S3 (4 Dec 2024) says the trial "has recently started"; **no 2026 confirmation was found**. This is real clinical research, not a demo |
| **Platform's role in the trial** | **Unconfirmed.** No public source says the Yamicc Platform is used in ReDiReCCT-GB. S3 calls Yamicc a facilitator of trials "across multiple hospitals" — a claim of facilitation, not of platform use. Yamicc funds the programme (€580,843 remaining at end-2025) [VERIFIED: S10] |
| **Why the distinction matters** | A funded, started trial proves clinical access and credibility. It does not prove platform capability. Do not cite the trial as platform validation |
| **Confidence** | High on the absence of a stated platform role; medium that the platform will be used later |
| **Upgrade trigger** | A statement that trial data flows through the platform, or a named site using the platform for the trial |

### 4.6 What would move each rating

| Capability | Next level needs | Where to watch |
|---|---|---|
| Case management | A named hospital pilot with real cases, scope and start date | Yamicc news/blog, 2026 accounts, Mendix case study |
| Datahub / EHR | A named EHR (Epic/HiX) plus a data-processing agreement or DPIA | Yamicc site, Erasmus MC, partner posts |
| Interoperability via open standards | A public statement naming FHIR/OMOP/CDISC, or a published IG | Architecture vacancy, POC documents, conference talks |
| Multi-hospital use | A named site with live use | Annual Report 2026, partner announcements |
| GxP / validated | A validation package, IQ/OQ/PQ or Annex 11 statement | Supplier audits, T15 |
| Cori integration | Cori named as used in a live Yamicc-facilitated study | Cori and Yamicc announcements |
| Hosting model | A hosting, region or residency statement | DPIA, Mendix environment disclosure |
| ReDiReCCT-GB platform role | An explicit statement that trial data uses the platform | Erasmus MC and Yamicc publications |

The **2026 Platform POC program** (S10, S7) is the single event that could move three rows at once: case management, Datahub and multi-hospital use. Monitor monthly; re-rate after any POC announcement.

### 4.7 Implication for our platform decisions

1. **Do not benchmark our MVP against a production Yamicc, because none exists publicly.** Benchmark the *workflow* they demo (case → protocol → eCRF → data access) and beat it on live connectivity, named standards (NFR-05), validation evidence and an EU-only hosting posture (NFR-02). This confirms the MVP-B direction in `08` §2; it does not change it.
2. **Reuse the mature layer and do not rebuild it.** eCRF (FR-036) and protocol authoring (FR-019 defer) are partner products; integrate them behind documented APIs and without a mandatory proprietary licence (NFR-09, NFR-12). This matches T03's recommendation.
3. **The demo gap is a timing risk, not a capability moat.** A funded, well-connected foundation can close demo-to-pilot quickly. Our lead must come from engineering depth, not from assuming they are stuck.
4. **Confidence statement:** high that no Production or Validated Yamicc capability exists publicly; medium on the demo component detail (S14 is not a stable page); low on the timing of their 2026 POC.
5. **What would change this section:** a named hospital go-live, a published standards commitment, a GxP validation statement, or a Yamicc-published architecture. Any one of these would raise at least one rating and should trigger a D2 revision.

### 4.8 Change log vs the provisional T01 snapshot

| Change | Reason |
|---|---|
| "Demonstrated" → **"Demonstrated — demo only"** for all four demo items | Applied the T01 instruction; no named user or real data exists |
| Split "FAIR / open standards — Announced (unnamed)" into **FAIR (Announced)** and **Interoperability via open standards (Announced — unnamed)** | FAIR is a data principle and open standards is an interoperability claim; `02` §4 implied OMOP was announced and it is not named anywhere |
| "Imaging — not started" → **"Unconfirmed — not in stated scope"** | Cleaner level; no source in either direction |
| "Regulated/validated — aspiration" → **"Roadmap"** | It is a stated target in the vacancy, not a plan with a date |
| Added **hosting model** row (Unconfirmed) | Resolves the §2 item 5 ambiguity for downstream work |
| Added **two-axis view** and **scorecard** | Prevent partner maturity from being read as Yamicc maturity |
| **ReDiReCCT-GB** moved to its own sub-section | Trial maturity ≠ platform maturity |
| Partner product ratings cited to T03, not re-rated | Avoids divergence between D2 and its appendix |
| T21 review fixes applied: S14 dependency stated; trial citation split S3/S10; open standards and multi-hospital use re-rated **Unconfirmed → Announced**; scorecard now 4 / 4 / 3 / 2 | QA [CEL-1766](/CEL/issues/CEL-1766), PASS WITH FIXES, 7 items, none changes the headline |

---

## 5. Partner and ecosystem notes (full profiles: `D2_appendix_partners.md`, T03)

- **MxBlue / SUPERP** — Mendix implementation partner; co-building and validating the platform from early 2026; brings security, privacy and compliance expertise. [VERIFIED]
- **Cori Clinical** — AI protocol-writing and review; demonstrated. [VERIFIED presence; product depth = T03]
- **ORTEC Logiqcare (LogiqSuite)** — commercial eCRF/medical data management; integrated in demo. [VERIFIED presence; product depth = T03]
- **Koalitix** — data/BI consultancy; paid supplier; Erasmus MC healthcare case shown on its site. The case block and ex-Mendix bio are JS-rendered and could not be re-fetched; T03 should confirm in a browser. [VERIFIED role and payment; case detail = T03]
- **Erasmus MC** — first strategic clinical collaboration partner; ReDiReCCT-GB; Dirven on Yamicc's board. [VERIFIED]
- **Hartwig Medical Foundation / DRUP** — no formal partnership found; endorsement by Hartwig's scientific director; DRUP is the closest functional analogue. [VERIFIED absence + endorsement]
- **Dutch ecosystem** — IKNL/vantage6, Health-RI, PALGA, NKR: no public Yamicc relationship. [UNVERIFIED]

---

## 6. Open questions for D15

| # | Question | Why it matters | Owner / route |
|---|---|---|---|
| Q1 | What exactly is built on Mendix, under which licence, hosted where? | Lock-in and data-residency risk; affects our "no low-code lock-in" claim | CTO → partner call (Gate 0) |
| Q2 | Which standards and data model will the POC use? | Our standards differentiator depends on their answer | Research (monitor) |
| Q3 | Which hospital/EHR is in the 2026 POC, and is ReDiReCCT-GB using the platform? — **superseded by Q8** | Converts "no integration" from fact to time-limited fact | Research (monitor) |
| Q4 | Custodian or connector? Which document is current? | Determines whether federated deployment is a differentiator or table stakes | CTO |
| Q5 | Is the Koalitix engagement continuing in 2026, and for what? Confirm its Erasmus MC case and ex-Mendix bio in a browser (the homepage is JS-rendered). | Signals where the data engineering really sits | T03 → Research (2026 accounts) |
| Q6 | Is there an unwritten Hartwig/DRUP relationship? | Partner-vs-benchmark decision for D4 | CTO (Gate 0) |
| Q7 | What are Cori and LogiqSuite's commercial terms and limits? | Build-vs-buy for FR-019 and FR-015/FR-036 | T03 → D3 |
| Q8 | When does the 2026 Platform POC start, at which hospital, does it use real data, and is the platform used in ReDiReCCT-GB? (merges Q3 and the former Q10) | Moves case management and Datahub from demo to pilot; the main rating risk. Separates clinical credibility from platform capability | Research (monitor, monthly) |
| Q9 | Will Yamicc publish a hosting/DPIA statement: region, residency and Mendix environment? | Hosting is the one capability where we can lead without a fight, but only if they do not commit first | Research (monitor) |

---

## 7. Sources (all accessed 21 November 2026)

| # | Source | Date | Used for |
|---|---|---|---|
| S1 | https://yamicc.org/ | current | Mission, stats, Hartwig quote, Dirven |
| S2 | https://yamicc.org/about-us/ | 28 Aug 2024, updated | Team, low-code/AI, multi-omics, policy |
| S3 | https://yamicc.org/what-we-do/ | 4 Dec 2024 | Platform description, ReDiReCCT-GB |
| S4 | https://yamicc.org/the-challenges/ | current | "Open standards", FAIR, claims |
| S5 | https://yamicc.org/the-challenge-in-clinical-trial-execution/ | 8 Nov 2025 | "Expertise for automated data extraction" |
| S6 | https://yamicc.org/kicking-off-2026-from-vision-to-impact/ | 22 Jan 2026 | Live demo, 2026 priorities |
| S7 | https://yamicc.org/about-us/job-openings/ai-native-architect/ | current (Nov 2026) | Architecture in place, GxP, hiring |
| S8 | https://yamicc.org/about-us/anbi/ | current | ANBI, annual report link |
| S9 | https://yamicc.org/supervisory-governance/ | current | Supervisory Board |
| S10 | https://yamicc.org/wp-content/uploads/2026/06/Jaarrekening-2025-Stichting-Yamicc-Website.pdf | signed 23 Jun 2026 | Governance, financials, platform status, Koalitix |
| S11 | https://yamicc.org/wp-content/uploads/2024/12/Yamicc-Beleidsplan-2025-Website.pdf | 2024/2025 | Themes 1–4, digital thread, AI diagnostics, data environments |
| S12 | https://www.mxblue.nl/veilig-versnellen-yamicc-en-superp-bundelen-krachten-voor-digitale-innovatie-in-onderzoek-naar-zeldzame-kankers | undated (indexed 31 Oct 2025) | Mendix build base, SUPERP role |
| S13 | https://ww2.mendix.com/BNL-LE-2026-03-26-Healthcare-Connect--AID1000000666-CID1000002614_01-Landing-Page.html | undated; event 26 Mar 2026 | Zorg Connect speaker listing |
| S14 | MxBlue/SUPERP and Yamicc public LinkedIn posts on the 26 Mar 2026 demo (via search index only; no stable page) | Mar 2026 | Demo component list; mock data claim (load-bearing for the four component-level demo ratings) |
| S15 | https://financialfocus.abnamro.nl/duurzaam-en-maatschappij/data-for-life-yamicc-opent-en-versnelt-kankeronderzoek/ | 3 Mar 2026 | Co-founders, governance, sarcoma, ambition |
| S16 | https://www.erasmusmc.nl/nl-nl/patientenzorg/zorgverleners/dirven-clemens | current | Dirven = Professor/Chair Neurosurgery |
| S17 | https://epic.iarc.fr/research/rarecancer | current | 5.1M, 650k/year, 24% |
| S18 | https://europepmc.org/article/MED/28687376 (also DOI 10.1016/S1470-2045(17)30445-X) | Aug 2017 | RARECAREnet 24%, EU, 2000–07 |
| S19 | https://europepmc.org/article/MED/22033323 (DOI 10.1016/j.ejca.2011.08.008) | 2011 | RARECARE 22%, 541k/year |
| S20 | https://www.hartwigmedicalfoundation.nl/en/data/research-and-science/onderzoek | current | DRUP partners; 35 hospitals |
| S21 | https://zenodo.org/records/20810243 | 23 Jun 2026 | vantage6 v5.0.2; one Erasmus MC-affiliated author; newer version exists |
| S22 | https://koalitix.com/ (and https://openkvk.nl/company/hoofdvestiging-koalitix-technology-bv-84987715-51069989, 403 on re-check) | current | Koalitix role, KvK 84987715, address |
| S23 | https://docs.mendix.com/developerportal/deploy/mendix-cloud-deploy | 7 Oct 2026 | Mendix default deployment (AWS) — inference only |
| S24 | https://hartwigmedical.github.io/documentation/data-access-request-methods.html | current | DRUP-01 WGS consent and sequencing at Hartwig; 37 hospitals |

**Source-quality note:** S14 is the weakest citation (Yamicc/partner posts via search index, not a stable page). It **is load-bearing for the component-level demo ratings** in §4.2 (case management, Cori, LogiqSuite, Datahub) and for the mock-data qualifier; if S14 fails, those four ratings fall to Announced and the headline does not change. The no-live-EHR conclusion stands on S10. S17 misattributes the 24% figure to the 2011 paper; S18 confirms 24% in the 2017 update.

---

## 8. Definition of done check (09 §5)

**T01 — conflict resolutions**
- [x] Sources cited with access date — §7, all 21 Nov 2026.
- [x] Evidence labels present — §1 legend, applied throughout.
- [x] Conflicts flagged, not hidden — §2 keeps the unresolved item 5 and the partner-sourced item 1.
- [x] Requirement IDs consistent with `04` — referenced where relevant (FR-019, FR-035–FR-036, FR-040–FR-041, FR-047, FR-050–FR-052, FR-061–FR-062, FR-065, FR-071). T21 checked: all exist with matching meaning.
- [x] Reviewed by Fact-Checker — T21 first pass requested 6 fixes; second pass on CEL-1763 returned PASS (21 Nov 2026). Non-blocking notes applied: item 1 Mendix wording and item 2 quote removed.
- [x] Open questions added to D15 — §6, to be merged into D15 by its owner (T19).

**T02 — maturity rating**
- [x] Sources cited with access date — §4 uses §7 sources (all 21 Nov 2026) and the T03 appendix register; ratings are labelled with the level definitions in §4.1.
- [x] Evidence labels present — every row names its source ID and label.
- [x] Rating rule applied consistently — no capability above Demonstrated without a named user; demo-only qualifier applied to all four demo items; the S14 dependency is stated in §4.2.
- [x] Conflicts flagged, not hidden — `02` §4's "OMOP announced" corrected to unnamed; the Cori Demo-vs-Pilot difference is carried from T03 §2.
- [x] Requirement IDs consistent with `04` — FR-019, FR-036, FR-040, FR-047, FR-050–FR-052, FR-061–FR-062, FR-065; NFR-02, NFR-05, NFR-09, NFR-12. Verified against `04` and cited in §4.7.
- [x] Reviewed by Fact-Checker — T21 first pass on [CEL-1766](/CEL/issues/CEL-1766) returned PASS WITH FIXES (7 items, none changes the headline); all seven are applied. Re-check on [CEL-1767](/CEL/issues/CEL-1767) returned PASS with 3 stale-text fixes, also applied.
- [x] Open questions added to D15 — §6 Q8–Q9, to be merged by the D15 owner (T19).
