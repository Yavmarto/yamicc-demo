# Epic MVP-E01: Institutional Identity (Keycloak SSO/MFA), Purpose/Site ABAC, Unified Workspace, Tasks, Notifications & Temporal Orchestration

**Version:** MVP (MVP B + Thin A — Functional MVP & Single-Site Controlled Pilot)
**Traceability:** `FR-001`, `FR-002`, `FR-003`, `FR-004`, `FR-005`, `FR-006`, `FR-060`, `FR-063`, `NFR-02`, `NFR-08`, `UI-001`, `UI-012`, `WF-01`, `WF-02`, `WF-06`, `deliverables/D4_capability_gap.md` (`C01`, `G3`), `deliverables/D5_users_workflows.md` §3, §6, `deliverables/D8_reference_architecture.md` §3.3, §4, §7

---

## US-MVP-001: Institutional SSO (OIDC/SAML) & Multi-Factor Authentication via Keycloak (`FR-001`)

- **Version Target:** MVP (Phase 2 Functional MVP)
- **Role(s):** All roles (`R1`–`R12`), `R10` Admin / Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-001`, `NFR-02`, `UI-012` (Administration), `deliverables/D5_users_workflows.md` §0 item 5 ("Do not add another login"), `deliverables/D8_reference_architecture.md` §7
- **Priority:** P0

### User Story
> **As a** study coordinator (`R2`), research nurse (`R4`), or treating clinician (`R3`) who already uses ~14 hospital and research applications,
> **I want** to sign into the platform using my hospital's existing institutional Single Sign-On (OIDC / SAML 2.0 / SURFconext via Keycloak) with enforced Multi-Factor Authentication (MFA) and SMART-on-FHIR EHR launch support,
> **so that** the platform does not become a 15th separate username/password silo while meeting NEN 7510 / ISO 27001 strong authentication requirements.

### Acceptance Criteria
1. **Given** a participating hospital site configured as an OIDC or SAML 2.0 Identity Provider in Keycloak, **when** a clinical user navigates to the platform or launches it via SMART-on-FHIR from their EHR context, **then** Keycloak authenticates them via their institutional IdP, verifies MFA claims, and issues short-lived OIDC access tokens (30–60 min TTL) with `iss`, `aud`, `iat`, `jti`, `sub`, institution, and role claims.
2. **Given** a user whose institutional account lacks IdP-enforced MFA, **when** they sign in, **then** Keycloak enforces WebAuthn / TOTP MFA enrollment before granting a session.
3. **Given** an active session, **when** the user logs out or an administrator revokes their session in `UI-012`, **then** the refresh token and `jti` are immediately invalidated and subsequent API requests return `401 Unauthorized`.

---

## US-MVP-002: Configurable Role-to-Task Delegation & Attribute-Based Access Control (RBAC + ABAC) (`FR-001`, `FR-063`)

- **Version Target:** MVP
- **Role(s):** `R10` Admin / Compliance Officer, `R1` Principal Investigator, `R2` Study Coordinator, `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-001`, `FR-026`, `FR-063`, `UI-012`, `deliverables/D5_users_workflows.md` §1.3, §3.5 (`C-D5-2`, `C-D5-3`, `C-D5-4`)
- **Priority:** P0

### User Story
> **As a** compliance officer (`R10`) or principal investigator (`R1`),
> **I want** role-to-task permissions to be configurable per study and site (separating clinical accountability from delegated data entry per ICH E6(R3)) and enforced at query time via RBAC + ABAC (role, institution `site_id`, study `study_id`, and data-use purpose),
> **so that** small regional hospitals where one person acts as `R2+R4` and large academic UMCs with separate trial bureaus, nurses, and data managers can both configure compliant delegation logs without code changes.

### Acceptance Criteria
1. **Given** `UI-012` (Administration), **when** a study administrator or PI configures a site's delegation matrix for a study, **then** they can assign one or more functional roles (`R1`..`R12`) to a user for that `(study_id, site_id)` and specify delegated actions (e.g., whether `R2` or `R4` may verify routine lab extractions vs. which clinical fields require `R3`/`R1` physician verification and sign-off).
2. **Given** any API query or mutation, **when** the request reaches the application API, **then** the policy engine (`OpenFGA` / `Cerbos`) evaluates `(user, role, institution, study, purpose, consent_state)` at query time and denies any out-of-scope access (`403 Forbidden`), logging both granted and denied policy checks in the audit trail.
3. **Given** a delegated entry or verification by `R2`/`R4`, **when** recorded in the audit trail and eCRF provenance, **then** both the acting user (`entered_by` / `verified_by`) and the accountable PI (`accountable_pi`) are distinctly recorded (`C-D5-3`).

---

## US-MVP-003: Multi-Institution Navigation Without Exposing Unauthorized Data (`FR-005`, `FR-060`)

- **Version Target:** MVP
- **Role(s):** `R1` Principal Investigator, `R5` Clinical Data Manager, `R11` Monitor, `R12` Sponsor (read-only aggregate)
- **Requirement / Screen / Workflow Refs:** `FR-002`, `FR-005`, `FR-060`, `UI-001`, `WF-06`, `deliverables/D5_users_workflows.md` §7.5
- **Priority:** P1 (Required for multi-site pilot readiness)

### User Story
> **As a** coordinating principal investigator (`R1`) or central clinical data manager (`R5`) overseeing a study across multiple hospitals,
> **I want** to navigate across participating sites on the study dashboard (`UI-001`) and quality workbench (`UI-006`) while strict tenant isolation prevents any site user from seeing patient-level records from another hospital unless explicitly authorized by study governance and consent,
> **so that** cross-site study progress and quality metrics are visible centrally without leaking unauthorized site data.

### Acceptance Criteria
1. **Given** a user scoped only to `SITE-01` (e.g., a local research nurse `R4` at Erasmus MC), **when** they view `/dashboard`, `/participants`, `/review`, or `/audit`, **then** Postgres Row-Level Security (RLS) and the API policy filter restrict all participant-level rows and documents strictly to `SITE-01`.
2. **Given** a central coordinating PI (`R1`) or sponsor (`R12`) who has aggregate study-oversight permission but not site-level clinical care permission at `SITE-02`, **when** they view `UI-001`, **then** they see aggregate enrollment, completeness, and open query counts for `SITE-02`, **but when** they attempt to open raw source clinical notes at `SITE-02`, **then** access is blocked unless site data-sharing agreements and participant consent (`FR-062`/`FR-063`) explicitly allow central review.

---

## US-MVP-004: Exception-First Study Dashboard & Actionable Coordinator Worklist (`FR-002`)

- **Version Target:** MVP
- **Role(s):** `R2` Study Coordinator, `R4` Research Nurse, `R1` Principal Investigator, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-002`, `UI-001`, `WF-06`, `deliverables/D5_users_workflows.md` §0 item 1, §3.2 (`R2`), §6.7 (`WF-06`)
- **Priority:** P0

