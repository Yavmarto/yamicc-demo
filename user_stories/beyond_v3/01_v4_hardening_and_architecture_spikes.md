# Epic V4-E01: V4 Hardening, Security Remediation (`SEC-05`..`SEC-19`), Architecture Spikes & Complete Review Flows

**Version:** V4 (Post-V3 Technical Hardening & Pre-MVP Architecture Spikes)
**Traceability:** `deliverables/security_review_demo_v3.md` (`SEC-05`..`SEC-19`), `deliverables/D8_reference_architecture.md` §8, §10 (Spikes 1–4), `deliverables/D9_canonical_model_standards.md` §7, `D7_demo_screens.md` §2.6–2.7, `D7b_visual_direction.md` §5.4 (`UI-005` Batch & Conflict Compare), `FR-038`, `FR-040`, `FR-047`, `FR-052`, `FR-063`, `NFR-02`, `NFR-11`

---

## US-V4-001: PHI Read-Access Audit Logging (`SEC-06`)

- **Version Target:** V4
- **Role(s):** `R10` Admin / Compliance Officer, `R11` Monitor / Auditor
- **Requirement / Screen / Workflow Refs:** `FR-038`, `NFR-01` (ICH E6(R3) / EU GMP Annex 11), `NFR-02` (NEN 7510/7513 access logging), `deliverables/security_review_demo_v3.md` (`SEC-06`)
- **Priority:** P0

### User Story
> **As a** compliance officer (`R10`),
> **I want** read access to PHI-bearing or pseudonymised clinical resources (`GET /participants`, `GET /participants/{id}`, `GET /documents/{id}`, `GET /participants/{id}/ecrf`, `GET /extractions`, `GET /audit`) to emit throttled read-audit events into the audit log,
> **so that** the platform provides non-repudiation for who viewed which patient record, source report, or eCRF and when, satisfying NEN 7513 and EU GMP Annex 11 access-logging expectations.

### Acceptance Criteria
1. **Given** an authenticated user (`nurse`, `pi`, or `monitor`) requests `GET /documents/{id}`, `GET /participants/{id}`, or `GET /participants/{id}/ecrf`, **when** the backend serves the resource, **then** an access event (`document.read`, `participant.read`, `ecrf.read`) with actor, role, entity ID, participant ID, and timestamp is recorded in the audit store.
2. **Given** repeated polling or rapid refreshes of the same entity by the same user session within a short deduplication window (e.g., 60 seconds), **when** read-audit logging runs, **then** duplicate read events within the window are coalesced/throttled so polling does not flood the clinical decision audit trail.
3. **Given** `/audit`, **when** the user toggles `"Hide read/sign-in events"`, **then** clinical state changes (`extraction.decision`, `ecrf.value_set`) can be viewed separately from high-volume read access logs.

---

## US-V4-002: Site & Study Scoping + Least-Privilege Service/Monitor Boundaries (`SEC-07`, `SEC-17`)

- **Version Target:** V4
- **Role(s):** `R10` Admin / Compliance Officer, `R1` Principal Investigator, `R11` Monitor, AI Service (`service`)
- **Requirement / Screen / Workflow Refs:** `FR-001`, `FR-005`, `FR-060`, `FR-063`, `NFR-02`, `deliverables/security_review_demo_v3.md` (`SEC-07`, `SEC-17`)
- **Priority:** P0

### User Story
> **As a** compliance officer (`R10`),
> **I want** every user account to carry explicit `site_id` and `study_id` scopes enforced on every database query, the `service` role restricted strictly to AI run endpoints (`/runs*`, `/documents/{id}`, `/participants/{id}/ecrf`), and the `monitor` role prohibited from pushing bundles back to the hospital FHIR server or altering external state,
> **so that** multi-site tenant isolation and least-privilege boundaries are enforced at query time.

