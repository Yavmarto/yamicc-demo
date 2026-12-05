# D11 — Regulatory applicability, MDR/AI Act, DPIA draft, security controls, validation approach

Issue: CEL-1742 (T15) · Owners in spec: Regulatory · Accountable agent: Security
Status: Draft v2. Prepared 2026-11-22. T21 QA review (CEL-1825): PASS WITH FIXES; fixes applied in v2 (see §12). Not legal sign-off.
Scope: the Yamicc platform as specified in D6 (FR/NFR IDs from 04), as built for the synthetic-data demo (D10, D8, D9), and the MVP candidates that still need a decision.

> This is analysis and a draft for qualified humans. It is not legal advice, not a DPIA sign-off, and not a regulatory classification decision. Counsel, the data protection officer (DPO) of each controller, and the METC/CCMO route must confirm every item marked **[OPEN]** before any non-synthetic data or any clinical use.

---

## 1. Summary (read this first)

- **Demo is not a medical device on current analysis.** It captures research data, uses a local AI extractor to propose eCRF values, requires a human to accept or correct each value, and writes an audit chain. It has no treatment output, no matching, and no treatment recommendation. The code search found no treatment or matching logic in `app/lib` or `backend/app`. `[INFERRED]`
- **Four features are MDR-sensitive and stay out of the MVP:** patient-to-trial matching (FR-076), variant-to-drug evidence (FR-074), molecular tumor board decisions (FR-075), and any eligibility output that informs an individual patient's care (FR-013 when used for that). Each needs a documented MDR classification before build (NFR-04). `[INFERRED]`
- **AI Act:** the current AI features are not high-risk under Annex III on this analysis. The high-risk route runs through MDR Annex I. Under Regulation (EU) 2026/1744 (Digital Omnibus, in force 27 July 2026), Annex I high-risk obligations apply from 2 August 2028 and Annex III from 2 December 2027. `[VERIFIED: regulation-ai.eu/en/omnibus; aiacto.eu]`
- **DPIA is required** for the platform as a whole (large-scale processing of health and genetic data, GDPR Art. 9 and Art. 35(3)(b)). This document contains a draft DPIA (§5). Controller roles are **[OPEN]**.
- **Security:** the control set in §6 maps the NFR-02 requirements to NEN 7510-1:2024 and NEN 7510-2:2024 (+A1:2026, designation from 1 June 2026 per Staatscourant nr. 17743, `[TO VERIFY]`) and ISO 27002:2022 clauses. Several controls exist in the demo. Most are not yet production-grade. This document does not gate the demo on its security review findings (see §6.4).
- **Validation:** GAMP 5 categories per component, risk-based computerised-system validation under the EMA guideline on computerised systems in clinical trials, and a requirement-to-test-to-evidence chain built from D6 IDs (§7).
- **Licences:** one component (REDCap, non-OSI EULA) must stay an external integration. Two copyleft components (OpenStudyBuilder GPL-3.0, DataSHIELD GPL) need a service boundary. The local LLM weights and SNOMED CT need licence entries that the register does not yet hold (§8).
- **Decisions needed (human):** (1) counsel review of §3–§5; (2) controller and processor model per deployment option (D8 §6); (3) sign-off of the intended-purpose statements (§2.2) before any external demo claim; (4) Gate 3 for any non-synthetic data; (5) QA (T21) review of this document.

---

## 2. Regulatory applicability matrix

### 2.1 Applicability by framework

Source framework list: 07 §2. "Applies" = applicable to the platform as scoped by D6 and D8. "Trigger" = the condition that would switch it on.

