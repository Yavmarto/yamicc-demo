# Epic V3-E02: Study Dashboard, Participant Workspace, eCRF Verification & Monitor SDV

**Version:** Up to V3 (V1 → V2 → V3 Connected Local Platform Slice)
**Traceability:** `FR-002`, `FR-003`, `FR-004`, `FR-020`, `FR-021`, `FR-022`, `FR-024`, `FR-028`, `FR-030`, `FR-033`, `FR-038`, `FR-052`, `FR-064`, `FR-072`, `UI-001`, `UI-002`, `WF-01`, `WF-02`, `WF-06`, `D7_demo_screens.md` §3–4, `D7b_visual_direction.md` §5.2–5.3

---

## US-V3-010: Live Study Dashboard Metric Strip (Verified-Only Completeness)

- **Version Introduced:** V1 (bundled JSON), upgraded in V3 to live PostgreSQL SQL aggregation (`GET /studies/{id}/dashboard`)
- **Role(s):** `R1` Principal Investigator, `R2` Study Coordinator, `R4` Research Nurse, `R5` Clinical Data Manager, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-002`, `FR-052`, `UI-001` (Research Dashboard), `WF-06` (PI Study Progress Check), `D7b_visual_direction.md` §5.2
- **Priority:** P0

### User Story
> **As a** principal investigator (`R1`) or study coordinator (`R2`),
> **I want** a 5-segment metric strip on the study dashboard showing live recruitment (`Enrolled / Target`), `eCRF verified %` (counting human-verified fields only), `Open queries`, `AI queue` (pending proposals), and `AI acceptance rate` (or `SDV done`),
> **so that** I can assess study health in 5 seconds while keeping unverified AI proposals strictly excluded from eCRF completeness calculations.

### Acceptance Criteria
1. **Given** an authenticated user on `/` (`/dashboard`), **when** the dashboard loads, **then** it queries `GET /studies/GBM-NL-2026-01/dashboard` and renders a single continuous 5-segment `MetricStrip` with tabular numerals (`FontFeature.tabularFigures()`):
   - **Enrolled:** e.g., `8 / 24` (baseline) → `11 / 24` (after FHIR sync), with a bottom progress bar.
   - **eCRF verified:** `verified values ÷ (participants with source documents × eCRF fields)`, explicitly labeled `"verified only"`. Pending AI proposals never increment this percentage.
   - **Open queries:** count of open data queries (`data_query.status = 'open'`).
   - **AI queue:** count of pending AI extractions (`review_state = 'pending'`), with an amber indicator and direct click navigation to `/review`.
   - **AI acceptance / SDV:** accepted ÷ (accepted + corrected + rejected) and SDV progress.
2. **Given** a human reviewer accepts or corrects an AI proposal in `/review`, **when** they return to the dashboard, **then** `eCRF verified` increases, `AI queue` decreases by 1, and `AI acceptance` updates live from Postgres.

---

## US-V3-011: Recruitment Progress Chart & Multi-Site Performance Table

- **Version Introduced:** V1 (basic table), redesigned in V3 with CustomPainter composed recruitment chart and dense site table
- **Role(s):** `R1` Principal Investigator, `R2` Study Coordinator, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-002`, `FR-064`, `UI-001`, `WF-06`, `D7b_visual_direction.md` §3.2, §5.2
- **Priority:** P0

### User Story
> **As a** principal investigator (`R1`),
> **I want** a composed recruitment chart (weekly enrollment bars, cumulative line, and dashed target line) alongside a multi-site performance table (`SITE-01`, `SITE-02`, `SITE-03`) sorted by open queries,
> **so that** I can compare enrollment and data-cleaning backlog across participating hospital sites at a glance.