### Acceptance Criteria
1. **Given** a site user (`nurse` or `pi`) scoped to `SITE-01`, **when** they call `GET /participants` or `GET /extractions`, **then** the backend filters results to `site_id = 'SITE-01'` and returns `403 Forbidden` if they request a participant belonging to `SITE-02` without cross-site authorization.
2. **Given** the `service` role token used by the AI worker, **when** it attempts to call `GET /export/odm`, `GET /export/fhir/{id}`, `GET /audit`, or `GET /studies/{id}/dashboard`, **then** the backend rejects the call with `403 Forbidden`.
3. **Given** a user with `role = monitor`, **when** they attempt `POST /export/fhir/{id}/push` (write-back to hospital FHIR server), **then** the backend rejects the call with `403 Forbidden` (restricting external FHIR write-back to `pi` / authorized site roles).

---

## US-V4-003: Single-Use SSE Tickets, Log Redaction & Auth Rate-Limiting (`SEC-05`, `SEC-08`, `SEC-11`)

- **Version Target:** V4
- **Role(s):** `R10` Admin / Compliance Officer, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-001`, `NFR-02`, `deliverables/security_review_demo_v3.md` (`SEC-05`, `SEC-08`, `SEC-11`)
- **Priority:** P0

### User Story
> **As a** security engineer (`R10`),
> **I want** query-string authentication (`?access_token=`) eliminated from general REST endpoints and replaced on the SSE endpoint (`/runs/{id}/events`) with a 60-second single-use ticket, access logs scrubbed of any tokens, `/auth/login` rate-limited with Argon2id / 600,000-iteration PBKDF2-HMAC-SHA256 (16-byte salt) and per-user credentials, and JWTs hardened with `iss`, `aud`, `iat`, `jti`, and revocation support,
> **so that** bearer credentials never leak into access logs or browser history and brute-force attacks are blocked.

### Acceptance Criteria
1. **Given** any REST endpoint other than `/runs/{id}/events`, **when** a client passes `?access_token=<jwt>` without an `Authorization: Bearer` header, **then** the endpoint rejects the request with `401 Unauthorized`.
2. **Given** the SSE stream `/runs/{id}/events`, **when** the client connects, **then** it exchanges its Bearer JWT via `POST /auth/sse-ticket` for a 60-second single-use opaque ticket and connects with `?ticket=<opaque>`, and access logging redacts query strings.
3. **Given** `POST /auth/login`, **when** more than 5 failed login attempts occur from the same IP/username within 60 seconds, **then** the endpoint returns `429 Too Many Requests` and logs an `auth.rate_limited` security event.
4. **Given** password hashing in `security.py`, **when** user passwords are stored or verified, **then** PBKDF2-HMAC-SHA256 uses `≥600,000` iterations with a 16-byte (128-bit) random salt (or Argon2id), and the `ai` service account uses a separate non-interactive machine credential rather than a shared human password.

---

## US-V4-004: Strict Input Bounds, OpenAPI Hardening, Container Patching & CI Security Gates (`SEC-09`, `SEC-10`, `SEC-12`..`SEC-19`)

- **Version Target:** V4
- **Role(s):** `R6` Hospital Data Engineer, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `NFR-02`, `NFR-11`, `07_REGULATORY_SECURITY.md` §4, `deliverables/security_review_demo_v3.md` (`SEC-09`, `SEC-10`, `SEC-12`..`SEC-19`)
- **Priority:** P1

### User Story
> **As a** security and DevOps engineer (`R6`, `R10`),
> **I want** strict Pydantic field bounds on all API inputs, `/docs` and `/openapi.json` disabled by default outside development mode, HAPI/Postgres container images upgraded and scanned in CI with Trivy and `pip-audit`, CycloneDX SBOM generation, per-study pseudonym key versioning (`SEC-16`), and pinned Ollama model SHA-256 digests recorded in every extraction run (`SEC-19`),
> **so that** all Medium and Low findings from the V3 security review are closed before any hospital pilot.

### Acceptance Criteria
1. **Given** `backend/app/schemas.py`, **when** any request body or query parameter is parsed, **then** all strings enforce `max_length`, `confidence` enforces `0.0 <= confidence <= 1.0`, `LIKE` wildcards (`%`, `_`) in `/audit` filters are escaped, and extraction IDs are server-generated rather than client-trusted.
2. **Given** `backend/app/ai/providers/ollama.py`, **when** an extraction run executes against a local Ollama model, **then** the provider verifies and records the model's cryptographic digest (`model_digest`) alongside `model` and `prompt_version` in `extraction_run` and `audit_event`.
3. **Given** `pseudonym_map`, **when** a pseudonym is generated, **then** it is scoped by `(study_id, key_version)` so pseudonyms cannot be linked across unrelated studies (`SEC-16`).
4. **Given** the CI pipeline, **when** a commit or PR runs, **then** `pip-audit`, `trivy image --severity HIGH,CRITICAL`, secret scanning, and CycloneDX SBOM generation execute automatically and fail the build on unapproved vulnerabilities.

---

## US-V4-005: `UI-005` Batch Review Mode for Repetitive Low-Risk Fields

- **Version Target:** V4
- **Role(s):** `R4` Research Nurse, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-052`, `FR-054`, `FR-058`, `UI-005`, `05_UX_UI_SPEC.md` §3, `D7_demo_screens.md` §2.7, `D7b_visual_direction.md` §5.4
- **Priority:** P1

