# D7 — UX specification: information architecture, role–permission matrix, journeys, wireframes

**Task:** CEL-1738 (T11) · **Owner:** UX (Designer) · **Date:** 2026-11-22 · **Status:** T21 review passed (CEL-1819 fixes; CEL-1820 and CEL-1821 re-checks, PASS)
**Inputs:** `05_UX_UI_SPEC.md` §1–§5 · `04_REQUIREMENTS_SPEC.md` (roles R1–R13, FR/NFR IDs) · `02_YAMICC_INTEL.md` · `00_README_INDEX.md` (rules) · `09_AGENT_ORG_AND_TASKS.md` §5 · `D5_users_workflows.md` (WF-01…WF-09, role map, role × screen) · `D6_requirements_matrix.md` (FR rows, §5.4 screen coverage) · `D8_reference_architecture.md` (web stack)
**Reused, not repeated:** the demo Flutter screen specs (`D7_demo_screens.md`, UI-005 / UI-002 / UI-001 / audit trail) and the visual direction (`D7b_visual_direction.md`). This file is the research-platform UX spec. The file name `D7_` is shared with the demo track; the research spec is this file.

---

## 0. Recommendation first

1. **Design the platform around the review loop, not around a dashboard.** The core job is: AI proposes a value with its source span → a named human accepts, corrects, rejects or defers → the decision is audited (D5 §7.1). Three screens carry that loop: UI-002 (participant), UI-005 (AI review), UI-006 (data quality). Design those first.
2. **Build five screens, reuse or integrate the rest.** Build: UI-002, UI-005, UI-006, UI-011, UI-013 (thin). Build the review UI on top of reused terminology and admin components: UI-008, UI-007, UI-012. Integrate the installed EDC for data capture (UI-004) where one exists (FR-036). Defer: UI-009, UI-010, UI-014, and UI-003 for MVP.
3. **Make permissions explicit, not implicit.** The role × screen matrix (§4) and the action matrix (§4.2) are the access contract. Every action is enforced on the server (FR-063). The UI only shows or disables what the server allows. A disabled action stays visible, with the reason (D7b §4.3 rule).
4. **Make AI state visible in every screen.** No AI output may look like confirmed clinical data (05 §1). Seven states apply everywhere (§6.1).
5. **Use one visual language across demo and platform.** Port the D7b tokens (colour roles, type, spacing) to the React web stack named in D8 §7. Do not port the Flutter screens. Confirm the port with the CTO (Q-D7-07).

**Main trade-off:** the research platform (D8: React web) and the demo (Flutter + Zeta) do not share code. Designing once, in tokens and states, lets both stay consistent without forcing one codebase.

---

## 1. Method, sources and limits

- **Method:** desk design from the source pack. No user interviews, no observation, no outreach (Gate 0). Every user need traces to a D5 workflow (WF-xx) and a D6 requirement (FR/NFR ID).
- **Evidence labels:** `[VERIFIED]` public source · `[CLAIMED-VENDOR]` · `[INFERRED]` reasoning · `[GK]` general domain knowledge · `[DESIGN HYPOTHESIS]` UX judgement, to be tested. Source URLs live in D5 §10 and D6 §7.2; this file adds no new external claims.
- **Limits:** role-to-task assignment varies per site (D5 C-D5-2). The matrices are the default design, configurable per study and site. Personas are not permissions (D5 C-D5-4).
- **QA guidance:** no QA comment on the CEL-1738 thread names D7 or D7b specifically. The checks applied are D7b §9 (QA and CEO checklist) and D7 §7 (demo acceptance checklist), restated in §10, plus 09 §5 (definition of done). If a specific QA note exists outside the thread, it is not reflected here.
- **Language:** Dutch and English are both required (NFR-08). Every label in this file is English. §6.1 gives the Dutch equivalents for the trust states. Full Dutch copy is a separate task (Q-D7-06).

---

## 2. Principles and rules for every screen

From 05 §1, D5 §7 and D7b §2.3:

| # | Rule | Source |
|---|---|---|
| P1 | Role-specific and task-oriented. A screen opens on the user's next action, not on a general overview. | 05 §1 |
| P2 | Keyboard-first for high-volume entry and review. Every action has a keyboard path. | 05 §1 |
| P3 | Speculative AI output is never shown as confirmed. It has a distinct visual state until a human verifies it. | 05 §1, FR-052, FR-053 |
| P4 | Every value shows its source (span or record id) and its state. | FR-051, FR-046 |
| P5 | Save and resume on every form. A timeout never loses entered data. | D5 §7.4 |
| P6 | No status by colour alone. Use shape, icon, text and border style as well. | D5 §7.3, D7b §9 |
| P7 | WCAG 2.2 AA throughout. | NFR-08 |
| P8 | Show the minimum data for the task. Pseudonymous IDs are the default. | D5 §7.5, FR-020 |
| P9 | Never write back to the EHR. Never recommend treatment. | 04 §2.6 hard rule |
| P10 | Every action writes one audit event: actor, time, source, before and after, reason where required. | FR-038, FR-058 |

---

## 3. Information architecture

### 3.1 Portals (05 §2)

The research platform has five portals. They share one shell, one login (FR-001 SSO) and one audit log. Role decides what each user sees.

| Portal | Audience (roles) | Screens |
|---|---|---|
| **A. Site workspace** | Coordinators, nurses, clinicians (R2, R3, R4) | UI-001 (site view), UI-002, UI-004, UI-005, UI-011, UI-013 |
| **B. Study & data management** | PI, designer, data manager, monitor (R1, R5, R7, R11) | UI-001 (study view), UI-003, UI-006, UI-011, UI-013 (read) |
| **C. Data steward / IT console** | Hospital data engineer (R6) | UI-007, UI-008 |
| **D. Research & tumour board** | Analysts, bioinformaticians, MTB (R8, R9) — deferred | UI-009, UI-010 |
| **E. Admin & compliance** | Compliance (R10) | UI-012, audit view, UI-013 (policy) |
| F. Patient portal (optional, deferred) | R13 | UI-014 |

