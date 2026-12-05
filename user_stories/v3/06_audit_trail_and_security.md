# Epic V3-E06: Keyed & Externally Anchored Hash-Chain Audit Trail & Security Hardening

**Version:** Up to V3 (V1 In-Memory Audit → V3 Keyed HMAC + Externally Anchored PostgreSQL Hash-Chain Audit + Security Fixes `SEC-01`..`SEC-04`)
**Traceability:** `FR-028`, `FR-038`, `FR-058`, `NFR-01`, `NFR-02`, `NFR-11`, `UI-012` (Audit Trail Evidence View), `deliverables/backend_architecture.md` §2, `D7b_visual_direction.md` §5.5, `deliverables/security_review_demo_v3.md`, `deliverables/demo_script.md` §4.10, `CEL-1785` (`f5b0386`, `c60b2be`)

---

## US-V3-050: Keyed HMAC Hash-Chained Audit Trail for All Platform Actions

- **Version Introduced:** V1 (in-memory append-only store), upgraded in V3 to PostgreSQL `audit_event` with `pg_advisory_xact_lock` and keyed HMAC-SHA256 (`backend/app/audit.py`, `CEL-1785`)
- **Role(s):** `R10` Admin / Compliance Officer, `R11` Monitor / Auditor, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-038`, `FR-058`, `NFR-02`, `SEC-02`
- **Priority:** P0

### User Story
> **As a** compliance officer (`R10`) or clinical auditor (`R11`),
> **I want** every significant system and human action (login, FHIR sync, AI run queueing, AI extraction proposal, human review decision, eCRF value set/clear, monitor SDV, query open/close, and ODM/FHIR export) to be recorded in a serialized, keyed HMAC-SHA256 hash chain (`prev_hash` → `hash`) using an `AUDIT_HMAC_KEY` held outside the database,
> **so that** every event is cryptographically linked in strict sequential order (`seq`) and even a database-level writer cannot recompute valid hashes without the external HMAC key.

### Acceptance Criteria
1. **Given** any audited action occurs in the backend, **when** `audit.record()` runs inside the database transaction, **then** it acquires `pg_advisory_xact_lock` (preventing concurrent chain forks), reads the previous row's `hash` (or 64 zeros `'0' * 64` for `seq = 1`), and computes `hash = HMAC-SHA256(AUDIT_HMAC_KEY, prev_hash + canonical_json(event_fields))` over sorted-key canonical JSON (`ts`, `actor`, `role`, `action`, `entity_type`, `entity_id`, `participant_id`, `before`, `after`, `source`, `model`, `prompt_version`).
2. **Given** an AI-originated event (`extraction.proposed`), **when** recorded, **then** `source = 'ai'` and the exact `model` and `prompt_version` are stored on the audit row.
3. **Given** a human review decision (`extraction.decision`), **when** recorded, **then** `source = 'human'`, `actor` and `role` identify the human reviewer, `before` and `after` capture the state transition (including original vs. corrected value or rejection reason), and `model` + `prompt_version` record which AI proposal the human acted upon.

---

## US-V3-051: Append-Only Database Triggers & Least-Privilege DB Roles

- **Version Introduced:** V3 (`backend/migrations/001_init.sql`, `003_audit_grants.sql`, `ops/postgres-init.sh`, `CEL-1785`)
- **Role(s):** `R10` Admin / Compliance Officer, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `NFR-02`, `deliverables/security_review_demo_v3.md` (`SEC-02`, `SEC-03`, `SEC-14`)
- **Priority:** P0

### User Story
> **As a** security and compliance lead (`R10`),
> **I want** the `audit_event` table to enforce an append-only PostgreSQL trigger blocking `UPDATE`, `DELETE`, and `TRUNCATE`, backed by least-privilege database roles where the application runtime user is not a superuser and HAPI FHIR uses a separate isolated database user,
> **so that** neither normal application queries nor a compromised HAPI FHIR service can disable audit triggers or mutate historical audit records.

### Acceptance Criteria
1. **Given** the `audit_event` table in PostgreSQL, **when** any `UPDATE`, `DELETE`, or `TRUNCATE` statement is executed against `audit_event` under normal trigger enforcement, **then** PostgreSQL aborts the statement with the exception `"audit_event is append-only"`.
2. **Given** the PostgreSQL initialization and migration scripts (`ops/postgres-init.sh`, `003_audit_grants.sql`), **when** the database is provisioned, **then** HAPI FHIR connects with its own dedicated database user limited to the `hapi` database, and application runtime privileges on `audit_event` are restricted to `SELECT, INSERT` without superuser trigger-disable rights.

---

## US-V3-052: External Append-Only Audit Anchor & End-to-End Chain Verification

- **Version Introduced:** V3 (`backend/app/audit.py`, `ops/audit-anchor.log`, `CEL-1785`, `c60b2be`)
- **Role(s):** `R10` Admin / Compliance Officer, `R11` Monitor / Auditor, `R1` Principal Investigator
- **Requirement / Screen / Workflow Refs:** `FR-038`, `NFR-02`, `SEC-02`, `deliverables/demo_script.md` §4.10
- **Priority:** P0

### User Story
> **As a** clinical auditor (`R11`) or principal investigator (`R1`),
> **I want** every appended audit event to also anchor its `(seq, hash)` in an external append-only anchor file outside PostgreSQL (`ops/audit-anchor.log`), and I want a `"Verify chain"` button (`GET /audit/verify`) that walks every row in PostgreSQL and cross-checks every line in the external anchor file,
> **so that** middle edits, middle deletions, tail deletions (truncating the newest event), and full-chain database rewrites are all deterministically detected and reported.

### Acceptance Criteria
1. **Given** an untouched audit chain, **when** a user clicks `Verify chain` on `/audit` (`GET /audit/verify`), **then** the backend recomputes the keyed HMAC-SHA256 for every row from `seq = 1..N`, verifies `prev_hash` continuity, checks every recorded line in the external anchor file against the database rows, and returns `{"ok": true, "count": N, "brokenSeq": null, "reason": null, "headHash": "..."}` in ~30 ms, displaying the teal banner: `"Chain verified · N events, no gaps or edits. Head ..."`.
2. **Given** an attacker or database superuser modifies an existing row's payload or deletes a middle row in `audit_event`, **when** `GET /audit/verify` is called, **then** it returns `ok: false` with the exact `brokenSeq` and reason (`"hash mismatch"` or `"prev_hash mismatch"`).
3. **Given** a database superuser disables the trigger, deletes the newest event (tail truncation) or rewrites the database chain, **when** `GET /audit/verify` is called (`c60b2be`), **then** it compares the database against every line of the external anchor file and returns `ok: false` (`"events deleted from the end of the chain"` or `"chain rewritten (does not match the external anchor)"`), turning the UI chain badge red.

---

## US-V3-053: Dense Audit Trail Table, Filters & Search

- **Version Introduced:** V1, redesigned in V3 (`D7b_visual_direction.md` §5.5, `/audit`)
- **Role(s):** `R5` Clinical Data Manager, `R10` Compliance Officer, `R11` Monitor, `R1` PI
- **Requirement / Screen / Workflow Refs:** `FR-028`, `FR-038`, `UI-012` (Audit Trail Evidence View), `deliverables/demo_script.md` §4.10
- **Priority:** P0

### User Story
> **As a** monitor (`R11`) or data manager (`R5`),
> **I want** a dense, tabular audit trail screen (`/audit`) with source filter segments (`All | AI | Human`), a `"Hide sign-ins"` toggle (enabled by default so clinical decisions stand out), action/participant filters, and free-text search,
> **so that** I can immediately filter to `Human` actions and inspect the exact sequence of `extraction.decision` (`accept`, `correct`, `defer`, `reject`) and `ecrf.value_set` events in reverse chronological order.

### Acceptance Criteria
1. **Given** `/audit`, **when** the table renders at `1440 px` or `1280 px`, **then** it displays aligned columns for `Time` (monospace), `Actor` (`pi`, `nurse`, `monitor`, `ai`), `Source` badge (`AI` amber with sparkle vs. `Human` green with person icon), `Action` chip, `Participant` (`GBM-NL-00x`), `Field` / `Entity`, `Change` summary (monospace truncated with tooltip), and truncated `Hash` (`8 chars`), ordered newest-first (`seq DESC`).
2. **Given** the filter bar on `/audit`, **when** the user clicks the `Human` segment (with `"Hide sign-ins"` enabled by default), **then** the table filters to human clinical and operational actions (such as the `defer`, `correct`, and `accept` decisions from the review session and the `ecrf.value_set` rows they triggered).
3. **Given** the participant or search filter, **when** a user enters a participant ID (`GBM-NL-002`) or action (`extraction.decision`), **then** `GET /audit` returns only matching events without horizontal table overflow.

---

## US-V3-054: Audit Event Detail Side Panel & Prev/Current/Next Hash Chain Strip

- **Version Introduced:** V2, enhanced in V3 (`D7b_visual_direction.md` §5.5)
- **Role(s):** `R10` Compliance Officer, `R11` Monitor, `R5` Clinical Data Manager
- **Requirement / Screen / Workflow Refs:** `FR-038`, `FR-058`, `D7b_visual_direction.md` §5.5
- **Priority:** P0

### User Story
> **As a** clinical auditor (`R11`),
> **I want** clicking any row in the `/audit` table to open an inline event detail side panel showing the `BEFORE` and `AFTER` JSON payloads, actor, role, timestamp, AI model and prompt version, and the copyable `Prev hash` and `Hash` digests,
> **so that** I can inspect the complete cryptographic and clinical evidence for a single change (such as `EXT-0020` changing `MGMT promoter methylation` from `Methylated` to `Unmethylated`) while keeping the main audit table visible.

### Acceptance Criteria
1. **Given** the `/audit` table, **when** a user selects an audit row (e.g., `extraction.decision` on `EXT-0020` for `GBM-NL-002`), **then** the right-hand inline detail panel opens and displays:
   - Event sequence number (`#seq`), timestamp, actor username, role, and source (`Human` or `AI`).
   - Action name, entity type/ID (`extraction` / `EXT-0020`), and participant ID (`GBM-NL-002`).
   - `BEFORE` JSON (e.g., `{"reviewState":"pending"}`) and `AFTER` JSON (e.g., `{"decision":"correct","correctedValue":"Unmethylated","reviewState":"corrected","value":"Methylated"}`) in monospace selectable text.
   - `Model` and `Prompt` version associated with the proposal.
   - Full `Prev hash` and `Hash` values with one-click clipboard copy.