### User Story
> **As a** research nurse (`R4`) or clinical data manager (`R5`),
> **I want** a `Batch` mode toggle (`B`) in the `UI-005` review screen that enables multi-select checkboxes on high-confidence, non-conflicting proposals (`Space` to toggle, `Shift+J/K` to extend selection) and an `"Accept selected (N)"` confirmation dialog that writes one individual audit event per accepted field while automatically excluding any abstained or invalid-span fields,
> **so that** I can rapidly accept repetitive, well-evidenced routine fields without sacrificing per-field audit traceability or safety checks.

### Acceptance Criteria
1. **Given** `/review` (`UI-005`), **when** the reviewer clicks `Batch` or presses `B`, **then** selection checkboxes appear on eligible `proposed` cards and a sticky batch footer renders: `[N selected] [Accept selected] [Clear]`.
2. **Given** the user selects multiple cards (including by keyboard `Space` and `Shift+J/K`) and clicks `Accept selected`, **when** any selected field is abstained, lacks a valid evidence span, has a conflict with an existing eCRF value, or fails field validation, **then** the confirmation dialog blocks or excludes the invalid field(s) with an explicit reason (`"1 field has no evidence — excluded"`).
3. **Given** the user confirms `Accept N values` in the dialog, **when** the batch request executes, **then** the backend writes an individual `review_decision`, `ecrf_value`, `extraction.decision` audit event, and `ecrf.value_set` audit event for **each** field (never a single opaque batch event that hides per-field provenance).

---

## US-V4-006: `UI-005` Explicit Conflict Resolution When Verified eCRF Value Already Exists

- **Version Target:** V4
- **Role(s):** `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-033`, `FR-038`, `FR-052`, `UI-005`, `D7_demo_screens.md` §2.4, §2.6, `D7b_visual_direction.md` §5.4
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or data manager (`R5`),
> **I want** `UI-005` to detect when a newly extracted AI proposal differs from an already-verified eCRF value for the same participant and field, display a two-column `Conflict` comparison (`Current verified eCRF` vs. `New AI proposal`), and replace the standard `Accept` button with explicit `"Keep existing"` and `"Replace with AI value"` actions,
> **so that** a new AI extraction run never silently overwrites previously verified clinical data.