Portal D and F are not in the MVP (D5 §8.2: MTB and patient portal are "Could").

### 3.2 Navigation hierarchy

```
Shell (all portals)
├── Start                      UI-001 (view depends on role: site / study / sponsor)
├── Participants               UI-002 (list → participant)
│   └── Participant
│       ├── Overview           visit timeline, summary, open items
│       ├── Capture            UI-004 (eCRF)
│       ├── Review AI (n)      UI-005 filtered to participant
│       └── Consent            UI-013 (participant scope)
├── Review queue               UI-005 (all pending AI proposals, role-scoped)
├── Quality                    UI-006 (queries, discrepancies, SDV)
├── Screening                  UI-011 (candidates per cohort)
├── Study setup                UI-003 (deferred for MVP; read-only protocol summary in MVP)
├── Data sources               UI-007 (status, sync, failed records)
│   └── Mappings               UI-008 (source field → standard concept)
├── Consent                    UI-013 (list across participants)
├── Cohorts                    UI-009 (deferred)
├── Tumour board               UI-010 (deferred)
└── Administration             UI-012 (users, roles, audit, retention)
```

Rules:
- Navigation shows only the items the role may open. A hidden item is never the only control; the server denies the request regardless (FR-063).
- The rail shows at most seven top items. Admin and Study setup sit under a secondary menu.
- A site-scoped user never sees another site's name or count (FR-005). Cross-site views exist only for PI and sponsor roles (R1, R12), and sponsor is aggregate only.

### 3.3 Route map (MVP)

| Route | Screen | Default role landing |
|---|---|---|
| `/` | UI-001 | Role-specific |
| `/participants` | UI-002 list | R2, R3, R4 |
| `/participants/:pid` | UI-002 | R2, R3, R4 |
| `/participants/:pid/capture/:form` | UI-004 | R2, R4 |
| `/review` | UI-005 queue | R3, R4, R5 |
| `/review/:proposalId` | UI-005 | — (deep link from UI-002) |
| `/quality` | UI-006 | R5, R11 |
| `/screening` | UI-011 | R2, R3 |
| `/sources` | UI-007 | R6, R5 |
| `/sources/mappings` | UI-008 | R6, R5 |
| `/consent` | UI-013 | R2, R10 |
| `/admin` | UI-012 | R10 |
| `/audit` | Audit view (under UI-012 for R10; under Quality for R1, R5, R11) | — |

`:pid` is always the pseudonymous ID (for example `SYN-0001` in the demo; the production format is a study code, Q-D7-09).

---

## 4. Role–permission matrix

### 4.1 Screen-level access

Codes: **V** view · **A** act (enter, decide, raise or answer query, record) · **S** sign-off or approve · **C** configure · **M** manage access · **X** export · **V\*** aggregate only, no participant-level data · **(d)** role deferred, no MVP screen · **–** no access.

| Screen | R1 PI | R2 Coord. | R3 Clinician | R4 Nurse | R5 Data mgr | R6 Steward | R7 Designer | R8 Biostat (d) | R9 MTB (d) | R10 Compliance | R11 Monitor | R12 Sponsor (d) | R13 Patient (d) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| UI-001 Dashboard | V | A | V | V | A | – | V | (d) | (d) | V | V | V\* | – |
| UI-002 Participant | V | A | A | A | V | – | – | – | (d) | V | V | – | – |
| UI-003 Study designer | S | V | – | – | V | – | C | – | – | V | V | – | – |
| UI-004 Data capture | – | A | A | A | V | – | – | – | – | – | V | – | – |
| UI-005 AI review | – | A\* | A | A | A | – | – | – | – | V | V | – | – |
| UI-006 Quality workbench | V | A | A | – | A | – | – | – | – | V | A | – | – |
| UI-007 Integration monitor | – | – | – | – | V | C | – | – | – | V | V | – | – |
| UI-008 Mapping workspace | – | – | – | – | S | A | V | – | – | V | V | – | – |
| UI-009 Cohort explorer | – | – | – | – | – | – | – | (d) | – | – | – | – | – |
| UI-010 Tumour board | – | – | (d) | – | – | – | – | – | (d) | – | – | – | – |
| UI-011 Screening list | V | A | S | – | – | – | V | – | – | – | V | – | – |
| UI-012 Administration | – | – | – | – | – | – | – | – | – | M | V | – | – |
| UI-013 Consent | V | A | A | V | V | – | – | – | – | A | V | – | – |
| UI-014 Patient portal | – | – | – | – | – | – | – | – | – | – | – | – | (d) |

\* **A\*** on UI-005 for R2 is configurable per study (Q-D7-01). Default: R2 may *defer* and *reject*, but not *accept* clinical values. Accept is on by default for R3, R4 and R5 only.

Notes on the matrix:
- **R1 on UI-006:** view only. The PI sees quality status, does not work queries.
- **R11 on UI-006 is "A"** because the monitor raises queries and ticks source verification (FR-028). The monitor never edits a participant value and never closes a query (§4.2).
- **R11 on UI-005 is "V" only.** The monitor reviews the decision trail, not the decision.
- **R10 on UI-002, UI-005 and UI-006 is "V" for metadata only.** Compliance sees pseudonymous ID, status, timestamps and the decision trail. The server masks participant values and source text (FR-020, FR-063). Compliance sees access logs, audit trail, consent status and configuration. It does not see participant-level clinical data. Re-identification is a controlled action (§4.3).
- **R4 answers queries from UI-002** (the QueryThread component, §8.2). R4 has no UI-006 access (D5 §6.12).
- **R7 on UI-011 is "V"** (criteria are read). Criteria are edited in UI-003, post-MVP.

### 4.2 Action-level permissions

