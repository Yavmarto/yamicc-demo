# Epic V3-E01: Authentication, Role-Based Access, App Shell, Visual System & Offline Resilience

**Version:** Up to V3 (V1 → V2 → V3 Connected Local Platform Slice)
**Traceability:** `FR-001`, `FR-002`, `FR-052`, `NFR-02`, `NFR-07`, `NFR-08`, `NFR-12`, Global Rule #2, `D7_demo_screens.md` §0–1, `D7b_visual_direction.md` §0–5.1, `security_review_demo_v3.md` (`SEC-01`)

---

## US-V3-001: Persistent Synthetic-Data Disclaimer Banner

- **Version Introduced:** V1 (carried through V2 and V3)
- **Role(s):** All users (`R1` Principal Investigator, `R2` Study Coordinator, `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R6` Data Engineer, `R10` Compliance Officer, `R11` Monitor)
- **Requirement / Screen / Workflow Refs:** Global Rule #2 (`00_README_INDEX.md`), `D7_demo_screens.md` §6.1, `D7b_visual_direction.md` §4.1
- **Priority:** P0 (Mandatory safety & governance rule)

### User Story
> **As a** clinical researcher, reviewer, or Board observer using the prototype,
> **I want** a non-dismissible banner at the top of every screen stating that all data is synthetic and the system is a prototype not for clinical use,
> **so that** synthetic trial records and AI proposals are never mistaken for real patient data or a validated medical device.

### Acceptance Criteria
1. **Given** any route in the application (`/login`, `/`, `/participants`, `/participants/:id`, `/review`, `/audit`, `/integrations`, `/ai-quality`, `/export`), **when** the screen renders, **then** a top banner is always visible above the app bar and navigation sidebar with the exact text `"Synthetic data — prototype, not for clinical use"` (and a `DEMO` indicator).
2. **Given** the synthetic-data banner, **when** a user interacts with the page or scrolls content, **then** the banner remains pinned at the top of the viewport and has no close or dismiss button.
3. **Given** WCAG 2.2 AA accessibility requirements (`NFR-08`), **when** the banner is rendered, **then** its foreground/background contrast ratio is at least 4.5:1 (actual `#6E4A00` on `#FEF2E2` / `#3F2E00` on `#FFF0B3`), it includes a non-color icon (`Icons.science_outlined`), and at 200% text scale it wraps cleanly without clipping text.
4. **Given** the backend API `/studies/{id}/dashboard`, **when** study dashboard metadata is fetched, **then** the API payload also carries the synthetic-data disclaimer string.

---

## US-V3-002: Role-Based Demo Authentication & Quick Role Cards

