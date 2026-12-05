# Epic MVP-E05: Regulatory Compliance, NEN 7510 / ISO 27001 Security, AI Governance, Computerized System Validation (CSV) & Bilingual Accessibility

**Version:** MVP (MVP B + Thin A — Functional MVP & Single-Site Controlled Pilot)
**Traceability:** `FR-058`, `FR-059`, `NFR-01`, `NFR-02`, `NFR-03`, `NFR-04`, `NFR-05`, `NFR-06`, `NFR-07`, `NFR-08`, `NFR-09`, `NFR-10`, `NFR-11`, `NFR-12`, `UI-012`, `07_REGULATORY_SECURITY.md` §1–7, `deliverables/D4_capability_gap.md` (`C13`, `G4`), `deliverables/D8_reference_architecture.md` §7, §10

---

## US-MVP-040: GDPR / UAVG Privacy Controls, Retention Policy Enforcement & Audit Pack Export (`NFR-01`, `UI-012`)

- **Version Target:** MVP (Required before any Phase 3 Controlled Hospital Pilot / Gate 3)
- **Role(s):** `R10` Admin / Compliance Officer / DPO, `R11` Monitor / Auditor
- **Requirement / Screen / Workflow Refs:** `FR-020`, `FR-027`, `FR-038`, `FR-063`, `NFR-01`, `UI-012` (Administration), `07_REGULATORY_SECURITY.md` §1, `deliverables/D5_users_workflows.md` §4.2 (`R10`)
- **Priority:** P0

### User Story
> **As a** hospital Data Protection Officer or compliance officer (`R10`),
> **I want** `UI-012` (Administration & Compliance) to manage study-specific GDPR/UAVG governance artefacts (controller/processor role assignments, legal basis + Article 9 condition, DPIA reference, METC/CCMO ethics approval reference, and statutory retention periods such as the 25-year EU CTR 536/2014 clinical trial master file retention rule with legal-hold protection) and generate a one-click **Regulatory Audit Evidence Pack** (access matrix, consent log, hash-verified audit trail, mapping versions, and AI model/prompt history),
> **so that** we can prove GDPR/UAVG, Dutch WMO/CCMO, EU CTR 536/2014, and ICH E6(R3) compliance during an inspection without manually reconstructing logs (`D5` §4.2 `R10`).

### Acceptance Criteria
1. **Given** `UI-012` (Administration), **when** a new study or site is activated for a controlled pilot (after Gate 3 approval), **then** the system requires recording the METC/CCMO approval identifier, legal basis (GDPR Art. 6 + Art. 9(2)(a)/(i)/(j) / UAVG), controller/processor matrix, DPIA status, and retention period (defaulting to 25 years for EU CTR 536/2014 trials) before real patient data ingestion can be enabled.
2. **Given** the retention policy engine in `UI-012`, **when** a study is within its active statutory retention period or under a legal hold, **then** automated or manual deletion of study records and audit logs is blocked (`WF-09` step 6); when the retention period expires and no legal hold exists, an auditable archival/disposal workflow is triggered.
3. **Given** an inspection or audit request, **when** `R10` or `R11` clicks `Generate Compliance Audit Pack` in `UI-012`, **then** the system exports a signed, checksummed evidence bundle containing the user/role delegation log, consent history (`UI-013`), full hash-chain verification report (`/audit/verify`), and active model/prompt/mapping versions.

---

## US-MVP-041: NEN 7510 / 7512 / 7513 & ISO 27001 Security Controls, Encryption & EU-Only Hosting (`NFR-02`)

- **Version Target:** MVP
- **Role(s):** `R10` Admin / Compliance Officer / CISO, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `NFR-02`, `07_REGULATORY_SECURITY.md` §4, `deliverables/D8_reference_architecture.md` §4, §6, §7
- **Priority:** P0

### User Story
> **As a** hospital CISO (`R10`),
> **I want** the platform to enforce TLS 1.3 / mTLS encryption in transit, AES-256 encryption at rest for all databases, object stores (`MinIO`/S3), and backups, HSM/Vault/OpenBao secret management, NEN 7513-compliant logging, tested backup-and-restore runbooks, and sovereign EU-only hosting (or hospital on-prem hosting),
> **so that** the platform passes a Dutch hospital NEN 7510 / ISO 27001 security assessment (`08` §3 Phase 3 exit criterion).

### Acceptance Criteria
1. **Given** any network communication across `TB1` (User ↔ Portal/API), `TB2` (Hospital Node ↔ Central Layer), or `TB5` (App ↔ Postgres/FHIR/MinIO), **when** deployed outside localhost demo mode, **then** TLS 1.2+/1.3 (and mutual TLS on `TB2`) is mandatory, HSTS and strict `Content-Security-Policy` headers are set, and plain HTTP connections are rejected.
2. **Given** all persistent data stores (PostgreSQL, FHIR store, MinIO/S3 document store, audit anchors, and backups) and secret keys (`JWT`/OIDC signing keys, `PSEUDONYM_KEY`, `AUDIT_HMAC_KEY`), **when** provisioned, **then** storage volumes are encrypted at rest, keys reside in HashiCorp Vault / OpenBao or cloud KMS (`D8` §7), and automated encrypted backup + restore verification runs on schedule.
3. **Given** any central coordination components in Option B, **when** hosted, **then** all compute, storage, backups, and telemetry remain strictly inside sovereign EU jurisdictions (`NFR-02`).