Each row is one action. "✓" means allowed by default. "◐" means allowed only if the study config grants it. "✗" means denied. "(d)" means deferred.

| Action | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R10 | R11 | R12 | R13 | Enforced by | Source |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| View pseudonymised participant data | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✓ | ✗ | own | Server | FR-020, FR-063 |
| View aggregate counts (no IDs) | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | Server | D5 §7.5 |
| Accept an AI-proposed value | ✗ | ◐ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-052 |
| Correct an AI value (reason required) | ✗ | ◐ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-052, FR-038 |
| Reject an AI value (reason required) | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-052 |
| Defer an AI value (keeps it in queue) | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | D7 §2.6 |
| Enter a value with no AI proposal | ✗ | ✓ | ✓ | ✓ | ✓ (correction) | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-037 |
| Raise a data query | ✗ | ✓ | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | Server | FR-033, FR-028 |
| Answer a query | ✗ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-033 |
| Close a query (after answer and SDV) | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-033 |
| Tick source-data verification (SDV) | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | Server | FR-028 |
| Eligibility decision (eligible / screen-fail + reason) | ✗ | prepares | ✓ (sign) | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-021, WF-04 RACI |
| Approve source mapping (UI-008) | ✗ | ✗ | ✗ | ✗ | ✓ | proposes | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-044, WF-03 |
| Configure a source connection, retry sync | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-041, FR-042 |
| Approve a protocol / eCRF version | ✓ (sign) | ✗ | ✗ | ✗ | ✗ | ✗ | proposes | ✗ | ✗ | ✗ | ✗ | Server | FR-011, FR-032 |
| Request dataset lock | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | approves | ✗ | ✗ | ✗ | Server | FR-034, WF-09 |
| Export a dataset (ODM / FHIR) | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | Server | FR-035, FR-067 |
| Record or update consent | ✗ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | own | Server | FR-027, WF-07 |
| Approve consent policy or override | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | Server | FR-027 |
| Re-identify a pseudonymous ID (controlled) | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ + second approver (§4.3) | ✗ | ✗ | ✗ | Server | FR-020, FR-063 |
| View audit trail and verify chain | ✓ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | ✓ | ✓ | ✗ | ✗ | Server | FR-038 |
| Manage users, roles, access | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | Server | FR-001, FR-063 |
| Edit study configuration (eCRF, visits, eligibility) | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ (post-MVP, UI-003) | ✗ | ✗ | ✗ | ✗ | Server | FR-010, FR-014 |
| Write a value to the EHR | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | — (never) | 04 §2.6 hard rule |
| Make a treatment recommendation | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | — (never, for any role or AI output) | 04 §2.6 hard rule |

Rules that apply to the whole matrix:
- **Four-eyes on AI values:** an AI proposal is never accepted by the system. A named human always accepts it. The record stores the reviewer and the model or prompt version (FR-058).
- **Separation of duties:** the monitor verifies, the data manager fixes and closes, the coordinator answers. No role does all three for the same query.
- **Denied actions stay visible** with the reason in a tooltip (for example "Monitor role is read-only for values"). The server returns the same reason in plain language.

### 4.3 Controlled actions

- **Re-identification:** request needs a reason; approval needs R10 plus a second approver (R1 proposed) [DESIGN HYPOTHESIS]. Every request, approval and reveal is audited. The reveal is shown once, not stored in the view. Who the second approver is: Q-D7-04.
- **Dataset lock and export:** lock makes the record read-only. Unlock is R10-approved and audited. Lock and export are blocked while any value is Proposed, Stale or Deferred (§6.1).

---

## 5. Primary user journeys

Each journey maps to a 05 §4 journey and a D5 workflow. Screens in brackets.

### J1 — Visit eCRF with AI pre-filled values (05 §4.1 · WF-01)

```mermaid
flowchart LR
  A[Nurse opens participant UI-002] --> B[Visit W4 timeline]
  B --> C{AI proposals pending?}
  C -- yes --> D[Review AI n: UI-005]
  C -- no --> F[Capture UI-004]
  D --> E{Per field}
  E -- accept --> G[Verified: writes target + audit]
  E -- correct --> G
  E -- reject + reason --> H[Field stays empty]
  E -- defer --> I[Stays in queue]
  G --> F
  H --> F
  I --> J[Back to UI-002: open items]
  F --> K[Submit visit: completeness check]
  K --> L[Visit complete]
```

Design points: the "Review AI (n)" count shows on UI-002 and in the rail. Submit is blocked while any Proposed value is open for a required field.

### J2 — Resolve a discrepancy between source and eCRF (05 §4.2 · WF-02)

```mermaid
flowchart LR
  A[Automated check flags conflict] --> B[Query created UI-006]
  B --> C{Who acts}
  C --> D[Coordinator / clinician answers]
  D --> E[Data manager checks answer]
  E -- correct --> F[Monitor verifies source, SDV tick]
  E -- wrong --> B
  F --> G[Data manager closes query]
  G --> H[Audit event: query closed]
```

### J3 — Connect a new FHIR source and approve mappings (05 §4.3 · WF-03)

```mermaid
flowchart LR
  A[Steward adds source UI-007] --> B[Connection test]
  B -- fail --> C[Error state + retry]
  B -- ok --> D[First sync]
  D --> E[Unmapped fields list UI-008]
  E --> F[Steward proposes mapping, AI suggests concepts]
  F --> G[Data manager approves mapping]
  G --> H[Mapping version saved, audit]
  H --> I[Sync re-run: stale values flagged]
```

### J4 — Screen new patients against cohort eligibility (05 §4.4 · WF-04)

```mermaid
flowchart LR
  A[Coordinator opens UI-011] --> B[Candidate list, per criterion]
  B --> C[Criterion: met / unmet / unknown + evidence]
  C --> D{Unknown?}
  D -- yes --> E[Coordinator requests missing data]
  D -- no --> F[Clinician signs eligible or screen-fail + reason]
  E --> C
  F --> G[Status: enrolled or screen-failed]
```

