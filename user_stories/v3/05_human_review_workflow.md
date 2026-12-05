# Epic V3-E05: Three-Pane AI Extraction Review, Human Decisions & Safety Rails

**Version:** Up to V3 (V1 → V2 → V3 Connected Local Platform Slice)
**Traceability:** `FR-031`, `FR-038`, `FR-046`, `FR-051`, `FR-052`, `FR-053`, `FR-054`, `FR-058`, `NFR-03`, `NFR-08`, `UI-005` (AI Extraction Review — Centrepiece Custom Screen), `WF-01` (Visit eCRF with AI-Pre-Populated Values), `D7_demo_screens.md` §2, `D7b_visual_direction.md` §5.4, `deliverables/demo_script.md` §4.6–4.9

---

## US-V3-040: Three-Pane AI Extraction Review Workspace Layout & Focus Rail

- **Version Introduced:** V1, refined in V2 and redesigned in V3 (`D7b_visual_direction.md` §5.4)
- **Role(s):** `R4` Research Nurse, `R3` Treating Clinician, `R5` Clinical Data Manager, `R1` Principal Investigator, `R11` Monitor (read-only)
- **Requirement / Screen / Workflow Refs:** `FR-051`, `FR-052`, `UI-005`, `WF-01`
- **Priority:** P0 (Centrepiece custom screen)

### User Story
> **As a** research nurse (`R4`) or treating clinician (`R3`),
> **I want** a dedicated three-pane review workspace (`/review`, `UI-005`) with the source clinical document on the left, the proposed AI values queue in the middle, and the target eCRF field with a fixed decision bar on the right,
> **so that** I can compare the verbatim clinical text, the AI proposal, and the target eCRF field side-by-side without switching tabs or scrolling the whole page.

### Acceptance Criteria
1. **Given** a user navigates to `/review` (or clicks `Review AI (N)` from `/participants/GBM-NL-009`), **when** the screen renders at `1440×900` or `1280×800`, **then**:
   - The navigation sidebar collapses to the `72 px` focus rail.
   - All three panes (`SOURCE`, `PROPOSED VALUES`, `TARGET eCRF`) fit side-by-side without horizontal page scrolling.
   - Each pane scrolls independently with its own `ScrollController` and `Scrollbar`.
2. **Given** the review header bar, **when** rendered, **then** it displays a participant filter dropdown (`All participants` or a specific participant such as `GBM-NL-009` / `GBM-NL-002`), review progress (`X of Y reviewed · Z pending`), filter segments (`All`, `Pending`, `Low confidence`, `Abstained`), a `Run extraction` action, and a keyboard shortcut help trigger (`?`).

---

## US-V3-041: Interactive Source Document Evidence Highlighting & Bi-Directional Scroll

- **Version Introduced:** V1, upgraded in V3 with multi-document switching and server-verified evidence spans
- **Role(s):** `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-051`, `UI-005`, `WF-01`, `D7_demo_screens.md` §2.5, `D7b_visual_direction.md` §5.4
- **Priority:** P0

### User Story
> **As a** clinical reviewer (`R3`, `R4`, `R5`),
> **I want** selecting any proposed field card in the middle pane to automatically load the corresponding Dutch/English source document in the left pane, highlight the exact evidence span (`spanStart..spanEnd`), and smoothly scroll the source document to that sentence,
> **so that** I can verify the clinical evidence behind an AI proposal in a single glance without hunting through a long pathology or MRI report.

### Acceptance Criteria
1. **Given** a selected proposal card in the middle pane that has a valid evidence span (`status = 'proposed'`, `evidence` non-empty), **when** selected, **then**:
   - The left `SOURCE` pane displays the source document header (e.g., `PATHOLOGY REPORT · DOC-009-PATH`), language, and SHA-256 metadata.
   - The exact substring `documentText[start:end]` is highlighted in active amber (`#FFD08A` / `#FFC94D`) with a 2 px underline (`#8A5A00`) and a superscript marker (`¹`), while inactive spans from other fields in the same document are softly tinted (`#FFF1D6`).
   - The source pane automatically scrolls to bring the active evidence span into view (`200 ms` ease-out, or `0 ms` when `MediaQuery.disableAnimations` is active).
2. **Given** a proposal where `status = 'abstained'` or no evidence span exists, **when** selected, **then** the source pane displays an explicit notice (`"No evidence span: the AI abstained"`), and no misleading highlight is shown.
3. **Given** the evidence navigator bar in the source/target pane, **when** rendered, **then** it exposes the verbatim evidence quote as accessible text (`Semantics`) for screen readers.

---

## US-V3-042: Uncertainty-First Proposal Queue Sorting & Filtering

