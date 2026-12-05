# Epic V3-E07: Standards Exports (CDISC ODM 1.3.2 & FHIR R4 Bundle) & Hospital FHIR Write-Back

**Version:** Up to V3 (V3 Connected Local Platform Slice)
**Traceability:** `FR-035`, `FR-038`, `FR-040`, `FR-046`, `FR-052`, `FR-067`, `NFR-05`, `WF-09` (Lock and Export Dataset), `D7b_visual_direction.md` §5.8 (`/export`), `deliverables/demo_script.md` §4.12, `backend/app/export/` (`CEL-1778`)

---

## US-V3-060: Verified-Only Export Gate (Never Export Unverified AI Proposals)

- **Version Introduced:** V3
- **Role(s):** `R1` Principal Investigator, `R5` Clinical Data Manager, `R10` Compliance Officer
- **Requirement / Screen / Workflow Refs:** `FR-035`, `FR-052`, `WF-09`, `deliverables/demo_script.md` §4.12
- **Priority:** P0 (Hard regulatory & safety guarantee)

### User Story
> **As a** principal investigator (`R1`) or clinical data manager (`R5`),
> **I want** both the CDISC ODM 1.3.2 exporter and the FHIR R4 bundle exporter to read strictly from the human-verified `ecrf_value` table and never include unverified, deferred, rejected, or abstained rows from the `extraction` table,
> **so that** no unverified AI proposal can ever leave the platform in a research dataset or hospital FHIR write-back bundle.

### Acceptance Criteria
1. **Given** a study with 45+ pending AI proposals in `extraction` and 2 human-verified values in `ecrf_value` (e.g., accepted `HISTOLOGY` on `GBM-NL-009` and corrected `MGMTPROM = Unmethylated` on `GBM-NL-002`), **when** an ODM or FHIR export is generated, **then** only the 2 human-verified `ecrf_value` records are emitted in `ClinicalData`/`ItemData` or `QuestionnaireResponse.item` — zero unverified AI proposals appear anywhere in the exported XML or JSON.
2. **Given** the `/export` screen header, **when** rendered, **then** it explicitly displays the rule: `"Only human-verified eCRF values leave the platform. AI proposals are never exported. Every export is audited."`

---

## US-V3-061: CDISC ODM 1.3.2 Study XML Export with AuditRecords & XSD Validation

- **Version Introduced:** V3 (`backend/app/export/odm.py`, `backend/app/export/xsd/ODM1-3-2.xsd`)
- **Role(s):** `R1` Principal Investigator, `R5` Clinical Data Manager, `R8` Biostatistician
- **Requirement / Screen / Workflow Refs:** `FR-035`, `FR-038`, `FR-067`, `NFR-05`, `WF-09`, `deliverables/demo_script.md` §4.12
- **Priority:** P0

### User Story
> **As a** principal investigator (`R1`) or biostatistician (`R8`),
> **I want** to generate a study-wide CDISC ODM 1.3.2 XML snapshot (`GET /export/odm`) containing study metadata (`Study`, `MetaDataVersion`, `FormDef`, `ItemGroupDef`, `ItemDef` with CDISC SDTM/CDASH aliases), pseudonymised `SubjectData` with human-verified `ItemData`, and `AuditRecord` elements, validated against the official CDISC `ODM1-3-2.xsd` XML schema before returning,
> **so that** verified study data and its audit provenance can be handed to sponsors, biostatisticians, or regulatory tools in a standard-conformant XML package.

### Acceptance Criteria
1. **Given** an authorized user (`pi`) requests `GET /export/odm`, **when** `odm.py` builds the XML document, **then** it includes:
   - Root `<ODM xmlns="http://www.cdisc.org/ns/odm/v1.3" ODMVersion="1.3.2" FileType="Snapshot" ...>`.
   - `<Study>` and `<MetaDataVersion>` defining the 15 GBM eCRF fields with their data types, units, and CDISC/terminology aliases.
   - `<ClinicalData>` containing `<SubjectData SubjectKey="GBM-NL-00x">` for participants with verified values, `<ItemData>` linked via `AuditRecordID` to `<AuditRecords>` capturing the verifying user (`UserRef`), location (`LocationRef`), timestamp (`DateTimeStamp`), and provenance note (AI model/prompt + human decision).
2. **Given** the generated ODM 1.3.2 XML string, **when** validated in-process against the bundled official `ODM1-3-2.xsd` schema (`xmlschema`), **then** schema validation passes with zero errors (`200 OK`) before the response is sent, and an `export.odm` event is appended to the hash-chained audit trail.
3. **Given** the exported ODM XML, **when** scanned for raw patient identifiers, **then** it contains only pseudonymised participant keys (`GBM-NL-00x`) and staff role usernames — zero MRNs or patient names.

---

## US-V3-062: Per-Participant FHIR R4 Bundle Export (`QuestionnaireResponse` + `Provenance` + `AuditEvent`)