| Framework | Applies to the MVP? | Trigger / note | Evidence |
|---|---|---|---|
| GDPR (EU) 2016/679 | **Yes** | Always. Health and genetic data are Art. 9 special categories. | `[VERIFIED: 07 §1]`, `[GK]` |
| Dutch UAVG (Implementing Act) | **Yes** | Research exemptions for Art. 9 data (Art. 24 UAVG, to confirm) | `[GK]`; counsel **[OPEN]** |
| Dutch WMO and CCMO/METC | **Yes, route to confirm** | Research with human subjects; whether a retrospective data-use study falls under WMO or the Dutch health-research code of conduct is **[OPEN]** | `[GK]` |
| EU CTR 536/2014 and CTIS | **Conditional** | Applies to interventional trials of medicinal products (ReDiReCCT-GB is one). The platform is an ancillary system, not the trial itself | `[GK]`; 02 §3c |
| ICH E6(R3) GCP | **Yes** | Computerised-system expectations, audit trail, risk-based quality | `[GK]`; 07 §2 |
| EMA guideline on computerised systems and electronic data in clinical trials | **Yes** | Primary GxP reference for the platform as an ancillary system | `[GK]` (verify text version) |
| EU GMP Annex 11 | **By analogy only** | Annex 11 governs GMP. Use its principles (audit trail, e-signatures, validation) and cite the clinical-trial guideline as the binding reference | `[INFERRED]` |
| 21 CFR Part 11 | **No (default)** | Only if a US sponsor or US FDA submission is in scope. NFR-01 applies | `[VERIFIED: 04 NFR-01]` |
| HIPAA | **No (default)** | Only US PHI. The conflict with input C is resolved in favour of 04 NFR-01 | `[VERIFIED: 04 NFR-01]` |
| EU MDR 2017/745 | **Not triggered for demo and P0 features; triggered for MDR-sensitive features** (§3) | Software intended for diagnosis or therapy decisions (Rule 11) | `[GK]`; MDCG 2019-11 Rev.1 |
| EU IVDR 2017/746 | **Conditional** | Software that interprets molecular or in-vitro diagnostic data for diagnostic or therapeutic purposes (FR-071, FR-074) | `[GK]` |
| EU AI Act 2024/1689 (as amended by Regulation (EU) 2026/1744) | **Yes, mostly transparency and AI literacy for MVP** (§4) | High-risk obligations deferred; see §4 | `[VERIFIED]` |
| EHDS Regulation (EU) 2025/327 | **Forward-looking** | Secondary-use provisions apply in later years. Track for FR-067 and NFR-06 | `[GK]` |
| NEN 7510-1:2024, NEN 7510-2:2024 (+A1:2026) | **Yes** | Dutch healthcare information security. Designation from 1 June 2026; the A1:2026 amendment belongs to part 2 | `[TO VERIFY: Staatscourant nr. 17743, read as search snippet only; open the notice]` |
| NEN 7512 and NEN 7513 | **Yes** | 7512: trust in electronic exchange. 7513: logging of access to health records | `[GK]` |
| ISO/IEC 27001:2022 | **Yes** | Certification route for the operator; NEN 7510-1 is its healthcare equivalent | `[VERIFIED: nen.nl]` |

### 2.2 Intended-purpose statements per feature

Intended purpose is the basis for every MDR and AI Act decision. Under MDR, it is set by the manufacturer's claims, including marketing, demo scripts and labelling. A claim that the platform "helps choose treatment" changes the classification whatever the code does. Each statement below is a draft for sign-off.

| ID | Feature (D6 ID) | Draft intended purpose | Status |
|---|---|---|---|
| IP-01 | Synthetic demo (whole platform) | Demonstrate research data capture on synthetic data. Not for clinical use. | Drafted; matches `demo_script.md` §0 "not a medical device" |
| IP-02 | Study and eCRF configuration, dynamic forms, validation, versioning (FR-010, FR-030–032) | Capture and validate research data defined by a trial protocol | Not a device `[INFERRED]` |
| IP-03 | AI extraction with evidence spans and human verification (FR-050–053, FR-058, FR-059) | Propose candidate research data values from authorised documents for a human to verify. Not for individual diagnosis or treatment | Not a device `[INFERRED]`; not high-risk under AI Act Annex III `[INFERRED]` |
| IP-04 | Terminology and schema mapping suggestions (FR-043, FR-055) | Suggest code mappings for a data steward to approve | Not a device |
| IP-05 | AI data-quality review (FR-057) | Flag inconsistencies in research data for a data manager | Not a device; must not raise clinical alerts |
| IP-06 | Hospital connectors, FHIR ingest, pseudonymisation (FR-040–048) | Transfer and pseudonymise research data | Not a device |
| IP-07 | Audit, export, provenance (FR-035, FR-038, FR-046, FR-067) | Record and export research data with provenance | Not a device |
| IP-08 | AI-assisted eCRF pre-population (FR-054) | Pre-fill a research form for a human to verify | Not a device if research-only; re-check if output reaches a treating clinician |
| IP-09 | Eligibility criteria, pre-screening (FR-013) | Identify candidate research participants for a coordinator to review | **[OPEN]**: borderline. Classify before build |
| IP-10 | Patient-to-trial and cohort matching, explainable evidence cards (FR-076) | Rank patients for trial or treatment options | **MDR-sensitive.** Likely Rule 11 device. Out of MVP (NFR-04) |
| IP-11 | Variant-to-drug evidence (FR-074), molecular tumor board with recorded decisions (FR-075) | Support treatment decisions for individual patients | **MDR and/or IVDR-sensitive.** Out of MVP |
| IP-12 | Molecular, imaging and lab-model imports (FR-071, FR-077, FR-078) | Import and store data for research | Not a device on import alone; interpretation features re-classify |
| IP-13 | eConsent, ePRO, withdrawal (FR-027, FR-080–082) | Collect and manage consent and patient-reported outcomes | Not a device; GDPR and WMO requirements apply |
| IP-14 | AI protocol drafting and review (FR-019, FR-056) | Draft protocol text for a researcher | Not a device; P2 |

---

## 3. MDR and IVDR classification analysis

### 3.1 Decision logic applied

1. Is the software a medical device? It is if its intended purpose includes diagnosis, prevention, monitoring, prediction, prognosis, treatment or alleviation of disease in individual patients (MDR Art. 2(1)). `[GK]`
2. If yes, apply Rule 11 (MDR Annex VIII): software intended to provide information used to take decisions with diagnostic or therapeutic purposes is class IIa. It is IIb if those decisions could cause serious deterioration of health or a surgical intervention, and class III if they could cause death or irreversible deterioration. `[GK]`
3. MDCG 2019-11 Rev.1 (June 2025) confirms that software that only processes health information is a device only if that processing directly serves a medical purpose. `[VERIFIED: health.ec.europa.eu, June 2025 update]`
4. For IVD software, IVDR Annex VIII Rule 6 applies to information used for diagnostic or therapeutic decisions. The resulting class depends on the decision the software informs and must be read from the Official Journal text before use. `[GK]`