- **Version Introduced:** V3
- **Role(s):** `R4` Research Nurse, `R11` Monitor / Auditor, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-001`, `D7b_visual_direction.md` §4.3, §5.1 (`/login`)
- **Priority:** P0

### User Story
> **As a** research nurse, clinical monitor, or principal investigator demonstrating or testing the platform,
> **I want** a dedicated login screen with selectable role cards (`Research nurse`, `Monitor`, `PI`) and one-click demo account sign-in,
> **so that** I can immediately enter the platform under a specific clinical trial role and see how permissions and read/write capabilities differ by role.

### Acceptance Criteria
1. **Given** an unauthenticated user opening the app, **when** `/login` renders, **then** a split layout displays the brand panel (showing local backend health status, `FHIR R4 · Postgres 16`, and `"SSO is disabled in the local demo"`) alongside the sign-in form with three role cards:
   - **Research nurse** (`nurse`): eCRF review, AI run creation, FHIR sync, query closure.
   - **Monitor** (`monitor`): Read-only inspection, Source Data Verification (SDV), query opening/closing.
   - **Principal investigator** (`pi`): Full study oversight, review, FHIR sync, query management, and standards exports.
2. **Given** the login screen, **when** the user selects a role card and clicks `Use demo account` (or submits valid credentials via `POST /auth/login`), **then** the backend verifies the PBKDF2-HMAC-SHA256 password hash, records an `auth.login` event in the hash-chained audit trail, returns a signed Bearer JWT and user profile (`username`, `role`, `name`), and navigates to the Study Dashboard in under 800 ms.
3. **Given** the login form, **when** invalid credentials are submitted, **then** the backend returns `401 Unauthorized` and the UI displays an inline error banner without clearing the username input.
4. **Given** an authenticated session, **when** the user clicks the profile/role menu in the shell and chooses `Switch demo role` or `Sign out`, **then** the current session token is cleared or switched and all role-gated UI controls immediately update.

---

## US-V3-003: Server-Side JWT Authorization & Role Enforcement

- **Version Introduced:** V3
- **Role(s):** `R10` Admin / Compliance Officer, `R4` Research Nurse, `R11` Monitor, `R1` PI, AI Service (`service`)
- **Requirement / Screen / Workflow Refs:** `FR-001`, `NFR-02`, `deliverables/backend_architecture.md` §2–3, `deliverables/security_review_demo_v3.md` (`SEC-01`)
- **Priority:** P0

### User Story
> **As a** compliance officer (`R10`),
> **I want** every API endpoint to enforce role-based access control server-side using a non-default JWT secret,
> **so that** role separation (such as preventing a monitor from accepting AI values or preventing a nurse from posting raw AI extractions) cannot be bypassed by client-side manipulation.

### Acceptance Criteria
1. **Given** any protected backend route, **when** a request arrives without a valid `Authorization: Bearer <jwt>` token (or valid `?access_token=` for SSE), **then** the API rejects the request with `401 Unauthorized`.
2. **Given** a user authenticated with `role = monitor`, **when** they call `POST /extractions/{id}/decision`, `POST /participants/{id}/extraction-runs`, or `POST /integrations/fhir/sync`, **then** the backend rejects the action with `403 Forbidden` and the UI disables those buttons with a read-only banner (`"Monitor role is read-only in this demo"`).
3. **Given** a user authenticated with `role = monitor`, **when** they call `POST /participants/{id}/ecrf/{field}/sdv` or `POST /queries`, **then** the backend permits the action (`200 OK`) and logs it in the audit trail.
4. **Given** the AI worker authenticated with `role = service`, **when** it updates run progress (`PATCH /runs/{id}`) or posts extraction proposals (`POST /runs/{id}/extractions`), **then** the backend allows the request, **but when** `role = service` attempts to submit a human review decision (`POST /extractions/{id}/decision`), **then** the backend rejects it with `403 Forbidden`.
5. **Given** a user authenticated with `role = nurse`, **when** they attempt to post raw AI proposals (`POST /runs/{id}/extractions`), **then** the backend rejects it with `403 Forbidden`.

---

## US-V3-004: Platform App Shell, Navigation Sidebar & Top Context Bar

- **Version Introduced:** V1 (NavigationRail), redesigned in V3 (`impeccable` "Calm clinical instrument" shell)
- **Role(s):** `R1` PI, `R2` Coordinator, `R4` Nurse, `R5` Data Manager, `R6` Data Engineer, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-002`, `D7b_visual_direction.md` §2, §4.1–4.2
- **Priority:** P0

### User Story
> **As a** clinical trial staff member working across long review sessions,
> **I want** a calm, high-density application shell with grouped navigation (`STUDY` and `PLATFORM`), a live backend connection latency indicator, fixed demo date context, and an automatic focus rail on the 3-pane review screen,
> **so that** I always know which study, role, and connection state I am working in while maximizing screen real estate for clinical data.

### Acceptance Criteria
1. **Given** an authenticated session at desktop width (`≥1440 px`), **when** the user is on Dashboard, Participants, Audit, Integrations, AI Quality, or Export, **then** the left sidebar renders expanded (`232 px`) with two sections:
   - `STUDY`: **Dashboard** (`/`), **Participants** (`/participants`), **AI review** (`/review`, with a live badge showing pending proposal count), **Audit trail** (`/audit`).
   - `PLATFORM`: **Integrations** (`/integrations`), **AI quality** (`/ai-quality`), **Export** (`/export`).