- **Version Introduced:** V2, enhanced in V3
- **Role(s):** `R4` Research Nurse, `R3` Treating Clinician, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-052`, `FR-053`, `UI-005`, `D7b_visual_direction.md` §5.4
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or data manager (`R5`),
> **I want** the middle `PROPOSED VALUES` queue to surface pending, low-confidence (`<0.70`), and abstained items clearly and allow filtering by participant and verification state,
> **so that** my attention is directed to uncertain and unreviewed fields first rather than rubber-stamping high-confidence items blindly.

### Acceptance Criteria
1. **Given** the middle `PROPOSED VALUES` pane on `/review`, **when** proposals load from `GET /extractions`, **then** each card displays:
   - Field label, clinical section, and participant ID (`GBM-NL-00x`).
   - Proposed value + unit (or `"Not stated"` for abstained items) in tabular typography.
   - Three-cue `StatusPill` (`AI · Unverified`, `AI abstained`, `Verified · Accepted`, `Verified · Corrected`, `Rejected`, or `Deferred`).
   - Confidence score (`conf 0.95`, `conf 0.72`, `conf 0.00`) and an explicit `"Low confidence"` warning flag whenever confidence is `< 0.75` (such as the `0.72` scripted MGMT contradiction on `GBM-NL-002` or `0.38` hedged findings).
2. **Given** the filter controls at the top of `/review`, **when** the user selects a specific participant (e.g., `GBM-NL-009` or `GBM-NL-002`) or a state filter (`Pending`, `Low confidence`, `Abstained`), **then** the middle queue and progress counter immediately filter to matching cards.

---

## US-V3-043: Accept AI Proposal into Verified eCRF Store

- **Version Introduced:** V1 (in-memory), upgraded in V3 to transactional PostgreSQL write (`POST /extractions/{id}/decision`)
- **Role(s):** `R4` Research Nurse, `R1` Principal Investigator, `R3` Treating Clinician
- **Requirement / Screen / Workflow Refs:** `FR-038`, `FR-052`, `FR-054`, `FR-058`, `UI-005`, `WF-01`, `deliverables/demo_script.md` §4.7
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) or principal investigator (`R1`),
> **I want** clicking `Accept` (or pressing `A`) on a valid AI proposal to copy the proposed value and terminology code into the participant's verified eCRF record, mark the proposal `Verified · Accepted` with my username and timestamp, and record both the decision and eCRF write in one database transaction,
> **so that** accurate AI-extracted values become research-grade data in a single click with full attribution.

### Acceptance Criteria
1. **Given** an unverified proposal card with a valid evidence span (e.g., `Histology (central review)` = `Glioblastoma, IDH-wildtype`, `conf 0.95` on `GBM-NL-009`), **when** a nurse or PI clicks `Accept` (or presses `A`), **then** the app sends `POST /extractions/{id}/decision` with `{"decision": "accept"}`.
2. **Given** the backend processes `decision = 'accept'`, **when** the transaction commits, **then**:
   - A row is inserted into `review_decision` (`decision = 'accept'`, `user`, `role`).
   - `extraction.review_state` updates to `'accepted'`.
   - `ecrf_value` for `(participant_id, field)` is upserted with `value`, `code = proposed_code`, `source_extraction_id`, `verified_by`, and `verified_at` (and any prior `sdv_by`/`sdv_at` is reset).
   - Two hash-chained audit events are appended atomically: `extraction.decision` (`source = 'human'`, citing the proposal's `model` and `prompt_version`) and `ecrf.value_set`.
3. **Given** the API returns `200 OK`, **when** the UI updates, **then** the card and target pane transition to green `Verified · Accepted` (`"Verified by pi"`), a confirmation snackbar appears (`"Histology (central review) accepted — verified by pi"`), the sidebar pending badge decrements by 1, and selection advances to the next pending field.

---

## US-V3-044: Correct AI Proposal with Inline Validation & Before/After Provenance

- **Version Introduced:** V1, upgraded in V3 to transactional PostgreSQL write (`POST /extractions/{id}/decision`)
- **Role(s):** `R3` Treating Clinician, `R4` Research Nurse, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-031`, `FR-038`, `FR-052`, `FR-058`, `UI-005`, `WF-01`, `deliverables/demo_script.md` §4.8, `CEL-1770`
- **Priority:** P0 (Core safety demonstration beat)