### User Story
> **As a** study coordinator (`R2`) or principal investigator (`R1`),
> **I want** `UI-001` (Research Dashboard) to provide both a study-level exception-first oversight view (enrollment vs. target, site completeness, safety/deviation alerts, milestones) and a role-tailored `"My Work Today"` worklist uniting due visits, pending AI reviews, and open discrepancy queries in one actionable queue,
> **so that** coordinators have one unified daily worklist instead of local spreadsheets and PIs can complete weekly oversight in under 15 minutes.

### Acceptance Criteria
1. **Given** a study coordinator (`R2`) or research nurse (`R4`) opening `UI-001`, **when** the `"My Work Today"` view renders, **then** it aggregates:
   - Participants with visits currently inside or approaching the end of their protocol visit window (`FR-023`).
   - Visits with newly ingested EHR/FHIR documents and pending AI extractions (`UI-005`).
   - Open discrepancy queries assigned to the site (`UI-006`).
   - Outstanding PI/clinician sign-offs (`FR-026`) or re-consent tasks (`FR-027`).
2. **Given** a PI (`R1`) opening `UI-001` (`WF-06`), **when** the dashboard renders, **then** exceptions (overdue SAE/safety reviews, sites with high query age or missed visit windows, and unreviewed low-confidence contradictions) are sorted to the top above routine status metrics, and the PI can record an auditable oversight review / action assignment directly from the exception row.

---

## US-MVP-005: Cross-Role Task Management: Create, Assign, Track & Complete (`FR-003`)

- **Version Target:** MVP
- **Role(s):** `R2` Study Coordinator, `R4` Research Nurse, `R3` Treating Clinician, `R5` Clinical Data Manager, `R1` PI
- **Requirement / Screen / Workflow Refs:** `FR-003`, `UI-001`, `UI-002`, `UI-005`, `UI-006`, `WF-01`, `WF-02`, `WF-06`
- **Priority:** P0

### User Story
> **As a** study coordinator (`R2`) or data manager (`R5`),
> **I want** to create, assign, track, and complete structured tasks linked to a specific participant, visit, eCRF field, or discrepancy query (and have the system automatically create tasks when an AI proposal is `Deferred` or a visit assessment is outstanding),
> **so that** every handoff between nurse, coordinator, treating clinician, and data manager has a named owner, due date, and completion audit trail.