### J5 — Tumour board decision (05 §4.5 · WF-05) — deferred

```mermaid
flowchart LR
  A[Profiled patient flagged] --> B[UI-010 case summary]
  B --> C[Evidence cards per option]
  C --> D[Board records decision + rationale]
  D --> E[Decision stored, linked to case]
```

Deferred. Kept here so the data model and the trust states (§6) cover it later. No MVP screen.

### J6 — PI checks study progress across sites (05 §4.6 · WF-06)

```mermaid
flowchart LR
  A[PI opens UI-001 study view] --> B[Enrolment and site comparison]
  B --> C[Open queries and AI review backlog]
  C --> D{Alert?}
  D -- yes --> E[Drill to site / UI-006]
  D -- no --> F[Sign weekly review]
```

---

## 6. States and interaction rules

### 6.1 Trust states for AI-derived values (D5 §7.2)

| State | Meaning | Visual treatment (from D7b §3.1 colour roles) | Icon + text (EN / NL) | Allowed actions |
|---|---|---|---|---|
| **Proposed** | Machine output, not verified | Amber, dashed 2 px border, "AI" marker (D7b §3.1) | ✦ "AI · Unverified" / "AI · Niet geverifieerd" | Accept, correct, reject, defer |
| **Accepted** | Human confirmed | Green, solid 2 px border (D7b §3.1); reviewer and time shown (§12 D13) | ✓ "Verified · Accepted" / "Geverifieerd · Geaccepteerd" | Correct (creates new audit event) |
| **Corrected** | Human changed the value | Green, solid 2 px border; original shown struck through | `edit_note` "Verified · Corrected" / "Geverifieerd · Gecorrigeerd" | Correct again |
| **Rejected** | Human declined the value | Red, solid 2 px border; value not used | `block` "Rejected · reason" / "Afgewezen · reden" | Re-open (audited) |
| **Abstained** | Not enough evidence | Grey, dashed 2 px border; empty field | `help_outline` "AI abstained · Insufficient evidence" / "AI onthouden · Onvoldoende bewijs" | Enter manually |
| **Stale** | Source or mapping changed after proposal | Red-amber stripe; confirmation blocked (no D7b §3.1 row, logged as D14) | `sync_problem` "Stale · re-review" / "Verouderd · opnieuw beoordelen" | Re-review only |
| **Deferred** | Human postponed the decision | Grey, solid 1 px border, "Deferred" tag (D7b §3.1) | `schedule` "Deferred" / "Uitgesteld" | Any decision |

Rules:
- **Dataset lock and export are blocked while any value is Proposed, Stale or Deferred.** Abstained and Rejected values are excluded and counted separately. Completeness excludes all four states. Counts show each state separately.
- **Stale blocks confirmation** until re-reviewed (D5 §7.2).
- Colour is never the only signal. Each state has an icon and text.
- The seven states are D5 §7.2's six plus Deferred. Deferred is logged in §12 D12.
- Dutch wording is checked by a native speaker under Q-D7-06 before build.

### 6.2 Generic states (every screen, every panel)

| State | Shown when | Behaviour |
|---|---|---|
| Loading | Data request in flight > 300 ms | Skeleton, static (reduced motion: no shimmer) |
| Empty | Query returns no rows | Explain why and give the next action ("No open queries for your sites") |
| Error | Request failed | Plain-language message, what happened, retry button, error id |
| Offline / read-only | Backend unreachable | Banner, read-only, writes disabled with tooltip; no silent queue |
| Permission denied | Server returns 403 for a visible item | Tooltip with the reason; item stays visible if it is part of a required workflow |
| Stale data | Last sync older than the source's refresh window | Timestamp shown next to the data; sync action in the panel |
| Unauthorised site | Participant outside the user's site scope | Not shown at all (no "forbidden" leak) |

### 6.3 Interaction rules

- **Accept and correct** write the target value and one audit event; the UI confirms in place and moves to the next pending field.
- **Reject** requires a reason from a fixed list plus optional free text. Max 200 characters (as in the demo, D7 §2.6).
- **Batch accept** exists only for low-risk, non-safety-critical fields (D5 §7.4, Q-D5-13). Safety-critical fields are excluded in the UI and on the server.
- **Undo** exists for 10 seconds on single accept or reject. Undo is itself an audit event. After 10 seconds, a correction is the only route.
- **Keyboard:** `A` accept, `C` correct, `X` reject, `D` defer, `J`/`K` next/previous, `/` search. Shortcuts are listed in a help overlay (`?`).

---

## 7. Wireframes (low-fidelity)

Wireframes are for layout and content order, not visual style. Dimensions: 1440 px desktop first, 1280 px minimum. Labels are English; Dutch copy is Q-D7-06.

### 7.1 UI-002 — Participant workspace

```
┌ Shell rail ┬──────────────────────────────────────────────────────────────────┐
│ Start      │ SYN-0001 · Glioblastoma · Site A · Status: Enrolled              │
│ Particip.* │ [Overview] [Capture] [Review AI (3)] [Consent] [Quality]         │
│ Review (3) ├───────────────────────────────────────┬──────────────────────────┤
│ Quality    │ Visit timeline                         │ Open items              │
│ Screening  │ W0 ──● W2 ──● W4 ──○ W6 ──○ W8         │ • 3 AI proposals        │
│ Consent    │ Surgery ─ RT ─ Chemo ─ Scan            │ • 1 query (answer)      │
│ Data src.  ├───────────────────────────────────────┤ • Visit W4 due in 3 d   │
│ Admin      │ Summary (verified values only)         │                         │
│            │ Diagnosis      Glioblastoma, IDH-wt    │ Source documents        │
│            │ Surgery        Partial resection  ✓    │ • Pathology 2026-10-02  │
│            │ Tumour marker  Pending review          │ • MRI 2026-10-20        │
│            │ Radiotherapy   Not stated  ─           │ • Letter 2026-11-03     │
└────────────┴───────────────────────────────────────┴──────────────────────────┘
```

