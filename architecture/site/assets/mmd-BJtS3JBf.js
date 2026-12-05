var e=e=>{switch(e){case`index`:return`---
title: "C4 L1 — Yamicc System Context"
---
graph TB
  Nurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Data Manager" }
  Pi@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  Monitor@{ icon: "fa:user", shape: rounded, label: "CRA / Clinical Monitor" }
  Patient@{ icon: "fa:user", shape: rounded, label: "Study Patient" }
  Sponsor@{ icon: "fa:user", shape: rounded, label: "Sponsor / Regulatory Authority" }
  HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
  Yamicc@{ shape: rectangle, label: "Yamicc Clinical Data Platform" }
  Ollama@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
  ExternalEdc@{ shape: rectangle, label: "External EDC / Regulatory Consumer" }
  TerminologySvc@{ shape: rectangle, label: "Terminology Services" }
  Nurse -- "\`reviews AI proposals, triggers sync/runs, closes queries\`" --> Yamicc
  Pi -- "\`oversees enrolment, reviews proposals, manages queries, exports\`" --> Yamicc
  Monitor -- "\`performs SDV, opens/closes queries, verifies audit chain\`" --> Yamicc
  Patient -. "\`receives oncology care & grants trial consent\`" .-> HospitalEhr
  HospitalEhr -- "\`exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)\`" --> Yamicc
  Yamicc -. "\`[...]\`" .-> Ollama
  Sponsor -. "\`reviews trial datasets & regulatory submissions\`" .-> ExternalEdc
  Yamicc -. "\`[...]\`" .-> ExternalEdc
  Yamicc -- "\`references pinned clinical code systems\`" --> TerminologySvc
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class HospitalEhr,Ollama,ExternalEdc,TerminologySvc muted
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yamicc primary
  linkStyle 0,1,2 stroke:#3b82f6
  linkStyle 3,6 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 4,8 stroke:#15803d
  linkStyle 5 stroke:#6366f1,stroke-dasharray:8 4
  linkStyle 7 stroke:#15803d,stroke-dasharray:8 4
`;case`containers`:return`---
title: "C4 L2 — Yamicc Containers"
---
graph LR
  Nurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Data Manager" }
  Pi@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  Monitor@{ icon: "fa:user", shape: rounded, label: "CRA / Clinical Monitor" }
  HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
  subgraph Yamicc["\`Yamicc Clinical Data Platform\`"]
    Yamicc.FlutterApp@{ shape: rounded, label: "Flutter Web / Desktop App" }
    Yamicc.AiWorker@{ shape: rectangle, label: "AI Extraction Worker" }
    Yamicc.BackendApi@{ shape: rectangle, label: "FastAPI Backend API" }
    Yamicc.HapiFhir@{ shape: rectangle, label: "HAPI FHIR R4 Server" }
    Yamicc.AuditAnchor@{ shape: disk, label: "External Audit Head Anchor" }
    Yamicc.Postgres@{ shape: cylinder, label: "PostgreSQL 16" }
  end
  Ollama@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
  TerminologySvc@{ shape: rectangle, label: "Terminology Services" }
  ExternalEdc@{ shape: rectangle, label: "External EDC / Regulatory Consumer" }
  Nurse -- "\`reviews AI proposals, triggers sync/runs, closes queries\`" --> Yamicc.FlutterApp
  Pi -- "\`oversees enrolment, reviews proposals, manages queries, exports\`" --> Yamicc.FlutterApp
  Monitor -- "\`performs SDV, opens/closes queries, verifies audit chain\`" --> Yamicc.FlutterApp
  HospitalEhr -- "\`exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)\`" --> Yamicc.HapiFhir
  Yamicc.FlutterApp -. "\`[...]\`" .-> Yamicc.BackendApi
  Yamicc.BackendApi -- "\`reads/writes via psycopg (yammic_app role, TB5)\`" --> Yamicc.Postgres
  Yamicc.BackendApi -- "\`pulls FHIR R4 resources & pushes verified Bundles\`" --> Yamicc.HapiFhir
  Yamicc.BackendApi -- "\`writes periodic audit chain head hash\`" --> Yamicc.AuditAnchor
  Yamicc.AiWorker -- "\`polls queued runs & posts proposals (service JWT, TB4)\`" --> Yamicc.BackendApi
  Yamicc.HapiFhir -- "\`stores FHIR JPA entities (hapi DB, role hapi)\`" --> Yamicc.Postgres
  Yamicc.BackendApi -. "\`exports verified-only CDISC ODM & FHIR R4 Bundles\`" .-> ExternalEdc
  Yamicc.AiWorker -. "\`requests JSON-schema constrained extraction (local)\`" .-> Ollama
  Yamicc.AiWorker -- "\`references pinned clinical code systems\`" --> TerminologySvc
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class HospitalEhr,Ollama,TerminologySvc,ExternalEdc muted
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class Yamicc.FlutterApp sky
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class Yamicc.AiWorker indigo
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yamicc.BackendApi,Yamicc.HapiFhir blue
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class Yamicc.AuditAnchor gray
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class Yamicc.Postgres slate
  linkStyle 0,1,2,8 stroke:#3b82f6
  linkStyle 3,6,12 stroke:#15803d
  linkStyle 4 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 5,9 stroke:#64748b
  linkStyle 7 stroke:#b45309
  linkStyle 10 stroke:#15803d,stroke-dasharray:8 4
  linkStyle 11 stroke:#6366f1,stroke-dasharray:8 4
`;case`components_backend`:return`---
title: "C4 L3 — FastAPI Backend & AI Worker Components"
---
graph LR
  subgraph YamiccFlutterApp["\`Flutter Web / Desktop App\`"]
    YamiccFlutterApp.ApiClient@{ shape: rectangle, label: "HTTP / SSE API Client" }
  end
  subgraph YamiccAiWorker["\`AI Extraction Worker\`"]
    YamiccAiWorker.WorkerService@{ shape: rectangle, label: "Run Queue Poller & Orchestrator" }
    YamiccAiWorker.ApiBridge@{ shape: rectangle, label: "Service API Client" }
    YamiccAiWorker.OllamaProvider@{ shape: rectangle, label: "Ollama LLM Provider" }
    YamiccAiWorker.RulesProvider@{ shape: rectangle, label: "Deterministic Rules Provider" }
    YamiccAiWorker.PromptRegistry@{ shape: rectangle, label: "Versioned Prompt Registry" }
    YamiccAiWorker.SpanVerifier@{ shape: rectangle, label: "Evidence Span Locator" }
    YamiccAiWorker.TerminologyMapper@{ shape: rectangle, label: "Clinical Terminology Mapper" }
  end
  subgraph YamiccBackendApi["\`FastAPI Backend API\`"]
    YamiccBackendApi.FastapiApp@{ shape: rectangle, label: "FastAPI Application & CORS" }
    YamiccBackendApi.CoreRoutes@{ shape: rectangle, label: "Core Clinical & Review Router" }
    YamiccBackendApi.AiRoutes@{ shape: rectangle, label: "AI Control Router" }
    YamiccBackendApi.IngestRoutes@{ shape: rectangle, label: "FHIR Ingest Router" }
    YamiccBackendApi.ExportRoutes@{ shape: rectangle, label: "Export Router" }
    YamiccBackendApi.Schemas@{ shape: rectangle, label: "Pydantic Schemas & Seed" }
    YamiccBackendApi.FhirSync@{ shape: rectangle, label: "FHIR Sync & Normaliser" }
    YamiccBackendApi.SecurityAuth@{ shape: rectangle, label: "Auth & RBAC Guard" }
    YamiccBackendApi.OdmExporter@{ shape: rectangle, label: "CDISC ODM 1.3.2 Exporter" }
    YamiccBackendApi.FhirExporter@{ shape: rectangle, label: "FHIR R4 Bundle Exporter" }
    YamiccBackendApi.Pseudonymiser@{ shape: rectangle, label: "HMAC Pseudonymiser" }
    YamiccBackendApi.AuditChain@{ shape: rectangle, label: "Hash-Chained Audit Service" }
    YamiccBackendApi.DbLayer@{ shape: rectangle, label: "Database Access & Migrations" }
  end
  Ollama@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
  ExternalEdc@{ shape: rectangle, label: "External EDC / Regulatory Consumer" }
  YamiccHapiFhir@{ shape: rectangle, label: "HAPI FHIR R4 Server" }
  YamiccAuditAnchor@{ shape: disk, label: "External Audit Head Anchor" }
  subgraph YamiccPostgres["\`PostgreSQL 16\`"]
    YamiccPostgres.AuditStore@{ shape: disk, label: "Append-Only Audit Chain Table" }
    YamiccPostgres.ClinicalOperationalDb@{ shape: disk, label: "Operational Study & eCRF Tables" }
    YamiccPostgres.AiExtractionDb@{ shape: disk, label: "AI Runs & Review Tables" }
    YamiccPostgres.IngestStore@{ shape: disk, label: "FHIR Ingest & Pseudonym Tables" }
  end
  YamiccBackendApi.FastapiApp -. "\`mounts\`" .-> YamiccBackendApi.CoreRoutes
  YamiccBackendApi.FastapiApp -. "\`mounts\`" .-> YamiccBackendApi.AiRoutes
  YamiccBackendApi.FastapiApp -. "\`mounts\`" .-> YamiccBackendApi.IngestRoutes
  YamiccBackendApi.FastapiApp -. "\`mounts\`" .-> YamiccBackendApi.ExportRoutes
  YamiccBackendApi.CoreRoutes -. "\`enforces JWT & RBAC\`" .-> YamiccBackendApi.SecurityAuth
  YamiccBackendApi.AiRoutes -. "\`enforces JWT & RBAC\`" .-> YamiccBackendApi.SecurityAuth
  YamiccBackendApi.IngestRoutes -. "\`enforces JWT & RBAC\`" .-> YamiccBackendApi.SecurityAuth
  YamiccBackendApi.ExportRoutes -. "\`enforces JWT & RBAC\`" .-> YamiccBackendApi.SecurityAuth
  YamiccBackendApi.CoreRoutes -. "\`appends human/AI audit events\`" .-> YamiccBackendApi.AuditChain
  YamiccBackendApi.CoreRoutes -. "\`reads/writes clinical & review tables\`" .-> YamiccBackendApi.DbLayer
  YamiccBackendApi.CoreRoutes -. "\`validates camelCase payloads\`" .-> YamiccBackendApi.Schemas
  YamiccBackendApi.AiRoutes -. "\`queues & lists extraction runs\`" .-> YamiccBackendApi.DbLayer
  YamiccBackendApi.IngestRoutes -. "\`triggers FHIR sync\`" .-> YamiccBackendApi.FhirSync
  YamiccBackendApi.ExportRoutes -. "\`generates ODM XML\`" .-> YamiccBackendApi.OdmExporter
  YamiccBackendApi.ExportRoutes -. "\`generates FHIR Bundle\`" .-> YamiccBackendApi.FhirExporter
  YamiccBackendApi.ExportRoutes -. "\`logs export events\`" .-> YamiccBackendApi.AuditChain
  YamiccBackendApi.FhirSync -. "\`pseudonymises hospital MRN\`" .-> YamiccBackendApi.Pseudonymiser
  YamiccBackendApi.FhirSync -. "\`logs sync & ingest events\`" .-> YamiccBackendApi.AuditChain
  YamiccBackendApi.FhirSync -. "\`stores fhir_fact, source_document, sync_run\`" .-> YamiccBackendApi.DbLayer
  YamiccBackendApi.OdmExporter -. "\`queries verified ecrf_value only\`" .-> YamiccBackendApi.DbLayer
  YamiccBackendApi.FhirExporter -. "\`queries verified ecrf_value & audit\`" .-> YamiccBackendApi.DbLayer
  YamiccBackendApi.AuditChain -. "\`appends & verifies audit_event\`" .-> YamiccBackendApi.DbLayer
  YamiccBackendApi.FhirSync -- "\`GET Patient, Condition, Observation, DocumentReference\`" --> YamiccHapiFhir
  YamiccBackendApi.OdmExporter -. "\`CDISC ODM 1.3.2 XML download\`" .-> ExternalEdc
  YamiccBackendApi.FhirExporter -- "\`POST verified FHIR R4 Transaction Bundle\`" --> YamiccHapiFhir
  YamiccBackendApi.AuditChain -- "\`appends headHash anchor\`" --> YamiccAuditAnchor
  YamiccFlutterApp.ApiClient -- "\`REST & SSE over localhost:8000\`" --> YamiccBackendApi.FastapiApp
  YamiccAiWorker.ApiBridge -- "\`GET /runs, GET /documents, PATCH /runs, POST /extractions\`" --> YamiccBackendApi.CoreRoutes
  YamiccAiWorker.WorkerService -. "\`polls runs & posts proposals\`" .-> YamiccAiWorker.ApiBridge
  YamiccAiWorker.WorkerService -. "\`invokes live LLM extraction\`" .-> YamiccAiWorker.OllamaProvider
  YamiccAiWorker.WorkerService -. "\`falls back / deterministic extraction\`" .-> YamiccAiWorker.RulesProvider
  YamiccAiWorker.OllamaProvider -. "\`loads pinned prompt & SHA-256 tag\`" .-> YamiccAiWorker.PromptRegistry
  YamiccAiWorker.OllamaProvider -. "\`verifies quote offsets in source text\`" .-> YamiccAiWorker.SpanVerifier
  YamiccAiWorker.OllamaProvider -. "\`assigns proposed clinical codes\`" .-> YamiccAiWorker.TerminologyMapper
  YamiccAiWorker.RulesProvider -. "\`verifies quote offsets in source text\`" .-> YamiccAiWorker.SpanVerifier
  YamiccAiWorker.RulesProvider -. "\`assigns proposed clinical codes\`" .-> YamiccAiWorker.TerminologyMapper
  YamiccBackendApi.AuditChain -- "\`advisory-locked INSERT & chain verify\`" --> YamiccPostgres.AuditStore
  YamiccBackendApi.DbLayer -- "\`SQL CRUD\`" --> YamiccPostgres.ClinicalOperationalDb
  YamiccBackendApi.DbLayer -- "\`SQL CRUD\`" --> YamiccPostgres.AiExtractionDb
  YamiccBackendApi.DbLayer -- "\`SQL CRUD\`" --> YamiccPostgres.IngestStore
  YamiccAiWorker.OllamaProvider -. "\`POST /api/chat (qwen2.5:7b-instruct)\`" .-> Ollama
  YamiccHapiFhir -- "\`stores FHIR JPA entities (hapi DB, role hapi)\`" --> YamiccPostgres
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterApp.ApiClient,YamiccAiWorker.WorkerService,YamiccAiWorker.ApiBridge,YamiccAiWorker.OllamaProvider,YamiccAiWorker.RulesProvider,YamiccAiWorker.PromptRegistry,YamiccAiWorker.SpanVerifier,YamiccAiWorker.TerminologyMapper,YamiccBackendApi.FastapiApp,YamiccBackendApi.CoreRoutes,YamiccBackendApi.AiRoutes,YamiccBackendApi.IngestRoutes,YamiccBackendApi.ExportRoutes,YamiccBackendApi.Schemas,YamiccBackendApi.FhirSync,YamiccBackendApi.SecurityAuth,YamiccBackendApi.OdmExporter,YamiccBackendApi.FhirExporter,YamiccBackendApi.Pseudonymiser,YamiccBackendApi.AuditChain,YamiccBackendApi.DbLayer secondary
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Ollama,ExternalEdc muted
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YamiccHapiFhir blue
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class YamiccAuditAnchor,YamiccPostgres.AuditStore,YamiccPostgres.ClinicalOperationalDb,YamiccPostgres.AiExtractionDb,YamiccPostgres.IngestStore gray
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,28,29,30,31,32,33,34,35 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 22,24 stroke:#15803d
  linkStyle 23 stroke:#15803d,stroke-dasharray:8 4
  linkStyle 25,36 stroke:#b45309
  linkStyle 26,27 stroke:#3b82f6
  linkStyle 37,38,39,41 stroke:#64748b
  linkStyle 40 stroke:#6366f1,stroke-dasharray:8 4
`;case`components_app`:return`---
title: "C4 L3 — Flutter App Components"
---
graph LR
  Nurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Data Manager" }
  Pi@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  Monitor@{ icon: "fa:user", shape: rounded, label: "CRA / Clinical Monitor" }
  subgraph YamiccFlutterApp["\`Flutter Web / Desktop App\`"]
    YamiccFlutterApp.AppEntry@{ shape: rectangle, label: "App Entry & Router" }
    YamiccFlutterApp.AppShell@{ shape: rectangle, label: "Navigation Shell" }
    YamiccFlutterApp.LoginScreen@{ shape: rounded, label: "Login Screen" }
    YamiccFlutterApp.DashboardScreen@{ shape: rounded, label: "Study Dashboard Screen" }
    YamiccFlutterApp.ParticipantScreen@{ shape: rounded, label: "Participant & eCRF Screen" }
    YamiccFlutterApp.ReviewScreen@{ shape: rounded, label: "AI Review Workbench (UI-005)" }
    YamiccFlutterApp.AuditScreen@{ shape: rounded, label: "Audit Trail Screen" }
    YamiccFlutterApp.IntegrationsScreen@{ shape: rounded, label: "Integrations & FHIR Sync Screen" }
    YamiccFlutterApp.AiQualityScreen@{ shape: rounded, label: "AI Quality & Eval Screen" }
    YamiccFlutterApp.ExportScreen@{ shape: rounded, label: "Export Screen" }
    YamiccFlutterApp.UiKit@{ shape: rectangle, label: "Shared UI Kit & Theme" }
    YamiccFlutterApp.ReviewStore@{ shape: disk, label: "Review State Store" }
    YamiccFlutterApp.ApiClient@{ shape: rectangle, label: "HTTP / SSE API Client" }
    YamiccFlutterApp.SessionStore@{ shape: disk, label: "Session & Auth Store" }
  end
  YamiccBackendApi@{ shape: rectangle, label: "FastAPI Backend API" }
  YamiccFlutterApp.AppEntry -. "\`mounts authenticated workspace\`" .-> YamiccFlutterApp.AppShell
  YamiccFlutterApp.AppEntry -. "\`routes unauthenticated users\`" .-> YamiccFlutterApp.LoginScreen
  YamiccFlutterApp.AppShell -. "\`navigates (/)\`" .-> YamiccFlutterApp.DashboardScreen
  YamiccFlutterApp.AppShell -. "\`navigates (/participants)\`" .-> YamiccFlutterApp.ParticipantScreen
  YamiccFlutterApp.AppShell -. "\`navigates (/review)\`" .-> YamiccFlutterApp.ReviewScreen
  YamiccFlutterApp.AppShell -. "\`navigates (/audit)\`" .-> YamiccFlutterApp.AuditScreen
  YamiccFlutterApp.AppShell -. "\`navigates (/integrations)\`" .-> YamiccFlutterApp.IntegrationsScreen
  YamiccFlutterApp.AppShell -. "\`navigates (/ai-quality)\`" .-> YamiccFlutterApp.AiQualityScreen
  YamiccFlutterApp.AppShell -. "\`navigates (/export)\`" .-> YamiccFlutterApp.ExportScreen
  YamiccFlutterApp.AppShell -. "\`uses tokens & widgets\`" .-> YamiccFlutterApp.UiKit
  YamiccFlutterApp.LoginScreen -. "\`stores JWT & role\`" .-> YamiccFlutterApp.SessionStore
  YamiccFlutterApp.LoginScreen -. "\`POST /auth/login\`" .-> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.DashboardScreen -. "\`GET /studies/{id}/dashboard\`" .-> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ParticipantScreen -. "\`GET/POST participants, eCRF, SDV, queries\`" .-> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ReviewScreen -. "\`reads/mutates review state\`" .-> YamiccFlutterApp.ReviewStore
  YamiccFlutterApp.AuditScreen -. "\`GET /audit, /audit/verify\`" .-> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.IntegrationsScreen -. "\`GET/POST /integrations/fhir/*\`" .-> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.AiQualityScreen -. "\`GET /ai/providers, prompts, runs, eval\`" .-> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ExportScreen -. "\`GET/POST /export/odm, /export/fhir\`" .-> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ReviewStore -. "\`fetches proposals & posts decisions\`" .-> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ApiClient -. "\`reads Bearer JWT\`" .-> YamiccFlutterApp.SessionStore
  YamiccFlutterApp.ApiClient -- "\`REST & SSE over localhost:8000\`" --> YamiccBackendApi
  Nurse -- "\`reviews AI proposals, triggers sync/runs, closes queries\`" --> YamiccFlutterApp
  Pi -- "\`oversees enrolment, reviews proposals, manages queries, exports\`" --> YamiccFlutterApp
  Monitor -- "\`performs SDV, opens/closes queries, verifies audit chain\`" --> YamiccFlutterApp
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterApp.AppEntry,YamiccFlutterApp.AppShell,YamiccFlutterApp.UiKit,YamiccFlutterApp.ApiClient secondary
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterApp.LoginScreen,YamiccFlutterApp.DashboardScreen,YamiccFlutterApp.ParticipantScreen,YamiccFlutterApp.ReviewScreen,YamiccFlutterApp.AuditScreen,YamiccFlutterApp.IntegrationsScreen,YamiccFlutterApp.AiQualityScreen,YamiccFlutterApp.ExportScreen sky
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class YamiccFlutterApp.ReviewStore,YamiccFlutterApp.SessionStore indigo
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YamiccBackendApi blue
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 21,22,23,24 stroke:#3b82f6
`;case`deploy_demo`:return`---
title: "Deployment — Local Demo Runtime & Trust Boundaries"
---
graph TB
  subgraph DemoLocalHostProcesses["\`Host Runtime Processes (Makefile)\`"]
    subgraph DemoLocalHostProcesses.WorkerProc["\`Untrusted AI Worker · TB4 (role: service, no DB creds)\`"]
      DemoLocalHostProcesses.WorkerProc.AiWorker@{ shape: rectangle, label: "AI Extraction Worker" }
    end
    subgraph DemoLocalHostProcesses.OllamaProc["\`Local Ollama :11434 (qwen2.5:7b-instruct)\`"]
      DemoLocalHostProcesses.OllamaProc.Ollama@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
    end
    subgraph DemoLocalHostProcesses.ApiProc["\`Uvicorn :8000 · TB1 / TB4 / TB5\`"]
      DemoLocalHostProcesses.ApiProc.BackendApi@{ shape: rectangle, label: "FastAPI Backend API" }
    end
    subgraph DemoLocalHostProcesses.AnchorFile["\`Host Filesystem (ops/audit-anchor.log)\`"]
      DemoLocalHostProcesses.AnchorFile.AuditAnchor@{ shape: disk, label: "External Audit Head Anchor" }
    end
  end
  subgraph DemoLocalUserBrowser["\`Browser / Desktop Client · TB1 (JWT HS256)\`"]
    DemoLocalUserBrowser.FlutterApp@{ shape: rounded, label: "Flutter Web / Desktop App" }
  end
  subgraph DemoLocalDockerNet["\`Docker Compose Network (yammic-demo)\`"]
    subgraph DemoLocalDockerNet.HapiContainer["\`yammic-hapi · HAPI FHIR R4 (:8090)\`"]
      DemoLocalDockerNet.HapiContainer.HapiFhir@{ shape: rectangle, label: "HAPI FHIR R4 Server" }
    end
    subgraph DemoLocalDockerNet.PgContainer["\`yammic-postgres · postgres:16 (:5433) · TB5\`"]
      DemoLocalDockerNet.PgContainer.Postgres@{ shape: cylinder, label: "PostgreSQL 16" }
    end
  end
  DemoLocalHostProcesses.ApiProc.BackendApi -- "\`[...]\`" --> DemoLocalHostProcesses.AnchorFile.AuditAnchor
  DemoLocalHostProcesses.WorkerProc.AiWorker -- "\`[...]\`" --> DemoLocalHostProcesses.ApiProc.BackendApi
  DemoLocalHostProcesses.WorkerProc.AiWorker -. "\`[...]\`" .-> DemoLocalHostProcesses.OllamaProc.Ollama
  DemoLocalDockerNet.HapiContainer.HapiFhir -- "\`stores FHIR JPA entities (hapi DB, role hapi)\`" --> DemoLocalDockerNet.PgContainer.Postgres
  DemoLocalUserBrowser.FlutterApp -. "\`[...]\`" .-> DemoLocalHostProcesses.ApiProc.BackendApi
  DemoLocalHostProcesses.ApiProc.BackendApi -- "\`[...]\`" --> DemoLocalDockerNet.PgContainer.Postgres
  DemoLocalHostProcesses.ApiProc.BackendApi -- "\`[...]\`" --> DemoLocalDockerNet.HapiContainer.HapiFhir
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class DemoLocalHostProcesses.WorkerProc.AiWorker indigo
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class DemoLocalUserBrowser.FlutterApp sky
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class DemoLocalHostProcesses.OllamaProc.Ollama muted
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class DemoLocalHostProcesses.ApiProc.BackendApi,DemoLocalDockerNet.HapiContainer.HapiFhir blue
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class DemoLocalHostProcesses.AnchorFile.AuditAnchor gray
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class DemoLocalDockerNet.PgContainer.Postgres slate
  linkStyle 0 stroke:#b45309
  linkStyle 1 stroke:#3b82f6
  linkStyle 2 stroke:#6366f1,stroke-dasharray:8 4
  linkStyle 3 stroke:#64748b
  linkStyle 4 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 5 stroke:#8D8D8D
  linkStyle 6 stroke:#15803d
`;case`deploy_hybrid_target`:return`---
title: "Deployment — D8 Reference Hybrid Architecture (Option B)"
---
graph LR
  subgraph HospitalZone["\`Zone Z1 — Hospital Data Node (On-Prem · Identifiable PII Never Leaves)\`"]
    subgraph HospitalZone.NodeStack["\`Hospital Node Bundle (Docker Compose / Helm)\`"]
      subgraph HospitalZone.NodeStack.NodeAi["\`Local Text-Level AI Extractor · TB4\`"]
        HospitalZone.NodeStack.NodeAi.AiWorker@{ shape: rectangle, label: "AI Extraction Worker" }
      end
      subgraph HospitalZone.NodeStack.NodeLlm["\`Hospital-Local Open-Weight LLM\`"]
        HospitalZone.NodeStack.NodeLlm.Ollama@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
      end
      subgraph HospitalZone.NodeStack.NodeFhir["\`Local Identifiable FHIR Store + Connectors (T1)\`"]
        HospitalZone.NodeStack.NodeFhir.HapiFhir@{ shape: rectangle, label: "HAPI FHIR R4 Server" }
      end
    end
    subgraph HospitalZone.HospitalEhrHost["\`Hospital Clinical Network · TB3 (Read-Only)\`"]
      HospitalZone.HospitalEhrHost.HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
    end
  end
  subgraph EuCentralZone["\`Zones Z2 & Z3 — Central Coordination Layer (EU Sovereign Cloud · Pseudonymised Only)\`"]
    subgraph EuCentralZone.CentralPortalHost["\`Web Portal Tier · TB1 (OIDC + MFA)\`"]
      EuCentralZone.CentralPortalHost.FlutterApp@{ shape: rounded, label: "Flutter Web / Desktop App" }
    end
    subgraph EuCentralZone.CentralCore["\`Central Application & Policy Tier · TB2 (Outbound-Only mTLS from Node)\`"]
      subgraph EuCentralZone.CentralCore.CentralApi["\`Application API + RBAC / Purpose Policy Engine\`"]
        EuCentralZone.CentralCore.CentralApi.BackendApi@{ shape: rectangle, label: "FastAPI Backend API" }
      end
      subgraph EuCentralZone.CentralCore.CentralDb["\`Operational, Pseudonymised & Audit PostgreSQL · TB5\`"]
        EuCentralZone.CentralCore.CentralDb.Postgres@{ shape: cylinder, label: "PostgreSQL 16" }
      end
      subgraph EuCentralZone.CentralCore.CentralAnchor["\`Off-System Audit Head Anchor\`"]
        EuCentralZone.CentralCore.CentralAnchor.AuditAnchor@{ shape: disk, label: "External Audit Head Anchor" }
      end
    end
  end
  subgraph ExternalZone["\`External Consumers · TB6 (Service Boundary Only)\`"]
    subgraph ExternalZone.VocabHost["\`Pinned Clinical Terminology Service\`"]
      ExternalZone.VocabHost.TerminologySvc@{ shape: rectangle, label: "Terminology Services" }
    end
    subgraph ExternalZone.SponsorHost["\`Sponsor EDC / Regulatory Portal\`"]
      ExternalZone.SponsorHost.ExternalEdc@{ shape: rectangle, label: "External EDC / Regulatory Consumer" }
    end
  end
  HospitalZone.NodeStack.NodeAi.AiWorker -. "\`[...]\`" .-> HospitalZone.NodeStack.NodeLlm.Ollama
  HospitalZone.HospitalEhrHost.HospitalEhr -- "\`exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)\`" --> HospitalZone.NodeStack.NodeFhir.HapiFhir
  HospitalZone.NodeStack.NodeAi.AiWorker -- "\`[...]\`" --> EuCentralZone.CentralCore.CentralApi.BackendApi
  HospitalZone.NodeStack.NodeFhir.HapiFhir -- "\`stores FHIR JPA entities (hapi DB, role hapi)\`" --> EuCentralZone.CentralCore.CentralDb.Postgres
  EuCentralZone.CentralCore.CentralApi.BackendApi -- "\`[...]\`" --> EuCentralZone.CentralCore.CentralDb.Postgres
  EuCentralZone.CentralCore.CentralApi.BackendApi -- "\`[...]\`" --> EuCentralZone.CentralCore.CentralAnchor.AuditAnchor
  EuCentralZone.CentralPortalHost.FlutterApp -. "\`[...]\`" .-> EuCentralZone.CentralCore.CentralApi.BackendApi
  EuCentralZone.CentralCore.CentralApi.BackendApi -- "\`[...]\`" --> HospitalZone.NodeStack.NodeFhir.HapiFhir
  EuCentralZone.CentralCore.CentralApi.BackendApi -. "\`[...]\`" .-> ExternalZone.SponsorHost.ExternalEdc
  HospitalZone.NodeStack.NodeAi.AiWorker -- "\`references pinned clinical code systems\`" --> ExternalZone.VocabHost.TerminologySvc
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class HospitalZone.NodeStack.NodeAi.AiWorker indigo
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class HospitalZone.HospitalEhrHost.HospitalEhr,HospitalZone.NodeStack.NodeLlm.Ollama,ExternalZone.SponsorHost.ExternalEdc,ExternalZone.VocabHost.TerminologySvc muted
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class EuCentralZone.CentralPortalHost.FlutterApp sky
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class HospitalZone.NodeStack.NodeFhir.HapiFhir,EuCentralZone.CentralCore.CentralApi.BackendApi blue
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class EuCentralZone.CentralCore.CentralDb.Postgres slate
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class EuCentralZone.CentralCore.CentralAnchor.AuditAnchor gray
  linkStyle 0 stroke:#6366f1,stroke-dasharray:8 4
  linkStyle 1,7,9 stroke:#15803d
  linkStyle 2 stroke:#3b82f6
  linkStyle 3 stroke:#64748b
  linkStyle 4 stroke:#8D8D8D
  linkStyle 5 stroke:#b45309
  linkStyle 6 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 8 stroke:#15803d,stroke-dasharray:8 4
`;case`journey_ingest`:return`---
title: "Journey 1 — FHIR Ingest & Pseudonymisation"
---
graph LR
  Nurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Data Manager" }
  YamiccFlutterAppIntegrationsScreen@{ shape: rounded, label: "Integrations & FHIR Sync Screen" }
  YamiccFlutterAppApiClient@{ shape: rectangle, label: "HTTP / SSE API Client" }
  YamiccBackendApiIngestRoutes@{ shape: rectangle, label: "FHIR Ingest Router" }
  YamiccBackendApiSecurityAuth@{ shape: rectangle, label: "Auth & RBAC Guard" }
  YamiccBackendApiFhirSync@{ shape: rectangle, label: "FHIR Sync & Normaliser" }
  YamiccHapiFhir@{ shape: rectangle, label: "HAPI FHIR R4 Server" }
  YamiccBackendApiPseudonymiser@{ shape: rectangle, label: "HMAC Pseudonymiser" }
  YamiccPostgresIngestStore@{ shape: disk, label: "FHIR Ingest & Pseudonym Tables" }
  YamiccPostgresClinicalOperationalDb@{ shape: disk, label: "Operational Study & eCRF Tables" }
  YamiccBackendApiAuditChain@{ shape: rectangle, label: "Hash-Chained Audit Service" }
  YamiccPostgresAiExtractionDb@{ shape: disk, label: "AI Runs & Review Tables" }
  Nurse -. "\`1. Clicks Sync now\`" .-> YamiccFlutterAppIntegrationsScreen
  YamiccFlutterAppIntegrationsScreen -. "\`2. Triggers FHIR sync\`" .-> YamiccFlutterAppApiClient
  YamiccFlutterAppApiClient -. "\`3. POST /integrations/fhir/sync (Bearer JWT)\`" .-> YamiccBackendApiIngestRoutes
  YamiccBackendApiIngestRoutes -. "\`4. Verifies JWT & role (nurse/pi)\`" .-> YamiccBackendApiSecurityAuth
  YamiccBackendApiIngestRoutes -. "\`5. Starts sync run\`" .-> YamiccBackendApiFhirSync
  YamiccBackendApiFhirSync -- "\`6. GET Patient, Condition, Observation, DocumentReference\`" --> YamiccHapiFhir
  YamiccBackendApiFhirSync -. "\`7. Hashes MRN with PSEUDONYM_KEY (strips PII)\`" .-> YamiccBackendApiPseudonymiser
  YamiccBackendApiFhirSync -. "\`8. Writes pseudonym_map, fhir_fact, fhir_sync_run\`" .-> YamiccPostgresIngestStore
  YamiccBackendApiFhirSync -. "\`9. Upserts pseudonymised participant & source_document\`" .-> YamiccPostgresClinicalOperationalDb
  YamiccBackendApiFhirSync -. "\`10. Appends fhir.sync audit event\`" .-> YamiccBackendApiAuditChain
  YamiccBackendApiFhirSync -. "\`11. Queues extraction_run for new documents\`" .-> YamiccPostgresAiExtractionDb
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppIntegrationsScreen sky
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppApiClient,YamiccBackendApiIngestRoutes,YamiccBackendApiSecurityAuth,YamiccBackendApiFhirSync,YamiccBackendApiPseudonymiser,YamiccBackendApiAuditChain secondary
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YamiccHapiFhir blue
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class YamiccPostgresIngestStore,YamiccPostgresClinicalOperationalDb,YamiccPostgresAiExtractionDb gray
  linkStyle 0,1,2,3,4,6,7,8,9,10 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 5 stroke:#15803d
`;case`journey_screening_enrolment`:return`---
title: "Journey 2 — Screening & Enrolment"
---
graph LR
  Patient@{ icon: "fa:user", shape: rounded, label: "Study Patient" }
  HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
  YamiccBackendApiFhirSync@{ shape: rectangle, label: "FHIR Sync & Normaliser" }
  YamiccHapiFhir@{ shape: rectangle, label: "HAPI FHIR R4 Server" }
  YamiccBackendApiPseudonymiser@{ shape: rectangle, label: "HMAC Pseudonymiser" }
  YamiccPostgresClinicalOperationalDb@{ shape: disk, label: "Operational Study & eCRF Tables" }
  Pi@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  YamiccFlutterAppDashboardScreen@{ shape: rounded, label: "Study Dashboard Screen" }
  YamiccBackendApiCoreRoutes@{ shape: rectangle, label: "Core Clinical & Review Router" }
  YamiccFlutterAppParticipantScreen@{ shape: rounded, label: "Participant & eCRF Screen" }
  Patient -. "\`1. Diagnosed & screened for oncology trial\`" .-> HospitalEhr
  HospitalEhr -- "\`2. Publishes ResearchSubject / Patient / Condition\`" --> YamiccHapiFhir
  YamiccBackendApiFhirSync -- "\`3. Syncs newly arrived patient bundle\`" --> YamiccHapiFhir
  YamiccBackendApiFhirSync -. "\`4. Assigns study pseudonym (e.g. GBM-NL-005)\`" .-> YamiccBackendApiPseudonymiser
  YamiccBackendApiFhirSync -. "\`5. Creates participant, site link, visits & eCRF template\`" .-> YamiccPostgresClinicalOperationalDb
  Pi -. "\`6. Reviews enrolment vs target KPIs\`" .-> YamiccFlutterAppDashboardScreen
  YamiccFlutterAppDashboardScreen -. "\`7. GET /studies/{id}/dashboard\`" .-> YamiccBackendApiCoreRoutes
  YamiccBackendApiCoreRoutes -. "\`8. Aggregates enrolled count & completeness\`" .-> YamiccPostgresClinicalOperationalDb
  Pi -. "\`9. Opens participant profile & visit schedule\`" .-> YamiccFlutterAppParticipantScreen
  YamiccFlutterAppParticipantScreen -. "\`10. GET /participants/{pid} & /ecrf\`" .-> YamiccBackendApiCoreRoutes
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class HospitalEhr muted
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccBackendApiFhirSync,YamiccBackendApiPseudonymiser,YamiccBackendApiCoreRoutes secondary
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YamiccHapiFhir blue
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class YamiccPostgresClinicalOperationalDb gray
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppDashboardScreen,YamiccFlutterAppParticipantScreen sky
  linkStyle 0,3,4,5,6,7,8,9 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 1,2 stroke:#15803d
`;case`journey_consent`:return`---
title: "Journey 3 — Consent & Purpose-Scoped Access"
---
graph LR
  Patient@{ icon: "fa:user", shape: rounded, label: "Study Patient" }
  HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
  YamiccBackendApiFhirSync@{ shape: rectangle, label: "FHIR Sync & Normaliser" }
  YamiccHapiFhir@{ shape: rectangle, label: "HAPI FHIR R4 Server" }
  YamiccPostgresIngestStore@{ shape: disk, label: "FHIR Ingest & Pseudonym Tables" }
  Nurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Data Manager" }
  YamiccFlutterAppParticipantScreen@{ shape: rounded, label: "Participant & eCRF Screen" }
  YamiccBackendApiCoreRoutes@{ shape: rectangle, label: "Core Clinical & Review Router" }
  YamiccBackendApiSecurityAuth@{ shape: rectangle, label: "Auth & RBAC Guard" }
  YamiccBackendApiAuditChain@{ shape: rectangle, label: "Hash-Chained Audit Service" }
  YamiccPostgresAuditStore@{ shape: disk, label: "Append-Only Audit Chain Table" }
  Patient -. "\`1. Grants granular, revocable trial consent\`" .-> HospitalEhr
  HospitalEhr -- "\`2. Records FHIR Consent resource\`" --> YamiccHapiFhir
  YamiccBackendApiFhirSync -- "\`3. Evaluates consent scope before ingest/sharing\`" --> YamiccHapiFhir
  YamiccBackendApiFhirSync -. "\`4. Stores only consented pseudonymised facts\`" .-> YamiccPostgresIngestStore
  Nurse -. "\`5. Requests participant clinical records\`" .-> YamiccFlutterAppParticipantScreen
  YamiccFlutterAppParticipantScreen -. "\`6. GET /participants/{pid}/documents (Bearer JWT)\`" .-> YamiccBackendApiCoreRoutes
  YamiccBackendApiCoreRoutes -. "\`7. Enforces server-side RBAC & purpose/site policy (TB1)\`" .-> YamiccBackendApiSecurityAuth
  YamiccBackendApiCoreRoutes -. "\`8. Records access/consent audit event\`" .-> YamiccBackendApiAuditChain
  YamiccBackendApiAuditChain -- "\`9. Appends immutable audit_event\`" --> YamiccPostgresAuditStore
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class HospitalEhr muted
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccBackendApiFhirSync,YamiccBackendApiCoreRoutes,YamiccBackendApiSecurityAuth,YamiccBackendApiAuditChain secondary
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YamiccHapiFhir blue
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class YamiccPostgresIngestStore,YamiccPostgresAuditStore gray
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppParticipantScreen sky
  linkStyle 0,3,4,5,6,7 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 1,2 stroke:#15803d
  linkStyle 8 stroke:#b45309
`;case`journey_ai_verify`:return`---
title: "Journey 4 — AI Proposal to Human Verification & SDV"
---
graph LR
  YamiccAiWorkerWorkerService@{ shape: rectangle, label: "Run Queue Poller & Orchestrator" }
  YamiccAiWorkerApiBridge@{ shape: rectangle, label: "Service API Client" }
  YamiccBackendApiCoreRoutes@{ shape: rectangle, label: "Core Clinical & Review Router" }
  YamiccAiWorkerOllamaProvider@{ shape: rectangle, label: "Ollama LLM Provider" }
  Ollama@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
  YamiccAiWorkerSpanVerifier@{ shape: rectangle, label: "Evidence Span Locator" }
  YamiccPostgresAiExtractionDb@{ shape: disk, label: "AI Runs & Review Tables" }
  YamiccFlutterAppReviewStore@{ shape: disk, label: "Review State Store" }
  Nurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Data Manager" }
  YamiccFlutterAppReviewScreen@{ shape: rounded, label: "AI Review Workbench (UI-005)" }
  YamiccPostgresClinicalOperationalDb@{ shape: disk, label: "Operational Study & eCRF Tables" }
  YamiccBackendApiAuditChain@{ shape: rectangle, label: "Hash-Chained Audit Service" }
  Monitor@{ icon: "fa:user", shape: rounded, label: "CRA / Clinical Monitor" }
  YamiccFlutterAppParticipantScreen@{ shape: rounded, label: "Participant & eCRF Screen" }
  YamiccAiWorkerWorkerService -. "\`1. Polls GET /runs?status=queued (service JWT, TB4)\`" .-> YamiccBackendApiCoreRoutes
  YamiccAiWorkerWorkerService -. "\`2. Fetches source text & eCRF schema\`" .-> YamiccBackendApiCoreRoutes
  YamiccAiWorkerOllamaProvider -. "\`3. Extracts structured fields (qwen2.5:7b-instruct, temp 0)\`" .-> Ollama
  YamiccAiWorkerOllamaProvider -. "\`4. Locates exact [start, end] evidence quote\`" .-> YamiccAiWorkerSpanVerifier
  YamiccAiWorkerApiBridge -- "\`5. POST /runs/{id}/extractions (proposals + abstentions)\`" --> YamiccBackendApiCoreRoutes
  YamiccBackendApiCoreRoutes -. "\`6. Validates span == stored text (422 if mismatch), saves proposals\`" .-> YamiccPostgresAiExtractionDb
  YamiccBackendApiCoreRoutes -. "\`7. Streams progress via SSE /runs/{id}/events\`" .-> YamiccFlutterAppReviewStore
  Nurse -. "\`8. Inspects highlighted span & chooses Accept/Correct/Reject/Defer\`" .-> YamiccFlutterAppReviewScreen
  YamiccFlutterAppReviewScreen -. "\`9. POST /extractions/{eid}/decision\`" .-> YamiccBackendApiCoreRoutes
  YamiccBackendApiCoreRoutes -. "\`10. Writes verified ecrf_value (human gate; rejects Accept on abstain)\`" .-> YamiccPostgresClinicalOperationalDb
  YamiccBackendApiCoreRoutes -. "\`11. Appends extraction.decision + ecrf.value_set in one TX\`" .-> YamiccBackendApiAuditChain
  Monitor -. "\`12. Performs Source Data Verification (SDV)\`" .-> YamiccFlutterAppParticipantScreen
  YamiccFlutterAppParticipantScreen -. "\`13. POST /participants/{pid}/ecrf/{field}/sdv (monitor-only)\`" .-> YamiccBackendApiCoreRoutes
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccAiWorkerWorkerService,YamiccAiWorkerApiBridge,YamiccBackendApiCoreRoutes,YamiccAiWorkerOllamaProvider,YamiccAiWorkerSpanVerifier,YamiccBackendApiAuditChain secondary
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class Ollama muted
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class YamiccPostgresAiExtractionDb,YamiccPostgresClinicalOperationalDb gray
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class YamiccFlutterAppReviewStore indigo
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppReviewScreen,YamiccFlutterAppParticipantScreen sky
  linkStyle 0,1,3,5,6,7,8,9,10,11,12 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 2 stroke:#6366f1,stroke-dasharray:8 4
  linkStyle 4 stroke:#3b82f6
`;case`journey_export`:return`---
title: "Journey 5 — Verified-Only Export (CDISC ODM & FHIR R4)"
---
graph LR
  Pi@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  YamiccFlutterAppExportScreen@{ shape: rounded, label: "Export Screen" }
  YamiccBackendApiExportRoutes@{ shape: rectangle, label: "Export Router" }
  YamiccBackendApiSecurityAuth@{ shape: rectangle, label: "Auth & RBAC Guard" }
  YamiccBackendApiOdmExporter@{ shape: rectangle, label: "CDISC ODM 1.3.2 Exporter" }
  YamiccBackendApiFhirExporter@{ shape: rectangle, label: "FHIR R4 Bundle Exporter" }
  YamiccPostgresClinicalOperationalDb@{ shape: disk, label: "Operational Study & eCRF Tables" }
  YamiccHapiFhir@{ shape: rectangle, label: "HAPI FHIR R4 Server" }
  YamiccBackendApiAuditChain@{ shape: rectangle, label: "Hash-Chained Audit Service" }
  ExternalEdc@{ shape: rectangle, label: "External EDC / Regulatory Consumer" }
  Pi -. "\`1. Requests CDISC ODM XML or FHIR R4 Bundle\`" .-> YamiccFlutterAppExportScreen
  YamiccFlutterAppExportScreen -. "\`2. GET /studies/{id}/export/odm or /participants/{pid}/export/fhir\`" .-> YamiccBackendApiExportRoutes
  YamiccBackendApiExportRoutes -. "\`3. Verifies JWT & permissions\`" .-> YamiccBackendApiSecurityAuth
  YamiccBackendApiExportRoutes -. "\`4a. Serializes verified eCRF values to ODM 1.3.2 XML\`" .-> YamiccBackendApiOdmExporter
  YamiccBackendApiExportRoutes -. "\`4b. Builds FHIR R4 QuestionnaireResponse + Observation + Provenance\`" .-> YamiccBackendApiFhirExporter
  YamiccBackendApiOdmExporter -. "\`5. Queries verified ecrf_value only (excludes AI proposals)\`" .-> YamiccPostgresClinicalOperationalDb
  YamiccBackendApiFhirExporter -- "\`6. Optional POST /export/fhir/push to FHIR server\`" --> YamiccHapiFhir
  YamiccBackendApiExportRoutes -. "\`7. Appends export audit event\`" .-> YamiccBackendApiAuditChain
  YamiccBackendApiOdmExporter -. "\`8. Delivers verified dataset to Sponsor EDC\`" .-> ExternalEdc
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppExportScreen sky
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccBackendApiExportRoutes,YamiccBackendApiSecurityAuth,YamiccBackendApiOdmExporter,YamiccBackendApiFhirExporter,YamiccBackendApiAuditChain secondary
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class YamiccPostgresClinicalOperationalDb gray
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class YamiccHapiFhir blue
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class ExternalEdc muted
  linkStyle 0,1,2,3,4,5,7 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 6 stroke:#15803d
  linkStyle 8 stroke:#15803d,stroke-dasharray:8 4
`;case`journey_audit`:return`---
title: "Journey 6 — Tamper-Evident Audit Chain & Verification"
---
graph LR
  YamiccBackendApiCoreRoutes@{ shape: rectangle, label: "Core Clinical & Review Router" }
  YamiccBackendApiAuditChain@{ shape: rectangle, label: "Hash-Chained Audit Service" }
  YamiccPostgresAuditStore@{ shape: disk, label: "Append-Only Audit Chain Table" }
  YamiccAuditAnchor@{ shape: disk, label: "External Audit Head Anchor" }
  Monitor@{ icon: "fa:user", shape: rounded, label: "CRA / Clinical Monitor" }
  YamiccFlutterAppAuditScreen@{ shape: rounded, label: "Audit Trail Screen" }
  YamiccBackendApiCoreRoutes -. "\`1. Emits domain event (actor, role, before, after, model, prompt)\`" .-> YamiccBackendApiAuditChain
  YamiccBackendApiAuditChain -- "\`2. Acquires pg_advisory_xact_lock & computes SHA-256(prev_hash + json)\`" --> YamiccPostgresAuditStore
  YamiccBackendApiAuditChain -- "\`3. Records latest headHash off-DB (tail-truncation defence)\`" --> YamiccAuditAnchor
  Monitor -. "\`4. Opens Audit Trail & clicks Verify chain\`" .-> YamiccFlutterAppAuditScreen
  YamiccFlutterAppAuditScreen -. "\`5. GET /audit & GET /audit/verify\`" .-> YamiccBackendApiCoreRoutes
  YamiccBackendApiCoreRoutes -. "\`6. Walks full chain from genesis (64 zeros) to headHash\`" .-> YamiccBackendApiAuditChain
  YamiccBackendApiAuditChain -- "\`7. Recomputes every SHA-256 link\`" --> YamiccPostgresAuditStore
  YamiccBackendApiAuditChain -. "\`8. Returns {ok, count, brokenSeq, headHash}\`" .-> YamiccFlutterAppAuditScreen
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccBackendApiCoreRoutes,YamiccBackendApiAuditChain secondary
  classDef gray fill:#737373,stroke:#525252,color:#fafafa
  class YamiccPostgresAuditStore,YamiccAuditAnchor gray
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppAuditScreen sky
  linkStyle 0,3,4,5,7 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 1,2,6 stroke:#b45309
`;case`ontology_overview`:return`---
title: "Domain Ontology — Clinical, Study, AI & Verification Concepts"
---
graph TB
  OntologyPatient@{ shape: rectangle, label: "Patient (Identifiable)" }
  OntologyDataQuery@{ shape: rectangle, label: "Data Query" }
  OntologyExtractionRun@{ shape: rectangle, label: "Extraction Run" }
  OntologySdvSignOff@{ shape: rectangle, label: "SDV Sign-Off" }
  OntologyAuditEvent@{ shape: rectangle, label: "Audit Event" }
  OntologyPseudonymisedParticipant@{ shape: rectangle, label: "Pseudonymised Participant" }
  OntologyConsent@{ shape: rectangle, label: "Consent" }
  OntologyHumanVerification@{ shape: rectangle, label: "Human Verification (Review Decision)" }
  OntologyVisit@{ shape: rectangle, label: "Visit" }
  OntologyEnrolment@{ shape: rectangle, label: "Enrolment" }
  OntologyAiProposal@{ shape: rectangle, label: "AI Proposal (Extraction)" }
  OntologyStudy@{ shape: rectangle, label: "Study" }
  OntologyEvidenceSpan@{ shape: rectangle, label: "Evidence Span" }
  OntologySite@{ shape: rectangle, label: "Site" }
  OntologyEcrfField@{ shape: rectangle, label: "eCRF Field Definition" }
  OntologyObservation@{ shape: rectangle, label: "Observation (Verified eCRF Value)" }
  OntologySourceDocument@{ shape: rectangle, label: "Source Document" }
  OntologyStudy -. "\`conducted at\`" .-> OntologySite
  OntologyPatient -. "\`pseudonymised to (HMAC, T2)\`" .-> OntologyPseudonymisedParticipant
  OntologyPseudonymisedParticipant -. "\`participates via\`" .-> OntologyEnrolment
  OntologyEnrolment -. "\`enrols in\`" .-> OntologyStudy
  OntologyEnrolment -. "\`managed at\`" .-> OntologySite
  OntologyConsent -. "\`authorises participation & sharing\`" .-> OntologyEnrolment
  OntologyPseudonymisedParticipant -. "\`attends\`" .-> OntologyVisit
  OntologyPseudonymisedParticipant -. "\`has clinical records\`" .-> OntologySourceDocument
  OntologyStudy -. "\`defines form schema\`" .-> OntologyEcrfField
  OntologyConsent -. "\`filters permitted secondary use\`" .-> OntologyObservation
  OntologyVisit -. "\`contextualises\`" .-> OntologyObservation
  OntologyEcrfField -. "\`structures\`" .-> OntologyObservation
  OntologyObservation -- "\`traceable to\`" --> OntologySourceDocument
  OntologyDataQuery -. "\`assigned to\`" .-> OntologySite
  OntologyDataQuery -. "\`challenges / tracks discrepancy on\`" .-> OntologyObservation
  OntologyExtractionRun -. "\`processes\`" .-> OntologySourceDocument
  OntologyExtractionRun -. "\`produces\`" .-> OntologyAiProposal
  OntologyAiProposal -. "\`targets\`" .-> OntologyEcrfField
  OntologyAiProposal -. "\`grounded by\`" .-> OntologyEvidenceSpan
  OntologyEvidenceSpan -- "\`exact offset quote in\`" --> OntologySourceDocument
  OntologyHumanVerification -. "\`promotes verified value to\`" .-> OntologyObservation
  OntologyHumanVerification -. "\`Accept / Correct / Reject / Defer\`" .-> OntologyAiProposal
  OntologySdvSignOff -. "\`verifies against source (monitor-only)\`" .-> OntologyObservation
  OntologyAuditEvent -. "\`records consent & access checks\`" .-> OntologyConsent
  OntologyAuditEvent -. "\`records eCRF value change & SDV\`" .-> OntologyObservation
  OntologyAuditEvent -. "\`records AI proposal & model/prompt\`" .-> OntologyAiProposal
  OntologyAuditEvent -. "\`records human decision\`" .-> OntologyHumanVerification
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class OntologyPatient,OntologyPseudonymisedParticipant,OntologyVisit,OntologyEnrolment,OntologyStudy,OntologySite,OntologyEcrfField,OntologyObservation,OntologySourceDocument blue
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class OntologyDataQuery,OntologySdvSignOff,OntologyAuditEvent,OntologyConsent,OntologyHumanVerification amber
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class OntologyExtractionRun,OntologyAiProposal,OntologyEvidenceSpan indigo
  linkStyle 0,1,2,3,4,6,7,8,10,11,13,14,15,16,17,18,20,23,24,25,26 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 5,9,21,22 stroke:#b45309,stroke-dasharray:8 4
  linkStyle 12,19 stroke:#6366f1
`;case`ontology_standards`:return`---
title: "Domain Ontology — D9 Canonical Model & Standards Mappings"
---
graph LR
  OntologyPseudonymisedParticipant@{ shape: rectangle, label: "Pseudonymised Participant" }
  OntologyStudy@{ shape: rectangle, label: "Study" }
  OntologyAuditEvent@{ shape: rectangle, label: "Audit Event" }
  OntologyMappingVersion@{ shape: rectangle, label: "Mapping Version & Loss Control" }
  OntologyConsent@{ shape: rectangle, label: "Consent" }
  OntologyHumanVerification@{ shape: rectangle, label: "Human Verification (Review Decision)" }
  OntologyAiProposal@{ shape: rectangle, label: "AI Proposal (Extraction)" }
  OntologyEcrfField@{ shape: rectangle, label: "eCRF Field Definition" }
  OntologyEvidenceSpan@{ shape: rectangle, label: "Evidence Span" }
  OntologyObservation@{ shape: rectangle, label: "Observation (Verified eCRF Value)" }
  OntologySourceDocument@{ shape: rectangle, label: "Source Document" }
  OntologyTerminologySet@{ shape: cylinder, label: "Clinical Terminologies" }
  OntologyFhirCanonical@{ shape: disk, label: "FHIR R4 Canonical Model (DR-01)" }
  OntologyCdiscOdmSdtm@{ shape: disk, label: "CDISC ODM / CDASH / SDTM" }
  OntologyOmopCdm@{ shape: disk, label: "OMOP CDM (Derived Analytics)" }
  OntologyPseudonymisedParticipant -. "\`has clinical records\`" .-> OntologySourceDocument
  OntologyStudy -. "\`defines form schema\`" .-> OntologyEcrfField
  OntologyConsent -. "\`filters permitted secondary use\`" .-> OntologyObservation
  OntologyEcrfField -. "\`structures\`" .-> OntologyObservation
  OntologyObservation -- "\`traceable to\`" --> OntologySourceDocument
  OntologyAiProposal -. "\`targets\`" .-> OntologyEcrfField
  OntologyAiProposal -. "\`grounded by\`" .-> OntologyEvidenceSpan
  OntologyEvidenceSpan -- "\`exact offset quote in\`" --> OntologySourceDocument
  OntologyHumanVerification -. "\`promotes verified value to\`" .-> OntologyObservation
  OntologyHumanVerification -. "\`Accept / Correct / Reject / Defer\`" .-> OntologyAiProposal
  OntologyAuditEvent -. "\`records consent & access checks\`" .-> OntologyConsent
  OntologyAuditEvent -. "\`records eCRF value change & SDV\`" .-> OntologyObservation
  OntologyAuditEvent -. "\`records AI proposal & model/prompt\`" .-> OntologyAiProposal
  OntologyAuditEvent -. "\`records human decision\`" .-> OntologyHumanVerification
  OntologyStudy -. "\`ResearchStudy\`" .-> OntologyFhirCanonical
  OntologyPseudonymisedParticipant -. "\`Patient + ResearchSubject\`" .-> OntologyFhirCanonical
  OntologyConsent -. "\`Consent\`" .-> OntologyFhirCanonical
  OntologySourceDocument -. "\`DocumentReference\`" .-> OntologyFhirCanonical
  OntologyObservation -. "\`Observation / Condition / MedicationAdministration\`" .-> OntologyFhirCanonical
  OntologyAiProposal -. "\`Provenance + DocumentReference span ext.\`" .-> OntologyFhirCanonical
  OntologyHumanVerification -. "\`Provenance (verified agent)\`" .-> OntologyFhirCanonical
  OntologyAuditEvent -. "\`AuditEvent (export)\`" .-> OntologyFhirCanonical
  OntologyEcrfField -. "\`ODM ItemDef + CDASH variable\`" .-> OntologyCdiscOdmSdtm
  OntologyObservation -. "\`ODM ClinicalData / SDTM domain (T5, verified only)\`" .-> OntologyCdiscOdmSdtm
  OntologyFhirCanonical -. "\`T5 Trial tabulation (FHIR + ODM def -> SDTM)\`" .-> OntologyCdiscOdmSdtm
  OntologyFhirCanonical -. "\`T3/T6 Derived ETL (lossy; never operational input)\`" .-> OntologyOmopCdm
  OntologyEcrfField -. "\`binds allowed value sets\`" .-> OntologyTerminologySet
  OntologyObservation -. "\`coded with pinned concepts\`" .-> OntologyTerminologySet
  OntologyAiProposal -. "\`proposes candidate codes\`" .-> OntologyTerminologySet
  OntologyMappingVersion -. "\`pins IG & profile versions (T1/T4)\`" .-> OntologyFhirCanonical
  OntologyMappingVersion -. "\`pins ODM/SDTM mapping & manifest (T5/T7)\`" .-> OntologyCdiscOdmSdtm
  OntologyMappingVersion -. "\`pins OMOP ETL & loss reconciliation (T3/T6)\`" .-> OntologyOmopCdm
  OntologyMappingVersion -. "\`pins vocabulary edition dates\`" .-> OntologyTerminologySet
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class OntologyPseudonymisedParticipant,OntologyStudy,OntologyEcrfField,OntologyObservation,OntologySourceDocument blue
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class OntologyAuditEvent,OntologyMappingVersion,OntologyConsent,OntologyHumanVerification amber
  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff
  class OntologyAiProposal,OntologyEvidenceSpan indigo
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class OntologyTerminologySet slate
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class OntologyFhirCanonical,OntologyCdiscOdmSdtm,OntologyOmopCdm green
  linkStyle 0,1,3,5,6,8,10,11,12,13,32 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 2,9,29,30,31 stroke:#b45309,stroke-dasharray:8 4
  linkStyle 4,7 stroke:#6366f1
  linkStyle 14,15,16,17,18,19,20,21,22,23,24,25,26,27,28 stroke:#15803d,stroke-dasharray:8 4
`;default:throw Error(`Unknown viewId: `+e)}};export{e as mmdSource};