### Acceptance Criteria
1. **Given** the dashboard screen (`UI-001`), **when** the 12-column grid renders at `1440 px` or `1280 px`, **then** the 8-column left area displays:
   - A `RecruitmentChart` (`CustomPainter`, no external chart library) showing weekly enrollment bars, cumulative enrollment line, dashed target line (`Target 24`), and labeled axes without label collisions.
   - A `Site performance` table listing the three fictional sites (`SITE-01` FUMC Zuidhaven, `SITE-02` UMC Noordstad, `SITE-03` Streekziekenhuis Oost), showing `Enrolled / Target`, `Open queries`, `Completeness` bar, and status.
2. **Given** the site performance table, **when** a user clicks a site or study row, **then** the participant view can be filtered to that site/study.

---

## US-V3-012: Dashboard AI Review Queue Preview, Alerts, Milestones & Tasks

- **Version Introduced:** V1, enhanced in V3
- **Role(s):** `R1` PI, `R2` Study Coordinator, `R4` Research Nurse
- **Requirement / Screen / Workflow Refs:** `FR-002`, `FR-003`, `FR-004`, `UI-001`, `WF-06`, `D7b_visual_direction.md` §5.2
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or study coordinator (`R2`) starting my morning shift,
> **I want** the dashboard right rail and bottom row to surface the lowest-confidence AI proposals awaiting review, high-priority clinical/quality alerts (such as the `GBM-NL-002` MGMT contradiction), study milestones, and due tasks,
> **so that** I can immediately jump to the highest-risk items first.

### Acceptance Criteria
1. **Given** the dashboard 4-column right rail, **when** pending AI extractions exist, **then** the `AI review queue` card displays a 4-segment stacked status bar (pending amber, verified green, rejected red, deferred grey), the top low-confidence/abstained items sorted lowest-confidence first, and a `Review queue →` CTA linking directly to `/review`.
2. **Given** the `Alerts + next milestone` panel, **when** study alerts exist in `study.meta`, **then** each alert displays its severity icon and text (`info`, `warning`, `critical` — e.g., `"GBM-NL-002: AI MGMT proposal contradicts the pathology report"`), alongside the next upcoming milestone.
3. **Given** the `Tasks due` panel, **when** tasks exist in `study.meta`, **then** tasks are sorted by due date ascending and compared against fixed `demoToday` (`2026-11-23`) to flag overdue items in red (`#D70015`) with an explicit `"Overdue"` label.

---

## US-V3-013: Pseudonymised Participant List & Search/Filter