2. **Given** the user navigates to **AI review** (`/review`) or resizes the viewport to `1280–1439 px`, **then** the sidebar collapses to a `72 px` focus rail with tooltips so all three review panes fit without horizontal scrolling.
3. **Given** the top context bar and sidebar footer, **when** the app is connected to the local FastAPI backend, **then** a `ConnectionPill` displays `Connected · N ms` with a teal indicator dot, the fixed demo clock chip displays `Data as of 23 Nov 2026` (`Session.demoToday`, never drifting with `DateTime.now()`), and the active user role pill is displayed.
4. **Given** the visual design system (`D7b_visual_direction.md`), **when** any screen renders, **then** surfaces use 1 px borders (`Panel` instead of shadowed Material `Card`), IBM Plex Sans weights 300/400/500 via Zeta, and tabular figures (`FontFeature.tabularFigures()`) for all numbers, IDs, dates, and hashes.

---

## US-V3-005: Three-Cue Visual Grammar for AI vs. Human-Verified Data

- **Version Introduced:** V1, refined in V2 and V3
- **Role(s):** `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-051`, `FR-052`, `FR-053`, `NFR-08` (WCAG 2.2 AA), `05_UX_UI_SPEC.md` §1, `D7_demo_screens.md` §2.4, `D7b_visual_direction.md` §3.1, §6.1
- **Priority:** P0 (Safety-critical UX rule)

### User Story
> **As a** clinical reviewer or monitor (`R3`, `R4`, `R5`, `R11`),
> **I want** speculative AI proposals and human-verified clinical data to be distinguished by three independent visual cues (color palette, border/icon shape, and explicit text label),
> **so that** an unverified AI extraction is never mistaken for confirmed clinical research data, even in grayscale or by users with color-vision deficiency.

### Acceptance Criteria
1. **Given** any data value or status pill across the entire application, **when** its state is rendered, **then** it displays all three cues simultaneously:
   - **AI proposal (unverified):** Amber surface (`#FEF2E2`), **2 px dashed** border (`#B26A00`), sparkle icon (`Icons.auto_awesome`), exact label `AI · Unverified`.
   - **Verified · Accepted:** Green surface (`#ECFFF7`), **2 px solid** border (`#4EA26B`), check icon (`Icons.check_circle_outline`), label `Verified · Accepted` (plus reviewer username and timestamp).
   - **Verified · Corrected:** Green surface (`#ECFFF7`), **2 px solid** border (`#4EA26B`), edit icon (`Icons.edit_note`), label `Verified · Corrected` (plus reviewer username and timestamp).
   - **Rejected:** Red surface (`#FFF0F1`), **2 px solid** border (`#D70015`), block icon (`Icons.block`), label `Rejected`.
   - **Deferred:** Neutral grey surface (`#F3F6FA`), **1 px solid** border (`#8A94A6`), schedule icon (`Icons.schedule`), label `Deferred`.
   - **AI abstained:** Neutral grey surface (`#F3F6FA`), **2 px dashed** border (`#8A94A6`), help icon (`Icons.help_outline`), label `AI abstained`.
2. **Given** the color token system, **when** workflow statuses (participant `Active`/`Enrolled`, connection `Connected`) are rendered, **then** green is strictly reserved for human-verified clinical data and teal (`#1A8080`) is used for system/chain integrity.
3. **Given** a grayscale rendering or screen reader inspection, **when** a user inspects a field, **then** dashed vs. solid borders, distinct icons, and explicit `Semantics(label: 'Status: ...')` distinguish unverified AI proposals from verified clinical data without relying on color alone.

---

## US-V3-006: Graceful Offline Snapshot Fallback When Backend Is Unreachable

