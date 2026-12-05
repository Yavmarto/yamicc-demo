# Yamicc Architecture Model (LikeC4 — Single Source of Truth)

This directory contains the **LikeC4** architecture model, **domain ontology** (`ontology.c4` + `ontology.ttl`), and all generated artifacts (interactive static site, PNGs, Mermaid, PlantUML, D2, and model JSON) for the Yamicc Clinical Research Platform (Demo v3), aligned with:

- `06_ARCHITECTURE_STANDARDS_AI.md` (§4)
- `deliverables/D8_reference_architecture.md` (trust boundaries TB1–TB6, data zones Z1–Z3)
- `deliverables/D9_canonical_model_standards.md` (DR-01 canonical FHIR R4 + derived OMOP/CDISC)
- `deliverables/D10_ai_architecture_evaluation.md` (local Ollama + rules fallback, span check, HITL UI-005)
- `deliverables/backend_architecture.md`, `docker-compose.yml`, `backend/openapi.json`, `backend/app/`, and `app/lib/`.

## Source Files (`architecture/likec4/`)

| File | Contents |
|---|---|
| `specification.c4` | Element kinds (C4, deployment, ontology), tags, and styled relationship kinds |
| `model-context.c4` | Actors, external systems, Yamicc containers, and L3 components derived from `backend/app` and `app/lib` |
| `deployment.c4` | Local demo container/process deployment topology with D8 trust boundaries (TB1–TB6) and data zones (Z1–Z3) |
| `dynamic-views.c4` | Six dynamic data-flow views covering every core demo journey |
| `ontology.c4` | Separate domain ontology model (clinical trial entities, AI verification, governance, D9 standards) + 2 views |
| `ontology.ttl` | Parallel RDF/OWL Turtle serialization of the domain ontology with FHIR R4 / OMOP CDM / CDISC alignments |
| `views.c4` | C4 L1, L2, L3 (Backend & Flutter App), and Deployment views |

## Views (14 Total: 13 Named + Auto `index`)

| View ID | Category | What it shows |
|---|---|---|
| `c4_l1_context` | C4 Level 1 | System context: Research Nurse, PI, Monitor, Admin, Yamicc Platform, Hospital EHR (read-only), Ollama, External EDC, Terminologies |
| `c4_l2_containers` | C4 Level 2 | Runtime containers: Flutter Web App (`:8080`), FastAPI Backend (`:8000`), isolated AI Worker, PostgreSQL 16 (`:5433`), HAPI FHIR R4 (`:8090`) |
| `c4_l3_backend` | C4 Level 3 | FastAPI backend components (`backend/app`): gateway/OpenAPI, PBKDF2/JWT RBAC, study/review/SDV/query router, AI queue & HTTP 422 span validator, FHIR ingest & pseudonymizer, ODM/FHIR export engine, SHA-256 audit ledger, DB layer |
| `c4_l3_app` | C4 Level 3 | Flutter Web workspace components (`app/lib`): persistent synthetic-banner shell, JWT session/offline fallback, REST+SSE client, and all 7 feature screens |
| `deployment_demo` | Deployment | Host processes & Docker Compose (`yammic-demo`) topology annotated with D8 trust boundaries TB1–TB6 and data zones Z1–Z3 |
| `flow_ingest` | Dynamic (Data Flow) | **Ingest & Pseudonymisation**: Hospital EHR / HAPI FHIR → Backend FHIR Ingest → `pseudonym_map` & `source_document` → Audit → auto-queue AI extraction |
| `flow_screening_enrolment` | Dynamic (Data Flow) | **Screening & Enrolment**: Study dashboard KPIs, participant screening/visits, eCRF status, and monitor-only SDV |
| `flow_consent` | Dynamic (Data Flow) | **Consent & Access Governance**: PBKDF2/JWT authentication, server-side RBAC, FHIR `Consent` scope check, pseudonymization boundary, audit trail |
| `flow_ai_verify` | Dynamic (Data Flow) | **AI Proposal → Human Verification (UI-005)**: Queue → isolated worker (`service` JWT) → Ollama / rules fallback → HTTP 422 span validation → SSE progress → Accept/Correct/Reject/Defer → verified `ecrf_value` + audit |
| `flow_export` | Dynamic (Data Flow) | **Export CDISC ODM & FHIR R4**: Verified-only export (AI proposals strictly excluded) → XSD-validated CDISC ODM 1.3.2 XML & FHIR R4 `QuestionnaireResponse`/`Provenance` Bundle → External EDC / HAPI push |
| `flow_audit` | Dynamic (Data Flow) | **Audit & Integrity Verification**: Advisory-locked SHA-256 hash-chaining on `audit_event` (immutability triggers) + live `/audit/verify` chain walk |
| `ontology_overview` | Domain Ontology | Full domain ontology: clinical trial entities, AI extraction & HITL verification concepts, governance/provenance, and D9 standards |
| `ontology_standards` | Domain Ontology | Focused D9 DR-01 mapping view: canonical FHIR R4 (+ mCODE/zib), ODM study definitions, derived OMOP CDM & CDISC SDTM, terminologies, and `MappingSpec` loss tracking |

