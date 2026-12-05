# Yamicc Architecture Model (LikeC4 Single Source of Truth)

This directory contains the **LikeC4** architecture and domain-ontology model for the Yamicc Clinical Data Platform (`architecture/likec4/`), together with its generated static interactive site, PNG renders, Mermaid/PlantUML/D2 diagram sources, model JSON, and RDF/OWL Turtle ontology.

The model covers both the **as-built local synthetic demo** (`backend/app`, `app/lib`, `docker-compose.yml`, `Makefile`) and the **D8/D9 reference hybrid architecture** (Hospital Data Node Zone Z1 + EU Central Coordination Zones Z2/Z3, FHIR R4 canonical model DR-01, CDISC ODM/SDTM, derived OMOP CDM).

---

## Directory Layout

| Path | Contents |
|---|---|
| `architecture/likec4/specification.c4` | Element kinds, deployment node kinds, relationship kinds, tags, and styling |
| `architecture/likec4/model.c4` | Actors, external systems, Yamicc containers, and L3 components (backend, AI worker, Flutter app, Postgres) |
| `architecture/likec4/deployment.c4` | Local demo runtime topology + D8 Option B hybrid deployment with trust boundaries TB1–TB6 and zones Z1–Z3 |
| `architecture/likec4/ontology.c4` | Domain ontology concepts and D9 standards-mapping relations in LikeC4 |
| `architecture/likec4/ontology.ttl` | Equivalent RDF/OWL (Turtle) ontology with classes, object/datatype properties, and FHIR/CDISC/OMOP/PROV/SKOS alignments |
| `architecture/likec4/views.c4` | 14 views: C4 L1–L3, deployment, 6 dynamic journey data flows, and 2 ontology views |
| `architecture/site/` | Static interactive LikeC4 web viewer (`likec4 build`, via `make arch`; not committed) |
| `architecture/png/` | High-resolution PNG render of every view (`likec4 export png --flat`, via `make arch`; not committed) |
| `architecture/generated/mermaid/` | Generated Mermaid (`.mmd`) sources for all 14 views |
| `architecture/generated/plantuml/` | Generated PlantUML (`.puml`) sources for all 14 views |
| `architecture/generated/d2/` | Generated D2 (`.d2`) sources for all 14 views |
| `architecture/generated/model.json` | Layouted LikeC4 model JSON (`likec4 export json`) |

---

## Views (14 total)

### C4 Architecture Views (L1–L3)

| View ID | Title | What it shows | PNG |
|---|---|---|---|
| `index` | C4 L1 — Yamicc System Context | Clinical actors (Nurse, PI, Monitor, Sponsor, Patient), external systems (Hospital EHR, Local Ollama, External EDC, Terminology Services), and the Yamicc platform boundary. | [index.png](png/index.png) |
| `containers` | C4 L2 — Yamicc Containers | Runtime containers: Flutter Web/Desktop App, FastAPI Backend API, separate untrusted AI Extraction Worker, PostgreSQL 16, HAPI FHIR R4 Server, and External Audit Head Anchor. | [containers.png](png/containers.png) |
| `components_backend` | C4 L3 — FastAPI Backend & AI Worker Components | Internal FastAPI routers, auth/RBAC guard, FHIR sync & HMAC pseudonymiser, ODM/FHIR exporters, hash-chained audit service, DB layer, and AI worker components (`backend/app`). | [components_backend.png](png/components_backend.png) |
| `components_app` | C4 L3 — Flutter App Components | Flutter workbench entry/router, navigation shell, all 8 feature screens, Review & Session stores, API client, and shared UI kit (`app/lib`). | [components_app.png](png/components_app.png) |

### Deployment Views (Trust Boundaries)

| View ID | Title | What it shows | PNG |
|---|---|---|---|
| `deploy_demo` | Deployment — Local Demo Runtime & Trust Boundaries | As-built local workstation deployment (`docker-compose.yml` + `Makefile`) showing TB1 (User↔API JWT), TB4 (untrusted AI worker↔API service JWT), TB5 (least-privilege DB role), and zero network egress. | [deploy_demo.png](png/deploy_demo.png) |
| `deploy_hybrid_target` | Deployment — D8 Reference Hybrid Architecture (Option B) | Target hybrid topology from D8: Zone Z1 Hospital Data Node (identifiable PII, local FHIR, pseudonym vault, local AI), outbound-only mTLS TB2 to Zones Z2/Z3 EU Central Coordination, and external service boundary TB6. | [deploy_hybrid_target.png](png/deploy_hybrid_target.png) |