2. **Given** the detail panel, **when** inspected, **then** zero edit or delete controls exist anywhere in the UI or API.

---

## US-V3-055: Fail-Closed Secret Provisioning (`JWT_SECRET`, `PSEUDONYM_KEY`, `AUDIT_HMAC_KEY`)

- **Version Introduced:** V3 (`CEL-1785`, commit `f5b0386`)
- **Role(s):** `R6` Hospital Data Engineer, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `NFR-02`, `deliverables/security_review_demo_v3.md` (`SEC-01`, `SEC-02`, `SEC-04`)
- **Priority:** P0 (High security remediation)

### User Story
> **As a** security engineer (`R10`),
> **I want** the backend application to contain zero committed default secrets for `JWT_SECRET`, `PSEUDONYM_KEY`, or `AUDIT_HMAC_KEY` and to fail closed at startup if any of those secrets is missing or shorter than 32 bytes, while `ops/ensure-env.sh` automatically provisions strong random per-machine secrets in gitignored `ops/.env.local`,
> **so that** no attacker can forge a JWT, reverse a patient pseudonym HMAC, or forge an audit hash using a secret read from the git repository.

### Acceptance Criteria
1. **Given** `backend/app/security.py`, `backend/app/ingest/pseudo.py`, and `backend/app/audit.py`, **when** the backend starts without `JWT_SECRET`, `PSEUDONYM_KEY`, or `AUDIT_HMAC_KEY` (or with values shorter than the minimum required length), **then** the process immediately fails closed with a startup error rather than falling back to a hardcoded repo default.
2. **Given** `ops/ensure-env.sh` invoked by `make demo`, `make backend`, `make reset`, or `make ai`, **when** `ops/.env.local` does not yet exist, **then** the script generates cryptographically random secrets (`openssl rand -hex 32`) into gitignored `ops/.env.local` so local developer and demo workflows remain seamless.