Notes: the summary shows verified values only (default). A field with a pending AI value shows "Pending review" and no AI value. Q-D7-10 decides whether an unverified AI value may appear in the summary with its marker. Tabs are the same across roles; disabled tabs stay visible.

### 7.2 UI-005 — AI extraction review

Layout is the three-pane review in D7 §2.2 (source | proposed | target, widths 512/360/408 at 1440 px). Low-fidelity:

```
┌ Toolbar: SYN-0001 · Visit W4 · [All fields ▾] [Batch] [Shortcuts ?] ──────────┐
│ SOURCE (document, highlighted span)  │ PROPOSED (per field)  │ TARGET eCRF    │
│ Pathology report 2026-10-02          │ Tumour grade  WHO 4   │ Grade [____]   │
│ ┌──────────────────────────────────┐ │ ✦ AI · 0.92  ☐ A ☐ C  │  Not entered   │
│ │ …microvascular proliferation     │ │ ─────────────────────│ ──────────────  │
│ │ and necrosis consistent with…    │ │ Extent resection      │ Extent [____]  │
│ │ ▓▓▓▓ evidence highlight ▓▓▓▓     │ │ ✦ AI · 0.61  ☐ A ☐ C  │  Not entered   │
│ └──────────────────────────────────┘ │ "partial" (uncertain) │               │
│ Page 2 of 3   ‹ ›                    │ 3 of 7 pending        │ Provenance ▸   │
├──────────────────────────────────────┴───────────────────────┴────────────────┤
│ [Accept A] [Correct C] [Reject X + reason] [Defer D]        Next pending J ▸  │
└──────────────────────────────────────────────────────────────────────────────┘
```

Notes: a field can be accepted only with an evidence link. A low-confidence value (0.61 here) shows the uncertainty label, not just a number. Target pane shows "Not entered" until a verified value exists.

### 7.3 UI-006 — Data quality workbench

```
┌ Quality · Study GBM-NL-2026-01 ─────────────────────────────────────────────────┐
│ Open 14 · Answered 5 · Closed (30 d) 22 · Overdue 2       [New query] [Export] │
│ Filter: [Site ▾] [Type ▾] [Assignee ▾] [Status ▾]     Search [_____________]  │
├──────────────────────────────┬────────────────────────────┬─────────────────────┤
│ Queue (sorted by due date)   │ Thread                     │ Field context      │
│ ● Q-031 Conflict · SYN-0004  │ R5 · 2026-11-18            │ SYN-0004 · Extent   │
│   Extent: MRI vs op note     │ MRI says partial. Op note  │ eCRF: Complete      │
│ ○ Q-029 Missing · SYN-0007   │ says complete. Which?      │ MRI: partial  ✦AI   │
│   Radiotherapy dose          │ R4 · 2026-11-19            │ Op note: complete   │
│ ◐ Q-027 Answered · SYN-0002  │ Op note was typed late;    │ ─────────────────── │
│   …                          │ correct value is partial   │ [Answer]  [Close]   │
│                              │ [Reply ____________] [Send]│ SDV: ☐ (monitor)    │
└──────────────────────────────┴────────────────────────────┴─────────────────────┘
```

Notes: the monitor sees the same queue and can raise, comment and tick SDV, but cannot answer or close a query. The coordinator's view of the same screen hides SDV. The "Answer" and "Close" buttons change with role and query state (for example, Close needs the query to be answered).

### 7.4 UI-008 — Mapping workspace

```
┌ Mappings · Source: Hospital A (FHIR R4) · Version 3 (draft) ───────────────────┐
│ Unmapped 23 · Proposed 41 · Approved 388 · Stale 2        [Propose] [Submit]  │
├─────────────────────────────┬───────────────────────────┬──────────────────────┤
│ Source field                │ Proposed concept           │ Decision             │
│ Observation: 2.16.840…/IDH  │ SNOMED CT 1234567 IDH1     │ ✦ AI suggestion      │
│   sample 2026-10-02         │ mutation status            │ Confidence 0.88      │
│   "IDH1 R132H detected"     │ (Terminology: SNOMED)      │ [Approve] [Edit] [✕] │
│                             │                            │ Approver: R5 (pending)│
│ Condition: GBM (C71.9)      │ ICD-O-3 9440/3             │ Stale? no            │
│                             │                            │ Approved 2026-11-10  │
└─────────────────────────────┴───────────────────────────┴──────────────────────┘
```

Notes: the source sample and the source text sit next to the proposed concept. Approve is the data manager's action; the steward only proposes (§4.2). Codes shown with their system name. Terminology (SNOMED CT, ICD-O-3, LOINC, HGNC) is FR-043.

### 7.5 UI-011 — Screening list

```
┌ Screening · Cohort: Newly diagnosed GBM (protocol v2) ─────────────────────────┐
│ New 6 · In progress 4 · Eligible 3 · Screen-failed 5 · Need data 2            │
├──────────────────┬──────────────────────────────────────────┬───────────────────┤
│ Candidate        │ Criteria checklist                        │ Decision          │
│ SYN-0010 · 61 y  │ Age 18–75        ✓ met  · DOB source ▸    │ Prepared by: R2   │
│ Dx 2026-11-03    │ Histology GBM    ✓ met  · Path. 11-05 ▸   │ Eligibility: R3   │
│ Status: New      │ KPS ≥ 60         ? unknown · needs data   │ [Eligible]        │
│                  │ No prior RT      ✗ unmet · RT 2024 ▸      │ [Screen-fail ▾]   │
│ SYN-0011 · 58 y  │ Consent possible ✓ met  · not yet signed  │ Reason (required) │
└──────────────────┴──────────────────────────────────────────┴───────────────────┘
```