### Acceptance Criteria
1. **Given** a participant already has a verified `ecrf_value` for a field (e.g., `KPSPOSTOP = 80`, verified by `nurse`) and a newer document extraction proposes a different value (`KPSPOSTOP = 70`), **when** the proposal is viewed in `/review`, **then** the card and target pane display the red `Conflict` status pill (`Icons.warning_amber_rounded`, 2 px solid red border).
2. **Given** the `Conflict` state in the target pane, **when** rendered, **then** a side-by-side comparison shows `Current verified eCRF` (value, verifier, timestamp, source doc) next to `New AI proposal` (value, confidence, evidence span, new source doc), and standard `Accept` is replaced by `Keep existing` and `Replace with AI value`.
3. **Given** the reviewer chooses either `Keep existing` or `Replace with AI value`, **when** submitted, **then** the decision and both before/after values are recorded in the hash-chained audit trail (and if replaced, SDV status is reset).

---

## US-V4-007: Spike 1 — Canonical FHIR R4 Operational Store Façade (HAPI vs. Medplum) (`D8` §10, `D9` DR-01)

- **Version Target:** V4 (Pre-Gate 2 Architecture Spike)
- **Role(s):** CTO, Interoperability Engineer (`R6`)
- **Requirement / Screen / Workflow Refs:** `FR-040`, `FR-046`, `NFR-05`, `NFR-12`, `deliverables/D8_reference_architecture.md` §7, §10 (Spike 1, `D8-Q1`), `deliverables/D9_canonical_model_standards.md` §1 (DR-01), §7
- **Priority:** P0

### User Story
> **As a** chief architect and interoperability engineer (`R6`),
> **I want** to execute a time-boxed spike comparing HAPI FHIR JPA Server and Medplum as the canonical FHIR R4 operational store (`DR-01`) behind the V3 review API façade (`Observation` / `Condition` / `Procedure` / `MedicationAdministration` + `QuestionnaireResponse` + `Provenance` + `DocumentReference` with evidence-span extension),
> **so that** we select the production FHIR store based on measured profile validation, evidence-span round-trip fidelity, operational footprint, and p95 query latency before Gate 2 build commitment.

### Acceptance Criteria
1. **Given** the 11 synthetic GBM participants and 46+ extraction proposals from V3, **when** loaded into both candidate stores (HAPI FHIR v9.x and Medplum v5.x) using the Phase 1 FHIR IG profiles (`≤15` FSH/SUSHI profiles, `D9` §3.2), **then** both stores round-trip an AI proposal (`Provenance` + `DocumentReference` span extension) into a human-verified `Observation` + `QuestionnaireResponse` with zero information loss.
2. **Given** the spike benchmark harness, **when** executed on a standard 4-vCPU / 16 GB RAM node, **then** it records p95 read/write latency, memory footprint, HL7 validator conformance, and two-language (Python + Java) vs. single-language (TypeScript) operational trade-offs in an Architecture Decision Record closing `D8-Q1` and `D9-Q2`.

---

## US-V4-008: Spike 2 — Fine-Grained Policy Engine (`OpenFGA` vs. `Cerbos`) for Consent, Institution & Purpose (`D8` §10)