---

## US-MVP-042: EU AI Act Governance, Subgroup/Site Bias Monitoring & MDR Non-Device Boundary Enforcement (`NFR-03`, `NFR-04`, `FR-059`)

- **Version Target:** MVP
- **Role(s):** `R10` Compliance / Regulatory Lead, `R5` Clinical Data Manager, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-058`, `FR-059`, `NFR-03`, `NFR-04`, `07_REGULATORY_SECURITY.md` §3, `deliverables/D4_capability_gap.md` (`G1`, `G4`)
- **Priority:** P0

### User Story
> **As a** regulatory and AI governance lead (`R10`),
> **I want** every AI feature in the MVP to carry an explicit machine-readable **Intended Purpose Statement** (classifying MVP document→eCRF extraction and terminology mapping as research documentation/administrative automation outside EU MDR Rule 11 clinical decision support, `NFR-04`), enforce mandatory human verification (`FR-052`), and continuously monitor extraction accuracy, false-positive/false-negative rates, abstention rates, reviewer override rates, and reviewer time saved **broken down per eCRF field, per hospital site, and per demographic subgroup** (`FR-059`, `NFR-03`),
> **so that** we meet EU AI Act transparency, human-oversight, and subgroup-bias monitoring obligations while strictly preventing uncertified medical-device decision support from creeping into the MVP.

### Acceptance Criteria
1. **Given** the `/ai-quality` governance dashboard and model registry, **when** any AI model or prompt version is registered, **then** it requires an approved `intendedPurpose` metadata record (`"Research data capture & administrative documentation support only — not for individual clinical diagnosis or treatment decisions"`), model card, training/evaluation provenance, and change-control approval before activation (`NFR-03`, `NFR-04`).
2. **Given** ongoing human review decisions in `UI-005` (`accept`, `correct`, `reject`, `defer`) and gold-set evaluations, **when** `/ai-quality` aggregates metrics (`FR-059`), **then** it computes and displays:
   - Precision, recall, F1, false-positive rate (FP), false-negative rate (FN), and abstention rate **per eCRF field** and **per hospital site** (`SITE-01`, `SITE-02`, `SITE-03`).
   - Subgroup performance stratified by age band and sex (`NFR-03` bias/subgroup monitoring) to detect if extraction accuracy degrades on specific patient subgroups or hospital report templates.
   - Empirical **reviewer burden** (median review seconds per accepted/corrected value and human override rate).
3. **Given** any feature request that crosses into individual patient treatment recommendation, diagnostic scoring, or therapeutic trial-matching (`FR-074`..`076`), **when** evaluated, **then** a hard architectural and governance gate (`NFR-04`) blocks deployment until a formal EU MDR Rule 11 (MDCG 2019-11) & EU AI Act High-Risk classification decision and QMS path are approved.

---

## US-MVP-043: Computerized System Validation (CSV / GAMP 5) & Automated Requirements Traceability Matrix (`NFR-11`)

- **Version Target:** MVP (Built into repo & CI from day one)
- **Role(s):** `R10` Compliance / QA Lead, `R11` Monitor / Auditor, CTO
- **Requirement / Screen / Workflow Refs:** `NFR-11`, `07_REGULATORY_SECURITY.md` §5, `deliverables/D4_capability_gap.md` (`C13`, `G4`), `deliverables/D8_reference_architecture.md` §2, §7
- **Priority:** P0

### User Story
> **As a** validation and quality assurance lead (`R10`, `R11`),
> **I want** our repository and CI pipeline to maintain an automated **Requirements Traceability Matrix (RTM)** linking every canonical requirement ID (`FR-001`..`FR-082`, `NFR-01`..`NFR-12`) and user story (`US-V3-*`, `US-V4-*`, `US-MVP-*`) to its automated unit/integration/E2E test cases and build test-execution evidence (generating GAMP 5 / ICH E6(R3) / EU GMP Annex 11 IQ/OQ/PQ validation evidence packages on every tagged release),
> **so that** validation readiness (`NFR-11`, `G4`) is generated continuously by CI rather than bolted on as manual paperwork after development.

### Acceptance Criteria
1. **Given** every automated test in `backend/tests/` and `app/test/` (and future web portal tests), **when** tagged with requirement and user-story markers (e.g., `@pytest.mark.req("FR-052", "US-V3-043")`), **then** the CI pipeline runs the test suite and generates a machine-verified **Requirements Traceability Matrix (`RTM.md` / `rtm.json`)** proving `Requirement ID → User Story → Test Case → Pass/Fail Evidence → Commit SHA`.
2. **Given** a tagged release candidate, **when** the release pipeline executes, **then** it produces a signed **Validation Evidence Package** containing:
   - User Requirements Specification (URS) & Functional Specification (FS) snapshot.
   - GAMP 5 Risk Assessment per feature (including AI extraction safety rails).
   - Installation Qualification (IQ: container digests, DB schema migrations, CycloneDX SBOM), Operational Qualification (OQ: automated API, span-check, role-gate, ODM-XSD, and hash-chain tamper tests), and Performance Qualification (PQ: gold-set AI evaluation report and E2E workflow tests).

---

## US-MVP-044: Full Bilingual (Dutch + English) UI Localization & WCAG 2.2 AA Accessibility (`NFR-08`)

- **Version Target:** MVP
- **Role(s):** All users (`R1`–`R13`), specifically Dutch clinical site staff (`R2`, `R3`, `R4`)
- **Requirement / Screen / Workflow Refs:** `NFR-08`, `05_UX_UI_SPEC.md` §1, `D7_demo_screens.md` §2.10, §6.1, `deliverables/D5_users_workflows.md` §7.3
- **Priority:** P0

### User Story
> **As a** Dutch research nurse (`R4`), study coordinator (`R2`), or treating clinician (`R3`),
> **I want** the entire user interface, validation messages, eCRF labels, and keyboard shortcuts to support instant switching between **Nederlands (`NL`)** and **English (`EN`)** via a complete localization system (`l10n` ARB/JSON catalogs, replacing the V3 demo's English-only strings) while passing automated and manual **WCAG 2.2 AA** accessibility audits,
> **so that** Dutch hospital staff can work natively in Dutch alongside Dutch EHR documents while international monitors and sponsors can inspect the same study in English.

### Acceptance Criteria
1. **Given** the `EN | NL` language switcher in the shell top bar / user preferences, **when** a user switches between `NL` and `EN`, **then** all navigation labels, status pills (`AI · Niet geverifieerd` / `AI · Unverified`, `Geverifieerd · Geaccepteerd` / `Verified · Accepted`), table headers, validation errors, and dialog prompts switch language immediately without losing screen state.
2. **Given** WCAG 2.2 AA conformance checks (`NFR-08`) across all MVP screens (`UI-001`, `UI-002`, `UI-004`, `UI-005`, `UI-006`, `UI-007`, `UI-008`, `UI-011`, `UI-012`, `UI-013`), **when** audited, **then**:
   - Every text/background pair meets `≥ 4.5:1` contrast and every UI boundary/control meets `≥ 3:1` contrast.
   - Focus rings (`3 px #005BB8` with `2 px` white offset) are always visible and never obscured by sticky headers (WCAG 2.2 2.4.11 Focus Not Obscured).
   - All interactive targets meet `≥ 24×24 px` minimum (`≥ 40×40 px` for primary actions, WCAG 2.2 2.5.8 Target Size).
   - 200% text scaling (`MediaQuery.textScaler`) causes zero clipped text or horizontal page scrolling.
   - Screen readers (`VoiceOver` / `NVDA`) announce all verification state transitions (`SemanticsService.announce`), confidence bands, and evidence spans.