---

## US-V3-056: HAPI FHIR Container Isolation & Pinned CORS Hardening

- **Version Introduced:** V3 (`CEL-1785`, commit `f5b0386`)
- **Role(s):** `R6` Hospital Data Engineer, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `NFR-02`, `deliverables/security_review_demo_v3.md` (`SEC-03`, `SEC-10`), `docker-compose.yml`
- **Priority:** P0 (High security remediation)

### User Story
> **As a** security engineer (`R10`),
> **I want** HAPI FHIR CORS disabled (`hapi.fhir.cors.enabled: "false"`), HAPI bound strictly to `127.0.0.1:8090` with its own non-superuser database role, and the FastAPI backend CORS pinned to the local web origins (`http://127.0.0.1:8080`, `http://localhost:8080`) rather than wildcard `*`,
> **so that** a random web page visited in a local browser cannot make cross-origin requests to either the raw FHIR server or the platform API.

### Acceptance Criteria
1. **Given** `docker-compose.yml`, **when** the HAPI FHIR container runs, **then** `hapi.fhir.cors.enabled` is `"false"`, the host port binding is restricted to `127.0.0.1:8090:8080`, and HAPI authenticates to Postgres with a dedicated database user that has no access to the platform's `yammic` database or `audit_event` table.
2. **Given** `backend/app/main.py`, **when** CORS middleware is configured, **then** allowed origins are restricted to explicit localhost origins (`127.0.0.1` / `localhost`) rather than wildcard `*`.