### 3.2 Provisional classification

| Feature | Decision chain | Provisional result | Action |
|---|---|---|---|
| IP-02 to IP-08, IP-12 (research capture, admin, import) | No individual diagnostic or therapeutic purpose | **Not a device** | Keep wording in §2.2. Re-check at each release |
| IP-09 (eligibility pre-screening) | Output identifies research participants, not treatment. Could still shape patient management if it is shown to treating clinicians | **Not a device if research-only; borderline** | Decide research-only with no clinician-facing treatment output. Counsel check **[OPEN]** |
| IP-10 (matching, evidence cards) | Output informs choice of drug or trial for a patient | **Likely Rule 11 device, class IIa or higher** | Out of MVP. Classify before build (NFR-04) |
| IP-11 (variant→drug, tumor board) | Output informs a therapy decision | **Likely MDR Rule 11 (IIa or higher) and/or IVDR software** | Out of MVP. Classify before build |
| IP-12 (interpretation of molecular data) | Depends on whether a diagnostic result is produced | **Conditional IVDR** | Defer; classify with IP-11 |

### 3.3 Consequences if a feature crosses the line

- **QMS** to ISO 13485, **software lifecycle** to IEC 62304, **risk management** to ISO 14971, **clinical evaluation**, UDI and registration (EUDAMED), and a **notified body** for class IIa and above. `[GK]`
- These costs are out of scope for the MVP. The decision is recorded now so that the roadmap (D14) cannot add IP-10 or IP-11 silently.
- **Rule for the team:** a demo script, pitch deck or grant text that says "recommends", "matches", "helps choose treatment" or "decision support" moves the feature into 3.2 with no code change. Claims review is part of the release gate (§9, R-REG-01).

---

## 4. EU AI Act analysis

### 4.1 Status of the rules (verified 2026-11-22)

- Regulation (EU) 2026/1744 (Digital Omnibus on AI) was adopted and entered into force on 27 July 2026. It moves the Annex III high-risk date to **2 December 2027** and the Annex I (MDR-product) high-risk date to **2 August 2028**. Article 50 transparency obligations still apply from 2 August 2026. aiacto.eu reports a grace period for Art. 50(2) marking to 2 December 2026; confirm in the Official Journal text. `[VERIFIED: regulation-ai.eu/en/omnibus; aiacto.eu/en/blog/digital-omnibus-ai-act-report-2027; orrick.com, July 2026 (dates in two sources; orrick URL not opened)]`
- Article 4 AI literacy applies to providers and deployers from 2 February 2025. Art. 4 was revised by 2026/1744, and law-firm summaries disagree on the new wording. `[TO VERIFY: Official Journal text]`
- The prohibited-practices list (Art. 5) applies. None of the platform features fall under it. `[GK]`

### 4.2 Classification by feature

| Feature | Annex III (stand-alone high-risk)? | Annex I (MDR product)? | Transparency (Art. 50)? | Result |
|---|---|---|---|---|
| IP-03 AI extraction with human verification | No `[INFERRED]`: research data capture, no access to services, no biometric or education use | No (not a device) | No (no interaction with people, no generated content for the public) `[INFERRED]` | **Not high-risk.** AI literacy (Art. 4) applies |
| IP-05 data-quality review, IP-08 pre-population | No | No | No | Not high-risk. AI literacy applies |
| IP-09 eligibility pre-screening | Check: Annex III point 5 covers access to essential services. A trial invitation is not an essential service `[GK]` | No, if research-only | No | Not high-risk **if research-only** `[OPEN]` |
| IP-10, IP-11 (MDR-sensitive) | Not a stand-alone case | **Yes, if MDR class IIa or higher.** Third-party conformity assessment applies | Possibly, if patient-facing | **High-risk from 2 August 2028** (Annex I). Would need its own AI Act file before build |

### 4.3 Points that do not change the result

- **Human review does not remove obligations.** The AI Act does not treat human review as a general exemption. The review in FR-052 is a design control, not a legal classification. `[GK]`
- **Research exemption.** Art. 2(6) excludes AI systems specifically developed and put into service for the sole purpose of scientific research and development. Art. 2(8) separately excludes R&D before placing on the market or putting into service. Neither clearly covers a hospital deployment that produces research data for a live study. Counsel check **[OPEN]**. `[GK]`
- **Model provider role.** The demo uses an open-weight model (`qwen2.5:7b-instruct`) locally via Ollama. The platform operator is a deployer in the AI Act sense, not the model provider. Confirm the weights licence (§8). `[INFERRED]`

### 4.4 AI-specific controls required regardless of class

From NFR-03, FR-058, FR-059 and D10. Each is a requirement, not a claim that it exists:

- Pinned model and prompt versions in a registry, with a SHA-256 tag per prompt (demo: `extract_v1`–`extract_v4`, D10 §2).
- Every run logs model id, prompt version, input hash, output, reviewer action and timestamp (FR-058).
- Human verification gate before any value leaves the platform (FR-052; D10 §4).
- Evaluation regression on any change to prompt, model or provider (D10 §6). Subgroup and per-site monitoring (NFR-03) is not yet built.
- Abstention path and confidence display (FR-053).

---

## 5. DPIA draft

Structure follows GDPR Art. 35(7): systematic description, necessity and proportionality, risks to data subjects, measures. The controller (or each joint controller) owns the final DPIA. The DPO advises. Where residual risk stays high, Art. 36 prior consultation with the Autoriteit Persoonsgegevens applies. `[GK]`

### 5.1 Description of processing

- **Data:** pseudonymised clinical data for glioblastoma and rare-cancer participants (FR-020, FR-022, FR-070, FR-072); free-text clinical documents (FR-050); genetic and molecular results (FR-071, when in scope); consent records (FR-027).
- **Subjects:** patients in participating hospitals; staff as platform users (R1–R11).
- **Flow (D8 §4, §6):** identifiable data stays in the hospital node (Zone Z1). Consent-filtered pseudonymised batches cross to the central layer over outbound-only mTLS (TB2). Central Postgres holds operational data without clinical identifiers (Z3). The AI extractor runs on the node by default (D8 §5).
- **Retention:** **[OPEN]**. Not specified in 04. Must be set per study protocol and per legal basis.
- **Storage location:** EU only (NFR-02). Hosting provider **[OPEN]** (D8 R8).

### 5.2 Legal basis and conditions

| Element | Position | Status |
|---|---|---|
| Art. 6 legal basis | Public interest or legitimate interest for research, per controller | **[OPEN]** |
| Art. 9 condition | Art. 9(2)(j) research with Art. 89(1) safeguards, read with UAVG; or Art. 9(2)(a) explicit consent where WMO requires it | **[OPEN]** (counsel) |
| WMO consent | Required for medical research subject to WMO; exemptions for secondary use under the Dutch code of conduct | **[OPEN]** |
| Consent mechanics | Granular, revocable consent that drives data usage (FR-027, FR-082) | Requirement only |
| Pseudonymisation | Pseudonymised data is personal data, not anonymous (07 §1; D8 R7) | Documented |

### 5.3 Controller and processor roles

| Deployment (D8 §6) | Likely roles | Note |
|---|---|---|
| A. Central SaaS | Hospital = controller; Yamicc operator = processor under a DPA | Only for synthetic or agreed pseudonymised data |
| B. Hospital node + central (recommended) | Hospital = controller for node data; joint controllers for central pooling in multicentre studies (Art. 26) **or** separate controllers per site | **[OPEN]**: joint vs separate controllership. Decide before Gate 3 |
| C. Hospital-only | Hospital = controller; vendor has no access | No processor relationship if no remote access `[INFERRED]` |
| D. Federated | Analysis only; disclosure control on outputs | DPIA per analysis type |
| E. Consortium cloud | Joint or processor, per site legal basis | Not recommended (D8 §6) |

### 5.4 Risk register (draft)

Likelihood (L) and severity (S) are rated low, medium or high before measures. The residual rating assumes the measures in §5.5 are built.

| ID | Risk to data subjects | L | S | Measure(s) | Residual |
|---|---|---|---|---|---|
| DP-01 | Re-identification through the pseudonym key (key leak or default key) | M | H | Per-site secret key in the node vault; no default key in any build; key never in the repo or logs (D8 §4 "pseudonym key") | L |
| DP-02 | Pseudonymised data treated as anonymous and shared outside the agreement | M | H | Label in data model; Z2 access under agreement; no export without a logged approval | L |
| DP-03 | Identifiers reach AI prompts, logs or model providers | M | H | Extraction runs on the node (local model); identifiers stripped from logs; no hosted-API calls in the MVP (D10 §3) | L |
| DP-04 | Access beyond purpose or institution (cross-site leak) | M | H | Purpose- and institution-based access checked server-side (FR-063, TB1); site scoping (open gap, to fix before pilot; §6.3) | L |
| DP-05 | Secondary use beyond consent | M | H | Consent-filtered batches (T4 in D8); consent revocation handling (FR-082) | L |
| DP-06 | Audit log holds identifiers or cannot honour erasure | M | M | Audit records reference pseudonyms; retention set per DPIA; tamper evidence (FR-038, R6) | L |
| DP-07 | Transfer outside EU (cloud, support, backups) | L | H | EU-only hosting and backups (NFR-02); processor list | L |
| DP-08 | Wrong AI extraction enters research data and affects participants | M | M | Human verification gate; abstention; eval regression (D10 §4, §6) | L |
| DP-09 | Free-text clinical notes expose more than the study needs | H | M | Data minimisation at ingest; pseudonymisation of free text (FR-048) | M |
| DP-10 | Loss of node data or unavailable records | L | M | Backup and tested restore (NFR-02, §6); node runbook | L |

### 5.5 Measures summary