Notes: every criterion shows met, unmet or unknown, with its evidence link. "Unknown" is never shown as met. Eligibility is a clinician decision, with a required reason on screen-fail. Criteria read-only here (R7 V).

### 7.6 UI-013 — Consent (thin)

```
┌ Consent · SYN-0001 ──────────────────────────────────────────────────────────────┐
│ Purpose                    Status        Since        Last change   Actor      │
│ Treatment data use         Given         2026-09-14   —             R2         │
│ Research data (trial)      Given         2026-09-14   —             R2         │
│ Re-contact (future studies) Withdrawn    2026-11-01   Revoked       R2         │
│ [Record change]  Form version 1.2 · Dutch · Signed (paper scan) ▸            │
└──────────────────────────────────────────────────────────────────────────────┘
```

Consent drives data use (FR-027). A withdrawal stops new data use for that purpose and is audited; it does not delete existing data (legal basis to be confirmed, Q-D7-11).

---

## 8. Component inventory and design-system recommendation

### 8.1 Stack (from D8)

D8 §7 fixes the research-platform web stack as React + TypeScript (Vite), shadcn/ui, TanStack Table and React Hook Form. 05 §5.6 suggested the same set. The Flutter + Zeta demo is not carried to the platform (D8 §8).

| Concern | Choice | Status |
|---|---|---|
| Component base | shadcn/ui on Radix primitives | Reuse (MIT [GK]); add to licence register before build |
| Tables | TanStack Table (virtualised lists for >500 rows) | Reuse (MIT [GK]) |
| Forms | React Hook Form + schema validation | Reuse (MIT [GK]) |
| Icons | One icon set, stroke 1.5 px | Reuse; licence to confirm |
| Charts | A permissive chart library; keep to bar, line, sparkline | Reuse (to select; Q-D7-12) |
| Typography | IBM Plex Sans (300/400/500), tabular figures in numeric columns | From D7b §3.3 |
| Colour and tokens | D7b §3.1 colour roles and `design_tokens.json` as CSS variables | Port (Designer + CTO) |
| Evidence highlight | Custom component | Build (core differentiator) |
| Audit chain view | Custom component | Build (FR-038) |
| Source viewer (PDF/text with spans) | Reuse a PDF/text renderer; highlight layer custom | Reuse + Build |

### 8.2 Shared components

| Component | Used on | Notes |
|---|---|---|
| `TrustStatePill` | UI-002, 005, 006, 008, 011, 013 | Seven states from §6.1; icon + text + border |
| `EvidenceLink` | All AI-derived values | Opens source at the span; keyboard reachable |
| `ProvenanceFooter` | UI-005, UI-008 | Collapsed; model id, prompt ref, reviewer, audit id |
| `QueryThread` | UI-006, UI-002 | Reply, resolve, SDV state |
| `Panel` | All | One surface style; no nested cards (D7b §9) |
| `MetricStrip` | UI-001, UI-006 | Counts with trust-aware labels |
| `StatusDot` (text always) | Integration, sites | Connection state |
| `ChainBadge` | Audit view | "Verified" or "Broken at #n" |
| `DecisionBar` | UI-005, UI-011 | Fixed action bar; keyboard hints |
| `EmptyState`, `ErrorState`, `OfflineBanner` | All | §6.2 |

---

## 9. Accessibility requirements per screen (WCAG 2.2 AA, NFR-08)

Global: focus ring visible on every control (≥ 3:1 against adjacent colour); no keyboard traps; target size ≥ 24 × 24 px; reflow at 400 % zoom without horizontal scroll (or 200 % text scale, per D7 §2.10); reduced motion disables shimmer and auto-scroll; status messages via live regions; labels in Dutch and English via the `lang` attribute per element.

| Screen | Specific requirements |
|---|---|
| UI-001 | Metric strip announced as a summary, not as separate numbers; charts have a text table alternative |
| UI-002 | Timeline navigable by arrow keys; each event has a text label with date; tabs are a proper tablist |
| UI-004 | Each field has a visible label, required marker, error text linked with `aria-describedby`; save-and-resume status announced |
| UI-005 | Evidence span is a text node, not image; focus moves to next pending field after decision; `A`/`C`/`X`/`D` keys do not fire in text inputs |
| UI-006 | Queue rows are a listbox with selected state; thread messages have author and time; SDV checkbox labelled with the field |
| UI-007 | Status is text and icon; last sync time announced; failed records listed as a table with headers |
| UI-008 | Concept codes read as "SNOMED CT, concept 1234567"; approve and reject buttons name the source field |
| UI-011 | Criteria list uses text (met / unmet / unknown) plus icon; screen-fail reason field required with label |
| UI-012 | Role table with headers; destructive actions (revoke) require confirmation with focus on cancel |
| UI-013 | Consent purposes in a table; withdrawal confirmation explains effect in plain language |

---

## 10. Acceptance criteria per screen (MVP scope)

Criteria are testable. "Demo" refers to the synthetic-data demo track; "platform" to the research product. D7 §2.11, §3.6, §4.5 and §5.6 hold the detailed demo criteria; this list adds the platform criteria.

**UI-002 Participant workspace**
- Opens on the participant's visit timeline; open items show the count of Proposed values.
- Summary shows verified values only (default). If Q-D7-10 allows AI values in the summary, each one carries the unverified marker.
- A user outside the participant's site cannot reach the page by URL (server returns not-found, not forbidden).

**UI-005 AI review**
- Accept is disabled without an evidence link (D7 §2.6).
- Reject needs a reason from the fixed list; the value is not written.
- Decision writes one audit event with actor, time, before and after, model and prompt version.
- Keyboard-only pass completes a 7-field visit.

**UI-006 Quality workbench**
- A query cannot be closed by the user who raised it unless SDV is ticked and the answer is present.
- The monitor sees the queue and cannot edit participant values (server test).
- Overdue count matches the list filter "Overdue".