### Acceptance Criteria
1. **Given** any participant workspace (`UI-002`), AI review (`UI-005`), or data quality workbench (`UI-006`), **when** a user clicks `Create task` (or defers an AI field in `UI-005`), **then** a task record is persisted in Postgres with `study_id`, `site_id`, optional `participant_id` / `visit_id` / `field_id`, `title`, `category` (`deferred_extraction`, `missing_assessment`, `query_response`, `clinical_signoff`, `reconsent`), `assignee_role` / `assignee_user_id`, `due_date`, and `status` (`open`, `in_progress`, `completed`, `cancelled`).
2. **Given** an assigned task, **when** the assignee completes the underlying action (e.g., resolves the deferred extraction or answers the query) or marks the task complete, **then** the task status transitions to `completed` and an audit event (`task.completed`) is recorded.

---

## US-MVP-006: Event-Driven Notifications for Changes, Missing Data, Reviews & Deadlines (`FR-004`)

- **Version Target:** MVP
- **Role(s):** `R2` Study Coordinator, `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R1` PI
- **Requirement / Screen / Workflow Refs:** `FR-004`, `FR-025`, `UI-001`, `UI-002`, `WF-01`, `WF-02`, `WF-08`
- **Priority:** P1

### User Story
> **As a** study coordinator (`R2`) or treating clinician (`R3`),
> **I want** role-filtered, non-noisy in-app and institutional email/webhook notifications containing only pseudonymous links (never PHI in notification bodies) for critical events — such as a 24-hour SAE reporting clock, a visit window about to close with missing assessments, a completed AI extraction run ready for review, or a high-priority query,
> **so that** deadlines and safety clocks are never missed while avoiding alert fatigue.

### Acceptance Criteria
1. **Given** a trigger event (new AI extraction run completed, discrepancy query assigned, visit window <48h from closing with missing required fields, or AE marked as SAE starting the 24-hour reporting clock per `WF-08`), **when** the event commits, **then** the notification service creates an in-app notification badge and optional digest/webhook notification for the responsible role/user.
2. **Given** any outbound email or webhook notification, **when** formatted, **then** it contains zero patient identifiers or clinical values — only the study code, pseudonymous task/event ID, urgency level, and a deep link requiring authenticated SSO login.
3. **Given** user notification preferences, **when** low-priority events occur in batch (e.g., 10 documents extracted during a batch FHIR sync), **then** they are grouped into a single summary notification rather than 10 separate interrupts.

---

## US-MVP-007: Event-Driven Workflow Orchestration Across Connected Systems via Temporal (`FR-006`)

- **Version Target:** MVP
- **Role(s):** `R6` Hospital Data Engineer, `R2` Study Coordinator, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-006`, `deliverables/D8_reference_architecture.md` §3.2, §3.3, §7 (Temporal + Postgres transactional outbox)
- **Priority:** P0

### User Story
> **As a** chief architect and hospital data engineer (`R6`),
> **I want** multi-step cross-system workflows (FHIR ingest → pseudonymisation → AI extraction → human review → external EDC write-back → SDV/query cycle) to be orchestrated by Temporal (`MIT`) backed by a PostgreSQL transactional outbox, with explicit durable states, idempotent retries, and dead-letter visibility in `UI-007`,
> **so that** transient network, LLM, or external EDC outages never leave a participant record in an inconsistent half-written state.

### Acceptance Criteria
1. **Given** a multi-step platform flow (such as `DocumentIngestAndExtractWorkflow` or `VerifiedValueEdcWritebackWorkflow`), **when** triggered via the Postgres transactional outbox, **then** Temporal tracks each step with an explicit state (`INGESTED`, `PSEUDONYMISED`, `EXTRACTION_QUEUED`, `EXTRACTION_COMPLETED`, `AWAITING_HUMAN_REVIEW`, `VERIFIED`, `EDC_SYNC_PENDING`, `EDC_SYNCED`, `FAILED_RETRYABLE`) visible in `UI-007` and `UI-002`.
2. **Given** an external system (such as the hospital FHIR endpoint, local LLM worker, or external Castor/REDCap EDC API) is temporarily unavailable during a workflow step, **when** the step fails, **then** Temporal automatically retries with exponential backoff using an idempotency key and surfaces persistent failures in `UI-007` (`Integration monitor`) with a one-click `Retry` action.
3. **Given** the architectural rule in `D8` §3.3, **when** Temporal runs, **then** it holds only process orchestration state while the canonical clinical truth remains strictly in the FHIR/operational database and audit chain.