- **Version Introduced:** V1, connected to `GET /participants` in V3
- **Role(s):** `R2` Study Coordinator, `R4` Research Nurse, `R5` Clinical Data Manager, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-020`, `FR-021`, `UI-002` (`/participants`)
- **Priority:** P0

### User Story
> **As a** study coordinator (`R2`) or research nurse (`R4`),
> **I want** a searchable, filterable table of all study participants showing only their pseudonymised study ID (`GBM-NL-001`..`011`), site, lifecycle status, age, sex, eCRF verification progress, and pending AI proposal count,
> **so that** I can locate any participant quickly without exposing direct patient identifiers (name, MRN, date of birth).

### Acceptance Criteria
1. **Given** `/participants`, **when** the screen loads, **then** it fetches `GET /participants` from the backend (8 rows at baseline; 11 rows after FHIR sync adds `GBM-NL-009`, `GBM-NL-010`, `GBM-NL-011`).
2. **Given** any row in the participant list, **when** rendered, **then** only the pseudonymised ID (`GBM-NL-00x`), site ID (`SITE-01..03`), status pill (`active`, `enrolled`, `screening`, `completed`, `withdrawn` in neutral workflow style, never verified green), age, sex, verified eCRF count,pending AI count, and open query count are shown — zero patient names or MRNs appear.
3. **Given** a user clicking a participant row, **when** activated by mouse or `Enter`, **then** the app navigates to `/participants/{id}`.

---

## US-V3-014: Participant Workspace: Verified-Only Clinical Summary & Right Rail

- **Version Introduced:** V1, redesigned and connected to `GET /participants/{id}` in V3
- **Role(s):** `R2` Study Coordinator, `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-020`, `FR-046`, `FR-052`, `UI-002`, `WF-01`, `D7_demo_screens.md` §3.3, `D7b_visual_direction.md` §5.3
- **Priority:** P0 (Safety-critical boundary)

### User Story
> **As a** treating clinician (`R3`) or research nurse (`R4`),
> **I want** a participant workspace (`UI-002`) where the clinical summary and demographics show only human-verified data and provenance, while pending AI extractions are isolated in a dedicated right-rail queue card with a `"Review AI (N)"` button,
> **so that** unverified AI proposals never pollute the clinical summary and I can jump directly into reviewing that participant's pending extractions.

### Acceptance Criteria
1. **Given** `/participants/{id}` (e.g., `/participants/GBM-NL-009`), **when** the workspace loads, **then** the header displays the pseudonymised ID (`GBM-NL-009`), neutral lifecycle status pill, `58 y · F · SITE-01`, and a primary CTA button `Review AI (N)` where `N` is the number of pending AI proposals for that participant.
2. **Given** the `Clinical summary` panel in the 8-column main area, **when** rendered, **then** it displays only verified clinical summary text (scrubbed of any MRN or real name) and a `"Verified data only"` indicator; unverified AI proposals never appear inside the clinical summary.
3. **Given** the 4-column right rail, **when** rendered, **then** it displays:
   - The participant's **AI review queue** preview card with a deep link to `/review` pre-filtered to `{id}`.
   - **Demographics** key-value list (pseudonym, study, site, age, sex, enrollment date).
   - **Source documents** list (`DOC-009-PATH`, `DOC-009-MRI`, `DOC-009-DIS`) with document type, language (`nl`), and SHA-256 hash.
   - **Recent audit** events for this participant with a link to `/audit`.

---

## US-V3-015: Participant Visit Timeline & Longitudinal Treatment Regimen Gantt

- **Version Introduced:** V1 (visit list & treatment table), upgraded in V3 with vertical visit timeline and `RegimenGantt` chart
- **Role(s):** `R2` Study Coordinator, `R3` Treating Clinician, `R4` Research Nurse
- **Requirement / Screen / Workflow Refs:** `FR-022`, `FR-024`, `FR-072`, `UI-002`, `D7b_visual_direction.md` §5.3
- **Priority:** P0

### User Story
> **As a** study coordinator (`R2`) or treating clinician (`R3`),
> **I want** a vertical visit timeline (showing completed, scheduled, and missed visits) and a longitudinal treatment regimen Gantt chart (surgery, concomitant radiotherapy + temozolomide, adjuvant TMZ cycles),
> **so that** I can immediately understand where a glioblastoma patient sits in their protocol schedule and treatment exposure history.

### Acceptance Criteria
1. **Given** a participant workspace (`/participants/{id}`), **when** the `Visit timeline` panel renders, **then** each visit displays its date (monospace), visual node (`completed` filled accent dot, `scheduled` outline dot, `missed` red outline dot + icon), visit name, and status pill.
2. **Given** the `Treatment history` panel, **when** treatments exist for the participant, **then** a timeline/Gantt visualization renders each regimen (e.g., Resection, Radiotherapy 60 Gy, Temozolomide concomitant/adjuvant) with dose, start/end dates, and duration bars.
3. **Given** a participant with no visits or treatments, **when** the panel renders, **then** a clean section-level `EmptyPanel` (`"No visits scheduled"` / `"No treatment recorded"`) is shown rather than an empty box or error.

---

## US-V3-016: Participant eCRF Status Table & Verified Field Values

- **Version Introduced:** V1, upgraded in V3 to live PostgreSQL `ecrf_field` + `ecrf_value` (`GET /participants/{id}/ecrf`)
- **Role(s):** `R4` Research Nurse, `R5` Clinical Data Manager, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-030`, `FR-038`, `FR-046`, `UI-002`, `WF-01`
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or clinical data manager (`R5`),
> **I want** the participant workspace to list all 15 glioblastoma eCRF fields grouped by clinical section (`Diagnosis`, `Molecular`, `Surgery & Post-op`, `Treatment`, `Response & Survival`) with their current verified value, standard terminology code, verifying user, timestamp, and SDV status,
> **so that** I can see exactly which eCRF fields are verified, which have pending AI proposals, and who verified each data point.