**UI-008 Mapping workspace**
- An approved mapping is versioned; a source change marks dependent values Stale.
- Approve is not available to the steward who proposed the mapping.

**UI-011 Screening list**
- "Unknown" criteria never count as met in the eligible count.
- Screen-fail requires a reason.

**UI-013 Consent (thin)**
- Each change writes an audit event; the withdrawn purpose stops new data use (server test).

**Global**
- Every screen has empty, loading, error, offline and permission-denied states (§6.2).
- Every AI-derived value shows one of the seven trust states; none is colour-only.
- Synthetic-data banner on all demo screens; on the platform, the environment banner shows the deployment and "not validated for clinical use" until D11 says otherwise.

---

## 11. Reuse / build decision per screen

Decision vocabulary from D6 §0: **Build**, **Integrate**, **Reuse**, **Defer**. 05's "Reuse / Embed / Integrate / Extend / Build" maps onto these: Embed and Extend are Reuse or Integrate with local extension.

| Screen | 05 §3 likely approach | This spec's decision | Justification | Linked FRs |
|---|---|---|---|---|
| UI-001 Dashboard | Build (thin) | **Build (thin)** on Reuse components | Study and site roll-up is simple; the existing dashboard lists must act, not only report (D5 §8.4) | FR-002, FR-064 |
| UI-002 Participant | Build | **Build** | Core differentiator: source, AI state and timeline on one page; no EDC offers it | FR-020–FR-024 |
| UI-003 Study designer | Integrate/extend | **Defer** for MVP; read-only summary in MVP | MVP needs the protocol as read-only input; authoring is later. Configure through D6 X7 path | FR-010–FR-018 |
| UI-004 Data capture | Reuse form engine or external EDC | **Integrate first**; Build a thin native renderer only if no EDC exists at the pilot site | FR-036 says integrate; X7 in D6 §4.1; Q-D6-02 decides | FR-030–FR-032, FR-037 |
| UI-005 AI review | Build | **Build** | Most important custom screen (05 §3); no off-the-shelf evidence-review pattern is recorded in D4 | FR-050–FR-054, FR-058 |
| UI-006 Quality workbench | Build or extend EDC queries | **Build (thin)**, Integrate the EDC's queries if the pilot EDC exposes them | Query and SDV flow is core for the monitor; avoid a second query system if one exists (Q-D7-02) | FR-028, FR-033, FR-057 |
| UI-007 Integration monitor | Build on OTel/Grafana-style | **Build (thin)**; telemetry Reuse OpenTelemetry later | D8 §7 records the Grafana stack licence as not assessed; keep the status view thin and behind the service boundary | FR-045 |
| UI-008 Mapping workspace | Integrate Usagi/Rabbit concepts; build review UI | **Build** the review UI; terminology services **Integrate** | D3 §2 rates Usagi "Slowing" (last release 2021); the review step is the product, the mapping engine is replaceable | FR-043, FR-044, FR-055 |
| UI-009 Cohort explorer | Reuse/embed OHDSI ATLAS | **Defer** | R8 deferred; FR-066 is P2 | FR-060–FR-068 |
| UI-010 Molecular tumour board | Embed + build composition | **Defer** | R9 deferred; FR-070–FR-077 P2 | FR-070–FR-077 |
| UI-011 Screening list | Build | **Build** | Criterion-level evidence is not a standard EDC feature; Should in D5 §8.2 | FR-013, FR-021, FR-076 |
| UI-012 Administration | Keycloak admin + thin custom | **Reuse** Keycloak admin; **Build** thin role-to-task mapping | D8 §7 names Keycloak; role-to-task is configurable per study (C-D5-2) | FR-001, FR-063 |
| UI-013 Consent | Build on FHIR Consent | **Build (thin)** on the FHIR Consent resource | Should in D5 §8.2; granular purposes are FR-027 | FR-027 |
| UI-014 Patient portal | Defer or reuse ePRO | **Defer** | D5 §8.2 "Could", separate regulatory scope | FR-080–FR-082 |

---

## 12. Differences from D5 §6.12 and from the demo specs

| # | Item | D5 §6.12 / demo spec | This spec | Why |
|---|---|---|---|---|
| D1 | UI-005 for R2 | D5: Use | A\* (configurable, default defer/reject only) | Accept of clinical values is a safety decision; C-D5-2 makes assignment configurable |
| D2 | UI-006 for R11 | D5: Use (= A) | A (raise queries, tick SDV; does not close) | Not a difference in level. Recorded because close is not an R11 action (separation of duties, §4.2); R5 closes |
| D3 | UI-011 for R7 | D5: Use | V | Criteria edited in UI-003 (deferred) |
| D4 | UI-001 for R12 | D5 §6.12 has no R12 column (first release covers R1–R7, R10, R11) | V\* aggregate only | FR-064; sponsor access is deferred |
| D5 | Demo PI and nurse rights | D7b §4.3: demo PI accepts AI values, syncs, runs evaluation and exports; demo nurse accepts and syncs but does not export | Platform: R1 cannot accept or export (§4.2); R4 accepts | The demo is a single-user prototype. Its PI role is wider than the platform PI. Do not carry demo rights into the product |
| D6 | Demo monitor | D7b §4.3: read-only, accept disabled with tooltip | Platform R11: may raise queries and tick SDV; does not close (§4.2) | Demo monitor is a stricter read-only role; the platform monitor acts on queries |
| D7 | Demo "Synthetic data" banner | D7 §6.1 | Platform: environment banner (§10 Global) | Synthetic banner is a demo rule |
| D8 | UI-011 for R3 | D5: Use (= A) | S (eligibility decision, signed) | D5 §6.11 makes R3 accountable (A) for WF-04. Eligibility is a signed decision (§4.2) |
| D9 | UI-003 (all roles) | Not in D5 §6.12 | Row added: R1 S, R7 C, R2/R5/R10/R11 V, R3/R4 –. Post-MVP authoring; read-only in MVP (§11) | D5 has no designer screen. Row follows §4.2 and §11. [DESIGN HYPOTHESIS] |
| D10 | UI-007 for R6 | D5: Use (= A) | C (configure source connection, retry sync) | Steward is responsible for source setup (WF-03, D5 §6.11). Read "Use" as configure for this screen only |
| D11 | UI-012 for R10 | D5: Use (= A) | M (manage users, roles, access) | Access administration is the compliance owner's action (FR-001, FR-063, §4.2). [DESIGN HYPOTHESIS] |
| D12 | Trust state "Deferred" | D5 §7.2: six states | Seven states; Deferred added | A human postponement is not a machine state, but the queue must show it apart from Proposed. D7b §5.2 queue bar already shows deferred grey. Log for the D5 owner |
| D14 | Trust state "Stale" icon | D7b §3.1: no Stale row | Icon `sync_problem` added, text label kept | P6 and §6.1 require an icon for every state. The icon is a new choice, not from D7b. Log for the D7b owner |
| D13 | Accepted colour | D5 §7.2: "neutral confirmed state" | Green, solid border, ✓ (D7b §3.1) | D7b §2.3: green is reserved for human-verified data. A neutral accepted state would not separate verified from unverified values |