- **Version Target:** V4 (Pre-Gate 2 Architecture Spike)
- **Role(s):** CTO, `R10` Admin / Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-001`, `FR-005`, `FR-027`, `FR-060`, `FR-063`, `deliverables/D8_reference_architecture.md` §7, §10 (Spike 3, `D8-Q2`)
- **Priority:** P1

### User Story
> **As a** compliance officer (`R10`) and architect,
> **I want** a spike evaluating `OpenFGA` and `Cerbos` (including OSI license and maintenance verification) for enforcing query-time access rules combining user role, institution (`site_id`), study membership (`study_id`), data usage purpose (`trial_primary`, `secondary_research`, `safety_monitoring`), and participant FHIR `Consent` provisions,
> **so that** purpose- and institution-specific governance (`FR-063`) is enforced by a declarative policy engine rather than scattered ad-hoc `if` statements.

### Acceptance Criteria
1. **Given** a policy model encoding institution isolation (`SITE-01` vs. `SITE-02`), study role (`nurse`, `pi`, `monitor`, `data_manager`), purpose of use, and participant granular consent (`FR-027`), **when** evaluated in `OpenFGA` and `Cerbos`, **then** every unauthorized cross-site or revoked-consent query is denied (`403`) in `<5 ms` p95 decision latency.
2. **Given** the spike completion, **when** documented, **then** the chosen engine's license and maintenance status are added to `deliverables/license_register.md`, closing `D8-Q2`.

---

## US-V4-009: Spike 3 — Dynamic eCRF Form Renderer (`SurveyJS` vs. `LHC-Forms`) from CDISC ODM Definitions (`D8` §10)

- **Version Target:** V4 (Pre-Gate 2 Architecture Spike)
- **Role(s):** Frontend Engineer, `R7` Trial Designer, `R4` Research Nurse
- **Requirement / Screen / Workflow Refs:** `FR-015`, `FR-016`, `FR-030`, `FR-031`, `FR-032`, `UI-004`, `deliverables/D8_reference_architecture.md` §7, §10 (`D8-Q9`), `deliverables/D9_canonical_model_standards.md` §1 (Refinement 1)
- **Priority:** P1

### User Story
> **As a** frontend engineer and trial designer (`R7`),
> **I want** a spike testing `SurveyJS` (MIT renderer) and NLM `LHC-Forms` (BSD-style FHIR `Questionnaire` renderer) driven by a canonical CDISC ODM-shaped form definition (`D9` §1 Refinement 1),
> **so that** we confirm we can render dynamic eCRFs (`UI-004`) with conditional skip logic, cross-field range validation, keyboard-first navigation, and AI pre-population without buying a proprietary form-builder license.

### Acceptance Criteria
1. **Given** a versioned ODM-compatible study definition for the 15-field GBM eCRF (including conditional fields, required rules, numeric ranges, and CDASH/SDTM OIDs), **when** transformed to FHIR `Questionnaire` / JSON schema and rendered in `SurveyJS` and `LHC-Forms`, **then** both renderers are evaluated on WCAG 2.2 AA keyboard navigation, inline validation, AI ghost-value overlay, and MIT/BSD license purity (verifying no commercial SurveyJS Creator add-on is required, `D8-Q9`).

---

## US-V4-010: Spike 4 — Outbound-Only Hospital Data Node Bundle & Off-Host Audit Anchor (`D8` §6, §10)

- **Version Target:** V4
- **Role(s):** `R6` Hospital Data Engineer, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-038`, `FR-047`, `NFR-02`, `NFR-07`, `deliverables/D8_reference_architecture.md` §3.2, §6, §10 (Spikes 2 & 4, `R6`)
- **Priority:** P0

### User Story
> **As a** hospital IT engineer (`R6`) and security officer (`R10`),
> **I want** the Hospital Data Node packaged as a self-contained, signed `Docker Compose` bundle that uses outbound-only mTLS connections (`TB2`, requiring zero inbound firewall ports into the hospital) and pushes periodic signed audit-chain head anchors (`seq`, `headHash`, timestamp) to an independent off-host anchor service,
> **so that** a non-author engineer can deploy a hospital node on a clean VM in `≤1 working day` and local superuser compromise cannot rewrite the audit anchor history.

### Acceptance Criteria
1. **Given** a clean Linux VM with Docker and Compose installed, **when** a non-author engineer follows the Hospital Node runbook, **then** the node bundle (connectors, local FHIR store, de-identifier, local AI worker, node agent) starts and passes automated self-test in `≤1 working day` (`D8` §10 Spike 2) with zero inbound network ports exposed outside the host.
2. **Given** the audit chain in `audit_event`, **when** events are committed, **then** the chain head `(count, lastSeq, headHash)` is periodically signed and pushed to an isolated external anchor endpoint/store whose credentials are not accessible to the application database host (`D8` §10 Spike 4 / `R6`).