Measures are in §6 (security) and §7 (validation). Privacy-specific measures: pseudonymisation per site (DP-01), purpose-based access (DP-04), consent-filtered batches (DP-05), local AI (DP-03), data minimisation at ingest (DP-09), retention schedule **[OPEN]**.

### 5.6 Open DPIA items

Controller model per deployment; legal basis per study; retention periods; WMO route; DPO sign-off; hosting provider; the Art. 35(9) consultation with data subjects or their representatives where appropriate.

---

## 6. Security control set (NFR-02 mapped to NEN 7510 and ISO 27002:2022)

### 6.1 Threat model (lightweight, STRIDE over D8 trust boundaries)

| Boundary (D8 §4) | Main threats | Control (requirement) |
|---|---|---|
| TB1 User ↔ portal/API | Spoofing with forged tokens; privilege escalation between roles | OIDC with MFA (FR-001); server-side role and purpose checks; short-lived tokens; no tokens in query strings |
| TB2 Node ↔ central | Tampering with batches; interception; inbound access to the hospital | mTLS; signed batches; outbound-only connections from the node |
| TB3 Node ↔ hospital systems | Over-privileged read access to EHRs | Read-only service accounts; per-site allow-list |
| TB4 AI service ↔ API | Hallucinated or injected values written as data | AI is untrusted: API checks span equals stored text, field exists, document belongs to the participant (D10 §2 span check); service role can only post proposals |
| TB5 App ↔ DB and object store | Shared superuser; lateral movement | Only the API holds credentials; least-privilege database roles; separate roles for the AI service |
| TB6 Platform ↔ external EDC | Copyleft or proprietary code in core; unvetted integration | Service boundary; licence register gate in CI (license_register.md §3; D8 R4) |

Information disclosure (pseudonym key, identifiers in logs), repudiation (unchained audit), and denial of service (node outage) are covered by DP-01, DP-06 and DP-10.

### 6.2 Control mapping

Numbering follows ISO/IEC 27002:2022, on which NEN 7510-2:2024 is built. The eight healthcare-specific measures in NEN 7510-2 have no numbers in this document. They must be added from the licensed NEN text. `[TO VERIFY]`

| NFR-02 requirement | ISO 27002:2022 controls | NEN 7510 / 7513 note | Owner | Demo state (fact only) |
|---|---|---|---|---|
| Encryption in transit | 8.24 use of cryptography; 5.14 information transfer | TLS on all internal and external links | CTO / DevOps | TLS for external calls; internal links to be confirmed |
| Encryption at rest | 8.24; 8.10 deletion | Encrypted volumes and backups | DevOps | Not confirmed |
| MFA and institutional SSO | 5.17 authentication information; 8.5 secure authentication | NEN 7510-2 identity measures | Engineer | Keycloak planned (D8 §7); demo auth to be reviewed |
| RBAC and ABAC | 5.15 access control; 5.18 access rights; 8.2 privileged access rights; 8.3 information access restriction | NEN 7510 access measures | Engineer | Roles in demo; attribute checks planned (FR-063) |
| Tenant and institution isolation | 8.22 segregation of networks; 8.3 | Purpose and site scoping | Engineer | Not yet implemented beyond roles |
| Secrets management | 5.17; 8.24 (key management); 8.4 access to source code | No secrets in repo or logs | DevOps | Demo secrets in local env files; production vault required |
| Secure SDLC | 8.25 secure development lifecycle; 8.26 application security requirements; 8.27 secure architecture; 8.28 secure coding | Change control | Engineer / CTO | Partly in place (QA, CI tests); to formalise |
| SAST, DAST, dependency and container scanning, SBOM | 8.29 security testing in development and acceptance; 8.8 technical vulnerabilities; 8.9 configuration management; 5.19–5.22 supplier controls | SBOM per pinned commit (license_register.md §1) | Security | Scanning to be scheduled; SBOM not yet produced |
| Backup and tested restore | 8.13 information backup; 8.14 redundancy of information processing facilities | NEN 7510 continuity | DevOps | Backup scripts exist; restore not tested |
| Continuity and DR | 5.29 information security during disruption; 5.30 ICT readiness for business continuity | Tested plan | DevOps | Not tested |
| Incident response | 5.24 planning; 5.25 assessment; 5.26 response; 5.27 learning; 5.28 evidence | Breach notification within 72 h to the AP (GDPR Art. 33) `[GK]` | Security | Plan to be written |
| Security monitoring | 8.15 logging; 8.16 monitoring activities; 8.17 clock synchronisation | NEN 7513 logging of access to records | Security | Partial (audit chain) |
| Tamper-evident audit logs | 8.15 logging; 5.28 evidence | Hash chain (demo, D10 §2); external head anchor required (D8 R6) | Engineer | Hash chain and local append-only anchor log present (`backend/app/audit.py`); off-system anchor not built |
| Network security | 8.20 networks security; 8.21 security of network services; 8.22 segregation | Outbound-only node connections (TB2) | DevOps | Compose-level only |
| Malware and endpoint protection | 8.7 protection against malware; 8.1 user endpoint devices | Standard NEN controls | IT | Not in scope for the demo |
| Penetration testing | 8.29; 8.34 protection of information systems during audit testing | Annual test (07 §4) | Security | Not scheduled |
| EU-only hosting | 5.23 information security for use of cloud services; 5.31 legal, statutory and contractual requirements | NEN 7510 supplier controls | Security + counsel | Provider **[OPEN]** (D8 R8, Q4) |
| Data minimisation and pseudonymisation | 8.11 data masking; 5.34 privacy and PII protection | Pseudonymisation per site | Interop + DPO | Demo HMAC pseudonymisation; production key process required |
| Documented operating procedures | 5.37 documented operating procedures; 5.36 compliance with policies | NEN 7510-1 management system | Security | Runbook exists (`ops/RUNBOOK.md`) |
| Supplier and third-party security | 5.19–5.22 | Vendor and processor register | Security | Not yet produced |