### Dynamic Views (Demo & Platform Journeys)

| View ID | Title | What it shows | PNG |
|---|---|---|---|
| `journey_ingest` | Journey 1 — FHIR Ingest & Pseudonymisation | Nurse triggers `POST /integrations/fhir/sync`; backend pulls FHIR R4 resources from HAPI, HMAC-hashes MRNs in `pseudonym_map`, stores `fhir_fact` & `source_document`, logs audit, and queues AI extraction. | [journey_ingest.png](png/journey_ingest.png) |
| `journey_screening_enrolment` | Journey 2 — Screening & Enrolment | Patient arrives from EHR/FHIR; pseudonymised participant (`GBM-NL-00x`) is enrolled at site with visit schedule and eCRF fields; PI tracks enrolment KPIs on Dashboard and Participant screens. | [journey_screening_enrolment.png](png/journey_screening_enrolment.png) |
| `journey_consent` | Journey 3 — Consent & Purpose-Scoped Access | **D8 target, not built** (no consent code in `backend/`): granular revocable study consent (D8/D9 FR-027, FR-063) would filter ingest/sharing and enforces server-side RBAC/purpose checks with immutable audit logging. | [journey_consent.png](png/journey_consent.png) |
| `journey_ai_verify` | Journey 4 — AI Proposal to Human Verification & SDV | AI worker polls queued runs, runs local Ollama (`qwen2.5:7b-instruct`) or `rules` fallback, verifies quote offsets, posts proposals (422 on span mismatch), streams SSE progress; Nurse/PI decides in UI-005 (Accept/Correct/Reject/Defer); Monitor performs SDV. | [journey_ai_verify.png](png/journey_ai_verify.png) |
| `journey_export` | Journey 5 — Verified-Only Export (CDISC ODM & FHIR R4) | PI exports CDISC ODM 1.3.2 XML or FHIR R4 Bundle (or pushes to HAPI); exporters read only human-verified `ecrf_value` rows (never unverified AI proposals) and log an audit event. | [journey_export.png](png/journey_export.png) |
| `journey_audit` | Journey 6 — Tamper-Evident Audit Chain & Verification | Advisory-locked SHA-256 hash chain on `audit_event` protected by PostgreSQL immutability triggers, off-DB head-hash anchor (`ops/audit-anchor.log`), and on-demand `/audit/verify` walk. | [journey_audit.png](png/journey_audit.png) |

### Domain Ontology Views

| View ID | Title | What it shows | PNG |
|---|---|---|---|
| `ontology_overview` | Domain Ontology — Clinical, Study, AI & Verification Concepts | Core clinical, study, consent, pseudonymisation, AI proposal, evidence span, human verification, SDV, and audit concepts aligned with `backend/migrations/` and D9. | [ontology_overview.png](png/ontology_overview.png) |
| `ontology_standards` | Domain Ontology — D9 Canonical Model & Standards Mappings | Mapping of domain concepts onto D9 DR-01: FHIR R4 canonical store (`ResearchStudy`, `Observation`, `Provenance`, `Consent`, `AuditEvent`), CDISC ODM/CDASH/SDTM, derived OMOP CDM, versioned mappings (T1–T7), and pinned terminologies. | [ontology_standards.png](png/ontology_standards.png) |

---

## How to Regenerate

Requires LikeC4 CLI (`likec4`, tested with `1.61.1`). From the repository root:

```bash
make arch
```

Or run individual steps directly:

```bash
likec4 validate architecture/likec4
likec4 gen mermaid -o architecture/generated/mermaid architecture/likec4
likec4 gen plantuml -o architecture/generated/plantuml architecture/likec4
likec4 gen d2 -o architecture/generated/d2 architecture/likec4
likec4 export json -o architecture/generated/model.json architecture/likec4
likec4 export png -o architecture/png architecture/likec4
likec4 build -o architecture/site architecture/likec4
```