- **Version Introduced:** V3
- **Role(s):** `R1` PI, `R2` Coordinator, `R4` Nurse, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** Plan v3 (`CEL-1727#document-plan`), `D7b_visual_direction.md` §4.1, §6.6, §8.3
- **Priority:** P0 (Demo resilience guarantee)

### User Story
> **As a** presenter or clinical user running the application when the local backend process is stopped or unreachable,
> **I want** the Flutter application to automatically fall back to a read-only bundled snapshot with a clear offline banner and retry action,
> **so that** the application never crashes or shows a blank screen and I can continue inspecting the dashboard, participants, review queue, and audit trail in read-only mode.

### Acceptance Criteria
1. **Given** the backend API (`:8000`) is stopped or unreachable, **when** the Flutter app starts or refreshes data, **then** the app loads the bundled synthetic data snapshot (`assets/data/*.json`) within 2 seconds instead of failing with an unhandled exception.
2. **Given** the app is in offline snapshot mode, **when** any screen renders, **then** a 32 px `OfflineBanner` appears below the top bar (`"Offline snapshot. Read-only until the local backend reconnects."`) with a `Retry` button, and the connection pill shows `Offline snapshot`.
3. **Given** offline snapshot mode, **when** a user views write actions (Accept, Correct, Reject, Defer, Sync now, Run extraction, Mark SDV, Generate export), **then** all write controls are disabled with an explanatory tooltip.
4. **Given** the local backend comes back online, **when** the user clicks `Retry`, **then** the app reconnects to the live API, clears the offline banner, and re-enables role-permitted write actions.

---

## US-V3-007: One-Command Local Platform Lifecycle & Strict Health Check

- **Version Introduced:** V3
- **Role(s):** `R6` Hospital Data Engineer / DevOps, Demo Operator
- **Requirement / Screen / Workflow Refs:** `NFR-07`, `NFR-12`, Plan v3 W2 (`CEL-1773`, `CEL-1784`), `Makefile`, `ops/RUNBOOK.md`, `ops/health.sh`
- **Priority:** P0

### User Story
> **As a** platform engineer or demo operator (`R6`),
> **I want** single-command `Makefile` targets (`make reset`, `make stage-arrivals`, `make demo`, `make health STRICT=1`) that provision secrets, start PostgreSQL 16 and HAPI FHIR R4 containers, seed baseline synthetic data, launch exactly one AI worker alongside the FastAPI backend and Flutter web server, and verify all five components,
> **so that** the entire connected platform slice can be started reproducibly from a cold state on a single machine without manual configuration.

### Acceptance Criteria
1. **Given** a local machine with Docker Desktop, Python 3.12 (`uv`), and Flutter, **when** the operator runs `make reset`, **then** `ops/ensure-env.sh` generates per-machine secrets in `ops/.env.local` if missing (`JWT_SECRET`, `PSEUDONYM_KEY`, `AUDIT_HMAC_KEY`), resets Postgres (`:5433`) and HAPI FHIR (`:8090`), runs DB migrations (`001_init.sql`, `002_ingest.sql`, `003_audit_grants.sql`), seeds the 8 baseline participants and 46 fixture proposals into Postgres, and loads the 8 baseline patient bundles into HAPI FHIR.
2. **Given** a reset environment, **when** the operator runs `make demo`, **then** the backend API (`:8000`), exactly one background AI worker process (`ops/ai-workers.sh`), and the Flutter web app (`:8080`) start cleanly with PIDs and logs tracked under `ops/run/` and `ops/logs/`.
3. **Given** the running stack, **when** the operator runs `make health STRICT=1`, **then** the health script verifies PostgreSQL connectivity, HAPI FHIR `/fhir/metadata` (HTTP 200), FastAPI `/health` and `/audit/verify` (`ok: true`), AI worker single-process liveness, and Flutter web server responsiveness, exiting `0` only if all five components pass.