---

## US-MVP-045: OSI-Approved Permissive Core Licensing, Public Documented APIs & Low-Cost Academic Footprint (`NFR-09`, `NFR-12`)

- **Version Target:** MVP
- **Role(s):** CTO, `R6` Hospital Data Engineer, `R10` Compliance / Legal Lead
- **Requirement / Screen / Workflow Refs:** `NFR-09`, `NFR-12`, `07_REGULATORY_SECURITY.md` §6, `deliverables/D3_s2_open_source_assessments.md`, `deliverables/license_register.md`, `deliverables/D8_reference_architecture.md` §7, §10 (`R4`, `D8-Q15`)
- **Priority:** P0

### User Story
> **As an** academic clinical research group or hospital IT lead (`R6`, `R10`),
> **I want** the platform core to be licensed under an OSI-approved permissive open-source license (Apache 2.0), expose public documented REST and HL7 FHIR R4 APIs (`openapi.json` + FHIR `CapabilityStatement` + Implementation Guide), enforce a CI license-register gate that keeps any copyleft (`AGPL`/`GPL`) or non-OSI components strictly behind replaceable service boundaries, and run on commodity hardware without any mandatory proprietary software licenses,
> **so that** small academic and rare-cancer networks can deploy, audit, and extend the platform without vendor or low-code (Mendix) lock-in (`NFR-09`, `NFR-12`).

### Acceptance Criteria
1. **Given** the platform repository and CI pipeline, **when** dependencies are added or updated, **then** an automated license check verifies every dependency against `deliverables/license_register.md` and fails the build if any strong-copyleft (`GPL`/`AGPL`) or source-available/proprietary library is linked into the Apache-2.0 core (`D8` §10 `R4`).
2. **Given** the platform's public APIs, **when** inspected, **then** a complete, committed OpenAPI 3.1 specification (`openapi.json`, tested for staleness in CI) and FHIR R4 Implementation Guide document every REST and FHIR endpoint.
3. **Given** a single-hospital pilot or academic research group (`NFR-12`), **when** deploying the full MVP stack, **then** zero paid/proprietary software licenses (no Mendix, no commercial database, no mandatory paid LLM API) are required to run the platform end-to-end.