### 6.3 Gaps this mapping shows

The most material production gaps are: external anchoring of the audit chain (DP-06, D8 R6); site and tenant scoping (DP-04); a tested restore (DP-10); a per-site pseudonym key process (DP-01); a provider with a confirmed NEN 7510 scope (D8 R8). Each goes into D15 as an open item, with an owner from the table above.

### 6.4 Demo security review

The demo review (`deliverables/security_review_demo_v3.md`) lists findings for the local demo. Per the Board's instruction for the demo, this document does not gate the demo on those findings and does not track them here. The production requirements above are the relevant control set. If the Board wants the demo findings in the regulatory file, that is a separate request.

---

## 7. Validation approach

### 7.1 Principles

- Risk-based validation under the EMA guideline on computerised systems in clinical trials and ICH E6(R3). Validation effort scales with GxP impact. `[GK]`
- Requirement → test → evidence chain built from D6 IDs (FR, NFR) into the repo and CI from day one (NFR-11; 07 §5).
- Each release reproducible: pinned container images, model and prompt versions, and migration scripts in version control.

### 7.2 GAMP 5 category per component (proposed)

| Component | GAMP 5 category (proposed) | Validation depth |
|---|---|---|
| Operating system, containers, PostgreSQL | 1 (infrastructure) | Version and configuration record; vendor evidence |
| Keycloak, HAPI or Medplum (configured) | 4 (configured product) | Configuration spec and OQ tests |
| Custom API, review UI, audit chain, exports (D8 containers) | 5 (custom) | Full: URS, FS, design spec, unit and integration tests, OQ, PQ |
| Extraction providers (`rules`, `ollama`) and prompt registry | 5 (custom) with model component | Full, plus D10 §6 eval as acceptance evidence |
| Local LLM weights (`qwen2.5:7b-instruct`) | Treated as a configured input | Version pin, hash, licence record, eval regression on change |

### 7.3 Deliverables per release

- **URS:** 04 requirements, D6 matrix (the IDs are the URS).
- **Functional specification:** per container, from D8.
- **Risk assessment:** per feature, with severity, likelihood and detectability; links to DP-xx and R-REG-xx.
- **Test plan and traceability matrix:** D6 ID → test case → result → release. Gaps are reported, not hidden.
- **IQ/OQ/PQ** for the production node: IQ (install record), OQ (functional tests), PQ (site-representative data after Gate 3).
- **Change control:** every change to a model, prompt, provider, mapping or schema reruns the D10 eval and the traceability check.
- **E-signatures:** the PI and monitor sign-offs (FR-026) need signed records linked to the user, time and meaning of the signature. This is the analogue of Annex 11 and Part 11 controls, to be applied as a design requirement.

### 7.4 Status of demo validation (facts only)

From D10 §7: AC-1 to AC-5 are measured. AC-6 is code-verified; its API run is pending. AC-8 was measured once; its repeat is pending. AC-9 has a per-document measurement; its repeat is pending. AC-7 and AC-10 are pending. The demo is not a validated system and no validation claim may be made. This matches `demo_script.md` §0.

---

## 8. Licence register (regulatory view)

The full register is `deliverables/license_register.md` (T05) and `deliverables/D3_s2_open_source_assessments.md`. This section records the regulatory decisions taken from it and the gaps found.

| Component | Licence class | Regulatory decision |
|---|---|---|
| REDCap | E (proprietary EULA, non-commercial research only) | External integration only (FR-036). Never bundled. Counsel to confirm the pilot's use is permitted |
| OpenStudyBuilder | C (GPL-3.0) | Separate service or model-only reference. Never linked into the core |
| DataSHIELD, OpenSAFELY | C (GPL) | Separate service only |
| Metabase | D (AGPL-3.0) | Avoid; use an Apache alternative (Superset) or service boundary with source-offer plan |
| OpenClinica CE, LibreClinica | B (LGPL-3.0) | Integrate via API; no modified library in core |
| OncoKB | E | External; licence fee possible (Gate 3 spend). Needs counsel check before use |
| SNOMED CT | Terminology licence | Member-country registration with the national release centre before use with pilot data (license_register.md §4) |
| Athena vocabularies | Upstream terms | Each vocabulary keeps its own terms; do not treat the download as a licence |
| OMOP CDM, Keycloak, HAPI, Medplum, OpenTelemetry | A (Apache-2.0 / permissive) | Embed with notices |

