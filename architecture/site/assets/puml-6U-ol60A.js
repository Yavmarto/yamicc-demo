var e=e=>{switch(e){case`index`:return`@startuml
title "C4 L1 — Yamicc System Context"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Nurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Pi>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Monitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Patient>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Sponsor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<HospitalEhr>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<Yamicc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Ollama>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<TerminologySvc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
person "==Research Nurse / Data Manager\\n\\nReviews AI extraction proposals (Accept/Correct/Reject/Defer), triggers FHIR sync and AI runs, closes data queries." <<Nurse>> as Nurse
person "==Principal Investigator (PI)\\n\\nOversees study enrolment, reviews AI proposals, opens and closes data queries, approves exports." <<Pi>> as Pi
person "==CRA / Clinical Monitor\\n\\nRead-only on AI review; performs Source Data Verification (SDV), opens/closes data queries, inspects audit chain." <<Monitor>> as Monitor
person "==Study Patient\\n\\nOncology trial subject whose clinical records reside in the hospital EHR and who provides granular study consent." <<Patient>> as Patient
person "==Sponsor / Regulatory Authority\\n\\nReceives verified CDISC ODM/SDTM datasets and FHIR R4 bundles for trial oversight and regulatory submission." <<Sponsor>> as Sponsor
rectangle "==Hospital EHR & Clinical Systems\\n<size:10>[ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV]</size>\\n\\nSource of patient clinical records, pathology/radiology reports, lab results, and consent. Platform never writes back to EHR." <<HospitalEhr>> as HospitalEhr
rectangle "==Yamicc Clinical Data Platform\\n\\nClinical trial data platform (synthetic local demo + D8 hybrid reference architecture) with human-in-the-loop AI extraction, pseudonymised FHIR ingest, hash-chained audit trail, and verified-only CDISC ODM / FHIR exports." <<Yamicc>> as Yamicc
rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama HTTP API (:11434) · qwen2.5:7b-instruct]</size>\\n\\nSelf-hosted local open-weight LLM for JSON-schema constrained eCRF extraction. Zero data leaves the machine." <<Ollama>> as Ollama
rectangle "==External EDC / Regulatory Consumer\\n<size:10>[CDISC ODM 1.3.2 XML / FHIR R4 Bundle]</size>\\n\\nDownstream sponsor EDC or regulatory review system consuming verified-only exports (never unverified AI proposals)." <<ExternalEdc>> as ExternalEdc
rectangle "==Terminology Services\\n<size:10>[SNOMED CT · LOINC · ICD-O-3 · NCIt · ATC · HGVS]</size>\\n\\nReference clinical vocabularies (Snowstorm / HAPI terminology / OHDSI Athena) pinned by edition version." <<TerminologySvc>> as TerminologySvc

Nurse .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>reviews AI proposals, triggers sync/runs, closes queries
Pi .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>oversees enrolment, reviews proposals, manages queries, exports
Monitor .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>performs SDV, opens/closes queries, verifies audit chain
Patient .[#8D8D8D,thickness=2].> HospitalEhr : <color:#8D8D8D>receives oncology care & grants trial consent
HospitalEhr .[#15803d,thickness=2].> Yamicc : <color:#15803d>exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)
Yamicc .[#6366f1,thickness=2].> Ollama : <color:#6366f1>[...]
Sponsor .[#8D8D8D,thickness=2].> ExternalEdc : <color:#8D8D8D>reviews trial datasets & regulatory submissions
Yamicc .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>[...]
Yamicc .[#15803d,thickness=2].> TerminologySvc : <color:#15803d>references pinned clinical code systems
@enduml
`;case`containers`:return`@startuml
title "C4 L2 — Yamicc Containers"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Nurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Pi>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Monitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<HospitalEhr>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterApp>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorker>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<YamiccBackendApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Ollama>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<TerminologySvc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccHapiFhir>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<YamiccAuditAnchor>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<YamiccPostgres>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
person "==Research Nurse / Data Manager\\n\\nReviews AI extraction proposals (Accept/Correct/Reject/Defer), triggers FHIR sync and AI runs, closes data queries." <<Nurse>> as Nurse
person "==Principal Investigator (PI)\\n\\nOversees study enrolment, reviews AI proposals, opens and closes data queries, approves exports." <<Pi>> as Pi
person "==CRA / Clinical Monitor\\n\\nRead-only on AI review; performs Source Data Verification (SDV), opens/closes data queries, inspects audit chain." <<Monitor>> as Monitor
rectangle "==Hospital EHR & Clinical Systems\\n<size:10>[ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV]</size>\\n\\nSource of patient clinical records, pathology/radiology reports, lab results, and consent. Platform never writes back to EHR." <<HospitalEhr>> as HospitalEhr
rectangle "Yamicc Clinical Data Platform" <<Yamicc>> as Yamicc {
  skinparam RectangleBorderColor<<Yamicc>> #3b82f6
  skinparam RectangleFontColor<<Yamicc>> #3b82f6
  skinparam RectangleBorderStyle<<Yamicc>> dashed

  rectangle "==Flutter Web / Desktop App\\n<size:10>[Flutter / Dart (:8080) · app/lib]</size>\\n\\nSingle-page clinical workbench for Nurse, PI, and Monitor roles. Talks only to FastAPI REST + SSE API; no direct DB or AI access." <<YamiccFlutterApp>> as YamiccFlutterApp
  rectangle "==AI Extraction Worker\\n<size:10>[Python Process (python -m app.ai) · backend/app/ai]</size>\\n\\nUntrusted separate worker process (role: service). Holds zero DB credentials; polls queued runs and posts evidence-grounded proposals via REST." <<YamiccAiWorker>> as YamiccAiWorker
  rectangle "==FastAPI Backend API\\n<size:10>[Python 3 / FastAPI / Uvicorn (:8000) · backend/app]</size>\\n\\nOwns all domain state and rules: JWT auth, RBAC, eCRF values, AI span validation, FHIR ingest/pseudonymisation, ODM/FHIR export, and hash-chained audit." <<YamiccBackendApi>> as YamiccBackendApi
  rectangle "==HAPI FHIR R4 Server\\n<size:10>[HAPI FHIR JPA R4 (:8090) · Docker]</size>\\n\\nLocal FHIR R4 server seeded with synthetic oncology patients (fhir-seed/load.py) for live ingest sync and FHIR Bundle export push." <<YamiccHapiFhir>> as YamiccHapiFhir
  database "==External Audit Head Anchor\\n<size:10>[ops/audit-anchor.log]</size>\\n\\nOff-database head-hash anchor log enabling detection of tail truncation on audit_event." <<YamiccAuditAnchor>> as YamiccAuditAnchor
  database "==PostgreSQL 16\\n<size:10>[PostgreSQL 16 (:5433) · yammic + hapi DBs]</size>\\n\\nSystem of record for pseudonymised clinical study data, AI proposals, review decisions, pseudonym map, and append-only audit chain." <<YamiccPostgres>> as YamiccPostgres
}
rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama HTTP API (:11434) · qwen2.5:7b-instruct]</size>\\n\\nSelf-hosted local open-weight LLM for JSON-schema constrained eCRF extraction. Zero data leaves the machine." <<Ollama>> as Ollama
rectangle "==Terminology Services\\n<size:10>[SNOMED CT · LOINC · ICD-O-3 · NCIt · ATC · HGVS]</size>\\n\\nReference clinical vocabularies (Snowstorm / HAPI terminology / OHDSI Athena) pinned by edition version." <<TerminologySvc>> as TerminologySvc
rectangle "==External EDC / Regulatory Consumer\\n<size:10>[CDISC ODM 1.3.2 XML / FHIR R4 Bundle]</size>\\n\\nDownstream sponsor EDC or regulatory review system consuming verified-only exports (never unverified AI proposals)." <<ExternalEdc>> as ExternalEdc

Nurse .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>reviews AI proposals, triggers sync/runs, closes queries
Pi .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>oversees enrolment, reviews proposals, manages queries, exports
Monitor .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>performs SDV, opens/closes queries, verifies audit chain
HospitalEhr .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)
YamiccFlutterApp .[#8D8D8D,thickness=2].> YamiccBackendApi : <color:#8D8D8D>[...]
YamiccBackendApi .[#64748b,thickness=2].> YamiccPostgres : <color:#64748b>reads/writes via psycopg (yammic_app role, TB5)
YamiccBackendApi .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>pulls FHIR R4 resources & pushes verified Bundles
YamiccBackendApi .[#b45309,thickness=2].> YamiccAuditAnchor : <color:#b45309>writes periodic audit chain head hash
YamiccAiWorker .[#3b82f6,thickness=2].> YamiccBackendApi : <color:#3b82f6>polls queued runs & posts proposals (service JWT, TB4)
YamiccHapiFhir .[#64748b,thickness=2].> YamiccPostgres : <color:#64748b>stores FHIR JPA entities (hapi DB, role hapi)
YamiccBackendApi .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>exports verified-only CDISC ODM & FHIR R4 Bundles
YamiccAiWorker .[#6366f1,thickness=2].> Ollama : <color:#6366f1>requests JSON-schema constrained extraction (local)
YamiccAiWorker .[#15803d,thickness=2].> TerminologySvc : <color:#15803d>references pinned clinical code systems
@enduml
`;case`components_backend`:return`@startuml
title "C4 L3 — FastAPI Backend & AI Worker Components"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YamiccFlutterAppApiClient>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerWorkerService>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerApiBridge>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerOllamaProvider>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerRulesProvider>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerPromptRegistry>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<Ollama>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccAiWorkerSpanVerifier>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerTerminologyMapper>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiFastapiApp>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiCoreRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAiRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiIngestRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiExportRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiSchemas>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiFhirSync>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiSecurityAuth>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiOdmExporter>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiFhirExporter>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiPseudonymiser>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAuditChain>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccHapiFhir>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YamiccBackendApiDbLayer>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccAuditAnchor>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam database<<YamiccPostgresAuditStore>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam database<<YamiccPostgresClinicalOperationalDb>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam database<<YamiccPostgresAiExtractionDb>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam database<<YamiccPostgresIngestStore>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
rectangle "Flutter Web / Desktop App" <<YamiccFlutterApp>> as YamiccFlutterApp {
  skinparam RectangleBorderColor<<YamiccFlutterApp>> #0284c7
  skinparam RectangleFontColor<<YamiccFlutterApp>> #0284c7
  skinparam RectangleBorderStyle<<YamiccFlutterApp>> dashed

  rectangle "==HTTP / SSE API Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (live backend or read-only offline snapshot fallback)." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient
}
rectangle "AI Extraction Worker" <<YamiccAiWorker>> as YamiccAiWorker {
  skinparam RectangleBorderColor<<YamiccAiWorker>> #6366f1
  skinparam RectangleFontColor<<YamiccAiWorker>> #6366f1
  skinparam RectangleBorderStyle<<YamiccAiWorker>> dashed

  rectangle "==Run Queue Poller & Orchestrator\\n<size:10>[backend/app/ai/service.py · __main__.py]</size>\\n\\nPolls queued runs, dispatches documents to active provider with automatic Ollama -> rules fallback." <<YamiccAiWorkerWorkerService>> as YamiccAiWorkerWorkerService
  rectangle "==Service API Client\\n<size:10>[backend/app/ai/client.py]</size>\\n\\nAuthenticates as service role; calls GET /runs, GET /documents, PATCH /runs, POST /runs/{id}/extractions." <<YamiccAiWorkerApiBridge>> as YamiccAiWorkerApiBridge
  rectangle "==Ollama LLM Provider\\n<size:10>[backend/app/ai/providers/ollama.py]</size>\\n\\nStructured JSON-schema extraction via local qwen2.5:7b-instruct (temp 0, seed 42); caps confidence on hedged/unsupported text." <<YamiccAiWorkerOllamaProvider>> as YamiccAiWorkerOllamaProvider
  rectangle "==Deterministic Rules Provider\\n<size:10>[backend/app/ai/providers/rules.py]</size>\\n\\nOffline regex & terminology extractor (<10ms/doc) used as deterministic baseline and automatic fallback." <<YamiccAiWorkerRulesProvider>> as YamiccAiWorkerRulesProvider
  rectangle "==Versioned Prompt Registry\\n<size:10>[backend/app/ai/registry.py · prompts/extract_v1..v4.md]</size>\\n\\nLoads immutable prompt templates and computes SHA-256 version tags recorded on every run and proposal." <<YamiccAiWorkerPromptRegistry>> as YamiccAiWorkerPromptRegistry
  rectangle "==Evidence Span Locator\\n<size:10>[backend/app/ai/span.py]</size>\\n\\nLocates exact character offsets [start, end] in source document text; converts unlocated quotes to abstentions." <<YamiccAiWorkerSpanVerifier>> as YamiccAiWorkerSpanVerifier
  rectangle "==Clinical Terminology Mapper\\n<size:10>[backend/app/ai/terminology.py]</size>\\n\\nMaps extracted values to SNOMED CT, LOINC, ICD-O-3, and NCIt codes." <<YamiccAiWorkerTerminologyMapper>> as YamiccAiWorkerTerminologyMapper
}
rectangle "FastAPI Backend API" <<YamiccBackendApi>> as YamiccBackendApi {
  skinparam RectangleBorderColor<<YamiccBackendApi>> #3b82f6
  skinparam RectangleFontColor<<YamiccBackendApi>> #3b82f6
  skinparam RectangleBorderStyle<<YamiccBackendApi>> dashed

  rectangle "==FastAPI Application & CORS\\n<size:10>[backend/app/main.py]</size>\\n\\nMounts core, AI, ingest, and export routers; publishes OpenAPI contract (backend/openapi.json)." <<YamiccBackendApiFastapiApp>> as YamiccBackendApiFastapiApp
  rectangle "==Core Clinical & Review Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nEndpoints for /auth/login, /me, /studies/{id}/dashboard, /participants, /documents, /extractions/{id}/decision, /ecrf/{field}/sdv, /queries, /audit, /runs (+ SSE /events)." <<YamiccBackendApiCoreRoutes>> as YamiccBackendApiCoreRoutes
  rectangle "==AI Control Router\\n<size:10>[backend/app/ai/routes.py]</size>\\n\\nEndpoints for /ai/providers, /ai/prompts, /ai/runs, /ai/eval, and POST /participants/{pid}/extract." <<YamiccBackendApiAiRoutes>> as YamiccBackendApiAiRoutes
  rectangle "==FHIR Ingest Router\\n<size:10>[backend/app/ingest/routes.py]</size>\\n\\nEndpoints for /integrations, POST /integrations/fhir/sync, and /integrations/fhir/runs." <<YamiccBackendApiIngestRoutes>> as YamiccBackendApiIngestRoutes
  rectangle "==Export Router\\n<size:10>[backend/app/export/routes.py]</size>\\n\\nEndpoints for GET /studies/{id}/export/odm, GET /participants/{pid}/export/fhir, POST /participants/{pid}/export/fhir/push." <<YamiccBackendApiExportRoutes>> as YamiccBackendApiExportRoutes
  rectangle "==Pydantic Schemas & Seed\\n<size:10>[backend/app/schemas.py · seed.py · export_openapi.py]</size>\\n\\ncamelCase API DTOs, synthetic cohort seeder, and OpenAPI schema generator." <<YamiccBackendApiSchemas>> as YamiccBackendApiSchemas
  rectangle "==FHIR Sync & Normaliser\\n<size:10>[backend/app/ingest/fhir.py · sync.py]</size>\\n\\nPulls Patient, Condition, Observation, MedicationAdministration, DocumentReference from HAPI FHIR R4; stores fhir_fact and source_document; queues AI runs." <<YamiccBackendApiFhirSync>> as YamiccBackendApiFhirSync
  rectangle "==Auth & RBAC Guard\\n<size:10>[backend/app/security.py]</size>\\n\\nHS256 JWT issuance/verification (8h TTL), PBKDF2 password hashing, server-side role checks (nurse, pi, monitor, service)." <<YamiccBackendApiSecurityAuth>> as YamiccBackendApiSecurityAuth
  rectangle "==CDISC ODM 1.3.2 Exporter\\n<size:10>[backend/app/export/odm.py · xsd/ODM1-3-2.xsd]</size>\\n\\nSerializes verified eCRF values only into XSD-validated CDISC ODM 1.3.2 XML." <<YamiccBackendApiOdmExporter>> as YamiccBackendApiOdmExporter
  rectangle "==FHIR R4 Bundle Exporter\\n<size:10>[backend/app/export/fhir_export.py]</size>\\n\\nBuilds FHIR R4 QuestionnaireResponse + Observation + Provenance Bundle from verified eCRF values only." <<YamiccBackendApiFhirExporter>> as YamiccBackendApiFhirExporter
  rectangle "==HMAC Pseudonymiser\\n<size:10>[backend/app/ingest/pseudo.py]</size>\\n\\nIrreversibly hashes hospital MRN with PSEUDONYM_KEY into pseudonym_map; strips direct identifiers before storage." <<YamiccBackendApiPseudonymiser>> as YamiccBackendApiPseudonymiser
  rectangle "==Hash-Chained Audit Service\\n<size:10>[backend/app/audit.py]</size>\\n\\nComputes SHA-256(prev_hash + canonical_json) under pg_advisory_xact_lock; verifies full chain and writes external head anchor." <<YamiccBackendApiAuditChain>> as YamiccBackendApiAuditChain
  rectangle "==Database Access & Migrations\\n<size:10>[backend/app/db.py · devpg.py · migrations/*.sql]</size>\\n\\npsycopg connection pool (least-privilege yammic_app role), SQL migration runner, and embedded Postgres fallback." <<YamiccBackendApiDbLayer>> as YamiccBackendApiDbLayer
}
rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama HTTP API (:11434) · qwen2.5:7b-instruct]</size>\\n\\nSelf-hosted local open-weight LLM for JSON-schema constrained eCRF extraction. Zero data leaves the machine." <<Ollama>> as Ollama
rectangle "==External EDC / Regulatory Consumer\\n<size:10>[CDISC ODM 1.3.2 XML / FHIR R4 Bundle]</size>\\n\\nDownstream sponsor EDC or regulatory review system consuming verified-only exports (never unverified AI proposals)." <<ExternalEdc>> as ExternalEdc
rectangle "==HAPI FHIR R4 Server\\n<size:10>[HAPI FHIR JPA R4 (:8090) · Docker]</size>\\n\\nLocal FHIR R4 server seeded with synthetic oncology patients (fhir-seed/load.py) for live ingest sync and FHIR Bundle export push." <<YamiccHapiFhir>> as YamiccHapiFhir
database "==External Audit Head Anchor\\n<size:10>[ops/audit-anchor.log]</size>\\n\\nOff-database head-hash anchor log enabling detection of tail truncation on audit_event." <<YamiccAuditAnchor>> as YamiccAuditAnchor
rectangle "PostgreSQL 16" <<YamiccPostgres>> as YamiccPostgres {
  skinparam RectangleBorderColor<<YamiccPostgres>> #64748b
  skinparam RectangleFontColor<<YamiccPostgres>> #64748b
  skinparam RectangleBorderStyle<<YamiccPostgres>> dashed

  database "==Append-Only Audit Chain Table\\n<size:10>[audit_event + immutability triggers]</size>\\n\\nSHA-256 hash-chained ledger; PostgreSQL BEFORE UPDATE/DELETE/TRUNCATE triggers enforce immutability." <<YamiccPostgresAuditStore>> as YamiccPostgresAuditStore
  database "==Operational Study & eCRF Tables\\n<size:10>[study, site, app_user, participant, visit, ecrf_field, source_document, ecrf_value, data_query]</size>\\n\\nPseudonymised cohort, visits, source documents, verified eCRF values, SDV flags, and data queries." <<YamiccPostgresClinicalOperationalDb>> as YamiccPostgresClinicalOperationalDb
  database "==AI Runs & Review Tables\\n<size:10>[extraction_run, extraction, review_decision]</size>\\n\\nQueued/completed extraction runs, proposed/abstained extractions with evidence spans, and human decision history." <<YamiccPostgresAiExtractionDb>> as YamiccPostgresAiExtractionDb
  database "==FHIR Ingest & Pseudonym Tables\\n<size:10>[fhir_sync_run, pseudonym_map, fhir_fact]</size>\\n\\nSync run telemetry, keyed MRN HMAC map (unreadable via API), and normalized FHIR facts." <<YamiccPostgresIngestStore>> as YamiccPostgresIngestStore
}

YamiccBackendApiFastapiApp .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>mounts
YamiccBackendApiFastapiApp .[#8D8D8D,thickness=2].> YamiccBackendApiAiRoutes : <color:#8D8D8D>mounts
YamiccBackendApiFastapiApp .[#8D8D8D,thickness=2].> YamiccBackendApiIngestRoutes : <color:#8D8D8D>mounts
YamiccBackendApiFastapiApp .[#8D8D8D,thickness=2].> YamiccBackendApiExportRoutes : <color:#8D8D8D>mounts
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiSecurityAuth : <color:#8D8D8D>enforces JWT & RBAC
YamiccBackendApiAiRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiSecurityAuth : <color:#8D8D8D>enforces JWT & RBAC
YamiccBackendApiIngestRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiSecurityAuth : <color:#8D8D8D>enforces JWT & RBAC
YamiccBackendApiExportRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiSecurityAuth : <color:#8D8D8D>enforces JWT & RBAC
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>appends human/AI audit events
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiDbLayer : <color:#8D8D8D>reads/writes clinical & review tables
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiSchemas : <color:#8D8D8D>validates camelCase payloads
YamiccBackendApiAiRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiDbLayer : <color:#8D8D8D>queues & lists extraction runs
YamiccBackendApiIngestRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiFhirSync : <color:#8D8D8D>triggers FHIR sync
YamiccBackendApiExportRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiOdmExporter : <color:#8D8D8D>generates ODM XML
YamiccBackendApiExportRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiFhirExporter : <color:#8D8D8D>generates FHIR Bundle
YamiccBackendApiExportRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>logs export events
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccBackendApiPseudonymiser : <color:#8D8D8D>pseudonymises hospital MRN
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>logs sync & ingest events
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccBackendApiDbLayer : <color:#8D8D8D>stores fhir_fact, source_document, sync_run
YamiccBackendApiOdmExporter .[#8D8D8D,thickness=2].> YamiccBackendApiDbLayer : <color:#8D8D8D>queries verified ecrf_value only
YamiccBackendApiFhirExporter .[#8D8D8D,thickness=2].> YamiccBackendApiDbLayer : <color:#8D8D8D>queries verified ecrf_value & audit
YamiccBackendApiAuditChain .[#8D8D8D,thickness=2].> YamiccBackendApiDbLayer : <color:#8D8D8D>appends & verifies audit_event
YamiccBackendApiFhirSync .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>GET Patient, Condition, Observation, DocumentReference
YamiccBackendApiOdmExporter .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>CDISC ODM 1.3.2 XML download
YamiccBackendApiFhirExporter .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>POST verified FHIR R4 Transaction Bundle
YamiccBackendApiAuditChain .[#b45309,thickness=2].> YamiccAuditAnchor : <color:#b45309>appends headHash anchor
YamiccFlutterAppApiClient .[#3b82f6,thickness=2].> YamiccBackendApiFastapiApp : <color:#3b82f6>REST & SSE over localhost:8000
YamiccAiWorkerApiBridge .[#3b82f6,thickness=2].> YamiccBackendApiCoreRoutes : <color:#3b82f6>GET /runs, GET /documents, PATCH /runs, POST /extractions
YamiccAiWorkerWorkerService .[#8D8D8D,thickness=2].> YamiccAiWorkerApiBridge : <color:#8D8D8D>polls runs & posts proposals
YamiccAiWorkerWorkerService .[#8D8D8D,thickness=2].> YamiccAiWorkerOllamaProvider : <color:#8D8D8D>invokes live LLM extraction
YamiccAiWorkerWorkerService .[#8D8D8D,thickness=2].> YamiccAiWorkerRulesProvider : <color:#8D8D8D>falls back / deterministic extraction
YamiccAiWorkerOllamaProvider .[#8D8D8D,thickness=2].> YamiccAiWorkerPromptRegistry : <color:#8D8D8D>loads pinned prompt & SHA-256 tag
YamiccAiWorkerOllamaProvider .[#8D8D8D,thickness=2].> YamiccAiWorkerSpanVerifier : <color:#8D8D8D>verifies quote offsets in source text
YamiccAiWorkerOllamaProvider .[#8D8D8D,thickness=2].> YamiccAiWorkerTerminologyMapper : <color:#8D8D8D>assigns proposed clinical codes
YamiccAiWorkerRulesProvider .[#8D8D8D,thickness=2].> YamiccAiWorkerSpanVerifier : <color:#8D8D8D>verifies quote offsets in source text
YamiccAiWorkerRulesProvider .[#8D8D8D,thickness=2].> YamiccAiWorkerTerminologyMapper : <color:#8D8D8D>assigns proposed clinical codes
YamiccBackendApiAuditChain .[#b45309,thickness=2].> YamiccPostgresAuditStore : <color:#b45309>advisory-locked INSERT & chain verify
YamiccBackendApiDbLayer .[#64748b,thickness=2].> YamiccPostgresClinicalOperationalDb : <color:#64748b>SQL CRUD
YamiccBackendApiDbLayer .[#64748b,thickness=2].> YamiccPostgresAiExtractionDb : <color:#64748b>SQL CRUD
YamiccBackendApiDbLayer .[#64748b,thickness=2].> YamiccPostgresIngestStore : <color:#64748b>SQL CRUD
YamiccAiWorkerOllamaProvider .[#6366f1,thickness=2].> Ollama : <color:#6366f1>POST /api/chat (qwen2.5:7b-instruct)
YamiccHapiFhir .[#64748b,thickness=2].> YamiccPostgres : <color:#64748b>stores FHIR JPA entities (hapi DB, role hapi)
@enduml
`;case`components_app`:return`@startuml
title "C4 L3 — Flutter App Components"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Nurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Pi>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<Monitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppAppEntry>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppAppShell>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppLoginScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppDashboardScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppParticipantScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppReviewScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppAuditScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppIntegrationsScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppAiQualityScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppExportScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppUiKit>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccFlutterAppReviewStore>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<YamiccFlutterAppApiClient>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccFlutterAppSessionStore>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<YamiccBackendApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
person "==Research Nurse / Data Manager\\n\\nReviews AI extraction proposals (Accept/Correct/Reject/Defer), triggers FHIR sync and AI runs, closes data queries." <<Nurse>> as Nurse
person "==Principal Investigator (PI)\\n\\nOversees study enrolment, reviews AI proposals, opens and closes data queries, approves exports." <<Pi>> as Pi
person "==CRA / Clinical Monitor\\n\\nRead-only on AI review; performs Source Data Verification (SDV), opens/closes data queries, inspects audit chain." <<Monitor>> as Monitor
rectangle "Flutter Web / Desktop App" <<YamiccFlutterApp>> as YamiccFlutterApp {
  skinparam RectangleBorderColor<<YamiccFlutterApp>> #0284c7
  skinparam RectangleFontColor<<YamiccFlutterApp>> #0284c7
  skinparam RectangleBorderStyle<<YamiccFlutterApp>> dashed

  rectangle "==App Entry & Router\\n<size:10>[app/lib/main.dart]</size>\\n\\nBootstraps session, theme tokens, and named routes." <<YamiccFlutterAppAppEntry>> as YamiccFlutterAppAppEntry
  rectangle "==Navigation Shell\\n<size:10>[app/lib/shell/shell.dart]</size>\\n\\nRole-aware navigation rail with pending AI review badge and synthetic-data disclaimer banner." <<YamiccFlutterAppAppShell>> as YamiccFlutterAppAppShell
  rectangle "==Login Screen\\n<size:10>[app/lib/features/login/login_screen.dart]</size>\\n\\nAuthenticates nurse, pi, or monitor against POST /auth/login." <<YamiccFlutterAppLoginScreen>> as YamiccFlutterAppLoginScreen
  rectangle "==Study Dashboard Screen\\n<size:10>[app/lib/features/dashboard/dashboard_screen.dart]</size>\\n\\nStudy KPIs: enrolment vs target, eCRF completeness, AI acceptance rate, needs attention, open queries, SDV, audit count." <<YamiccFlutterAppDashboardScreen>> as YamiccFlutterAppDashboardScreen
  rectangle "==Participant & eCRF Screen\\n<size:10>[app/lib/features/participant/participant_screen.dart]</size>\\n\\nParticipant list, visits, source documents, verified eCRF values, SDV sign-off (monitor), and data queries." <<YamiccFlutterAppParticipantScreen>> as YamiccFlutterAppParticipantScreen
  rectangle "==AI Review Workbench (UI-005)\\n<size:10>[app/lib/features/review/review_screen.dart]</size>\\n\\nThree-column human-in-the-loop review: source document with highlighted evidence spans, AI proposals, target eCRF field (Accept/Correct/Reject/Defer)." <<YamiccFlutterAppReviewScreen>> as YamiccFlutterAppReviewScreen
  rectangle "==Audit Trail Screen\\n<size:10>[app/lib/features/audit/audit_screen.dart]</size>\\n\\nPaginated tamper-evident audit log viewer and one-click SHA-256 chain verification." <<YamiccFlutterAppAuditScreen>> as YamiccFlutterAppAuditScreen
  rectangle "==Integrations & FHIR Sync Screen\\n<size:10>[app/lib/features/integrations/integrations_screen.dart]</size>\\n\\nTriggers full/incremental HAPI FHIR sync runs and displays sync history and counts." <<YamiccFlutterAppIntegrationsScreen>> as YamiccFlutterAppIntegrationsScreen
  rectangle "==AI Quality & Eval Screen\\n<size:10>[app/lib/features/ai_quality/ai_quality_screen.dart]</size>\\n\\nDisplays AI providers, prompt registry versions, run history, and gold-set evaluation metrics." <<YamiccFlutterAppAiQualityScreen>> as YamiccFlutterAppAiQualityScreen
  rectangle "==Export Screen\\n<size:10>[app/lib/features/export/export_screen.dart]</size>\\n\\nDownloads verified-only CDISC ODM 1.3.2 XML and FHIR R4 Bundles, or pushes FHIR Bundle to HAPI." <<YamiccFlutterAppExportScreen>> as YamiccFlutterAppExportScreen
  rectangle "==Shared UI Kit & Theme\\n<size:10>[app/lib/theme/tokens.dart · app/lib/ui/*]</size>\\n\\nDesign tokens, async state helpers, file download, formatting, and shared widgets." <<YamiccFlutterAppUiKit>> as YamiccFlutterAppUiKit
  database "==Review State Store\\n<size:10>[app/lib/features/review/review_store.dart]</size>\\n\\nManages extraction proposals, SSE run progress, and optimistic review updates." <<YamiccFlutterAppReviewStore>> as YamiccFlutterAppReviewStore
  rectangle "==HTTP / SSE API Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (live backend or read-only offline snapshot fallback)." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient
  database "==Session & Auth Store\\n<size:10>[app/lib/data/session.dart]</size>\\n\\nHolds Bearer JWT, active user role, and pending review count." <<YamiccFlutterAppSessionStore>> as YamiccFlutterAppSessionStore
}
rectangle "==FastAPI Backend API\\n<size:10>[Python 3 / FastAPI / Uvicorn (:8000) · backend/app]</size>\\n\\nOwns all domain state and rules: JWT auth, RBAC, eCRF values, AI span validation, FHIR ingest/pseudonymisation, ODM/FHIR export, and hash-chained audit." <<YamiccBackendApi>> as YamiccBackendApi

YamiccFlutterAppAppEntry .[#8D8D8D,thickness=2].> YamiccFlutterAppAppShell : <color:#8D8D8D>mounts authenticated workspace
YamiccFlutterAppAppEntry .[#8D8D8D,thickness=2].> YamiccFlutterAppLoginScreen : <color:#8D8D8D>routes unauthenticated users
YamiccFlutterAppAppShell .[#8D8D8D,thickness=2].> YamiccFlutterAppDashboardScreen : <color:#8D8D8D>navigates (/)
YamiccFlutterAppAppShell .[#8D8D8D,thickness=2].> YamiccFlutterAppParticipantScreen : <color:#8D8D8D>navigates (/participants)
YamiccFlutterAppAppShell .[#8D8D8D,thickness=2].> YamiccFlutterAppReviewScreen : <color:#8D8D8D>navigates (/review)
YamiccFlutterAppAppShell .[#8D8D8D,thickness=2].> YamiccFlutterAppAuditScreen : <color:#8D8D8D>navigates (/audit)
YamiccFlutterAppAppShell .[#8D8D8D,thickness=2].> YamiccFlutterAppIntegrationsScreen : <color:#8D8D8D>navigates (/integrations)
YamiccFlutterAppAppShell .[#8D8D8D,thickness=2].> YamiccFlutterAppAiQualityScreen : <color:#8D8D8D>navigates (/ai-quality)
YamiccFlutterAppAppShell .[#8D8D8D,thickness=2].> YamiccFlutterAppExportScreen : <color:#8D8D8D>navigates (/export)
YamiccFlutterAppAppShell .[#8D8D8D,thickness=2].> YamiccFlutterAppUiKit : <color:#8D8D8D>uses tokens & widgets
YamiccFlutterAppLoginScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppSessionStore : <color:#8D8D8D>stores JWT & role
YamiccFlutterAppLoginScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>POST /auth/login
YamiccFlutterAppDashboardScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>GET /studies/{id}/dashboard
YamiccFlutterAppParticipantScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>GET/POST participants, eCRF, SDV, queries
YamiccFlutterAppReviewScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppReviewStore : <color:#8D8D8D>reads/mutates review state
YamiccFlutterAppAuditScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>GET /audit, /audit/verify
YamiccFlutterAppIntegrationsScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>GET/POST /integrations/fhir/*
YamiccFlutterAppAiQualityScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>GET /ai/providers, prompts, runs, eval
YamiccFlutterAppExportScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>GET/POST /export/odm, /export/fhir
YamiccFlutterAppReviewStore .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>fetches proposals & posts decisions
YamiccFlutterAppApiClient .[#8D8D8D,thickness=2].> YamiccFlutterAppSessionStore : <color:#8D8D8D>reads Bearer JWT
YamiccFlutterAppApiClient .[#3b82f6,thickness=2].> YamiccBackendApi : <color:#3b82f6>REST & SSE over localhost:8000
Nurse .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>reviews AI proposals, triggers sync/runs, closes queries
Pi .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>oversees enrolment, reviews proposals, manages queries, exports
Monitor .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>performs SDV, opens/closes queries, verifies audit chain
@enduml
`;case`deploy_demo`:return`@startuml
title "Deployment — Local Demo Runtime & Trust Boundaries"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<DemoLocalHostProcessesWorkerProcAiWorker>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<DemoLocalUserBrowserFlutterApp>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<DemoLocalHostProcessesOllamaProcOllama>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<DemoLocalHostProcessesApiProcBackendApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<DemoLocalHostProcessesAnchorFileAuditAnchor>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam rectangle<<DemoLocalDockerNetHapiContainerHapiFhir>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<DemoLocalDockerNetPgContainerPostgres>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "Host Runtime Processes (Makefile)" <<DemoLocalHostProcesses>> as DemoLocalHostProcesses {
  skinparam RectangleBorderColor<<DemoLocalHostProcesses>> #3b82f6
  skinparam RectangleFontColor<<DemoLocalHostProcesses>> #3b82f6
  skinparam RectangleBorderStyle<<DemoLocalHostProcesses>> dashed

  rectangle "Untrusted AI Worker · TB4 (role: service, no DB creds)" <<DemoLocalHostProcessesWorkerProc>> as DemoLocalHostProcessesWorkerProc {
    skinparam RectangleBorderColor<<DemoLocalHostProcessesWorkerProc>> #6366f1
    skinparam RectangleFontColor<<DemoLocalHostProcessesWorkerProc>> #6366f1
    skinparam RectangleBorderStyle<<DemoLocalHostProcessesWorkerProc>> dashed

    rectangle "==AI Extraction Worker\\n<size:10>[Python Process (python -m app.ai) · backend/app/ai]</size>\\n\\nUntrusted separate worker process (role: service). Holds zero DB credentials; polls queued runs and posts evidence-grounded proposals via REST." <<DemoLocalHostProcessesWorkerProcAiWorker>> as DemoLocalHostProcessesWorkerProcAiWorker
  }
  rectangle "Local Ollama :11434 (qwen2.5:7b-instruct)" <<DemoLocalHostProcessesOllamaProc>> as DemoLocalHostProcessesOllamaProc {
    skinparam RectangleBorderColor<<DemoLocalHostProcessesOllamaProc>> #6366f1
    skinparam RectangleFontColor<<DemoLocalHostProcessesOllamaProc>> #6366f1
    skinparam RectangleBorderStyle<<DemoLocalHostProcessesOllamaProc>> dashed

    rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama HTTP API (:11434) · qwen2.5:7b-instruct]</size>\\n\\nSelf-hosted local open-weight LLM for JSON-schema constrained eCRF extraction. Zero data leaves the machine." <<DemoLocalHostProcessesOllamaProcOllama>> as DemoLocalHostProcessesOllamaProcOllama
  }
  rectangle "Uvicorn :8000 · TB1 / TB4 / TB5" <<DemoLocalHostProcessesApiProc>> as DemoLocalHostProcessesApiProc {
    skinparam RectangleBorderColor<<DemoLocalHostProcessesApiProc>> #6366f1
    skinparam RectangleFontColor<<DemoLocalHostProcessesApiProc>> #6366f1
    skinparam RectangleBorderStyle<<DemoLocalHostProcessesApiProc>> dashed

    rectangle "==FastAPI Backend API\\n<size:10>[Python 3 / FastAPI / Uvicorn (:8000) · backend/app]</size>\\n\\nOwns all domain state and rules: JWT auth, RBAC, eCRF values, AI span validation, FHIR ingest/pseudonymisation, ODM/FHIR export, and hash-chained audit." <<DemoLocalHostProcessesApiProcBackendApi>> as DemoLocalHostProcessesApiProcBackendApi
  }
  rectangle "Host Filesystem (ops/audit-anchor.log)" <<DemoLocalHostProcessesAnchorFile>> as DemoLocalHostProcessesAnchorFile {
    skinparam RectangleBorderColor<<DemoLocalHostProcessesAnchorFile>> #6366f1
    skinparam RectangleFontColor<<DemoLocalHostProcessesAnchorFile>> #6366f1
    skinparam RectangleBorderStyle<<DemoLocalHostProcessesAnchorFile>> dashed

    database "==External Audit Head Anchor\\n<size:10>[ops/audit-anchor.log]</size>\\n\\nOff-database head-hash anchor log enabling detection of tail truncation on audit_event." <<DemoLocalHostProcessesAnchorFileAuditAnchor>> as DemoLocalHostProcessesAnchorFileAuditAnchor
  }
}
rectangle "Browser / Desktop Client · TB1 (JWT HS256)" <<DemoLocalUserBrowser>> as DemoLocalUserBrowser {
  skinparam RectangleBorderColor<<DemoLocalUserBrowser>> #3b82f6
  skinparam RectangleFontColor<<DemoLocalUserBrowser>> #3b82f6
  skinparam RectangleBorderStyle<<DemoLocalUserBrowser>> dashed

  rectangle "==Flutter Web / Desktop App\\n<size:10>[Flutter / Dart (:8080) · app/lib]</size>\\n\\nSingle-page clinical workbench for Nurse, PI, and Monitor roles. Talks only to FastAPI REST + SSE API; no direct DB or AI access." <<DemoLocalUserBrowserFlutterApp>> as DemoLocalUserBrowserFlutterApp
}
rectangle "Docker Compose Network (yammic-demo)" <<DemoLocalDockerNet>> as DemoLocalDockerNet {
  skinparam RectangleBorderColor<<DemoLocalDockerNet>> #0284c7
  skinparam RectangleFontColor<<DemoLocalDockerNet>> #0284c7
  skinparam RectangleBorderStyle<<DemoLocalDockerNet>> dashed

  rectangle "yammic-hapi · HAPI FHIR R4 (:8090)" <<DemoLocalDockerNetHapiContainer>> as DemoLocalDockerNetHapiContainer {
    skinparam RectangleBorderColor<<DemoLocalDockerNetHapiContainer>> #6366f1
    skinparam RectangleFontColor<<DemoLocalDockerNetHapiContainer>> #6366f1
    skinparam RectangleBorderStyle<<DemoLocalDockerNetHapiContainer>> dashed

    rectangle "==HAPI FHIR R4 Server\\n<size:10>[HAPI FHIR JPA R4 (:8090) · Docker]</size>\\n\\nLocal FHIR R4 server seeded with synthetic oncology patients (fhir-seed/load.py) for live ingest sync and FHIR Bundle export push." <<DemoLocalDockerNetHapiContainerHapiFhir>> as DemoLocalDockerNetHapiContainerHapiFhir
  }
  rectangle "yammic-postgres · postgres:16 (:5433) · TB5" <<DemoLocalDockerNetPgContainer>> as DemoLocalDockerNetPgContainer {
    skinparam RectangleBorderColor<<DemoLocalDockerNetPgContainer>> #6366f1
    skinparam RectangleFontColor<<DemoLocalDockerNetPgContainer>> #6366f1
    skinparam RectangleBorderStyle<<DemoLocalDockerNetPgContainer>> dashed

    database "==PostgreSQL 16\\n<size:10>[PostgreSQL 16 (:5433) · yammic + hapi DBs]</size>\\n\\nSystem of record for pseudonymised clinical study data, AI proposals, review decisions, pseudonym map, and append-only audit chain." <<DemoLocalDockerNetPgContainerPostgres>> as DemoLocalDockerNetPgContainerPostgres
  }
}

DemoLocalHostProcessesApiProcBackendApi .[#b45309,thickness=2].> DemoLocalHostProcessesAnchorFileAuditAnchor : <color:#b45309>[...]
DemoLocalHostProcessesWorkerProcAiWorker .[#3b82f6,thickness=2].> DemoLocalHostProcessesApiProcBackendApi : <color:#3b82f6>[...]
DemoLocalHostProcessesWorkerProcAiWorker .[#6366f1,thickness=2].> DemoLocalHostProcessesOllamaProcOllama : <color:#6366f1>[...]
DemoLocalDockerNetHapiContainerHapiFhir .[#64748b,thickness=2].> DemoLocalDockerNetPgContainerPostgres : <color:#64748b>stores FHIR JPA entities (hapi DB, role hapi)
DemoLocalUserBrowserFlutterApp .[#8D8D8D,thickness=2].> DemoLocalHostProcessesApiProcBackendApi : <color:#8D8D8D>[...]
DemoLocalHostProcessesApiProcBackendApi .[#8D8D8D,thickness=2].> DemoLocalDockerNetPgContainerPostgres : <color:#8D8D8D>[...]
DemoLocalHostProcessesApiProcBackendApi .[#15803d,thickness=2].> DemoLocalDockerNetHapiContainerHapiFhir : <color:#15803d>[...]
@enduml
`;case`deploy_hybrid_target`:return`@startuml
title "Deployment — D8 Reference Hybrid Architecture (Option B)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<HospitalZoneNodeStackNodeAiAiWorker>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<HospitalZoneHospitalEhrHostHospitalEhr>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<EuCentralZoneCentralPortalHostFlutterApp>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<HospitalZoneNodeStackNodeLlmOllama>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<HospitalZoneNodeStackNodeFhirHapiFhir>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<EuCentralZoneCentralCoreCentralApiBackendApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<EuCentralZoneCentralCoreCentralDbPostgres>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<EuCentralZoneCentralCoreCentralAnchorAuditAnchor>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam rectangle<<ExternalZoneSponsorHostExternalEdc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<ExternalZoneVocabHostTerminologySvc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "Zone Z1 — Hospital Data Node (On-Prem · Identifiable PII Never Leaves)" <<HospitalZone>> as HospitalZone {
  skinparam RectangleBorderColor<<HospitalZone>> #64748b
  skinparam RectangleFontColor<<HospitalZone>> #64748b
  skinparam RectangleBorderStyle<<HospitalZone>> dashed

  rectangle "Hospital Node Bundle (Docker Compose / Helm)" <<HospitalZoneNodeStack>> as HospitalZoneNodeStack {
    skinparam RectangleBorderColor<<HospitalZoneNodeStack>> #0284c7
    skinparam RectangleFontColor<<HospitalZoneNodeStack>> #0284c7
    skinparam RectangleBorderStyle<<HospitalZoneNodeStack>> dashed

    rectangle "Local Text-Level AI Extractor · TB4" <<HospitalZoneNodeStackNodeAi>> as HospitalZoneNodeStackNodeAi {
      skinparam RectangleBorderColor<<HospitalZoneNodeStackNodeAi>> #6366f1
      skinparam RectangleFontColor<<HospitalZoneNodeStackNodeAi>> #6366f1
      skinparam RectangleBorderStyle<<HospitalZoneNodeStackNodeAi>> dashed

      rectangle "==AI Extraction Worker\\n<size:10>[Python Process (python -m app.ai) · backend/app/ai]</size>\\n\\nUntrusted separate worker process (role: service). Holds zero DB credentials; polls queued runs and posts evidence-grounded proposals via REST." <<HospitalZoneNodeStackNodeAiAiWorker>> as HospitalZoneNodeStackNodeAiAiWorker
    }
    rectangle "Hospital-Local Open-Weight LLM" <<HospitalZoneNodeStackNodeLlm>> as HospitalZoneNodeStackNodeLlm {
      skinparam RectangleBorderColor<<HospitalZoneNodeStackNodeLlm>> #6366f1
      skinparam RectangleFontColor<<HospitalZoneNodeStackNodeLlm>> #6366f1
      skinparam RectangleBorderStyle<<HospitalZoneNodeStackNodeLlm>> dashed

      rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama HTTP API (:11434) · qwen2.5:7b-instruct]</size>\\n\\nSelf-hosted local open-weight LLM for JSON-schema constrained eCRF extraction. Zero data leaves the machine." <<HospitalZoneNodeStackNodeLlmOllama>> as HospitalZoneNodeStackNodeLlmOllama
    }
    rectangle "Local Identifiable FHIR Store + Connectors (T1)" <<HospitalZoneNodeStackNodeFhir>> as HospitalZoneNodeStackNodeFhir {
      skinparam RectangleBorderColor<<HospitalZoneNodeStackNodeFhir>> #6366f1
      skinparam RectangleFontColor<<HospitalZoneNodeStackNodeFhir>> #6366f1
      skinparam RectangleBorderStyle<<HospitalZoneNodeStackNodeFhir>> dashed

      rectangle "==HAPI FHIR R4 Server\\n<size:10>[HAPI FHIR JPA R4 (:8090) · Docker]</size>\\n\\nLocal FHIR R4 server seeded with synthetic oncology patients (fhir-seed/load.py) for live ingest sync and FHIR Bundle export push." <<HospitalZoneNodeStackNodeFhirHapiFhir>> as HospitalZoneNodeStackNodeFhirHapiFhir
    }
  }
  rectangle "Hospital Clinical Network · TB3 (Read-Only)" <<HospitalZoneHospitalEhrHost>> as HospitalZoneHospitalEhrHost {
    skinparam RectangleBorderColor<<HospitalZoneHospitalEhrHost>> #3b82f6
    skinparam RectangleFontColor<<HospitalZoneHospitalEhrHost>> #3b82f6
    skinparam RectangleBorderStyle<<HospitalZoneHospitalEhrHost>> dashed

    rectangle "==Hospital EHR & Clinical Systems\\n<size:10>[ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV]</size>\\n\\nSource of patient clinical records, pathology/radiology reports, lab results, and consent. Platform never writes back to EHR." <<HospitalZoneHospitalEhrHostHospitalEhr>> as HospitalZoneHospitalEhrHostHospitalEhr
  }
}
rectangle "Zones Z2 & Z3 — Central Coordination Layer (EU Sovereign Cloud · Pseudonymised Only)" <<EuCentralZone>> as EuCentralZone {
  skinparam RectangleBorderColor<<EuCentralZone>> #64748b
  skinparam RectangleFontColor<<EuCentralZone>> #64748b
  skinparam RectangleBorderStyle<<EuCentralZone>> dashed

  rectangle "Web Portal Tier · TB1 (OIDC + MFA)" <<EuCentralZoneCentralPortalHost>> as EuCentralZoneCentralPortalHost {
    skinparam RectangleBorderColor<<EuCentralZoneCentralPortalHost>> #3b82f6
    skinparam RectangleFontColor<<EuCentralZoneCentralPortalHost>> #3b82f6
    skinparam RectangleBorderStyle<<EuCentralZoneCentralPortalHost>> dashed

    rectangle "==Flutter Web / Desktop App\\n<size:10>[Flutter / Dart (:8080) · app/lib]</size>\\n\\nSingle-page clinical workbench for Nurse, PI, and Monitor roles. Talks only to FastAPI REST + SSE API; no direct DB or AI access." <<EuCentralZoneCentralPortalHostFlutterApp>> as EuCentralZoneCentralPortalHostFlutterApp
  }
  rectangle "Central Application & Policy Tier · TB2 (Outbound-Only mTLS from Node)" <<EuCentralZoneCentralCore>> as EuCentralZoneCentralCore {
    skinparam RectangleBorderColor<<EuCentralZoneCentralCore>> #0284c7
    skinparam RectangleFontColor<<EuCentralZoneCentralCore>> #0284c7
    skinparam RectangleBorderStyle<<EuCentralZoneCentralCore>> dashed

    rectangle "Application API + RBAC / Purpose Policy Engine" <<EuCentralZoneCentralCoreCentralApi>> as EuCentralZoneCentralCoreCentralApi {
      skinparam RectangleBorderColor<<EuCentralZoneCentralCoreCentralApi>> #6366f1
      skinparam RectangleFontColor<<EuCentralZoneCentralCoreCentralApi>> #6366f1
      skinparam RectangleBorderStyle<<EuCentralZoneCentralCoreCentralApi>> dashed

      rectangle "==FastAPI Backend API\\n<size:10>[Python 3 / FastAPI / Uvicorn (:8000) · backend/app]</size>\\n\\nOwns all domain state and rules: JWT auth, RBAC, eCRF values, AI span validation, FHIR ingest/pseudonymisation, ODM/FHIR export, and hash-chained audit." <<EuCentralZoneCentralCoreCentralApiBackendApi>> as EuCentralZoneCentralCoreCentralApiBackendApi
    }
    rectangle "Operational, Pseudonymised & Audit PostgreSQL · TB5" <<EuCentralZoneCentralCoreCentralDb>> as EuCentralZoneCentralCoreCentralDb {
      skinparam RectangleBorderColor<<EuCentralZoneCentralCoreCentralDb>> #6366f1
      skinparam RectangleFontColor<<EuCentralZoneCentralCoreCentralDb>> #6366f1
      skinparam RectangleBorderStyle<<EuCentralZoneCentralCoreCentralDb>> dashed

      database "==PostgreSQL 16\\n<size:10>[PostgreSQL 16 (:5433) · yammic + hapi DBs]</size>\\n\\nSystem of record for pseudonymised clinical study data, AI proposals, review decisions, pseudonym map, and append-only audit chain." <<EuCentralZoneCentralCoreCentralDbPostgres>> as EuCentralZoneCentralCoreCentralDbPostgres
    }
    rectangle "Off-System Audit Head Anchor" <<EuCentralZoneCentralCoreCentralAnchor>> as EuCentralZoneCentralCoreCentralAnchor {
      skinparam RectangleBorderColor<<EuCentralZoneCentralCoreCentralAnchor>> #6366f1
      skinparam RectangleFontColor<<EuCentralZoneCentralCoreCentralAnchor>> #6366f1
      skinparam RectangleBorderStyle<<EuCentralZoneCentralCoreCentralAnchor>> dashed

      database "==External Audit Head Anchor\\n<size:10>[ops/audit-anchor.log]</size>\\n\\nOff-database head-hash anchor log enabling detection of tail truncation on audit_event." <<EuCentralZoneCentralCoreCentralAnchorAuditAnchor>> as EuCentralZoneCentralCoreCentralAnchorAuditAnchor
    }
  }
}
rectangle "External Consumers · TB6 (Service Boundary Only)" <<ExternalZone>> as ExternalZone {
  skinparam RectangleBorderColor<<ExternalZone>> #64748b
  skinparam RectangleFontColor<<ExternalZone>> #64748b
  skinparam RectangleBorderStyle<<ExternalZone>> dashed

  rectangle "Pinned Clinical Terminology Service" <<ExternalZoneVocabHost>> as ExternalZoneVocabHost {
    skinparam RectangleBorderColor<<ExternalZoneVocabHost>> #3b82f6
    skinparam RectangleFontColor<<ExternalZoneVocabHost>> #3b82f6
    skinparam RectangleBorderStyle<<ExternalZoneVocabHost>> dashed

    rectangle "==Terminology Services\\n<size:10>[SNOMED CT · LOINC · ICD-O-3 · NCIt · ATC · HGVS]</size>\\n\\nReference clinical vocabularies (Snowstorm / HAPI terminology / OHDSI Athena) pinned by edition version." <<ExternalZoneVocabHostTerminologySvc>> as ExternalZoneVocabHostTerminologySvc
  }
  rectangle "Sponsor EDC / Regulatory Portal" <<ExternalZoneSponsorHost>> as ExternalZoneSponsorHost {
    skinparam RectangleBorderColor<<ExternalZoneSponsorHost>> #3b82f6
    skinparam RectangleFontColor<<ExternalZoneSponsorHost>> #3b82f6
    skinparam RectangleBorderStyle<<ExternalZoneSponsorHost>> dashed

    rectangle "==External EDC / Regulatory Consumer\\n<size:10>[CDISC ODM 1.3.2 XML / FHIR R4 Bundle]</size>\\n\\nDownstream sponsor EDC or regulatory review system consuming verified-only exports (never unverified AI proposals)." <<ExternalZoneSponsorHostExternalEdc>> as ExternalZoneSponsorHostExternalEdc
  }
}

HospitalZoneNodeStackNodeAiAiWorker .[#6366f1,thickness=2].> HospitalZoneNodeStackNodeLlmOllama : <color:#6366f1>[...]
HospitalZoneHospitalEhrHostHospitalEhr .[#15803d,thickness=2].> HospitalZoneNodeStackNodeFhirHapiFhir : <color:#15803d>exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)
HospitalZoneNodeStackNodeAiAiWorker .[#3b82f6,thickness=2].> EuCentralZoneCentralCoreCentralApiBackendApi : <color:#3b82f6>[...]
HospitalZoneNodeStackNodeFhirHapiFhir .[#64748b,thickness=2].> EuCentralZoneCentralCoreCentralDbPostgres : <color:#64748b>stores FHIR JPA entities (hapi DB, role hapi)
EuCentralZoneCentralCoreCentralApiBackendApi .[#8D8D8D,thickness=2].> EuCentralZoneCentralCoreCentralDbPostgres : <color:#8D8D8D>[...]
EuCentralZoneCentralCoreCentralApiBackendApi .[#b45309,thickness=2].> EuCentralZoneCentralCoreCentralAnchorAuditAnchor : <color:#b45309>[...]
EuCentralZoneCentralPortalHostFlutterApp .[#8D8D8D,thickness=2].> EuCentralZoneCentralCoreCentralApiBackendApi : <color:#8D8D8D>[...]
EuCentralZoneCentralCoreCentralApiBackendApi .[#15803d,thickness=2].> HospitalZoneNodeStackNodeFhirHapiFhir : <color:#15803d>[...]
EuCentralZoneCentralCoreCentralApiBackendApi .[#15803d,thickness=2].> ExternalZoneSponsorHostExternalEdc : <color:#15803d>[...]
HospitalZoneNodeStackNodeAiAiWorker .[#15803d,thickness=2].> ExternalZoneVocabHostTerminologySvc : <color:#15803d>references pinned clinical code systems
@enduml
`;case`journey_ingest`:return`@startuml
title "Journey 1 — FHIR Ingest & Pseudonymisation"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Nurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppIntegrationsScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppApiClient>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiIngestRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiSecurityAuth>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiFhirSync>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccHapiFhir>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YamiccBackendApiPseudonymiser>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresIngestStore>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam database<<YamiccPostgresClinicalOperationalDb>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam rectangle<<YamiccBackendApiAuditChain>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresAiExtractionDb>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
person "==Research Nurse / Data Manager\\n\\nReviews AI extraction proposals (Accept/Correct/Reject/Defer), triggers FHIR sync and AI runs, closes data queries." <<Nurse>> as Nurse
rectangle "==Integrations & FHIR Sync Screen\\n<size:10>[app/lib/features/integrations/integrations_screen.dart]</size>\\n\\nTriggers full/incremental HAPI FHIR sync runs and displays sync history and counts." <<YamiccFlutterAppIntegrationsScreen>> as YamiccFlutterAppIntegrationsScreen
rectangle "==HTTP / SSE API Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (live backend or read-only offline snapshot fallback)." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient
rectangle "==FHIR Ingest Router\\n<size:10>[backend/app/ingest/routes.py]</size>\\n\\nEndpoints for /integrations, POST /integrations/fhir/sync, and /integrations/fhir/runs." <<YamiccBackendApiIngestRoutes>> as YamiccBackendApiIngestRoutes
rectangle "==Auth & RBAC Guard\\n<size:10>[backend/app/security.py]</size>\\n\\nHS256 JWT issuance/verification (8h TTL), PBKDF2 password hashing, server-side role checks (nurse, pi, monitor, service)." <<YamiccBackendApiSecurityAuth>> as YamiccBackendApiSecurityAuth
rectangle "==FHIR Sync & Normaliser\\n<size:10>[backend/app/ingest/fhir.py · sync.py]</size>\\n\\nPulls Patient, Condition, Observation, MedicationAdministration, DocumentReference from HAPI FHIR R4; stores fhir_fact and source_document; queues AI runs." <<YamiccBackendApiFhirSync>> as YamiccBackendApiFhirSync
rectangle "==HAPI FHIR R4 Server\\n<size:10>[HAPI FHIR JPA R4 (:8090) · Docker]</size>\\n\\nLocal FHIR R4 server seeded with synthetic oncology patients (fhir-seed/load.py) for live ingest sync and FHIR Bundle export push." <<YamiccHapiFhir>> as YamiccHapiFhir
rectangle "==HMAC Pseudonymiser\\n<size:10>[backend/app/ingest/pseudo.py]</size>\\n\\nIrreversibly hashes hospital MRN with PSEUDONYM_KEY into pseudonym_map; strips direct identifiers before storage." <<YamiccBackendApiPseudonymiser>> as YamiccBackendApiPseudonymiser
database "==FHIR Ingest & Pseudonym Tables\\n<size:10>[fhir_sync_run, pseudonym_map, fhir_fact]</size>\\n\\nSync run telemetry, keyed MRN HMAC map (unreadable via API), and normalized FHIR facts." <<YamiccPostgresIngestStore>> as YamiccPostgresIngestStore
database "==Operational Study & eCRF Tables\\n<size:10>[study, site, app_user, participant, visit, ecrf_field, source_document, ecrf_value, data_query]</size>\\n\\nPseudonymised cohort, visits, source documents, verified eCRF values, SDV flags, and data queries." <<YamiccPostgresClinicalOperationalDb>> as YamiccPostgresClinicalOperationalDb
rectangle "==Hash-Chained Audit Service\\n<size:10>[backend/app/audit.py]</size>\\n\\nComputes SHA-256(prev_hash + canonical_json) under pg_advisory_xact_lock; verifies full chain and writes external head anchor." <<YamiccBackendApiAuditChain>> as YamiccBackendApiAuditChain
database "==AI Runs & Review Tables\\n<size:10>[extraction_run, extraction, review_decision]</size>\\n\\nQueued/completed extraction runs, proposed/abstained extractions with evidence spans, and human decision history." <<YamiccPostgresAiExtractionDb>> as YamiccPostgresAiExtractionDb

Nurse .[#8D8D8D,thickness=2].> YamiccFlutterAppIntegrationsScreen : <color:#8D8D8D>1. Clicks Sync now
YamiccFlutterAppIntegrationsScreen .[#8D8D8D,thickness=2].> YamiccFlutterAppApiClient : <color:#8D8D8D>2. Triggers FHIR sync
YamiccFlutterAppApiClient .[#8D8D8D,thickness=2].> YamiccBackendApiIngestRoutes : <color:#8D8D8D>3. POST /integrations/fhir/sync (Bearer JWT)
YamiccBackendApiIngestRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiSecurityAuth : <color:#8D8D8D>4. Verifies JWT & role (nurse/pi)
YamiccBackendApiIngestRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiFhirSync : <color:#8D8D8D>5. Starts sync run
YamiccBackendApiFhirSync .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>6. GET Patient, Condition, Observation, DocumentReference
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccBackendApiPseudonymiser : <color:#8D8D8D>7. Hashes MRN with PSEUDONYM_KEY (strips PII)
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccPostgresIngestStore : <color:#8D8D8D>8. Writes pseudonym_map, fhir_fact, fhir_sync_run
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccPostgresClinicalOperationalDb : <color:#8D8D8D>9. Upserts pseudonymised participant & source_document
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>10. Appends fhir.sync audit event
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccPostgresAiExtractionDb : <color:#8D8D8D>11. Queues extraction_run for new documents
@enduml
`;case`journey_screening_enrolment`:return`@startuml
title "Journey 2 — Screening & Enrolment"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Patient>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<HospitalEhr>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccBackendApiFhirSync>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccHapiFhir>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YamiccBackendApiPseudonymiser>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresClinicalOperationalDb>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam person<<Pi>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppDashboardScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiCoreRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppParticipantScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
person "==Study Patient\\n\\nOncology trial subject whose clinical records reside in the hospital EHR and who provides granular study consent." <<Patient>> as Patient
rectangle "==Hospital EHR & Clinical Systems\\n<size:10>[ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV]</size>\\n\\nSource of patient clinical records, pathology/radiology reports, lab results, and consent. Platform never writes back to EHR." <<HospitalEhr>> as HospitalEhr
rectangle "==FHIR Sync & Normaliser\\n<size:10>[backend/app/ingest/fhir.py · sync.py]</size>\\n\\nPulls Patient, Condition, Observation, MedicationAdministration, DocumentReference from HAPI FHIR R4; stores fhir_fact and source_document; queues AI runs." <<YamiccBackendApiFhirSync>> as YamiccBackendApiFhirSync
rectangle "==HAPI FHIR R4 Server\\n<size:10>[HAPI FHIR JPA R4 (:8090) · Docker]</size>\\n\\nLocal FHIR R4 server seeded with synthetic oncology patients (fhir-seed/load.py) for live ingest sync and FHIR Bundle export push." <<YamiccHapiFhir>> as YamiccHapiFhir
rectangle "==HMAC Pseudonymiser\\n<size:10>[backend/app/ingest/pseudo.py]</size>\\n\\nIrreversibly hashes hospital MRN with PSEUDONYM_KEY into pseudonym_map; strips direct identifiers before storage." <<YamiccBackendApiPseudonymiser>> as YamiccBackendApiPseudonymiser
database "==Operational Study & eCRF Tables\\n<size:10>[study, site, app_user, participant, visit, ecrf_field, source_document, ecrf_value, data_query]</size>\\n\\nPseudonymised cohort, visits, source documents, verified eCRF values, SDV flags, and data queries." <<YamiccPostgresClinicalOperationalDb>> as YamiccPostgresClinicalOperationalDb
person "==Principal Investigator (PI)\\n\\nOversees study enrolment, reviews AI proposals, opens and closes data queries, approves exports." <<Pi>> as Pi
rectangle "==Study Dashboard Screen\\n<size:10>[app/lib/features/dashboard/dashboard_screen.dart]</size>\\n\\nStudy KPIs: enrolment vs target, eCRF completeness, AI acceptance rate, needs attention, open queries, SDV, audit count." <<YamiccFlutterAppDashboardScreen>> as YamiccFlutterAppDashboardScreen
rectangle "==Core Clinical & Review Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nEndpoints for /auth/login, /me, /studies/{id}/dashboard, /participants, /documents, /extractions/{id}/decision, /ecrf/{field}/sdv, /queries, /audit, /runs (+ SSE /events)." <<YamiccBackendApiCoreRoutes>> as YamiccBackendApiCoreRoutes
rectangle "==Participant & eCRF Screen\\n<size:10>[app/lib/features/participant/participant_screen.dart]</size>\\n\\nParticipant list, visits, source documents, verified eCRF values, SDV sign-off (monitor), and data queries." <<YamiccFlutterAppParticipantScreen>> as YamiccFlutterAppParticipantScreen

Patient .[#8D8D8D,thickness=2].> HospitalEhr : <color:#8D8D8D>1. Diagnosed & screened for oncology trial
HospitalEhr .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>2. Publishes ResearchSubject / Patient / Condition
YamiccBackendApiFhirSync .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>3. Syncs newly arrived patient bundle
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccBackendApiPseudonymiser : <color:#8D8D8D>4. Assigns study pseudonym (e.g. GBM-NL-005)
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccPostgresClinicalOperationalDb : <color:#8D8D8D>5. Creates participant, site link, visits & eCRF template
Pi .[#8D8D8D,thickness=2].> YamiccFlutterAppDashboardScreen : <color:#8D8D8D>6. Reviews enrolment vs target KPIs
YamiccFlutterAppDashboardScreen .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>7. GET /studies/{id}/dashboard
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccPostgresClinicalOperationalDb : <color:#8D8D8D>8. Aggregates enrolled count & completeness
Pi .[#8D8D8D,thickness=2].> YamiccFlutterAppParticipantScreen : <color:#8D8D8D>9. Opens participant profile & visit schedule
YamiccFlutterAppParticipantScreen .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>10. GET /participants/{pid} & /ecrf
@enduml
`;case`journey_consent`:return`@startuml
title "Journey 3 — Consent & Purpose-Scoped Access"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Patient>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<HospitalEhr>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccBackendApiFhirSync>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccHapiFhir>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<YamiccPostgresIngestStore>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam person<<Nurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppParticipantScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiCoreRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiSecurityAuth>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAuditChain>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresAuditStore>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
person "==Study Patient\\n\\nOncology trial subject whose clinical records reside in the hospital EHR and who provides granular study consent." <<Patient>> as Patient
rectangle "==Hospital EHR & Clinical Systems\\n<size:10>[ChipSoft HiX / Epic / HL7v2 / FHIR R4 / CSV]</size>\\n\\nSource of patient clinical records, pathology/radiology reports, lab results, and consent. Platform never writes back to EHR." <<HospitalEhr>> as HospitalEhr
rectangle "==FHIR Sync & Normaliser\\n<size:10>[backend/app/ingest/fhir.py · sync.py]</size>\\n\\nPulls Patient, Condition, Observation, MedicationAdministration, DocumentReference from HAPI FHIR R4; stores fhir_fact and source_document; queues AI runs." <<YamiccBackendApiFhirSync>> as YamiccBackendApiFhirSync
rectangle "==HAPI FHIR R4 Server\\n<size:10>[HAPI FHIR JPA R4 (:8090) · Docker]</size>\\n\\nLocal FHIR R4 server seeded with synthetic oncology patients (fhir-seed/load.py) for live ingest sync and FHIR Bundle export push." <<YamiccHapiFhir>> as YamiccHapiFhir
database "==FHIR Ingest & Pseudonym Tables\\n<size:10>[fhir_sync_run, pseudonym_map, fhir_fact]</size>\\n\\nSync run telemetry, keyed MRN HMAC map (unreadable via API), and normalized FHIR facts." <<YamiccPostgresIngestStore>> as YamiccPostgresIngestStore
person "==Research Nurse / Data Manager\\n\\nReviews AI extraction proposals (Accept/Correct/Reject/Defer), triggers FHIR sync and AI runs, closes data queries." <<Nurse>> as Nurse
rectangle "==Participant & eCRF Screen\\n<size:10>[app/lib/features/participant/participant_screen.dart]</size>\\n\\nParticipant list, visits, source documents, verified eCRF values, SDV sign-off (monitor), and data queries." <<YamiccFlutterAppParticipantScreen>> as YamiccFlutterAppParticipantScreen
rectangle "==Core Clinical & Review Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nEndpoints for /auth/login, /me, /studies/{id}/dashboard, /participants, /documents, /extractions/{id}/decision, /ecrf/{field}/sdv, /queries, /audit, /runs (+ SSE /events)." <<YamiccBackendApiCoreRoutes>> as YamiccBackendApiCoreRoutes
rectangle "==Auth & RBAC Guard\\n<size:10>[backend/app/security.py]</size>\\n\\nHS256 JWT issuance/verification (8h TTL), PBKDF2 password hashing, server-side role checks (nurse, pi, monitor, service)." <<YamiccBackendApiSecurityAuth>> as YamiccBackendApiSecurityAuth
rectangle "==Hash-Chained Audit Service\\n<size:10>[backend/app/audit.py]</size>\\n\\nComputes SHA-256(prev_hash + canonical_json) under pg_advisory_xact_lock; verifies full chain and writes external head anchor." <<YamiccBackendApiAuditChain>> as YamiccBackendApiAuditChain
database "==Append-Only Audit Chain Table\\n<size:10>[audit_event + immutability triggers]</size>\\n\\nSHA-256 hash-chained ledger; PostgreSQL BEFORE UPDATE/DELETE/TRUNCATE triggers enforce immutability." <<YamiccPostgresAuditStore>> as YamiccPostgresAuditStore

Patient .[#8D8D8D,thickness=2].> HospitalEhr : <color:#8D8D8D>1. Grants granular, revocable trial consent
HospitalEhr .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>2. Records FHIR Consent resource
YamiccBackendApiFhirSync .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>3. Evaluates consent scope before ingest/sharing
YamiccBackendApiFhirSync .[#8D8D8D,thickness=2].> YamiccPostgresIngestStore : <color:#8D8D8D>4. Stores only consented pseudonymised facts
Nurse .[#8D8D8D,thickness=2].> YamiccFlutterAppParticipantScreen : <color:#8D8D8D>5. Requests participant clinical records
YamiccFlutterAppParticipantScreen .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>6. GET /participants/{pid}/documents (Bearer JWT)
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiSecurityAuth : <color:#8D8D8D>7. Enforces server-side RBAC & purpose/site policy (TB1)
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>8. Records access/consent audit event
YamiccBackendApiAuditChain .[#b45309,thickness=2].> YamiccPostgresAuditStore : <color:#b45309>9. Appends immutable audit_event
@enduml
`;case`journey_ai_verify`:return`@startuml
title "Journey 4 — AI Proposal to Human Verification & SDV"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YamiccAiWorkerWorkerService>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerApiBridge>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiCoreRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerOllamaProvider>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<Ollama>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccAiWorkerSpanVerifier>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresAiExtractionDb>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam database<<YamiccFlutterAppReviewStore>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam person<<Nurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppReviewScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresClinicalOperationalDb>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam rectangle<<YamiccBackendApiAuditChain>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam person<<Monitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppParticipantScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
rectangle "==Run Queue Poller & Orchestrator\\n<size:10>[backend/app/ai/service.py · __main__.py]</size>\\n\\nPolls queued runs, dispatches documents to active provider with automatic Ollama -> rules fallback." <<YamiccAiWorkerWorkerService>> as YamiccAiWorkerWorkerService
rectangle "==Service API Client\\n<size:10>[backend/app/ai/client.py]</size>\\n\\nAuthenticates as service role; calls GET /runs, GET /documents, PATCH /runs, POST /runs/{id}/extractions." <<YamiccAiWorkerApiBridge>> as YamiccAiWorkerApiBridge
rectangle "==Core Clinical & Review Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nEndpoints for /auth/login, /me, /studies/{id}/dashboard, /participants, /documents, /extractions/{id}/decision, /ecrf/{field}/sdv, /queries, /audit, /runs (+ SSE /events)." <<YamiccBackendApiCoreRoutes>> as YamiccBackendApiCoreRoutes
rectangle "==Ollama LLM Provider\\n<size:10>[backend/app/ai/providers/ollama.py]</size>\\n\\nStructured JSON-schema extraction via local qwen2.5:7b-instruct (temp 0, seed 42); caps confidence on hedged/unsupported text." <<YamiccAiWorkerOllamaProvider>> as YamiccAiWorkerOllamaProvider
rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama HTTP API (:11434) · qwen2.5:7b-instruct]</size>\\n\\nSelf-hosted local open-weight LLM for JSON-schema constrained eCRF extraction. Zero data leaves the machine." <<Ollama>> as Ollama
rectangle "==Evidence Span Locator\\n<size:10>[backend/app/ai/span.py]</size>\\n\\nLocates exact character offsets [start, end] in source document text; converts unlocated quotes to abstentions." <<YamiccAiWorkerSpanVerifier>> as YamiccAiWorkerSpanVerifier
database "==AI Runs & Review Tables\\n<size:10>[extraction_run, extraction, review_decision]</size>\\n\\nQueued/completed extraction runs, proposed/abstained extractions with evidence spans, and human decision history." <<YamiccPostgresAiExtractionDb>> as YamiccPostgresAiExtractionDb
database "==Review State Store\\n<size:10>[app/lib/features/review/review_store.dart]</size>\\n\\nManages extraction proposals, SSE run progress, and optimistic review updates." <<YamiccFlutterAppReviewStore>> as YamiccFlutterAppReviewStore
person "==Research Nurse / Data Manager\\n\\nReviews AI extraction proposals (Accept/Correct/Reject/Defer), triggers FHIR sync and AI runs, closes data queries." <<Nurse>> as Nurse
rectangle "==AI Review Workbench (UI-005)\\n<size:10>[app/lib/features/review/review_screen.dart]</size>\\n\\nThree-column human-in-the-loop review: source document with highlighted evidence spans, AI proposals, target eCRF field (Accept/Correct/Reject/Defer)." <<YamiccFlutterAppReviewScreen>> as YamiccFlutterAppReviewScreen
database "==Operational Study & eCRF Tables\\n<size:10>[study, site, app_user, participant, visit, ecrf_field, source_document, ecrf_value, data_query]</size>\\n\\nPseudonymised cohort, visits, source documents, verified eCRF values, SDV flags, and data queries." <<YamiccPostgresClinicalOperationalDb>> as YamiccPostgresClinicalOperationalDb
rectangle "==Hash-Chained Audit Service\\n<size:10>[backend/app/audit.py]</size>\\n\\nComputes SHA-256(prev_hash + canonical_json) under pg_advisory_xact_lock; verifies full chain and writes external head anchor." <<YamiccBackendApiAuditChain>> as YamiccBackendApiAuditChain
person "==CRA / Clinical Monitor\\n\\nRead-only on AI review; performs Source Data Verification (SDV), opens/closes data queries, inspects audit chain." <<Monitor>> as Monitor
rectangle "==Participant & eCRF Screen\\n<size:10>[app/lib/features/participant/participant_screen.dart]</size>\\n\\nParticipant list, visits, source documents, verified eCRF values, SDV sign-off (monitor), and data queries." <<YamiccFlutterAppParticipantScreen>> as YamiccFlutterAppParticipantScreen

YamiccAiWorkerWorkerService .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>1. Polls GET /runs?status=queued (service JWT, TB4)
YamiccAiWorkerWorkerService .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>2. Fetches source text & eCRF schema
YamiccAiWorkerOllamaProvider .[#6366f1,thickness=2].> Ollama : <color:#6366f1>3. Extracts structured fields (qwen2.5:7b-instruct, temp 0)
YamiccAiWorkerOllamaProvider .[#8D8D8D,thickness=2].> YamiccAiWorkerSpanVerifier : <color:#8D8D8D>4. Locates exact [start, end] evidence quote
YamiccAiWorkerApiBridge .[#3b82f6,thickness=2].> YamiccBackendApiCoreRoutes : <color:#3b82f6>5. POST /runs/{id}/extractions (proposals + abstentions)
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccPostgresAiExtractionDb : <color:#8D8D8D>6. Validates span == stored text (422 if mismatch), saves proposals
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccFlutterAppReviewStore : <color:#8D8D8D>7. Streams progress via SSE /runs/{id}/events
Nurse .[#8D8D8D,thickness=2].> YamiccFlutterAppReviewScreen : <color:#8D8D8D>8. Inspects highlighted span & chooses Accept/Correct/Reject/Defer
YamiccFlutterAppReviewScreen .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>9. POST /extractions/{eid}/decision
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccPostgresClinicalOperationalDb : <color:#8D8D8D>10. Writes verified ecrf_value (human gate; rejects Accept on abstain)
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>11. Appends extraction.decision + ecrf.value_set in one TX
Monitor .[#8D8D8D,thickness=2].> YamiccFlutterAppParticipantScreen : <color:#8D8D8D>12. Performs Source Data Verification (SDV)
YamiccFlutterAppParticipantScreen .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>13. POST /participants/{pid}/ecrf/{field}/sdv (monitor-only)
@enduml
`;case`journey_export`:return`@startuml
title "Journey 5 — Verified-Only Export (CDISC ODM & FHIR R4)"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Pi>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppExportScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiExportRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiSecurityAuth>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiOdmExporter>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiFhirExporter>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresClinicalOperationalDb>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam rectangle<<YamiccHapiFhir>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<YamiccBackendApiAuditChain>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
person "==Principal Investigator (PI)\\n\\nOversees study enrolment, reviews AI proposals, opens and closes data queries, approves exports." <<Pi>> as Pi
rectangle "==Export Screen\\n<size:10>[app/lib/features/export/export_screen.dart]</size>\\n\\nDownloads verified-only CDISC ODM 1.3.2 XML and FHIR R4 Bundles, or pushes FHIR Bundle to HAPI." <<YamiccFlutterAppExportScreen>> as YamiccFlutterAppExportScreen
rectangle "==Export Router\\n<size:10>[backend/app/export/routes.py]</size>\\n\\nEndpoints for GET /studies/{id}/export/odm, GET /participants/{pid}/export/fhir, POST /participants/{pid}/export/fhir/push." <<YamiccBackendApiExportRoutes>> as YamiccBackendApiExportRoutes
rectangle "==Auth & RBAC Guard\\n<size:10>[backend/app/security.py]</size>\\n\\nHS256 JWT issuance/verification (8h TTL), PBKDF2 password hashing, server-side role checks (nurse, pi, monitor, service)." <<YamiccBackendApiSecurityAuth>> as YamiccBackendApiSecurityAuth
rectangle "==CDISC ODM 1.3.2 Exporter\\n<size:10>[backend/app/export/odm.py · xsd/ODM1-3-2.xsd]</size>\\n\\nSerializes verified eCRF values only into XSD-validated CDISC ODM 1.3.2 XML." <<YamiccBackendApiOdmExporter>> as YamiccBackendApiOdmExporter
rectangle "==FHIR R4 Bundle Exporter\\n<size:10>[backend/app/export/fhir_export.py]</size>\\n\\nBuilds FHIR R4 QuestionnaireResponse + Observation + Provenance Bundle from verified eCRF values only." <<YamiccBackendApiFhirExporter>> as YamiccBackendApiFhirExporter
database "==Operational Study & eCRF Tables\\n<size:10>[study, site, app_user, participant, visit, ecrf_field, source_document, ecrf_value, data_query]</size>\\n\\nPseudonymised cohort, visits, source documents, verified eCRF values, SDV flags, and data queries." <<YamiccPostgresClinicalOperationalDb>> as YamiccPostgresClinicalOperationalDb
rectangle "==HAPI FHIR R4 Server\\n<size:10>[HAPI FHIR JPA R4 (:8090) · Docker]</size>\\n\\nLocal FHIR R4 server seeded with synthetic oncology patients (fhir-seed/load.py) for live ingest sync and FHIR Bundle export push." <<YamiccHapiFhir>> as YamiccHapiFhir
rectangle "==Hash-Chained Audit Service\\n<size:10>[backend/app/audit.py]</size>\\n\\nComputes SHA-256(prev_hash + canonical_json) under pg_advisory_xact_lock; verifies full chain and writes external head anchor." <<YamiccBackendApiAuditChain>> as YamiccBackendApiAuditChain
rectangle "==External EDC / Regulatory Consumer\\n<size:10>[CDISC ODM 1.3.2 XML / FHIR R4 Bundle]</size>\\n\\nDownstream sponsor EDC or regulatory review system consuming verified-only exports (never unverified AI proposals)." <<ExternalEdc>> as ExternalEdc

Pi .[#8D8D8D,thickness=2].> YamiccFlutterAppExportScreen : <color:#8D8D8D>1. Requests CDISC ODM XML or FHIR R4 Bundle
YamiccFlutterAppExportScreen .[#8D8D8D,thickness=2].> YamiccBackendApiExportRoutes : <color:#8D8D8D>2. GET /studies/{id}/export/odm or /participants/{pid}/export/fhir
YamiccBackendApiExportRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiSecurityAuth : <color:#8D8D8D>3. Verifies JWT & permissions
YamiccBackendApiExportRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiOdmExporter : <color:#8D8D8D>4a. Serializes verified eCRF values to ODM 1.3.2 XML
YamiccBackendApiExportRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiFhirExporter : <color:#8D8D8D>4b. Builds FHIR R4 QuestionnaireResponse + Observation + Provenance
YamiccBackendApiOdmExporter .[#8D8D8D,thickness=2].> YamiccPostgresClinicalOperationalDb : <color:#8D8D8D>5. Queries verified ecrf_value only (excludes AI proposals)
YamiccBackendApiFhirExporter .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>6. Optional POST /export/fhir/push to FHIR server
YamiccBackendApiExportRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>7. Appends export audit event
YamiccBackendApiOdmExporter .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>8. Delivers verified dataset to Sponsor EDC
@enduml
`;case`journey_audit`:return`@startuml
title "Journey 6 — Tamper-Evident Audit Chain & Verification"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<YamiccBackendApiCoreRoutes>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAuditChain>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresAuditStore>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam database<<YamiccAuditAnchor>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam person<<Monitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppAuditScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
rectangle "==Core Clinical & Review Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nEndpoints for /auth/login, /me, /studies/{id}/dashboard, /participants, /documents, /extractions/{id}/decision, /ecrf/{field}/sdv, /queries, /audit, /runs (+ SSE /events)." <<YamiccBackendApiCoreRoutes>> as YamiccBackendApiCoreRoutes
rectangle "==Hash-Chained Audit Service\\n<size:10>[backend/app/audit.py]</size>\\n\\nComputes SHA-256(prev_hash + canonical_json) under pg_advisory_xact_lock; verifies full chain and writes external head anchor." <<YamiccBackendApiAuditChain>> as YamiccBackendApiAuditChain
database "==Append-Only Audit Chain Table\\n<size:10>[audit_event + immutability triggers]</size>\\n\\nSHA-256 hash-chained ledger; PostgreSQL BEFORE UPDATE/DELETE/TRUNCATE triggers enforce immutability." <<YamiccPostgresAuditStore>> as YamiccPostgresAuditStore
database "==External Audit Head Anchor\\n<size:10>[ops/audit-anchor.log]</size>\\n\\nOff-database head-hash anchor log enabling detection of tail truncation on audit_event." <<YamiccAuditAnchor>> as YamiccAuditAnchor
person "==CRA / Clinical Monitor\\n\\nRead-only on AI review; performs Source Data Verification (SDV), opens/closes data queries, inspects audit chain." <<Monitor>> as Monitor
rectangle "==Audit Trail Screen\\n<size:10>[app/lib/features/audit/audit_screen.dart]</size>\\n\\nPaginated tamper-evident audit log viewer and one-click SHA-256 chain verification." <<YamiccFlutterAppAuditScreen>> as YamiccFlutterAppAuditScreen

YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>1. Emits domain event (actor, role, before, after, model, prompt)
YamiccBackendApiAuditChain .[#b45309,thickness=2].> YamiccPostgresAuditStore : <color:#b45309>2. Acquires pg_advisory_xact_lock & computes SHA-256(prev_hash + json)
YamiccBackendApiAuditChain .[#b45309,thickness=2].> YamiccAuditAnchor : <color:#b45309>3. Records latest headHash off-DB (tail-truncation defence)
Monitor .[#8D8D8D,thickness=2].> YamiccFlutterAppAuditScreen : <color:#8D8D8D>4. Opens Audit Trail & clicks Verify chain
YamiccFlutterAppAuditScreen .[#8D8D8D,thickness=2].> YamiccBackendApiCoreRoutes : <color:#8D8D8D>5. GET /audit & GET /audit/verify
YamiccBackendApiCoreRoutes .[#8D8D8D,thickness=2].> YamiccBackendApiAuditChain : <color:#8D8D8D>6. Walks full chain from genesis (64 zeros) to headHash
YamiccBackendApiAuditChain .[#b45309,thickness=2].> YamiccPostgresAuditStore : <color:#b45309>7. Recomputes every SHA-256 link
YamiccBackendApiAuditChain .[#8D8D8D,thickness=2].> YamiccFlutterAppAuditScreen : <color:#8D8D8D>8. Returns {ok, count, brokenSeq, headHash}
@enduml
`;case`ontology_overview`:return`@startuml
title "Domain Ontology — Clinical, Study, AI & Verification Concepts"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<OntologyPatient>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyDataQuery>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyExtractionRun>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologySdvSignOff>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyAuditEvent>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyPseudonymisedParticipant>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyConsent>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyHumanVerification>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyVisit>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyEnrolment>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyAiProposal>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyStudy>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyEvidenceSpan>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologySite>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyEcrfField>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyObservation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologySourceDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==Patient (Identifiable)\\n<size:10>[Zone Z1 only · FHIR: Patient (local)]</size>\\n\\nIdentifiable hospital patient with MRN and demographics. Never leaves Hospital Data Node (Zone Z1); pseudonymised via HMAC before study ingestion." <<OntologyPatient>> as OntologyPatient
rectangle "==Data Query\\n<size:10>[Table: data_query]</size>\\n\\nOpen/closed data discrepancy ticket raised by PI or Monitor against a participant eCRF field at a site." <<OntologyDataQuery>> as OntologyDataQuery
rectangle "==Extraction Run\\n<size:10>[Table: extraction_run]</size>\\n\\nTracked execution of an AI provider (ollama or rules), pinned model ID, and SHA-256 prompt version over participant documents." <<OntologyExtractionRun>> as OntologyExtractionRun
rectangle "==SDV Sign-Off\\n<size:10>[Table: ecrf_value.sdv_by/sdv_at · FHIR: Provenance (SDV)]</size>\\n\\nMonitor-only Source Data Verification attestation confirming a verified eCRF value against source documentation." <<OntologySdvSignOff>> as OntologySdvSignOff
rectangle "==Audit Event\\n<size:10>[Table: audit_event · FHIR: AuditEvent (export)]</size>\\n\\nAppend-only, SHA-256 hash-chained ledger record capturing actor, role, action, before/after state, source (human|ai), model, and prompt version." <<OntologyAuditEvent>> as OntologyAuditEvent
rectangle "==Pseudonymised Participant\\n<size:10>[Table: participant, pseudonym_map · FHIR: Patient (pseudonymised)]</size>\\n\\nStudy-scoped pseudonymised subject (e.g. GBM-NL-001) linked to hospital MRN only via keyed HMAC in pseudonym_map." <<OntologyPseudonymisedParticipant>> as OntologyPseudonymisedParticipant
rectangle "==Consent\\n<size:10>[D9 FR-027 / FR-063 · FHIR: Consent + Policy Engine]</size>\\n\\nGranular, revocable patient consent governing permissible data sharing, research purpose, and institution-scoped access." <<OntologyConsent>> as OntologyConsent
rectangle "==Human Verification (Review Decision)\\n<size:10>[Table: review_decision · FHIR: Provenance (verified)]</size>\\n\\nMandatory human gate (Accept, Correct, Reject, Defer) by Nurse or PI that promotes an AI Proposal into a verified Observation." <<OntologyHumanVerification>> as OntologyHumanVerification
rectangle "==Visit\\n<size:10>[Table: visit · FHIR: Encounter · OMOP: VISIT_OCCURRENCE]</size>\\n\\nScheduled or clinical trial visit (baseline, surgery, follow-up, progression) contextualising observations and forms." <<OntologyVisit>> as OntologyVisit
rectangle "==Enrolment\\n<size:10>[Table: participant.enrolled_date/status · FHIR: ResearchSubject]</size>\\n\\nLifecycle binding of a pseudonymised participant to a Study and Site (screened, enrolled, active, withdrawn, completed)." <<OntologyEnrolment>> as OntologyEnrolment
rectangle "==AI Proposal (Extraction)\\n<size:10>[Table: extraction · FHIR: Provenance (proposal)]</size>\\n\\nUntrusted candidate field value or abstention with confidence score, proposed terminology code, and provenance. Never exported without human verification." <<OntologyAiProposal>> as OntologyAiProposal
rectangle "==Study\\n<size:10>[Table: study · FHIR: ResearchStudy · CDISC: Study]</size>\\n\\nClinical research protocol with phase, status, target enrolment, milestones, and ODM-shaped form library." <<OntologyStudy>> as OntologyStudy
rectangle "==Evidence Span\\n<size:10>[Table: extraction.span_start/end/evidence · FHIR: DocumentReference span ext.]</size>\\n\\nExact character-offset quote [start, end] verified by API against source_document.text (HTTP 422 on mismatch)." <<OntologyEvidenceSpan>> as OntologyEvidenceSpan
rectangle "==Site\\n<size:10>[Table: site · FHIR: Organization / Location]</size>\\n\\nParticipating hospital or oncology centre (e.g. Erasmus MC, UMC Utrecht, NKI-AVL) with local PI and site enrolment target." <<OntologySite>> as OntologySite
rectangle "==eCRF Field Definition\\n<size:10>[Table: ecrf_field · CDISC: ODM ItemDef · FHIR: Questionnaire.item]</size>\\n\\nVersioned case-report-form data element with label, section, value type, unit, required flag, terminology binding, and CDISC metadata." <<OntologyEcrfField>> as OntologyEcrfField
rectangle "==Observation (Verified eCRF Value)\\n<size:10>[Table: ecrf_value, fhir_fact · FHIR: Observation / Condition / MedicationAdministration]</size>\\n\\nHuman-verified clinical data point (e.g. MGMT promoter methylation, IDH1 status, KPS) with code, verifier, and optional SDV sign-off." <<OntologyObservation>> as OntologyObservation
rectangle "==Source Document\\n<size:10>[Table: source_document · FHIR: DocumentReference]</size>\\n\\nImmutable clinical document (pathology report, MRI report, clinical note) anchored by SHA-256 content hash." <<OntologySourceDocument>> as OntologySourceDocument

OntologyStudy .[#8D8D8D,thickness=2].> OntologySite : <color:#8D8D8D>conducted at
OntologyPatient .[#8D8D8D,thickness=2].> OntologyPseudonymisedParticipant : <color:#8D8D8D>pseudonymised to (HMAC, T2)
OntologyPseudonymisedParticipant .[#8D8D8D,thickness=2].> OntologyEnrolment : <color:#8D8D8D>participates via
OntologyEnrolment .[#8D8D8D,thickness=2].> OntologyStudy : <color:#8D8D8D>enrols in
OntologyEnrolment .[#8D8D8D,thickness=2].> OntologySite : <color:#8D8D8D>managed at
OntologyConsent .[#b45309,thickness=2].> OntologyEnrolment : <color:#b45309>authorises participation & sharing
OntologyPseudonymisedParticipant .[#8D8D8D,thickness=2].> OntologyVisit : <color:#8D8D8D>attends
OntologyPseudonymisedParticipant .[#8D8D8D,thickness=2].> OntologySourceDocument : <color:#8D8D8D>has clinical records
OntologyStudy .[#8D8D8D,thickness=2].> OntologyEcrfField : <color:#8D8D8D>defines form schema
OntologyConsent .[#b45309,thickness=2].> OntologyObservation : <color:#b45309>filters permitted secondary use
OntologyVisit .[#8D8D8D,thickness=2].> OntologyObservation : <color:#8D8D8D>contextualises
OntologyEcrfField .[#8D8D8D,thickness=2].> OntologyObservation : <color:#8D8D8D>structures
OntologyObservation .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>traceable to
OntologyDataQuery .[#8D8D8D,thickness=2].> OntologySite : <color:#8D8D8D>assigned to
OntologyDataQuery .[#8D8D8D,thickness=2].> OntologyObservation : <color:#8D8D8D>challenges / tracks discrepancy on
OntologyExtractionRun .[#8D8D8D,thickness=2].> OntologySourceDocument : <color:#8D8D8D>processes
OntologyExtractionRun .[#8D8D8D,thickness=2].> OntologyAiProposal : <color:#8D8D8D>produces
OntologyAiProposal .[#8D8D8D,thickness=2].> OntologyEcrfField : <color:#8D8D8D>targets
OntologyAiProposal .[#8D8D8D,thickness=2].> OntologyEvidenceSpan : <color:#8D8D8D>grounded by
OntologyEvidenceSpan .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>exact offset quote in
OntologyHumanVerification .[#8D8D8D,thickness=2].> OntologyObservation : <color:#8D8D8D>promotes verified value to
OntologyHumanVerification .[#b45309,thickness=2].> OntologyAiProposal : <color:#b45309>Accept / Correct / Reject / Defer
OntologySdvSignOff .[#b45309,thickness=2].> OntologyObservation : <color:#b45309>verifies against source (monitor-only)
OntologyAuditEvent .[#8D8D8D,thickness=2].> OntologyConsent : <color:#8D8D8D>records consent & access checks
OntologyAuditEvent .[#8D8D8D,thickness=2].> OntologyObservation : <color:#8D8D8D>records eCRF value change & SDV
OntologyAuditEvent .[#8D8D8D,thickness=2].> OntologyAiProposal : <color:#8D8D8D>records AI proposal & model/prompt
OntologyAuditEvent .[#8D8D8D,thickness=2].> OntologyHumanVerification : <color:#8D8D8D>records human decision
@enduml
`;case`ontology_standards`:return`@startuml
title "Domain Ontology — D9 Canonical Model & Standards Mappings"
left to right direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<OntologyPseudonymisedParticipant>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyStudy>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyAuditEvent>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyMappingVersion>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyConsent>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyHumanVerification>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyAiProposal>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyEcrfField>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologyEvidenceSpan>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyObservation>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OntologySourceDocument>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<OntologyTerminologySet>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<OntologyFhirCanonical>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<OntologyCdiscOdmSdtm>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<OntologyOmopCdm>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "==Pseudonymised Participant\\n<size:10>[Table: participant, pseudonym_map · FHIR: Patient (pseudonymised)]</size>\\n\\nStudy-scoped pseudonymised subject (e.g. GBM-NL-001) linked to hospital MRN only via keyed HMAC in pseudonym_map." <<OntologyPseudonymisedParticipant>> as OntologyPseudonymisedParticipant
rectangle "==Study\\n<size:10>[Table: study · FHIR: ResearchStudy · CDISC: Study]</size>\\n\\nClinical research protocol with phase, status, target enrolment, milestones, and ODM-shaped form library." <<OntologyStudy>> as OntologyStudy
rectangle "==Audit Event\\n<size:10>[Table: audit_event · FHIR: AuditEvent (export)]</size>\\n\\nAppend-only, SHA-256 hash-chained ledger record capturing actor, role, action, before/after state, source (human|ai), model, and prompt version." <<OntologyAuditEvent>> as OntologyAuditEvent
rectangle "==Mapping Version & Loss Control\\n<size:10>[D9 §5–6 · Semver T1–T7 · LOSSLESS / LOSSY-DOCUMENTED / UNMAPPED]</size>\\n\\nVersion-pinned transformation specification stamping every derived row with mappingId, mappingVersion, sourceResourceId, and reconciliation loss metrics." <<OntologyMappingVersion>> as OntologyMappingVersion
rectangle "==Consent\\n<size:10>[D9 FR-027 / FR-063 · FHIR: Consent + Policy Engine]</size>\\n\\nGranular, revocable patient consent governing permissible data sharing, research purpose, and institution-scoped access." <<OntologyConsent>> as OntologyConsent
rectangle "==Human Verification (Review Decision)\\n<size:10>[Table: review_decision · FHIR: Provenance (verified)]</size>\\n\\nMandatory human gate (Accept, Correct, Reject, Defer) by Nurse or PI that promotes an AI Proposal into a verified Observation." <<OntologyHumanVerification>> as OntologyHumanVerification
rectangle "==AI Proposal (Extraction)\\n<size:10>[Table: extraction · FHIR: Provenance (proposal)]</size>\\n\\nUntrusted candidate field value or abstention with confidence score, proposed terminology code, and provenance. Never exported without human verification." <<OntologyAiProposal>> as OntologyAiProposal
rectangle "==eCRF Field Definition\\n<size:10>[Table: ecrf_field · CDISC: ODM ItemDef · FHIR: Questionnaire.item]</size>\\n\\nVersioned case-report-form data element with label, section, value type, unit, required flag, terminology binding, and CDISC metadata." <<OntologyEcrfField>> as OntologyEcrfField
rectangle "==Evidence Span\\n<size:10>[Table: extraction.span_start/end/evidence · FHIR: DocumentReference span ext.]</size>\\n\\nExact character-offset quote [start, end] verified by API against source_document.text (HTTP 422 on mismatch)." <<OntologyEvidenceSpan>> as OntologyEvidenceSpan
rectangle "==Observation (Verified eCRF Value)\\n<size:10>[Table: ecrf_value, fhir_fact · FHIR: Observation / Condition / MedicationAdministration]</size>\\n\\nHuman-verified clinical data point (e.g. MGMT promoter methylation, IDH1 status, KPS) with code, verifier, and optional SDV sign-off." <<OntologyObservation>> as OntologyObservation
rectangle "==Source Document\\n<size:10>[Table: source_document · FHIR: DocumentReference]</size>\\n\\nImmutable clinical document (pathology report, MRI report, clinical note) anchored by SHA-256 content hash." <<OntologySourceDocument>> as OntologySourceDocument
database "==Clinical Terminologies\\n<size:10>[SNOMED CT · LOINC · ICD-10 · ICD-O-3 · NCIt · RxNorm/ATC · HGNC · HGVS]</size>\\n\\nVersion-pinned reference code systems served via FHIR terminology operations ($lookup, $validate-code, $translate, $expand)." <<OntologyTerminologySet>> as OntologyTerminologySet
database "==FHIR R4 Canonical Model (DR-01)\\n<size:10>[HL7 FHIR R4 (4.0.1) + mCODE + Nictiz zib]</size>\\n\\nCanonical operational clinical store (D9 DR-01): ResearchStudy, ResearchSubject, Observation, Condition, MedicationAdministration, DocumentReference, Provenance, Consent, QuestionnaireResponse." <<OntologyFhirCanonical>> as OntologyFhirCanonical
database "==CDISC ODM / CDASH / SDTM\\n<size:10>[CDISC ODM 1.3.2 XML · CDASH · SDTM (DM/AE/MH/LB/TU/RS)]</size>\\n\\nCanonical study/form definition (ODM) and derived regulatory tabulation datasets (SDTM) exported from verified values only (T5/T7)." <<OntologyCdiscOdmSdtm>> as OntologyCdiscOdmSdtm
database "==OMOP CDM (Derived Analytics)\\n<size:10>[OHDSI OMOP CDM + Oncology Extension (T3/T6)]</size>\\n\\nDerived observational research view (PERSON, VISIT_OCCURRENCE, CONDITION_OCCURRENCE, MEASUREMENT, DRUG_EXPOSURE); never operational input due to documented loss." <<OntologyOmopCdm>> as OntologyOmopCdm

OntologyPseudonymisedParticipant .[#8D8D8D,thickness=2].> OntologySourceDocument : <color:#8D8D8D>has clinical records
OntologyStudy .[#8D8D8D,thickness=2].> OntologyEcrfField : <color:#8D8D8D>defines form schema
OntologyConsent .[#b45309,thickness=2].> OntologyObservation : <color:#b45309>filters permitted secondary use
OntologyEcrfField .[#8D8D8D,thickness=2].> OntologyObservation : <color:#8D8D8D>structures
OntologyObservation .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>traceable to
OntologyAiProposal .[#8D8D8D,thickness=2].> OntologyEcrfField : <color:#8D8D8D>targets
OntologyAiProposal .[#8D8D8D,thickness=2].> OntologyEvidenceSpan : <color:#8D8D8D>grounded by
OntologyEvidenceSpan .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>exact offset quote in
OntologyHumanVerification .[#8D8D8D,thickness=2].> OntologyObservation : <color:#8D8D8D>promotes verified value to
OntologyHumanVerification .[#b45309,thickness=2].> OntologyAiProposal : <color:#b45309>Accept / Correct / Reject / Defer
OntologyAuditEvent .[#8D8D8D,thickness=2].> OntologyConsent : <color:#8D8D8D>records consent & access checks
OntologyAuditEvent .[#8D8D8D,thickness=2].> OntologyObservation : <color:#8D8D8D>records eCRF value change & SDV
OntologyAuditEvent .[#8D8D8D,thickness=2].> OntologyAiProposal : <color:#8D8D8D>records AI proposal & model/prompt
OntologyAuditEvent .[#8D8D8D,thickness=2].> OntologyHumanVerification : <color:#8D8D8D>records human decision
OntologyStudy .[#15803d,thickness=2].> OntologyFhirCanonical : <color:#15803d>ResearchStudy
OntologyPseudonymisedParticipant .[#15803d,thickness=2].> OntologyFhirCanonical : <color:#15803d>Patient + ResearchSubject
OntologyConsent .[#15803d,thickness=2].> OntologyFhirCanonical : <color:#15803d>Consent
OntologySourceDocument .[#15803d,thickness=2].> OntologyFhirCanonical : <color:#15803d>DocumentReference
OntologyObservation .[#15803d,thickness=2].> OntologyFhirCanonical : <color:#15803d>Observation / Condition / MedicationAdministration
OntologyAiProposal .[#15803d,thickness=2].> OntologyFhirCanonical : <color:#15803d>Provenance + DocumentReference span ext.
OntologyHumanVerification .[#15803d,thickness=2].> OntologyFhirCanonical : <color:#15803d>Provenance (verified agent)
OntologyAuditEvent .[#15803d,thickness=2].> OntologyFhirCanonical : <color:#15803d>AuditEvent (export)
OntologyEcrfField .[#15803d,thickness=2].> OntologyCdiscOdmSdtm : <color:#15803d>ODM ItemDef + CDASH variable
OntologyObservation .[#15803d,thickness=2].> OntologyCdiscOdmSdtm : <color:#15803d>ODM ClinicalData / SDTM domain (T5, verified only)
OntologyFhirCanonical .[#15803d,thickness=2].> OntologyCdiscOdmSdtm : <color:#15803d>T5 Trial tabulation (FHIR + ODM def -> SDTM)
OntologyFhirCanonical .[#15803d,thickness=2].> OntologyOmopCdm : <color:#15803d>T3/T6 Derived ETL (lossy; never operational input)
OntologyEcrfField .[#15803d,thickness=2].> OntologyTerminologySet : <color:#15803d>binds allowed value sets
OntologyObservation .[#15803d,thickness=2].> OntologyTerminologySet : <color:#15803d>coded with pinned concepts
OntologyAiProposal .[#15803d,thickness=2].> OntologyTerminologySet : <color:#15803d>proposes candidate codes
OntologyMappingVersion .[#b45309,thickness=2].> OntologyFhirCanonical : <color:#b45309>pins IG & profile versions (T1/T4)
OntologyMappingVersion .[#b45309,thickness=2].> OntologyCdiscOdmSdtm : <color:#b45309>pins ODM/SDTM mapping & manifest (T5/T7)
OntologyMappingVersion .[#b45309,thickness=2].> OntologyOmopCdm : <color:#b45309>pins OMOP ETL & loss reconciliation (T3/T6)
OntologyMappingVersion .[#8D8D8D,thickness=2].> OntologyTerminologySet : <color:#8D8D8D>pins vocabulary edition dates
@enduml
`;default:throw Error(`Unknown viewId: `+e)}};export{e as pumlSource};