- **Version Introduced:** V3 (`backend/app/export/fhir_export.py`)
- **Role(s):** `R1` Principal Investigator, `R5` Clinical Data Manager, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-035`, `FR-040`, `FR-046`, `FR-058`, `NFR-05`, `deliverables/demo_script.md` §4.12
- **Priority:** P0

### User Story
> **As a** principal investigator (`R1`) or interoperability engineer (`R6`),
> **I want** to generate a per-participant FHIR R4 `collection` Bundle (`GET /export/fhir/{participant_id}`) containing a `QuestionnaireResponse` of human-verified eCRF items, a `Provenance` resource that explicitly separates the AI assembler (`model` + `promptVersion`) from the human verifier (`verifiedBy`), and FHIR `AuditEvent` resources for each verified field,
> **so that** downstream FHIR systems receive both the structured research answers and machine-readable provenance distinguishing AI extraction from human verification.

### Acceptance Criteria
1. **Given** a participant with verified eCRF values (e.g., `GBM-NL-002`), **when** `GET /export/fhir/GBM-NL-002` is called, **then** the backend constructs a valid FHIR R4 `Bundle` (`type = "collection"`) containing:
   - A `QuestionnaireResponse` resource (`status = "completed"`) for `GBM-NL-002` containing an `item` for each verified `ecrf_value` (with `linkId`, `text`, and `answer` carrying `valueString` and any verified standard coding).
   - A `Provenance` resource targeting the `QuestionnaireResponse` with distinct `agent` entries for the human verifier (`type = verifier`) and, when derived from an AI proposal, the AI model/prompt (`type = assembler`) plus `entity` references to the source `DocumentReference`.
   - FHIR `AuditEvent` resources representing the human decision and eCRF verification events from the hash-chained audit log.
2. **Given** the FHIR bundle export executes, **when** the response is returned, **then** an `export.fhir` event is recorded in the hash-chained audit trail, and the bundle contains zero raw MRNs or patient names.

---

## US-V3-063: FHIR R4 Bundle Write-Back to Hospital FHIR Server

- **Version Introduced:** V3 (`POST /export/fhir/{participant_id}/push`)
- **Role(s):** `R1` Principal Investigator, `R6` Hospital Data Engineer
- **Requirement / Screen / Workflow Refs:** `FR-035`, `FR-040`, `D7b_visual_direction.md` §5.8, `deliverables/demo_script.md` §4.12
- **Priority:** P0

### User Story
> **As a** principal investigator (`R1`),
> **I want** a `"Push to FHIR server"` action on `/export` (`POST /export/fhir/{participant_id}/push`) that writes the generated `QuestionnaireResponse`, `Provenance`, and `AuditEvent` resources back to the local HAPI FHIR R4 server (`:8090`) and records the round-trip write in the audit chain,
> **so that** the platform demonstrates a complete standards round-trip (in over FHIR R4, verified by a human, out over FHIR R4 with provenance).

### Acceptance Criteria
1. **Given** a generated FHIR R4 export bundle for `GBM-NL-002` on `/export`, **when** the PI clicks `Push to FHIR server` (`POST /export/fhir/GBM-NL-002/push`), **then** the backend PUTs/POSTs each resource in the bundle (`QuestionnaireResponse`, `Provenance`, `AuditEvent` entries) to the HAPI FHIR R4 server (`http://127.0.0.1:8090/fhir`), appends an `export.fhir_push` event to the platform audit chain, and returns the count of written FHIR resources (e.g., `"Pushed to the FHIR server: 6 resources written"`).
2. **Given** the HAPI FHIR server is unreachable when `Push to FHIR server` is clicked, **when** the request fails, **then** the UI displays a clear inline error banner without losing the generated FHIR bundle preview.

---

## US-V3-064: Three-Step Export UI, XML/JSON Preview & Audited Export Events

- **Version Introduced:** V3 (`app/lib/features/export/export_screen.dart`, `D7b_visual_direction.md` §5.8)
- **Role(s):** `R1` Principal Investigator, `R11` Monitor (read-only)
- **Requirement / Screen / Workflow Refs:** `FR-035`, `FR-038`, `D7b_visual_direction.md` §5.8 (`/export`)
- **Priority:** P0

### User Story
> **As a** principal investigator (`R1`),
> **I want** a structured 3-step export screen (`1 Choose format · 2 Generate · 3 Download or push`) on `/export` with format selection cards (`CDISC ODM 1.3.2` and `FHIR R4 bundle`), a participant selector for FHIR bundles, an inline monospace XML/JSON preview pane, local file download, and HAPI FHIR push confirmation,
> **so that** I can generate, inspect, and push standards-compliant exports during a live review without leaving the application shell.

### Acceptance Criteria
1. **Given** a user signed in as `PI` on `/export`, **when** the screen renders, **then** Step 1 shows two selectable format cards (`CDISC ODM 1.3.2` study-wide XML and `FHIR R4 bundle` per-participant JSON with a participant dropdown defaulting to a participant with verified values such as `GBM-NL-002`).
2. **Given** the PI clicks `Generate export` in Step 2, **when** the export returns (`<0.3 s` locally), **then** the screen displays the payload size, resource/item counts, an 8,000-character monospace XML or JSON preview, a `Download` button, and (for FHIR R4 bundles) the `Push to FHIR server` button.
3. **Given** a user signed in as `Monitor` (`role = monitor`), **when** they view `/export`, **then** the read-only banner is shown and export generation/push controls are disabled or restricted according to role policy.