### 8.1 Gaps in the register

- **Local LLM weights.** `qwen2.5:7b-instruct` is not in the register. The weights licence must be recorded by exact model id and hash. The 7B Qwen2.5 instruct weights are reported under Apache-2.0 `[VERIFIED: Hugging Face repo metadata; NVIDIA model card]`.
- **Ollama** runtime licence (MIT `[GK]`, from knowledge only; no primary source fetched) is not recorded.
- **SNOMED CT registration** route for the pilot country is listed as open in the register (§5 item 4).

### 8.2 Open licence questions (counsel)

Items 1–9 in `license_register.md` §5 are carried forward. The regulatory-relevant ones are: core licence policy (copyleft acceptable or not), REDCap and OncoKB budget, SNOMED route, and the Form.io and SurveyJS commercial add-on terms.

---

## 9. Top regulatory and security risks with mitigations

| ID | Risk | Severity | Mitigation | Owner | Escalation |
|---|---|---|---|---|---|
| R-REG-01 | Intended-purpose drift: demo, pitch or grant text says "recommends", "matches" or "decision support" | High | Claims review gate before any external material; intended-purpose table (§2.2) signed | Product + Regulatory | CEO for legal review if a claim is published |
| R-REG-02 | Matching or treatment features built before MDR classification | High | NFR-04 gate; no build of IP-10 or IP-11 in MVP; roadmap note in D14 | CTO + Regulatory | Board at Gate 2 |
| R-REG-03 | Pseudonymised data treated as anonymous, or processed outside agreement | High | Z2 rule; DPIA DP-02; no export without logged approval | DPO | Counsel |
| R-REG-04 | Controller model unresolved for multicentre pooling | High | Decide joint vs separate controllership before Gate 3 | Counsel + DPO | Board |
| R-REG-05 | Non-synthetic data used before DPIA, legal basis and hosting are settled | Critical | Gate 3 blocks all non-synthetic data; D8 §6 rule | Board | Board |
| R-REG-06 | AI extraction errors enter research data | Medium | Human gate; abstention; D10 eval regression; per-site monitoring | Applied Research + Regulatory | None |
| R-REG-07 | Copyleft or proprietary component embedded in core | Medium | Licence register CI gate; service boundary | CTO | None |
| R-REG-08 | AI Act and EHDS timelines shift again | Low | Re-check against the Official Journal each quarter; design for Annex I date (2 Aug 2028) | Regulatory | None |
| R-REG-09 | Hosting provider without NEN 7510 scope or EU-only guarantee | High | Provider decision before Gate 3 (D8 R8, Q4) | CTO + Regulatory | Board |
| R-REG-10 | Demo mistaken for validated system | Medium | Demo labels (`demo_script.md` §0); no validation claim | Product | None |

Security escalation rule (role brief): any finding that is actively exploitable in production or a release candidate goes to the CTO at once. None is identified in this document. No finding here has legal or customer-disclosure implications requiring CEO escalation by itself. Counsel review is the route for that.

---

## 10. Open questions for D15 (T19)

1. Which controller model applies per deployment option, and is pooling joint or separate? (§5.3)
2. Legal basis per study: Art. 9(2)(j) with UAVG, or explicit consent? WMO or code-of-conduct route? (§5.2)
3. Retention periods for pseudonymised data, audit logs and node data. (§5.1)
4. Is IP-09 (eligibility pre-screening) research-only, and does it need an MDR decision? (§3.2)
5. Is a retrospective data-use study under WMO or under the Dutch code of conduct? (§5.2)
6. Does the AI Act Art. 2(6) research exclusion cover a hospital deployment for a live study? (§4.3)
7. Which hosting provider holds an NEN 7510 scope that covers the node and central layer? (D8 R8)
8. What is the licence and hash of the local LLM weights in use? (§8.1)
9. Which NEN 7510-2 healthcare-specific measures apply, from the licensed text? (§6.2)
10. Who owns the DPIA sign-off and the Art. 36 decision if residual risk stays high? (§5.6)
11. Is the SNOMED CT national registration complete for the pilot country? (license_register §5 item 4)
12. Does the Dutch health-research code of conduct allow secondary use of pseudonymised data without new consent for the pilot? (§5.2)
13. Is an off-system external anchor for the audit chain specified and owned? The local anchor log is not an external anchor. (§6.2; D8 R6)
14. Is site and institution scoping enforced server-side for every query path, and is it tested? (§5.4 DP-04; §6.3)
15. Has the restore procedure been tested end to end on the node and central layer? (§6.3; DP-10)
16. Who owns the per-site pseudonym key process, including storage, rotation and access? (§6.3; DP-01)
17. Which EMA computerised-systems guideline text version and which EHDS Regulation (EU) 2025/327 dates apply? Neither is verified yet. (§2.1; §7.1)
18. What is the wording of AI Act Art. 4 after Regulation (EU) 2026/1744, from the Official Journal? (§4.1)

---

## 11. Sources and evidence

### 11.1 Internal sources (access 2026-11-22)