To explore interactively during development:

```bash
likec4 start architecture/likec4
```

---

## Component → Code-Path Map

### FastAPI Backend (`yamicc.backendApi`)

| LikeC4 Component | Repository Code Path(s) |
|---|---|
| `fastapiApp` | `backend/app/main.py`, `backend/openapi.json` |
| `securityAuth` | `backend/app/security.py` |
| `coreRoutes` | `backend/app/routes.py` |
| `aiRoutes` | `backend/app/ai/routes.py` |
| `ingestRoutes` | `backend/app/ingest/routes.py` |
| `exportRoutes` | `backend/app/export/routes.py` |
| `fhirSync` | `backend/app/ingest/fhir.py`, `backend/app/ingest/sync.py` |
| `pseudonymiser` | `backend/app/ingest/pseudo.py` |
| `odmExporter` | `backend/app/export/odm.py`, `backend/app/export/xsd/ODM1-3-2.xsd` |
| `fhirExporter` | `backend/app/export/fhir_export.py` |
| `auditChain` | `backend/app/audit.py` |
| `dbLayer` | `backend/app/db.py`, `backend/app/devpg.py`, `backend/migrations/001_init.sql`, `002_ingest.sql`, `003_audit_grants.sql` |
| `schemas` | `backend/app/schemas.py`, `backend/app/seed.py`, `backend/app/export_openapi.py` |

### AI Extraction Worker (`yamicc.aiWorker`)

| LikeC4 Component | Repository Code Path(s) |
|---|---|
| `workerService` | `backend/app/ai/service.py`, `backend/app/ai/__main__.py` |
| `apiBridge` | `backend/app/ai/client.py` |
| `ollamaProvider` | `backend/app/ai/providers/ollama.py` |
| `rulesProvider` | `backend/app/ai/providers/rules.py` |
| `promptRegistry` | `backend/app/ai/registry.py`, `backend/app/ai/prompts/extract_v1.md`..`extract_v4.md` |
| `spanVerifier` | `backend/app/ai/span.py` |
| `terminologyMapper` | `backend/app/ai/terminology.py`, `backend/app/ai/types.py` |

### Flutter Web / Desktop App (`yamicc.flutterApp`)

| LikeC4 Component | Repository Code Path(s) |
|---|---|
| `appEntry` | `app/lib/main.dart` |
| `appShell` | `app/lib/shell/shell.dart` |
| `loginScreen` | `app/lib/features/login/login_screen.dart` |
| `dashboardScreen` | `app/lib/features/dashboard/dashboard_screen.dart` |
| `participantScreen` | `app/lib/features/participant/participant_screen.dart` |
| `reviewScreen` | `app/lib/features/review/review_screen.dart` |
| `auditScreen` | `app/lib/features/audit/audit_screen.dart` |
| `integrationsScreen` | `app/lib/features/integrations/integrations_screen.dart` |
| `aiQualityScreen` | `app/lib/features/ai_quality/ai_quality_screen.dart` |
| `exportScreen` | `app/lib/features/export/export_screen.dart` |
| `reviewStore` | `app/lib/features/review/review_store.dart` |
| `sessionStore` | `app/lib/data/session.dart` |
| `apiClient` | `app/lib/api/api.dart` |
| `uiKit` | `app/lib/theme/tokens.dart`, `app/lib/ui/*` |

### Infrastructure & Storage

| LikeC4 Container / Store | Repository Code Path(s) |
|---|---|
| `yamicc.postgres` (`clinicalOperationalDb`, `aiExtractionDb`, `ingestStore`, `auditStore`) | `docker-compose.yml` (`postgres`), `backend/migrations/001_init.sql`, `002_ingest.sql`, `003_audit_grants.sql`, `ops/postgres-init.sh` |
| `yamicc.hapiFhir` | `docker-compose.yml` (`hapi`), `fhir-seed/load.py` |
| `yamicc.auditAnchor` | `ops/audit-anchor.log` (managed by `backend/app/audit.py` and `Makefile`) |