### Acceptance Criteria
1. **Given** `/participants/{id}`, **when** the eCRF table loads from `GET /participants/{id}/ecrf`, **then** it lists all defined study fields (`HISTOLOGY`, `WHOGRADE`, `TUMORSITE`, `IDHSTATUS`, `MGMTPROM`, `TERTPROM`, `EGFRAMP`, `CHR7GAIN10LOSS`, `RESECTION`, `RESIDUALTUMOR`, `KPSPOSTOP`, `RTDOSAGE`, `TMZCONCOM`, `TMZADJCYCLES`, `RANOPROGDATE`).
2. **Given** an eCRF field that has been accepted or corrected by a human reviewer, **when** rendered in the table, **then** it shows the verified value, unit, terminology code (if accepted), `Verified` green badge, `verifiedBy` actor, and `verifiedAt` timestamp.
3. **Given** an eCRF field that only has an unverified AI proposal, **when** rendered in the eCRF table, **then** the eCRF value remains empty/unentered (`—`) and displays an `AI · Unverified` indicator linking to `/review` — never displaying the unverified proposal as a confirmed eCRF value.

---

## US-V3-017: Monitor Source Data Verification (SDV) & Discrepancy Queries

- **Version Introduced:** V3
- **Role(s):** `R11` Monitor / Auditor, `R1` Principal Investigator, `R4` Research Nurse, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-028`, `FR-033`, `FR-038`, `UI-002`, `UI-006` (slice), `WF-02` (Resolve Discrepancy), `deliverables/backend_architecture.md` §2, `deliverables/demo_script.md` §4.13
- **Priority:** P0

### User Story
> **As a** clinical trial monitor (`R11`),
> **I want** a read-only view of all participant records where I cannot modify eCRF values or review AI proposals, but can mark verified eCRF fields as Source Data Verified (`Mark SDV`) and open or close discrepancy queries (`POST /queries`, `POST /queries/{id}/close`),
> **so that** I can independently verify site data against source documents and track data-quality discrepancies while maintaining strict regulatory separation of duties.

### Acceptance Criteria
1. **Given** a user signed in as `Monitor` (`role = monitor`) viewing `/participants/GBM-NL-002`, **when** an eCRF field (such as `MGMT promoter methylation`, corrected by the PI to `Unmethylated`) is in a human-verified state, **then** a `Mark SDV` button is enabled for that row.
2. **Given** the monitor clicks `Mark SDV`, **when** `POST /participants/GBM-NL-002/ecrf/MGMTPROM/sdv` executes, **then** the backend records `sdv_by = 'monitor'` and `sdv_at` on `ecrf_value`, appends an `ecrf.sdv` event to the hash-chained audit trail, displays `"SDV done"` on the row, and increments the study dashboard `SDV done` KPI.
3. **Given** an eCRF field that already has `"SDV done"`, **when** a nurse or PI later changes that field's verified value via a new review decision, **then** the backend automatically resets `sdv_by` and `sdv_at` to `NULL` so the changed value must be re-verified by the monitor.
4. **Given** the `Quality issues / Queries` section on `/participants/{id}`, **when** a monitor or PI submits a new query (`POST /queries` with `participantId`, `field`, `text`) or a nurse/PI/monitor closes an open query (`POST /queries/{id}/close`), **then** the query state updates in Postgres, the dashboard `Open queries` KPI updates, and a `query.opened` or `query.closed` event is appended to the hash-chained audit trail.