- `00_README_INDEX.md` (rules), `02_YAMICC_INTEL.md` (intel, conflict table), `04_REQUIREMENTS_SPEC.md` (IDs and NFRs), `07_REGULATORY_SECURITY.md` (framework list, risk areas), `09_AGENT_ORG_AND_TASKS.md` §2, §5 (role brief, definition of done).
- `deliverables/D6_requirements_matrix.md` (NFR decisions, traceability), `deliverables/D8_reference_architecture.md` (trust boundaries, deployment options, risks R1–R8), `deliverables/D9_canonical_model_standards.md`, `deliverables/D10_ai_architecture_evaluation.md` (AI architecture, eval, AC-1 to AC-10).
- `deliverables/license_register.md` (T05), `deliverables/demo_script.md` §0 and Q5 (MDR claim), `deliverables/security_review_demo_v3.md` (demo scope; not gated here).
- Code search for treatment or matching logic in `app/lib` and `backend/app` (no matches for recommendation or matching features).

### 11.2 External sources (verified 2026-11-22)

- Regulation (EU) 2026/1744, Digital Omnibus on AI: https://www.regulation-ai.eu/en/omnibus/ ; https://www.aiacto.eu/en/blog/digital-omnibus-ai-act-report-2027 ; https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes
- MDCG 2019-11 Rev.1 (June 2025): https://health.ec.europa.eu/latest-updates/update-mdcg-2019-11-rev1-qualification-and-classification-software-regulation-eu-2017745-and-2025-06-17_en
- NEN 7510-1:2024 and NEN 7510-2:2024: https://www.nen.nl/nen-7510-1-2024-nl-331311 ; https://www.dnv.nl/nieuws/2024/nieuwe-versie-nen-7510/ (these pages do not mention A1:2026 or the 1 June 2026 designation).
- A1:2026 to NEN 7510-2 and its designation from 1 June 2026: Staatscourant nr. 17743 (read as a search snippet; URL to add after the notice is opened).

### 11.3 Tagged but not yet verified `[GK]`

Still unverified: IVDR Annex VIII Rule 6 class (text to read); AI Act Art. 4 wording after 2026/1744; Art. 50(2) grace period (aiacto.eu only); WMO route; EMA computerised-systems guideline version; EHDS Regulation (EU) 2025/327 dates; ISO 27002:2022 control numbers (from knowledge, no primary source fetched); Ollama licence (MIT, from knowledge only); NEN A1:2026 designation (search snippet only).

Confirmed in the T21 review (CEL-1825): MDR Annex VIII Rule 11 thresholds; AI Act Art. 2(6) and 2(8) roles as corrected in §4.3; GDPR Art. 9, 26, 33, 35, 36; UAVG Art. 24; Qwen2.5-7B-Instruct under Apache-2.0.

Each still-unverified item needs a primary-source check before the document is relied on.

---

## 12. Definition of done (09 §5) — status

| Check | Status |
|---|---|
| Sources cited with access date | Done for external items (2026-11-22); internal items listed in §11.1 |
| Evidence labels present | Done (`[VERIFIED]`, `[GK]`, `[INFERRED]`, `[OPEN]`, `[TO VERIFY]`) |
| Conflicts flagged, not hidden | Done: input C's high-risk framing vs 07 §3; HIPAA vs 04 NFR-01; AI Act timeline (verified, §4.1); Annex I vs demo claims (§2.2) |
| Requirement IDs consistent with 04 | Done; D6 IDs used for features |
| Reviewed by Fact-Checker (T21) | Done: CEL-1825 verdict PASS WITH FIXES. Fixes applied in v2 (see the list below). Remaining unverified items are in §11.3 |
| Open questions added to D15 | Listed in §10; to hand to T19 |
| Legal sign-off | **Not claimed.** Counsel and DPO review required (07 preamble) |

### 12.1 T21 fixes applied in v2

- MDCG 2019-11 Rev.1: removed the unsupported "new treatment-purpose examples" claim (§3, item 3).
- NEN 7510: A1:2026 belongs to part 2; designation date tagged `[TO VERIFY]` pending the Staatscourant notice (§1, §2.1, §11.2).
- IVDR Rule 6: removed the "at least class C" claim; class to be read from the text (§3.2, item 4).
- AI Act research exclusion: corrected from Art. 2(8) to Art. 2(6); Art. 2(8) is pre-market R&D (§4.3, §10 Q6).
- AI Act Art. 50(2): added the aiacto.eu grace period to 2 Dec 2026, to confirm in the Official Journal (§4.1).
- AI Act Art. 4: flagged as revised by 2026/1744 with unclear wording (§4.1; §10 Q18).
- Audit chain: local append-only anchor log exists (`backend/app/audit.py`); off-system anchor not built (§6.2).
- DP-04: removed the SEC-07 reference, which this document does not track (§5.4).
- §7.4: AC-6, AC-7, AC-8, AC-9 and AC-10 status now matches D10 §7.
- §10: added Q13 to Q18 (off-system anchor, site scoping, tested restore, pseudonym key process, EMA and EHDS versions, Art. 4 wording).
- §8: Qwen2.5 licence now verified from Hugging Face and NVIDIA metadata; Ollama still `[GK]`.
- §11.3: split into verified, confirmed and still-unverified items.