### User Story
> **As a** principal investigator (`R1`), treating clinician (`R3`), or research nurse (`R4`),
> **I want** clicking `Correct` (or pressing `C`) on an inaccurate AI proposal (such as `GBM-NL-002`'s `MGMT promoter methylation` where the fixture proposed `Methylated` at `0.72` confidence against a source report stating `"unmethylated"`) to open an inline editor where I can enter the true value (`Unmethylated`) and save it,
> **so that** the verified eCRF stores the corrected clinical value while the audit trail permanently preserves both the original AI proposal (`before`) and my human correction (`after`).

### Acceptance Criteria
1. **Given** a selected AI proposal (e.g., `EXT-0020`, `GBM-NL-002` `MGMT promoter methylation` proposing `Methylated` at `conf 0.72`), **when** the reviewer clicks `Correct` (or presses `C`), **then** the target pane displays an inline text editor pre-filled with the current value, keeps `"AI proposed: Methylated"` visible for reference, disables single-letter keyboard shortcuts while the text field is focused, and shows `Save correction` and `Cancel` buttons without horizontal row overflow (`CEL-1770`).
2. **Given** the reviewer edits the value to `Unmethylated` and clicks `Save correction`, **when** `POST /extractions/EXT-0020/decision` executes with `{"decision": "correct", "correctedValue": "Unmethylated"}`, **then**:
   - The backend validates that `correctedValue` is non-empty (`422` if blank).
   - `extraction.review_state` updates to `'corrected'`.
   - `ecrf_value` for `(GBM-NL-002, MGMTPROM)` is written with `value = 'Unmethylated'`, `code = NULL` (dropped because the original proposed code no longer matches the corrected text), `verified_by`, and `verified_at`.
   - Two hash-chained audit events (`extraction.decision` with `decision: "correct"`, original vs. corrected value, `model`, `prompt_version`; and `ecrf.value_set`) are recorded atomically.
3. **Given** the correction completes, **when** the UI updates, **then** the card and target pane display green `Verified · Corrected` with the new value `Unmethylated` and reviewer attribution.

---

## US-V3-045: Reject AI Proposal with Mandatory Structured Reason

- **Version Introduced:** V1, upgraded in V3 to transactional PostgreSQL write
- **Role(s):** `R3` Treating Clinician, `R4` Research Nurse, `R5` Clinical Data Manager, `R1` PI
- **Requirement / Screen / Workflow Refs:** `FR-038`, `FR-052`, `FR-058`, `UI-005`, `WF-01`, `D7_demo_screens.md` §2.6
- **Priority:** P0

### User Story
> **As a** clinical reviewer (`R3`, `R4`, `R5`, `R1`),
> **I want** clicking `Reject` (or pressing `X`) on an unsupported or erroneous AI proposal to require a rejection reason before marking the proposal `Rejected` and ensuring no value is written to the eCRF,
> **so that** bogus AI proposals are excluded from the research dataset with an auditable explanation.

### Acceptance Criteria
1. **Given** a selected AI proposal in `/review`, **when** the reviewer clicks `Reject` (or presses `X`), **then** a dialog/prompt requires a non-empty rejection reason (e.g., `Not in source`, `Wrong field`, `Wrong patient`, `Duplicate`, or custom text).
2. **Given** the reviewer confirms rejection with a reason, **when** `POST /extractions/{id}/decision` is called with `{"decision": "reject", "reason": "..."}` (returning `422` if `reason` is missing), **then**:
   - `extraction.review_state` becomes `'rejected'`.
   - No row is written to `ecrf_value` (or if the extraction had previously been accepted/corrected, its `ecrf_value` is removed and an `ecrf.value_cleared` audit event is logged).
   - An `extraction.decision` audit event with `decision = 'reject'` and `reason` is appended to the hash chain.
3. **Given** the rejection completes, **when** the UI updates, **then** the card displays the red `Rejected` pill (`Icons.block`, 2 px solid red border) and the target eCRF remains unpopulated.

---

## US-V3-046: Defer AI Proposal / Abstained Field & Block Acceptance Without Evidence

- **Version Introduced:** V1, enforced server-side in V3 (`backend/app/routes.py:209-210`)
- **Role(s):** `R4` Research Nurse, `R3` Treating Clinician, `R5` Clinical Data Manager, `R1` PI
- **Requirement / Screen / Workflow Refs:** `FR-051`, `FR-052`, `FR-053`, `UI-005`, `WF-01`, `deliverables/demo_script.md` §4.9
- **Priority:** P0 (Hard safety rule)

### User Story
> **As a** research nurse (`R4`) or principal investigator (`R1`),
> **I want** the system to strictly disable `Accept` whenever the AI abstained (`status = 'abstained'`) or lacks a valid evidence span (such as `Date of progression (RANO)` on `GBM-NL-009` with `Not stated`, `conf 0.00`), while allowing me to click `Defer` (or press `D`) to record the field as an open follow-up task for the next visit,
> **so that** an abstention or ungrounded proposal can never be accepted into the eCRF, and missing longitudinal data is explicitly tracked rather than silently ignored.

### Acceptance Criteria
1. **Given** an abstained extraction card (e.g., `Date of progression (RANO)` on `GBM-NL-009` with `status = 'abstained'`, `value = null`, `confidence = 0.00`), **when** selected in `/review`, **then** the `Accept` button is disabled in the UI with the message `"Accept is disabled: no evidence in source"`, and if a client calls `POST /extractions/{id}/decision` with `{"decision": "accept"}` directly against the API, the backend refuses it with `422 Unprocessable Entity` (`"cannot accept an abstained extraction"`).
2. **Given** the reviewer clicks `Defer` (or presses `D`), **when** `POST /extractions/{id}/decision` executes with `{"decision": "defer"}`, **then**:
   - `extraction.review_state` updates to `'deferred'`.
   - No unverified value is written to `ecrf_value` (and any previously written value from that extraction is cleared).
   - An `extraction.decision` (`decision = 'defer'`) event is appended to the hash-chained audit trail.
   - The card updates to the neutral `Deferred` pill (`Icons.schedule`).

---

## US-V3-047: High-Speed Keyboard Navigation & Single-Key Review Verdicts

- **Version Introduced:** V1, carried through V2 and V3
- **Role(s):** `R4` Research Nurse, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `NFR-08` (keyboard-first high-volume entry, WCAG 2.2 AA), `05_UX_UI_SPEC.md` §1, `D7_demo_screens.md` §2.6, `D7b_visual_direction.md` §5.4
- **Priority:** P0

### User Story
> **As a** research nurse (`R4`) reviewing dozens of extracted fields across a patient cohort,
> **I want** full keyboard shortcuts (`A` Accept, `C` Correct, `X` Reject, `D` Defer, `J`/`↓` Next field, `K`/`↑` Previous field, `?` Shortcut help, `Esc` Cancel edit/dialog) with visible `Kbd` hints,
> **so that** I can process the entire extraction queue rapidly without moving my hands between the keyboard and mouse.

### Acceptance Criteria
1. **Given** `/review` is active and no text input (`TextField`) has focus, **when** the user presses:
   - `J` or `↓`: selection advances to the next proposal card in the filtered list and scrolls the source document to its evidence span.
   - `K` or `↑`: selection moves to the previous proposal card.
   - `A`: triggers `Accept` on the selected proposal (if not abstained and user role permits).
   - `C`: enters inline `Correct` mode and focuses the correction `TextField`.
   - `X`: opens the `Reject` reason dialog.
   - `D`: triggers `Defer` on the selected proposal.
   - `?`: opens the keyboard shortcuts reference dialog.
2. **Given** inline correction mode or a search/reason `TextField` currently has focus, **when** the user types letters (`a`, `c`, `x`, `d`, `j`, `k`), **then** single-key shortcuts are suppressed so characters are typed normally into the text field, and `Esc` exits correction mode or closes the active dialog.

---

## US-V3-048: Provenance Accordion & Decision Replacement / Undo Semantics

- **Version Introduced:** V1, backed by PostgreSQL `review_decision` history in V3
- **Role(s):** `R4` Research Nurse, `R5` Clinical Data Manager, `R11` Monitor
- **Requirement / Screen / Workflow Refs:** `FR-038`, `FR-046`, `FR-058`, `UI-005`, `deliverables/backend_architecture.md` §2
- **Priority:** P1

### User Story
> **As a** clinical data manager (`R5`) or monitor (`R11`),
> **I want** the target eCRF pane on `/review` to display full provenance (`Provider`, `Model`, `Prompt version`, `Extraction ID`, `Document ID`, reviewer attribution, and a direct link to `/audit`) and allow a subsequent human review decision on the same extraction to cleanly supersede an earlier decision while logging every state change in the audit trail,
> **so that** reviewer mistakes can be corrected without corrupting eCRF state or losing decision history.

### Acceptance Criteria
1. **Given** any selected proposal on `/review`, **when** the target pane renders, **then** its provenance section displays `Provider` (`ollama`, `rules`, or `fixture`), `Model` (e.g., `qwen2.5:7b-instruct` or `demo-extractor v0.1`), `Prompt` (e.g., `extract_v4@1ef2060c673d`), `Document ID`, and a `View audit trail` button that navigates to `/audit`.
2. **Given** an extraction that was previously `accepted` (creating an `ecrf_value`), **when** a nurse or PI submits a new decision (`correct`, `reject`, or `defer`) on that same extraction, **then** the backend inserts a new row into `review_decision` (preserving full history where latest wins), updates `ecrf_value` (or deletes it with an `ecrf.value_cleared` audit event if the new decision is `reject` or `defer`), and appends the new decision to `audit_event`.