---

## 13. Open questions for D15 (T19)

| ID | Question | Why it matters | Who can answer | Method |
|---|---|---|---|---|
| **Q-D7-01** | May a coordinator (R2) accept clinical AI values at a given site, or only defer and reject? | Sets A\* in §4.1 and the safety model. Related: Q-D5-01 (who enters and signs at Dutch sites). | R2, R3, R10 | Interview (Gate 0); site policy |
| **Q-D7-02** | Does the pilot EDC already run queries and SDV? If yes, does UI-006 integrate it or replace it? | Avoids a second query system; sets the UI-006 build scope. Related: Q-D6-02 (whether the pilot site's EDC covers FR-030–FR-032). | R5, R11, vendors | Vendor check (Gate 0) |
| **Q-D7-03** | Which electronic-signature standard applies to PI sign-off and eligibility sign-off? | Defines the sign-off UI and audit record. Extends Q-D5-08. | R1, R10 | Regulatory review |
| **Q-D7-04** | Who is the second approver for re-identification (§4.3)? | Controls PHI access; R1 proposed only. | R10, R1 | Governance review |
| **Q-D7-05** | Web or desktop for clinical staff at pilot sites? | D8 says web is the reference. Affects shell and offline design. | R6, IT, site staff | Interviews |
| **Q-D7-06** | Dutch as default UI language with English secondary, or per user? | NFR-08 requires both; default changes copy and layout. | R2, R4, R5 | Interview; usability test |
| **Q-D7-07** | Is the Zeta-derived visual direction (D7b) ported to web, or is a new design system chosen? | Token and component decisions depend on it. | Designer, CTO | Design review |
| **Q-D7-08** | Which screen sizes do clinical staff use (desk, ward tablet)? | Sets the minimum layout and the review pane width. | R2, R4 | Observation (Gate 0) |
| **Q-D7-09** | Final production format of the pseudonymous ID (study code scheme). | The route and UI show it everywhere. | R10, R6 | Design with Compliance |
| **Q-D7-10** | Should AI values appear in the participant summary at all, marked as unverified, or only after verification? | Affects clinical-safety perception and the summary's meaning. | R3, R5, R10 | Usability test; clinical review |
| **Q-D7-11** | Does withdrawal of a consent purpose stop new use only, or also trigger deletion? | Defines the consent UI copy and the data rules. | R10, legal | Legal review |
| **Q-D7-12** | Which chart library is permissive and maintained? | Needed for UI-001 and UI-006 charts; must join the licence register. Overlaps D8 §7, which names Apache Superset (embedded dashboards, Apache-2.0): check whether its charts cover these screens before choosing a library. | CTO | Desk research (D3 method) |

---

## 14. Definition of done check (09 §5)

| Check | Status |
|---|---|
| Sources cited with access date | Yes for internal sources (access 2026-11-22). External sources live in D5 §10 and D6 §7.2, which this file reuses. |
| Evidence labels present | Yes (§1). |
| Conflicts flagged, not hidden | Yes: §12 differences; C-D5-1…C-D5-4 carried forward in §4 and §11. |
| Requirement IDs consistent with 04 | Yes; IDs used are from D6 §5 traceability and 04 §2. No new IDs. |
| Reviewed by Fact-Checker (T21) | Yes. CEL-1819 returned FIX NEEDED; CEL-1820 found 4 more items; CEL-1821 returned PASS on rev. 2. |
| Open questions added to D15 | Yes: Q-D7-01…Q-D7-12 (§13). |

---

## 15. Sources and hand-off

**Read with:** `D5_users_workflows.md` (WF-01…WF-09, §6.11 RACI, §6.12 role × screen, §7 cross-workflow rules); `D6_requirements_matrix.md` (§0 decision vocabulary, §4.1 X7, §5.4 screen coverage); `D7_demo_screens.md` (§0 shell, §2 UI-005, §3 UI-002, §4 UI-001, §5 audit, §7 acceptance); `D7b_visual_direction.md` (§3 tokens, §4.3 role behaviour, §9 checklist); `D8_reference_architecture.md` (§7 stack, §8 phasing and demo mapping); `D7c_v4_screens.md` on branch `v4` (not in the dev working tree).

**Hand-off:**
- **To engineers (demo track, CEL-1754 / CEL-1805):** no change to demo specs. This file does not alter demo screens.
- **To the platform team:** §4 (access contract), §6 (trust states) and §8 (components) are the build inputs.
- **To Fact-Checker (T21):** check §4.1/§4.2 against D5 §6.12 and D6 §5.4; check the Dutch labels in §6.1; check the seven trust states against D5 §7.2.