## Generated Outputs

- `architecture/site/` — Interactive static LikeC4 web application (`likec4 build`)
- `architecture/png/` — High-resolution PNG export of every view (`likec4 export png`)
- `architecture/mermaid/` — Generated Mermaid (`.mmd`) diagrams (`likec4 gen mermaid`)
- `architecture/plantuml/` — Generated PlantUML (`.puml`) diagrams (`likec4 gen plantuml`)
- `architecture/d2/` — Generated D2 (`.d2`) diagrams (`likec4 gen d2`)
- `architecture/model.json` — Full machine-readable LikeC4 model JSON (`likec4 export json`)

## How to Regenerate

Requires LikeC4 CLI (`likec4` ≥ 1.61.1 on `PATH`, e.g. `/opt/homebrew/bin/likec4`).

```bash
# Validate and regenerate every artifact in one command
make arch

# Interactive local preview with live reload
likec4 start architecture/likec4
```

## Component → Code-Path Map

### FastAPI Backend (`yamicc.backendApi`)

| LikeC4 Component | Code Path(s) |
|---|---|
| `apiGateway` | `backend/app/main.py`, `backend/app/schemas.py`, `backend/app/export_openapi.py`, `backend/openapi.json` |
| `authSecurity` | `backend/app/security.py` |
| `studyReviewRouter` | `backend/app/routes.py` |
| `aiOrchestrator` | `backend/app/ai/routes.py`, `backend/app/ai/span.py`, `backend/app/ai/registry.py`, `backend/app/ai/terminology.py`, `backend/app/ai/prompts/` |
| `fhirIngest` | `backend/app/ingest/routes.py`, `backend/app/ingest/sync.py`, `backend/app/ingest/fhir.py`, `backend/app/ingest/pseudo.py` |
| `exportEngine` | `backend/app/export/routes.py`, `backend/app/export/odm.py`, `backend/app/export/fhir_export.py`, `backend/app/export/xsd/` |
| `auditLedger` | `backend/app/audit.py` |
| `dbAccess` | `backend/app/db.py`, `backend/app/seed.py`, `backend/app/devpg.py`, `backend/migrations/001_init.sql`, `002_ingest.sql`, `003_audit_grants.sql` |

### AI Extraction Worker (`yamicc.aiWorker`)

| LikeC4 Component | Code Path(s) |
|---|---|
| `workerLoop` | `backend/app/ai/__main__.py`, `backend/app/ai/service.py`, `backend/app/ai/client.py`, `backend/app/ai/types.py`, `ops/ai-workers.sh` |
| `ollamaProvider` | `backend/app/ai/providers/ollama.py` |
| `rulesProvider` | `backend/app/ai/providers/rules.py` |

### Flutter Web App (`yamicc.flutterApp`)

| LikeC4 Component | Code Path(s) |
|---|---|
| `appShell` | `app/lib/main.dart`, `app/lib/shell/shell.dart`, `app/lib/theme/tokens.dart`, `app/lib/ui/` |
| `sessionAuth` | `app/lib/data/session.dart`, `app/lib/features/login/login_screen.dart` |
| `apiClient` | `app/lib/api/api.dart` |
| `dashboardScreen` | `app/lib/features/dashboard/dashboard_screen.dart` |
| `participantScreen` | `app/lib/features/participant/participant_screen.dart` |
| `reviewWorkspace` | `app/lib/features/review/review_screen.dart`, `app/lib/features/review/review_store.dart` |
| `auditScreen` | `app/lib/features/audit/audit_screen.dart` |
| `integrationsScreen` | `app/lib/features/integrations/integrations_screen.dart` |
| `aiQualityScreen` | `app/lib/features/ai_quality/ai_quality_screen.dart` |
| `exportScreen` | `app/lib/features/export/export_screen.dart` |

### Infrastructure & Stores

| LikeC4 Container / Store | Code Path(s) |
|---|---|
| `postgresDb` (`yammicOperationalDb`, `ingestPseudoDb`, `auditChainStore`, `hapiBackingDb`) | `docker-compose.yml` (`postgres`), `ops/postgres-init.sh`, `backend/migrations/001_init.sql`, `002_ingest.sql`, `003_audit_grants.sql` |
| `hapiFhir` | `docker-compose.yml` (`hapi`), `fhir-seed/` |
