var e=e=>{switch(e){case`index`:return`direction: down

"Nurse": {
  label: "Research Nurse / Data Manager"
  shape: c4-person
}
"Pi": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"Monitor": {
  label: "CRA / Clinical Monitor"
  shape: c4-person
}
"Patient": {
  label: "Study Patient"
  shape: c4-person
}
"Sponsor": {
  label: "Sponsor / Regulatory Authority"
  shape: c4-person
}
"HospitalEhr": {
  label: "Hospital EHR & Clinical Systems"
}
"Yamicc": {
  label: "Yamicc Clinical Data Platform"
}
"Ollama": {
  label: "Local Ollama LLM Runtime"
}
"ExternalEdc": {
  label: "External EDC / Regulatory Consumer"
}
"TerminologySvc": {
  label: "Terminology Services"
}

"Nurse" -> "Yamicc": "reviews AI proposals, triggers sync/runs, closes queries"
"Pi" -> "Yamicc": "oversees enrolment, reviews proposals, manages queries, exports"
"Monitor" -> "Yamicc": "performs SDV, opens/closes queries, verifies audit chain"
"Patient" -> "HospitalEhr": "receives oncology care & grants trial consent"
"HospitalEhr" -> "Yamicc": "exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)"
"Yamicc" -> "Ollama": "[...]"
"Sponsor" -> "ExternalEdc": "reviews trial datasets & regulatory submissions"
"Yamicc" -> "ExternalEdc": "[...]"
"Yamicc" -> "TerminologySvc": "references pinned clinical code systems"
`;case`containers`:return`direction: right

"Nurse": {
  label: "Research Nurse / Data Manager"
  shape: c4-person
}
"Pi": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"Monitor": {
  label: "CRA / Clinical Monitor"
  shape: c4-person
}
"HospitalEhr": {
  label: "Hospital EHR & Clinical Systems"
}
"Yamicc": {
  label: "Yamicc Clinical Data Platform"

  "FlutterApp": {
    label: "Flutter Web / Desktop App"
  }
  "AiWorker": {
    label: "AI Extraction Worker"
  }
  "BackendApi": {
    label: "FastAPI Backend API"
  }
  "HapiFhir": {
    label: "HAPI FHIR R4 Server"
  }
  "AuditAnchor": {
    label: "External Audit Head Anchor"
    shape: stored_data
  }
  "Postgres": {
    label: "PostgreSQL 16"
    shape: cylinder
  }
}
"Ollama": {
  label: "Local Ollama LLM Runtime"
}
"TerminologySvc": {
  label: "Terminology Services"
}
"ExternalEdc": {
  label: "External EDC / Regulatory Consumer"
}

"Nurse" -> "Yamicc"."FlutterApp": "reviews AI proposals, triggers sync/runs, closes queries"
"Pi" -> "Yamicc"."FlutterApp": "oversees enrolment, reviews proposals, manages queries, exports"
"Monitor" -> "Yamicc"."FlutterApp": "performs SDV, opens/closes queries, verifies audit chain"
"HospitalEhr" -> "Yamicc"."HapiFhir": "exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)"
"Yamicc"."FlutterApp" -> "Yamicc"."BackendApi": "[...]"
"Yamicc"."BackendApi" -> "Yamicc"."Postgres": "reads/writes via psycopg (yammic_app role, TB5)"
"Yamicc"."BackendApi" -> "Yamicc"."HapiFhir": "pulls FHIR R4 resources & pushes verified Bundles"
"Yamicc"."BackendApi" -> "Yamicc"."AuditAnchor": "writes periodic audit chain head hash"
"Yamicc"."AiWorker" -> "Yamicc"."BackendApi": "polls queued runs & posts proposals (service JWT, TB4)"
"Yamicc"."HapiFhir" -> "Yamicc"."Postgres": "stores FHIR JPA entities (hapi DB, role hapi)"
"Yamicc"."BackendApi" -> "ExternalEdc": "exports verified-only CDISC ODM & FHIR R4 Bundles"
"Yamicc"."AiWorker" -> "Ollama": "requests JSON-schema constrained extraction (local)"
"Yamicc"."AiWorker" -> "TerminologySvc": "references pinned clinical code systems"
`;case`components_backend`:return`direction: right

"YamiccFlutterApp": {
  label: "Flutter Web / Desktop App"

  "ApiClient": {
    label: "HTTP / SSE API Client"
  }
}
"YamiccAiWorker": {
  label: "AI Extraction Worker"

  "WorkerService": {
    label: "Run Queue Poller & Orchestrator"
  }
  "ApiBridge": {
    label: "Service API Client"
  }
  "OllamaProvider": {
    label: "Ollama LLM Provider"
  }
  "RulesProvider": {
    label: "Deterministic Rules Provider"
  }
  "PromptRegistry": {
    label: "Versioned Prompt Registry"
  }
  "SpanVerifier": {
    label: "Evidence Span Locator"
  }
  "TerminologyMapper": {
    label: "Clinical Terminology Mapper"
  }
}
"YamiccBackendApi": {
  label: "FastAPI Backend API"

  "FastapiApp": {
    label: "FastAPI Application & CORS"
  }
  "CoreRoutes": {
    label: "Core Clinical & Review Router"
  }
  "AiRoutes": {
    label: "AI Control Router"
  }
  "IngestRoutes": {
    label: "FHIR Ingest Router"
  }
  "ExportRoutes": {
    label: "Export Router"
  }
  "Schemas": {
    label: "Pydantic Schemas & Seed"
  }
  "FhirSync": {
    label: "FHIR Sync & Normaliser"
  }
  "SecurityAuth": {
    label: "Auth & RBAC Guard"
  }
  "OdmExporter": {
    label: "CDISC ODM 1.3.2 Exporter"
  }
  "FhirExporter": {
    label: "FHIR R4 Bundle Exporter"
  }
  "Pseudonymiser": {
    label: "HMAC Pseudonymiser"
  }
  "AuditChain": {
    label: "Hash-Chained Audit Service"
  }
  "DbLayer": {
    label: "Database Access & Migrations"
  }
}
"Ollama": {
  label: "Local Ollama LLM Runtime"
}
"ExternalEdc": {
  label: "External EDC / Regulatory Consumer"
}
"YamiccHapiFhir": {
  label: "HAPI FHIR R4 Server"
}
"YamiccAuditAnchor": {
  label: "External Audit Head Anchor"
  shape: stored_data
}
"YamiccPostgres": {
  label: "PostgreSQL 16"
  shape: cylinder

  "AuditStore": {
    label: "Append-Only Audit Chain Table"
    shape: stored_data
  }
  "ClinicalOperationalDb": {
    label: "Operational Study & eCRF Tables"
    shape: stored_data
  }
  "AiExtractionDb": {
    label: "AI Runs & Review Tables"
    shape: stored_data
  }
  "IngestStore": {
    label: "FHIR Ingest & Pseudonym Tables"
    shape: stored_data
  }
}

"YamiccBackendApi"."FastapiApp" -> "YamiccBackendApi"."CoreRoutes": "mounts"
"YamiccBackendApi"."FastapiApp" -> "YamiccBackendApi"."AiRoutes": "mounts"
"YamiccBackendApi"."FastapiApp" -> "YamiccBackendApi"."IngestRoutes": "mounts"
"YamiccBackendApi"."FastapiApp" -> "YamiccBackendApi"."ExportRoutes": "mounts"
"YamiccBackendApi"."CoreRoutes" -> "YamiccBackendApi"."SecurityAuth": "enforces JWT & RBAC"
"YamiccBackendApi"."AiRoutes" -> "YamiccBackendApi"."SecurityAuth": "enforces JWT & RBAC"
"YamiccBackendApi"."IngestRoutes" -> "YamiccBackendApi"."SecurityAuth": "enforces JWT & RBAC"
"YamiccBackendApi"."ExportRoutes" -> "YamiccBackendApi"."SecurityAuth": "enforces JWT & RBAC"
"YamiccBackendApi"."CoreRoutes" -> "YamiccBackendApi"."AuditChain": "appends human/AI audit events"
"YamiccBackendApi"."CoreRoutes" -> "YamiccBackendApi"."DbLayer": "reads/writes clinical & review tables"
"YamiccBackendApi"."CoreRoutes" -> "YamiccBackendApi"."Schemas": "validates camelCase payloads"
"YamiccBackendApi"."AiRoutes" -> "YamiccBackendApi"."DbLayer": "queues & lists extraction runs"
"YamiccBackendApi"."IngestRoutes" -> "YamiccBackendApi"."FhirSync": "triggers FHIR sync"
"YamiccBackendApi"."ExportRoutes" -> "YamiccBackendApi"."OdmExporter": "generates ODM XML"
"YamiccBackendApi"."ExportRoutes" -> "YamiccBackendApi"."FhirExporter": "generates FHIR Bundle"
"YamiccBackendApi"."ExportRoutes" -> "YamiccBackendApi"."AuditChain": "logs export events"
"YamiccBackendApi"."FhirSync" -> "YamiccBackendApi"."Pseudonymiser": "pseudonymises hospital MRN"
"YamiccBackendApi"."FhirSync" -> "YamiccBackendApi"."AuditChain": "logs sync & ingest events"
"YamiccBackendApi"."FhirSync" -> "YamiccBackendApi"."DbLayer": "stores fhir_fact, source_document, sync_run"
"YamiccBackendApi"."OdmExporter" -> "YamiccBackendApi"."DbLayer": "queries verified ecrf_value only"
"YamiccBackendApi"."FhirExporter" -> "YamiccBackendApi"."DbLayer": "queries verified ecrf_value & audit"
"YamiccBackendApi"."AuditChain" -> "YamiccBackendApi"."DbLayer": "appends & verifies audit_event"
"YamiccBackendApi"."FhirSync" -> "YamiccHapiFhir": "GET Patient, Condition, Observation, DocumentReference"
"YamiccBackendApi"."OdmExporter" -> "ExternalEdc": "CDISC ODM 1.3.2 XML download"
"YamiccBackendApi"."FhirExporter" -> "YamiccHapiFhir": "POST verified FHIR R4 Transaction Bundle"
"YamiccBackendApi"."AuditChain" -> "YamiccAuditAnchor": "appends headHash anchor"
"YamiccFlutterApp"."ApiClient" -> "YamiccBackendApi"."FastapiApp": "REST & SSE over localhost:8000"
"YamiccAiWorker"."ApiBridge" -> "YamiccBackendApi"."CoreRoutes": "GET /runs, GET /documents, PATCH /runs, POST /extractions"
"YamiccAiWorker"."WorkerService" -> "YamiccAiWorker"."ApiBridge": "polls runs & posts proposals"
"YamiccAiWorker"."WorkerService" -> "YamiccAiWorker"."OllamaProvider": "invokes live LLM extraction"
"YamiccAiWorker"."WorkerService" -> "YamiccAiWorker"."RulesProvider": "falls back / deterministic extraction"
"YamiccAiWorker"."OllamaProvider" -> "YamiccAiWorker"."PromptRegistry": "loads pinned prompt & SHA-256 tag"
"YamiccAiWorker"."OllamaProvider" -> "YamiccAiWorker"."SpanVerifier": "verifies quote offsets in source text"
"YamiccAiWorker"."OllamaProvider" -> "YamiccAiWorker"."TerminologyMapper": "assigns proposed clinical codes"
"YamiccAiWorker"."RulesProvider" -> "YamiccAiWorker"."SpanVerifier": "verifies quote offsets in source text"
"YamiccAiWorker"."RulesProvider" -> "YamiccAiWorker"."TerminologyMapper": "assigns proposed clinical codes"
"YamiccBackendApi"."AuditChain" -> "YamiccPostgres"."AuditStore": "advisory-locked INSERT & chain verify"
"YamiccBackendApi"."DbLayer" -> "YamiccPostgres"."ClinicalOperationalDb": "SQL CRUD"
"YamiccBackendApi"."DbLayer" -> "YamiccPostgres"."AiExtractionDb": "SQL CRUD"
"YamiccBackendApi"."DbLayer" -> "YamiccPostgres"."IngestStore": "SQL CRUD"
"YamiccAiWorker"."OllamaProvider" -> "Ollama": "POST /api/chat (qwen2.5:7b-instruct)"
"YamiccHapiFhir" -> "YamiccPostgres": "stores FHIR JPA entities (hapi DB, role hapi)"
`;case`components_app`:return`direction: right

"Nurse": {
  label: "Research Nurse / Data Manager"
  shape: c4-person
}
"Pi": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"Monitor": {
  label: "CRA / Clinical Monitor"
  shape: c4-person
}
"YamiccFlutterApp": {
  label: "Flutter Web / Desktop App"

  "AppEntry": {
    label: "App Entry & Router"
  }
  "AppShell": {
    label: "Navigation Shell"
  }
  "LoginScreen": {
    label: "Login Screen"
  }
  "DashboardScreen": {
    label: "Study Dashboard Screen"
  }
  "ParticipantScreen": {
    label: "Participant & eCRF Screen"
  }
  "ReviewScreen": {
    label: "AI Review Workbench (UI-005)"
  }
  "AuditScreen": {
    label: "Audit Trail Screen"
  }
  "IntegrationsScreen": {
    label: "Integrations & FHIR Sync Screen"
  }
  "AiQualityScreen": {
    label: "AI Quality & Eval Screen"
  }
  "ExportScreen": {
    label: "Export Screen"
  }
  "UiKit": {
    label: "Shared UI Kit & Theme"
  }
  "ReviewStore": {
    label: "Review State Store"
    shape: stored_data
  }
  "ApiClient": {
    label: "HTTP / SSE API Client"
  }
  "SessionStore": {
    label: "Session & Auth Store"
    shape: stored_data
  }
}
"YamiccBackendApi": {
  label: "FastAPI Backend API"
}

"YamiccFlutterApp"."AppEntry" -> "YamiccFlutterApp"."AppShell": "mounts authenticated workspace"
"YamiccFlutterApp"."AppEntry" -> "YamiccFlutterApp"."LoginScreen": "routes unauthenticated users"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."DashboardScreen": "navigates (/)"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."ParticipantScreen": "navigates (/participants)"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."ReviewScreen": "navigates (/review)"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."AuditScreen": "navigates (/audit)"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."IntegrationsScreen": "navigates (/integrations)"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."AiQualityScreen": "navigates (/ai-quality)"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."ExportScreen": "navigates (/export)"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."UiKit": "uses tokens & widgets"
"YamiccFlutterApp"."LoginScreen" -> "YamiccFlutterApp"."SessionStore": "stores JWT & role"
"YamiccFlutterApp"."LoginScreen" -> "YamiccFlutterApp"."ApiClient": "POST /auth/login"
"YamiccFlutterApp"."DashboardScreen" -> "YamiccFlutterApp"."ApiClient": "GET /studies/{id}/dashboard"
"YamiccFlutterApp"."ParticipantScreen" -> "YamiccFlutterApp"."ApiClient": "GET/POST participants, eCRF, SDV, queries"
"YamiccFlutterApp"."ReviewScreen" -> "YamiccFlutterApp"."ReviewStore": "reads/mutates review state"
"YamiccFlutterApp"."AuditScreen" -> "YamiccFlutterApp"."ApiClient": "GET /audit, /audit/verify"
"YamiccFlutterApp"."IntegrationsScreen" -> "YamiccFlutterApp"."ApiClient": "GET/POST /integrations/fhir/*"
"YamiccFlutterApp"."AiQualityScreen" -> "YamiccFlutterApp"."ApiClient": "GET /ai/providers, prompts, runs, eval"
"YamiccFlutterApp"."ExportScreen" -> "YamiccFlutterApp"."ApiClient": "GET/POST /export/odm, /export/fhir"
"YamiccFlutterApp"."ReviewStore" -> "YamiccFlutterApp"."ApiClient": "fetches proposals & posts decisions"
"YamiccFlutterApp"."ApiClient" -> "YamiccFlutterApp"."SessionStore": "reads Bearer JWT"
"YamiccFlutterApp"."ApiClient" -> "YamiccBackendApi": "REST & SSE over localhost:8000"
"Nurse" -> "YamiccFlutterApp": "reviews AI proposals, triggers sync/runs, closes queries"
"Pi" -> "YamiccFlutterApp": "oversees enrolment, reviews proposals, manages queries, exports"
"Monitor" -> "YamiccFlutterApp": "performs SDV, opens/closes queries, verifies audit chain"
`;case`deploy_demo`:return`direction: down

"DemoLocalHostProcesses": {
  label: "Host Runtime Processes (Makefile)"

  "WorkerProc": {
    label: "Untrusted AI Worker · TB4 (role: service, no DB creds)"

    "AiWorker": {
      label: "AI Extraction Worker"
    }
  }
  "OllamaProc": {
    label: "Local Ollama :11434 (qwen2.5:7b-instruct)"

    "Ollama": {
      label: "Local Ollama LLM Runtime"
    }
  }
  "ApiProc": {
    label: "Uvicorn :8000 · TB1 / TB4 / TB5"

    "BackendApi": {
      label: "FastAPI Backend API"
    }
  }
  "AnchorFile": {
    label: "Host Filesystem (ops/audit-anchor.log)"

    "AuditAnchor": {
      label: "External Audit Head Anchor"
      shape: stored_data
    }
  }
}
"DemoLocalUserBrowser": {
  label: "Browser / Desktop Client · TB1 (JWT HS256)"

  "FlutterApp": {
    label: "Flutter Web / Desktop App"
  }
}
"DemoLocalDockerNet": {
  label: "Docker Compose Network (yammic-demo)"

  "HapiContainer": {
    label: "yammic-hapi · HAPI FHIR R4 (:8090)"

    "HapiFhir": {
      label: "HAPI FHIR R4 Server"
    }
  }
  "PgContainer": {
    label: "yammic-postgres · postgres:16 (:5433) · TB5"

    "Postgres": {
      label: "PostgreSQL 16"
      shape: cylinder
    }
  }
}

"DemoLocalHostProcesses"."ApiProc"."BackendApi" -> "DemoLocalHostProcesses"."AnchorFile"."AuditAnchor": "[...]"
"DemoLocalHostProcesses"."WorkerProc"."AiWorker" -> "DemoLocalHostProcesses"."ApiProc"."BackendApi": "[...]"
"DemoLocalHostProcesses"."WorkerProc"."AiWorker" -> "DemoLocalHostProcesses"."OllamaProc"."Ollama": "[...]"
"DemoLocalDockerNet"."HapiContainer"."HapiFhir" -> "DemoLocalDockerNet"."PgContainer"."Postgres": "stores FHIR JPA entities (hapi DB, role hapi)"
"DemoLocalUserBrowser"."FlutterApp" -> "DemoLocalHostProcesses"."ApiProc"."BackendApi": "[...]"
"DemoLocalHostProcesses"."ApiProc"."BackendApi" -> "DemoLocalDockerNet"."PgContainer"."Postgres": "[...]"
"DemoLocalHostProcesses"."ApiProc"."BackendApi" -> "DemoLocalDockerNet"."HapiContainer"."HapiFhir": "[...]"
`;case`deploy_hybrid_target`:return`direction: right

"HospitalZone": {
  label: "Zone Z1 — Hospital Data Node (On-Prem · Identifiable PII Never Leaves)"

  "NodeStack": {
    label: "Hospital Node Bundle (Docker Compose / Helm)"

    "NodeAi": {
      label: "Local Text-Level AI Extractor · TB4"

      "AiWorker": {
        label: "AI Extraction Worker"
      }
    }
    "NodeLlm": {
      label: "Hospital-Local Open-Weight LLM"

      "Ollama": {
        label: "Local Ollama LLM Runtime"
      }
    }
    "NodeFhir": {
      label: "Local Identifiable FHIR Store + Connectors (T1)"

      "HapiFhir": {
        label: "HAPI FHIR R4 Server"
      }
    }
  }
  "HospitalEhrHost": {
    label: "Hospital Clinical Network · TB3 (Read-Only)"

    "HospitalEhr": {
      label: "Hospital EHR & Clinical Systems"
    }
  }
}
"EuCentralZone": {
  label: "Zones Z2 & Z3 — Central Coordination Layer (EU Sovereign Cloud · Pseudonymised Only)"

  "CentralPortalHost": {
    label: "Web Portal Tier · TB1 (OIDC + MFA)"

    "FlutterApp": {
      label: "Flutter Web / Desktop App"
    }
  }
  "CentralCore": {
    label: "Central Application & Policy Tier · TB2 (Outbound-Only mTLS from Node)"

    "CentralApi": {
      label: "Application API + RBAC / Purpose Policy Engine"

      "BackendApi": {
        label: "FastAPI Backend API"
      }
    }
    "CentralDb": {
      label: "Operational, Pseudonymised & Audit PostgreSQL · TB5"

      "Postgres": {
        label: "PostgreSQL 16"
        shape: cylinder
      }
    }
    "CentralAnchor": {
      label: "Off-System Audit Head Anchor"

      "AuditAnchor": {
        label: "External Audit Head Anchor"
        shape: stored_data
      }
    }
  }
}
"ExternalZone": {
  label: "External Consumers · TB6 (Service Boundary Only)"

  "VocabHost": {
    label: "Pinned Clinical Terminology Service"

    "TerminologySvc": {
      label: "Terminology Services"
    }
  }
  "SponsorHost": {
    label: "Sponsor EDC / Regulatory Portal"

    "ExternalEdc": {
      label: "External EDC / Regulatory Consumer"
    }
  }
}

"HospitalZone"."NodeStack"."NodeAi"."AiWorker" -> "HospitalZone"."NodeStack"."NodeLlm"."Ollama": "[...]"
"HospitalZone"."HospitalEhrHost"."HospitalEhr" -> "HospitalZone"."NodeStack"."NodeFhir"."HapiFhir": "exposes clinical resources (FHIR R4 / HL7v2 / CSV in target)"
"HospitalZone"."NodeStack"."NodeAi"."AiWorker" -> "EuCentralZone"."CentralCore"."CentralApi"."BackendApi": "[...]"
"HospitalZone"."NodeStack"."NodeFhir"."HapiFhir" -> "EuCentralZone"."CentralCore"."CentralDb"."Postgres": "stores FHIR JPA entities (hapi DB, role hapi)"
"EuCentralZone"."CentralCore"."CentralApi"."BackendApi" -> "EuCentralZone"."CentralCore"."CentralDb"."Postgres": "[...]"
"EuCentralZone"."CentralCore"."CentralApi"."BackendApi" -> "EuCentralZone"."CentralCore"."CentralAnchor"."AuditAnchor": "[...]"
"EuCentralZone"."CentralPortalHost"."FlutterApp" -> "EuCentralZone"."CentralCore"."CentralApi"."BackendApi": "[...]"
"EuCentralZone"."CentralCore"."CentralApi"."BackendApi" -> "HospitalZone"."NodeStack"."NodeFhir"."HapiFhir": "[...]"
"EuCentralZone"."CentralCore"."CentralApi"."BackendApi" -> "ExternalZone"."SponsorHost"."ExternalEdc": "[...]"
"HospitalZone"."NodeStack"."NodeAi"."AiWorker" -> "ExternalZone"."VocabHost"."TerminologySvc": "references pinned clinical code systems"
`;case`journey_ingest`:return`direction: right

"Nurse": {
  label: "Research Nurse / Data Manager"
  shape: c4-person
}
"YamiccFlutterAppIntegrationsScreen": {
  label: "Integrations & FHIR Sync Screen"
}
"YamiccFlutterAppApiClient": {
  label: "HTTP / SSE API Client"
}
"YamiccBackendApiIngestRoutes": {
  label: "FHIR Ingest Router"
}
"YamiccBackendApiSecurityAuth": {
  label: "Auth & RBAC Guard"
}
"YamiccBackendApiFhirSync": {
  label: "FHIR Sync & Normaliser"
}
"YamiccHapiFhir": {
  label: "HAPI FHIR R4 Server"
}
"YamiccBackendApiPseudonymiser": {
  label: "HMAC Pseudonymiser"
}
"YamiccPostgresIngestStore": {
  label: "FHIR Ingest & Pseudonym Tables"
  shape: stored_data
}
"YamiccPostgresClinicalOperationalDb": {
  label: "Operational Study & eCRF Tables"
  shape: stored_data
}
"YamiccBackendApiAuditChain": {
  label: "Hash-Chained Audit Service"
}
"YamiccPostgresAiExtractionDb": {
  label: "AI Runs & Review Tables"
  shape: stored_data
}

"Nurse" -> "YamiccFlutterAppIntegrationsScreen": "1. Clicks Sync now"
"YamiccFlutterAppIntegrationsScreen" -> "YamiccFlutterAppApiClient": "2. Triggers FHIR sync"
"YamiccFlutterAppApiClient" -> "YamiccBackendApiIngestRoutes": "3. POST /integrations/fhir/sync (Bearer JWT)"
"YamiccBackendApiIngestRoutes" -> "YamiccBackendApiSecurityAuth": "4. Verifies JWT & role (nurse/pi)"
"YamiccBackendApiIngestRoutes" -> "YamiccBackendApiFhirSync": "5. Starts sync run"
"YamiccBackendApiFhirSync" -> "YamiccHapiFhir": "6. GET Patient, Condition, Observation, DocumentReference"
"YamiccBackendApiFhirSync" -> "YamiccBackendApiPseudonymiser": "7. Hashes MRN with PSEUDONYM_KEY (strips PII)"
"YamiccBackendApiFhirSync" -> "YamiccPostgresIngestStore": "8. Writes pseudonym_map, fhir_fact, fhir_sync_run"
"YamiccBackendApiFhirSync" -> "YamiccPostgresClinicalOperationalDb": "9. Upserts pseudonymised participant & source_document"
"YamiccBackendApiFhirSync" -> "YamiccBackendApiAuditChain": "10. Appends fhir.sync audit event"
"YamiccBackendApiFhirSync" -> "YamiccPostgresAiExtractionDb": "11. Queues extraction_run for new documents"
`;case`journey_screening_enrolment`:return`direction: right

"Patient": {
  label: "Study Patient"
  shape: c4-person
}
"HospitalEhr": {
  label: "Hospital EHR & Clinical Systems"
}
"YamiccBackendApiFhirSync": {
  label: "FHIR Sync & Normaliser"
}
"YamiccHapiFhir": {
  label: "HAPI FHIR R4 Server"
}
"YamiccBackendApiPseudonymiser": {
  label: "HMAC Pseudonymiser"
}
"YamiccPostgresClinicalOperationalDb": {
  label: "Operational Study & eCRF Tables"
  shape: stored_data
}
"Pi": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"YamiccFlutterAppDashboardScreen": {
  label: "Study Dashboard Screen"
}
"YamiccBackendApiCoreRoutes": {
  label: "Core Clinical & Review Router"
}
"YamiccFlutterAppParticipantScreen": {
  label: "Participant & eCRF Screen"
}

"Patient" -> "HospitalEhr": "1. Diagnosed & screened for oncology trial"
"HospitalEhr" -> "YamiccHapiFhir": "2. Publishes ResearchSubject / Patient / Condition"
"YamiccBackendApiFhirSync" -> "YamiccHapiFhir": "3. Syncs newly arrived patient bundle"
"YamiccBackendApiFhirSync" -> "YamiccBackendApiPseudonymiser": "4. Assigns study pseudonym (e.g. GBM-NL-005)"
"YamiccBackendApiFhirSync" -> "YamiccPostgresClinicalOperationalDb": "5. Creates participant, site link, visits & eCRF template"
"Pi" -> "YamiccFlutterAppDashboardScreen": "6. Reviews enrolment vs target KPIs"
"YamiccFlutterAppDashboardScreen" -> "YamiccBackendApiCoreRoutes": "7. GET /studies/{id}/dashboard"
"YamiccBackendApiCoreRoutes" -> "YamiccPostgresClinicalOperationalDb": "8. Aggregates enrolled count & completeness"
"Pi" -> "YamiccFlutterAppParticipantScreen": "9. Opens participant profile & visit schedule"
"YamiccFlutterAppParticipantScreen" -> "YamiccBackendApiCoreRoutes": "10. GET /participants/{pid} & /ecrf"
`;case`journey_consent`:return`direction: right

"Patient": {
  label: "Study Patient"
  shape: c4-person
}
"HospitalEhr": {
  label: "Hospital EHR & Clinical Systems"
}
"YamiccBackendApiFhirSync": {
  label: "FHIR Sync & Normaliser"
}
"YamiccHapiFhir": {
  label: "HAPI FHIR R4 Server"
}
"YamiccPostgresIngestStore": {
  label: "FHIR Ingest & Pseudonym Tables"
  shape: stored_data
}
"Nurse": {
  label: "Research Nurse / Data Manager"
  shape: c4-person
}
"YamiccFlutterAppParticipantScreen": {
  label: "Participant & eCRF Screen"
}
"YamiccBackendApiCoreRoutes": {
  label: "Core Clinical & Review Router"
}
"YamiccBackendApiSecurityAuth": {
  label: "Auth & RBAC Guard"
}
"YamiccBackendApiAuditChain": {
  label: "Hash-Chained Audit Service"
}
"YamiccPostgresAuditStore": {
  label: "Append-Only Audit Chain Table"
  shape: stored_data
}

"Patient" -> "HospitalEhr": "1. Grants granular, revocable trial consent"
"HospitalEhr" -> "YamiccHapiFhir": "2. Records FHIR Consent resource"
"YamiccBackendApiFhirSync" -> "YamiccHapiFhir": "3. Evaluates consent scope before ingest/sharing"
"YamiccBackendApiFhirSync" -> "YamiccPostgresIngestStore": "4. Stores only consented pseudonymised facts"
"Nurse" -> "YamiccFlutterAppParticipantScreen": "5. Requests participant clinical records"
"YamiccFlutterAppParticipantScreen" -> "YamiccBackendApiCoreRoutes": "6. GET /participants/{pid}/documents (Bearer JWT)"
"YamiccBackendApiCoreRoutes" -> "YamiccBackendApiSecurityAuth": "7. Enforces server-side RBAC & purpose/site policy (TB1)"
"YamiccBackendApiCoreRoutes" -> "YamiccBackendApiAuditChain": "8. Records access/consent audit event"
"YamiccBackendApiAuditChain" -> "YamiccPostgresAuditStore": "9. Appends immutable audit_event"
`;case`journey_ai_verify`:return`direction: right

"YamiccAiWorkerWorkerService": {
  label: "Run Queue Poller & Orchestrator"
}
"YamiccAiWorkerApiBridge": {
  label: "Service API Client"
}
"YamiccBackendApiCoreRoutes": {
  label: "Core Clinical & Review Router"
}
"YamiccAiWorkerOllamaProvider": {
  label: "Ollama LLM Provider"
}
"Ollama": {
  label: "Local Ollama LLM Runtime"
}
"YamiccAiWorkerSpanVerifier": {
  label: "Evidence Span Locator"
}
"YamiccPostgresAiExtractionDb": {
  label: "AI Runs & Review Tables"
  shape: stored_data
}
"YamiccFlutterAppReviewStore": {
  label: "Review State Store"
  shape: stored_data
}
"Nurse": {
  label: "Research Nurse / Data Manager"
  shape: c4-person
}
"YamiccFlutterAppReviewScreen": {
  label: "AI Review Workbench (UI-005)"
}
"YamiccPostgresClinicalOperationalDb": {
  label: "Operational Study & eCRF Tables"
  shape: stored_data
}
"YamiccBackendApiAuditChain": {
  label: "Hash-Chained Audit Service"
}
"Monitor": {
  label: "CRA / Clinical Monitor"
  shape: c4-person
}
"YamiccFlutterAppParticipantScreen": {
  label: "Participant & eCRF Screen"
}

"YamiccAiWorkerWorkerService" -> "YamiccBackendApiCoreRoutes": "1. Polls GET /runs?status=queued (service JWT, TB4)"
"YamiccAiWorkerWorkerService" -> "YamiccBackendApiCoreRoutes": "2. Fetches source text & eCRF schema"
"YamiccAiWorkerOllamaProvider" -> "Ollama": "3. Extracts structured fields (qwen2.5:7b-instruct, temp 0)"
"YamiccAiWorkerOllamaProvider" -> "YamiccAiWorkerSpanVerifier": "4. Locates exact [start, end] evidence quote"
"YamiccAiWorkerApiBridge" -> "YamiccBackendApiCoreRoutes": "5. POST /runs/{id}/extractions (proposals + abstentions)"
"YamiccBackendApiCoreRoutes" -> "YamiccPostgresAiExtractionDb": "6. Validates span == stored text (422 if mismatch), saves proposals"
"YamiccBackendApiCoreRoutes" -> "YamiccFlutterAppReviewStore": "7. Streams progress via SSE /runs/{id}/events"
"Nurse" -> "YamiccFlutterAppReviewScreen": "8. Inspects highlighted span & chooses Accept/Correct/Reject/Defer"
"YamiccFlutterAppReviewScreen" -> "YamiccBackendApiCoreRoutes": "9. POST /extractions/{eid}/decision"
"YamiccBackendApiCoreRoutes" -> "YamiccPostgresClinicalOperationalDb": "10. Writes verified ecrf_value (human gate; rejects Accept on abstain)"
"YamiccBackendApiCoreRoutes" -> "YamiccBackendApiAuditChain": "11. Appends extraction.decision + ecrf.value_set in one TX"
"Monitor" -> "YamiccFlutterAppParticipantScreen": "12. Performs Source Data Verification (SDV)"
"YamiccFlutterAppParticipantScreen" -> "YamiccBackendApiCoreRoutes": "13. POST /participants/{pid}/ecrf/{field}/sdv (monitor-only)"
`;case`journey_export`:return`direction: right

"Pi": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"YamiccFlutterAppExportScreen": {
  label: "Export Screen"
}
"YamiccBackendApiExportRoutes": {
  label: "Export Router"
}
"YamiccBackendApiSecurityAuth": {
  label: "Auth & RBAC Guard"
}
"YamiccBackendApiOdmExporter": {
  label: "CDISC ODM 1.3.2 Exporter"
}
"YamiccBackendApiFhirExporter": {
  label: "FHIR R4 Bundle Exporter"
}
"YamiccPostgresClinicalOperationalDb": {
  label: "Operational Study & eCRF Tables"
  shape: stored_data
}
"YamiccHapiFhir": {
  label: "HAPI FHIR R4 Server"
}
"YamiccBackendApiAuditChain": {
  label: "Hash-Chained Audit Service"
}
"ExternalEdc": {
  label: "External EDC / Regulatory Consumer"
}

"Pi" -> "YamiccFlutterAppExportScreen": "1. Requests CDISC ODM XML or FHIR R4 Bundle"
"YamiccFlutterAppExportScreen" -> "YamiccBackendApiExportRoutes": "2. GET /studies/{id}/export/odm or /participants/{pid}/export/fhir"
"YamiccBackendApiExportRoutes" -> "YamiccBackendApiSecurityAuth": "3. Verifies JWT & permissions"
"YamiccBackendApiExportRoutes" -> "YamiccBackendApiOdmExporter": "4a. Serializes verified eCRF values to ODM 1.3.2 XML"
"YamiccBackendApiExportRoutes" -> "YamiccBackendApiFhirExporter": "4b. Builds FHIR R4 QuestionnaireResponse + Observation + Provenance"
"YamiccBackendApiOdmExporter" -> "YamiccPostgresClinicalOperationalDb": "5. Queries verified ecrf_value only (excludes AI proposals)"
"YamiccBackendApiFhirExporter" -> "YamiccHapiFhir": "6. Optional POST /export/fhir/push to FHIR server"
"YamiccBackendApiExportRoutes" -> "YamiccBackendApiAuditChain": "7. Appends export audit event"
"YamiccBackendApiOdmExporter" -> "ExternalEdc": "8. Delivers verified dataset to Sponsor EDC"
`;case`journey_audit`:return`direction: right

"YamiccBackendApiCoreRoutes": {
  label: "Core Clinical & Review Router"
}
"YamiccBackendApiAuditChain": {
  label: "Hash-Chained Audit Service"
}
"YamiccPostgresAuditStore": {
  label: "Append-Only Audit Chain Table"
  shape: stored_data
}
"YamiccAuditAnchor": {
  label: "External Audit Head Anchor"
  shape: stored_data
}
"Monitor": {
  label: "CRA / Clinical Monitor"
  shape: c4-person
}
"YamiccFlutterAppAuditScreen": {
  label: "Audit Trail Screen"
}

"YamiccBackendApiCoreRoutes" -> "YamiccBackendApiAuditChain": "1. Emits domain event (actor, role, before, after, model, prompt)"
"YamiccBackendApiAuditChain" -> "YamiccPostgresAuditStore": "2. Acquires pg_advisory_xact_lock & computes SHA-256(prev_hash + json)"
"YamiccBackendApiAuditChain" -> "YamiccAuditAnchor": "3. Records latest headHash off-DB (tail-truncation defence)"
"Monitor" -> "YamiccFlutterAppAuditScreen": "4. Opens Audit Trail & clicks Verify chain"
"YamiccFlutterAppAuditScreen" -> "YamiccBackendApiCoreRoutes": "5. GET /audit & GET /audit/verify"
"YamiccBackendApiCoreRoutes" -> "YamiccBackendApiAuditChain": "6. Walks full chain from genesis (64 zeros) to headHash"
"YamiccBackendApiAuditChain" -> "YamiccPostgresAuditStore": "7. Recomputes every SHA-256 link"
"YamiccBackendApiAuditChain" -> "YamiccFlutterAppAuditScreen": "8. Returns {ok, count, brokenSeq, headHash}"
`;case`ontology_overview`:return`direction: down

"OntologyPatient": {
  label: "Patient (Identifiable)"
}
"OntologyDataQuery": {
  label: "Data Query"
}
"OntologyExtractionRun": {
  label: "Extraction Run"
}
"OntologySdvSignOff": {
  label: "SDV Sign-Off"
}
"OntologyAuditEvent": {
  label: "Audit Event"
}
"OntologyPseudonymisedParticipant": {
  label: "Pseudonymised Participant"
}
"OntologyConsent": {
  label: "Consent"
}
"OntologyHumanVerification": {
  label: "Human Verification (Review Decision)"
}
"OntologyVisit": {
  label: "Visit"
}
"OntologyEnrolment": {
  label: "Enrolment"
}
"OntologyAiProposal": {
  label: "AI Proposal (Extraction)"
}
"OntologyStudy": {
  label: "Study"
}
"OntologyEvidenceSpan": {
  label: "Evidence Span"
}
"OntologySite": {
  label: "Site"
}
"OntologyEcrfField": {
  label: "eCRF Field Definition"
}
"OntologyObservation": {
  label: "Observation (Verified eCRF Value)"
}
"OntologySourceDocument": {
  label: "Source Document"
}

"OntologyStudy" -> "OntologySite": "conducted at"
"OntologyPatient" -> "OntologyPseudonymisedParticipant": "pseudonymised to (HMAC, T2)"
"OntologyPseudonymisedParticipant" -> "OntologyEnrolment": "participates via"
"OntologyEnrolment" -> "OntologyStudy": "enrols in"
"OntologyEnrolment" -> "OntologySite": "managed at"
"OntologyConsent" -> "OntologyEnrolment": "authorises participation & sharing"
"OntologyPseudonymisedParticipant" -> "OntologyVisit": "attends"
"OntologyPseudonymisedParticipant" -> "OntologySourceDocument": "has clinical records"
"OntologyStudy" -> "OntologyEcrfField": "defines form schema"
"OntologyConsent" -> "OntologyObservation": "filters permitted secondary use"
"OntologyVisit" -> "OntologyObservation": "contextualises"
"OntologyEcrfField" -> "OntologyObservation": "structures"
"OntologyObservation" -> "OntologySourceDocument": "traceable to"
"OntologyDataQuery" -> "OntologySite": "assigned to"
"OntologyDataQuery" -> "OntologyObservation": "challenges / tracks discrepancy on"
"OntologyExtractionRun" -> "OntologySourceDocument": "processes"
"OntologyExtractionRun" -> "OntologyAiProposal": "produces"
"OntologyAiProposal" -> "OntologyEcrfField": "targets"
"OntologyAiProposal" -> "OntologyEvidenceSpan": "grounded by"
"OntologyEvidenceSpan" -> "OntologySourceDocument": "exact offset quote in"
"OntologyHumanVerification" -> "OntologyObservation": "promotes verified value to"
"OntologyHumanVerification" -> "OntologyAiProposal": "Accept / Correct / Reject / Defer"
"OntologySdvSignOff" -> "OntologyObservation": "verifies against source (monitor-only)"
"OntologyAuditEvent" -> "OntologyConsent": "records consent & access checks"
"OntologyAuditEvent" -> "OntologyObservation": "records eCRF value change & SDV"
"OntologyAuditEvent" -> "OntologyAiProposal": "records AI proposal & model/prompt"
"OntologyAuditEvent" -> "OntologyHumanVerification": "records human decision"
`;case`ontology_standards`:return`direction: right

"OntologyPseudonymisedParticipant": {
  label: "Pseudonymised Participant"
}
"OntologyStudy": {
  label: "Study"
}
"OntologyAuditEvent": {
  label: "Audit Event"
}
"OntologyMappingVersion": {
  label: "Mapping Version & Loss Control"
}
"OntologyConsent": {
  label: "Consent"
}
"OntologyHumanVerification": {
  label: "Human Verification (Review Decision)"
}
"OntologyAiProposal": {
  label: "AI Proposal (Extraction)"
}
"OntologyEcrfField": {
  label: "eCRF Field Definition"
}
"OntologyEvidenceSpan": {
  label: "Evidence Span"
}
"OntologyObservation": {
  label: "Observation (Verified eCRF Value)"
}
"OntologySourceDocument": {
  label: "Source Document"
}
"OntologyTerminologySet": {
  label: "Clinical Terminologies"
  shape: cylinder
}
"OntologyFhirCanonical": {
  label: "FHIR R4 Canonical Model (DR-01)"
  shape: stored_data
}
"OntologyCdiscOdmSdtm": {
  label: "CDISC ODM / CDASH / SDTM"
  shape: stored_data
}
"OntologyOmopCdm": {
  label: "OMOP CDM (Derived Analytics)"
  shape: stored_data
}

"OntologyPseudonymisedParticipant" -> "OntologySourceDocument": "has clinical records"
"OntologyStudy" -> "OntologyEcrfField": "defines form schema"
"OntologyConsent" -> "OntologyObservation": "filters permitted secondary use"
"OntologyEcrfField" -> "OntologyObservation": "structures"
"OntologyObservation" -> "OntologySourceDocument": "traceable to"
"OntologyAiProposal" -> "OntologyEcrfField": "targets"
"OntologyAiProposal" -> "OntologyEvidenceSpan": "grounded by"
"OntologyEvidenceSpan" -> "OntologySourceDocument": "exact offset quote in"
"OntologyHumanVerification" -> "OntologyObservation": "promotes verified value to"
"OntologyHumanVerification" -> "OntologyAiProposal": "Accept / Correct / Reject / Defer"
"OntologyAuditEvent" -> "OntologyConsent": "records consent & access checks"
"OntologyAuditEvent" -> "OntologyObservation": "records eCRF value change & SDV"
"OntologyAuditEvent" -> "OntologyAiProposal": "records AI proposal & model/prompt"
"OntologyAuditEvent" -> "OntologyHumanVerification": "records human decision"
"OntologyStudy" -> "OntologyFhirCanonical": "ResearchStudy"
"OntologyPseudonymisedParticipant" -> "OntologyFhirCanonical": "Patient + ResearchSubject"
"OntologyConsent" -> "OntologyFhirCanonical": "Consent"
"OntologySourceDocument" -> "OntologyFhirCanonical": "DocumentReference"
"OntologyObservation" -> "OntologyFhirCanonical": "Observation / Condition / MedicationAdministration"
"OntologyAiProposal" -> "OntologyFhirCanonical": "Provenance + DocumentReference span ext."
"OntologyHumanVerification" -> "OntologyFhirCanonical": "Provenance (verified agent)"
"OntologyAuditEvent" -> "OntologyFhirCanonical": "AuditEvent (export)"
"OntologyEcrfField" -> "OntologyCdiscOdmSdtm": "ODM ItemDef + CDASH variable"
"OntologyObservation" -> "OntologyCdiscOdmSdtm": "ODM ClinicalData / SDTM domain (T5, verified only)"
"OntologyFhirCanonical" -> "OntologyCdiscOdmSdtm": "T5 Trial tabulation (FHIR + ODM def -> SDTM)"
"OntologyFhirCanonical" -> "OntologyOmopCdm": "T3/T6 Derived ETL (lossy; never operational input)"
"OntologyEcrfField" -> "OntologyTerminologySet": "binds allowed value sets"
"OntologyObservation" -> "OntologyTerminologySet": "coded with pinned concepts"
"OntologyAiProposal" -> "OntologyTerminologySet": "proposes candidate codes"
"OntologyMappingVersion" -> "OntologyFhirCanonical": "pins IG & profile versions (T1/T4)"
"OntologyMappingVersion" -> "OntologyCdiscOdmSdtm": "pins ODM/SDTM mapping & manifest (T5/T7)"
"OntologyMappingVersion" -> "OntologyOmopCdm": "pins OMOP ETL & loss reconciliation (T3/T6)"
"OntologyMappingVersion" -> "OntologyTerminologySet": "pins vocabulary edition dates"
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};