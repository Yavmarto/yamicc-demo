var e=e=>{switch(e){case`index`:return`@startuml
title "Landscape view"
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

skinparam person<<ResearchNurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<PrincipalInvestigator>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<ClinicalMonitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<StudyAdmin>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<HospitalEhr>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<Yamicc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OllamaRuntime>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<TerminologySources>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<Ontology>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
person "==Research Nurse / Coordinator\\n\\nReviews AI proposals in UI-005 (Accept, Correct, Reject, Defer), manages participant screening/enrolment, triggers FHIR sync and AI runs, closes queries, and exports verified data." <<ResearchNurse>> as ResearchNurse
person "==Principal Investigator (PI)\\n\\nOversees study KPIs and enrolment, reviews AI proposals, opens and closes data queries, inspects audit trail verification, and exports verified datasets." <<PrincipalInvestigator>> as PrincipalInvestigator
person "==Clinical Monitor (CRA)\\n\\nPerforms source data verification (SDV), opens and closes data queries, and inspects the hash-chained audit trail. Read-only for AI proposal review." <<ClinicalMonitor>> as ClinicalMonitor
person "==Study / Platform Admin\\n\\nOperates the local/hybrid stack, seeds synthetic study definitions, monitors FHIR integration runs, and verifies platform health." <<StudyAdmin>> as StudyAdmin
rectangle "==Hospital EHR & Clinical Systems\\n\\nHospital clinical source systems (e.g. ChipSoft HiX, Epic, lab, pathology, PACS). Read-only source of FHIR R4, HL7v2, CSV, and clinical documents; Yamicc never writes back to the EHR." <<HospitalEhr>> as HospitalEhr
rectangle "==Yamicc Clinical Research Platform\\n\\nAI-native clinical oncology research data platform (Demo v3). Combines FHIR R4 ingestion, pseudonymization, source-grounded AI extraction with human verification (UI-005), tamper-evident hash-chained audit, and verified-only CDISC ODM / FHIR R4 export." <<Yamicc>> as Yamicc
rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama · localhost:11434 · qwen2.5:7b-instruct]</size>\\n\\nLocal open-weight LLM server running on-machine with JSON-schema constrained output (temperature 0, seed 42). Zero external network egress." <<OllamaRuntime>> as OllamaRuntime
rectangle "==Sponsor / External EDC\\n\\nExternal clinical trial EDC or sponsor repository (e.g. REDCap, OpenClinica, Castor, LogiqSuite) receiving verified CDISC ODM 1.3.2 XML and FHIR R4 Bundles." <<ExternalEdc>> as ExternalEdc
rectangle "==Standard Terminologies\\n\\nClinical coding systems referenced in eCRF fields and mappings: SNOMED CT, LOINC, ICD-10, ICD-O-3, NCIt, RxNorm/ATC, HGNC/HGVS." <<TerminologySources>> as TerminologySources
rectangle "==Yamicc Clinical Research Domain Ontology" <<Ontology>> as Ontology

ResearchNurse .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>Reviews AI proposals, manages participants, triggers sync & exports
PrincipalInvestigator .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>Oversees study KPIs, reviews proposals, opens queries, exports data
ClinicalMonitor .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>Performs SDV, manages queries, verifies audit chain (read-only review)
StudyAdmin .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>Operates stack, seeds studies, monitors FHIR integrations
HospitalEhr .[#64748b,thickness=2].> Yamicc : <color:#64748b>Provides clinical records & documents (FHIR R4 / HL7v2 / CSV, read-only)
Yamicc .[#b45309,thickness=2].> OllamaRuntime : <color:#b45309>Requests local structured extraction (no external egress)
Yamicc .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>Exports verified CDISC ODM XML & FHIR R4 Bundles
Yamicc .[#64748b,thickness=2].> TerminologySources : <color:#64748b>Validates and maps coded clinical values (SNOMED, LOINC, ICD-O-3, NCIt)
@enduml
`;case`flow_ingest`:return`@startuml
title "Data Flow · 1. FHIR Ingest & Pseudonymisation"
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

skinparam person<<StudyAdmin>>{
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
skinparam rectangle<<YamiccBackendApiFhirIngest>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<HospitalEhr>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccHapiFhir>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<YamiccPostgresDbIngestPseudoDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<YamiccPostgresDbYammicOperationalDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccBackendApiAuditLedger>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDbAuditChainStore>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccBackendApiAiOrchestrator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
person "==Study / Platform Admin\\n\\nOperates the local/hybrid stack, seeds synthetic study definitions, monitors FHIR integration runs, and verifies platform health." <<StudyAdmin>> as StudyAdmin
rectangle "==Integrations Screen\\n<size:10>[app/lib/features/integrations/integrations_screen.dart]</size>\\n\\nDisplays HAPI FHIR connection status, sync run history, and triggers live FHIR R4 synchronization." <<YamiccFlutterAppIntegrationsScreen>> as YamiccFlutterAppIntegrationsScreen
rectangle "==API & SSE Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (Bearer JWT, camelCase JSON) and EventSource SSE subscriber for extraction run progress." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient
rectangle "==FHIR Ingest & Pseudonymizer\\n<size:10>[backend/app/ingest/routes.py, sync.py, fhir.py, pseudo.py]</size>\\n\\nPulls Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport resources from HAPI FHIR, pseudonymizes identifiers via pseudonym_map, stores fhir_fact/source_document, and queues AI runs." <<YamiccBackendApiFhirIngest>> as YamiccBackendApiFhirIngest
rectangle "==Hospital EHR & Clinical Systems\\n\\nHospital clinical source systems (e.g. ChipSoft HiX, Epic, lab, pathology, PACS). Read-only source of FHIR R4, HL7v2, CSV, and clinical documents; Yamicc never writes back to the EHR." <<HospitalEhr>> as HospitalEhr
database "==HAPI FHIR JPA R4\\n<size:10>[hapiproject/hapi · 127.0.0.1:8090/fhir (docker-compose.yml)]</size>\\n\\nLocal FHIR R4 server seeded by fhir-seed/load.py to simulate a hospital FHIR endpoint and receive exported QuestionnaireResponse/Observation/Provenance bundles." <<YamiccHapiFhir>> as YamiccHapiFhir
database "==Ingest & Pseudonym Tables\\n<size:10>[002_ingest.sql · fhir_sync_run, pseudonym_map, fhir_fact]</size>\\n\\nTracks FHIR synchronization runs, local-to-pseudonym ID mappings, and ingested FHIR clinical facts." <<YamiccPostgresDbIngestPseudoDb>> as YamiccPostgresDbIngestPseudoDb
database "==Operational & eCRF Tables\\n<size:10>[001_init.sql · study, site, app_user, participant, visit, ecrf_field, source_document, extraction_run, extraction, review_decision, ecrf_value, data_query]</size>\\n\\nStores study metadata, participants, visits, source documents, AI extraction runs/proposals, human review history, verified eCRF values, and data queries." <<YamiccPostgresDbYammicOperationalDb>> as YamiccPostgresDbYammicOperationalDb
rectangle "==Hash-Chained Audit Ledger\\n<size:10>[backend/app/audit.py]</size>\\n\\nAppends canonical JSON events under pg_advisory_xact_lock with SHA-256 chaining (prev_hash -> hash) and verifies full chain integrity via GET /audit/verify." <<YamiccBackendApiAuditLedger>> as YamiccBackendApiAuditLedger
database "==Append-Only Audit Chain\\n<size:10>[001_init.sql, 003_audit_grants.sql · audit_event + immutability trigger]</size>\\n\\nHash-chained audit_event table protected by PostgreSQL triggers blocking UPDATE, DELETE, and TRUNCATE, with optional off-DB head-hash anchor." <<YamiccPostgresDbAuditChainStore>> as YamiccPostgresDbAuditChainStore
rectangle "==AI Run Queue & Span Validator\\n<size:10>[backend/app/ai/routes.py, span.py, registry.py, terminology.py]</size>\\n\\nQueues extraction runs, serves prompt registry (extract_v1..v4) and eval metrics, and enforces HTTP 422 evidence-span matching against stored source_document text." <<YamiccBackendApiAiOrchestrator>> as YamiccBackendApiAiOrchestrator

StudyAdmin .[#8D8D8D,thickness=2].> YamiccFlutterAppIntegrationsScreen : <color:#8D8D8D>1. Clicks Sync FHIR arrivals
YamiccFlutterAppIntegrationsScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>2. Triggers POST /integrations/fhir/sync
YamiccFlutterAppApiClient .[#8D8D8D,thickness=2].> YamiccBackendApiFhirIngest : <color:#8D8D8D>3. Authenticated sync request (Bearer JWT)
HospitalEhr .[#64748b,thickness=2].> YamiccHapiFhir : <color:#64748b>4. Clinical Patient, DocumentReference, Observation & Condition seeded/exposed (read-only)
YamiccBackendApiFhirIngest .[#3b82f6,thickness=2].> YamiccHapiFhir : <color:#3b82f6>5. Queries FHIR R4 resources (Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport)
YamiccBackendApiFhirIngest .[#8D8D8D,thickness=2].> YamiccPostgresDbIngestPseudoDb : <color:#8D8D8D>6. Maps hospital IDs -> GBM-NL-00x in pseudonym_map & stores fhir_fact / fhir_sync_run
YamiccBackendApiFhirIngest .[#8D8D8D,thickness=2].> YamiccPostgresDbYammicOperationalDb : <color:#8D8D8D>7. Upserts participant & source_document (with SHA-256 hash)
YamiccBackendApiFhirIngest .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>8. Records fhir.sync audit event
YamiccBackendApiAuditLedger .[#15803d,thickness=2].> YamiccPostgresDbAuditChainStore : <color:#15803d>9. Appends hash-chained audit_event
YamiccBackendApiFhirIngest .[#b45309,thickness=2].> YamiccBackendApiAiOrchestrator : <color:#b45309>10. Auto-queues extraction_run for new documents
@enduml
`;case`flow_screening_enrolment`:return`@startuml
title "Data Flow · 2. Screening & Enrolment"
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

skinparam person<<ResearchNurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppDashboardScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppApiClient>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiStudyReviewRouter>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDbYammicOperationalDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<ClinicalMonitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppParticipantScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAuditLedger>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
person "==Research Nurse / Coordinator\\n\\nReviews AI proposals in UI-005 (Accept, Correct, Reject, Defer), manages participant screening/enrolment, triggers FHIR sync and AI runs, closes queries, and exports verified data." <<ResearchNurse>> as ResearchNurse
rectangle "==Dashboard Screen\\n<size:10>[app/lib/features/dashboard/dashboard_screen.dart]</size>\\n\\nDisplays SQL-computed study KPIs: enrolment vs target, eCRF completeness, AI acceptance rate, needs-attention count, open queries, SDV progress, and audit count." <<YamiccFlutterAppDashboardScreen>> as YamiccFlutterAppDashboardScreen
rectangle "==API & SSE Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (Bearer JWT, camelCase JSON) and EventSource SSE subscriber for extraction run progress." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient
rectangle "==Study, Review & Query Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nHandles /studies/{id}/dashboard, /participants, /ecrf, /extractions/{eid}/decision (Accept/Correct/Reject/Defer), monitor-only /sdv, /queries, and SSE /runs/{rid}/events." <<YamiccBackendApiStudyReviewRouter>> as YamiccBackendApiStudyReviewRouter
database "==Operational & eCRF Tables\\n<size:10>[001_init.sql · study, site, app_user, participant, visit, ecrf_field, source_document, extraction_run, extraction, review_decision, ecrf_value, data_query]</size>\\n\\nStores study metadata, participants, visits, source documents, AI extraction runs/proposals, human review history, verified eCRF values, and data queries." <<YamiccPostgresDbYammicOperationalDb>> as YamiccPostgresDbYammicOperationalDb
person "==Clinical Monitor (CRA)\\n\\nPerforms source data verification (SDV), opens and closes data queries, and inspects the hash-chained audit trail. Read-only for AI proposal review." <<ClinicalMonitor>> as ClinicalMonitor
rectangle "==Participants & eCRF Screen\\n<size:10>[app/lib/features/participant/participant_screen.dart]</size>\\n\\nLists pseudonymised participants (GBM-NL-00x), visits, screening/enrolment status, source documents, verified eCRF values, and monitor SDV actions." <<YamiccFlutterAppParticipantScreen>> as YamiccFlutterAppParticipantScreen
rectangle "==Hash-Chained Audit Ledger\\n<size:10>[backend/app/audit.py]</size>\\n\\nAppends canonical JSON events under pg_advisory_xact_lock with SHA-256 chaining (prev_hash -> hash) and verifies full chain integrity via GET /audit/verify." <<YamiccBackendApiAuditLedger>> as YamiccBackendApiAuditLedger

ResearchNurse .[#8D8D8D,thickness=2].> YamiccFlutterAppDashboardScreen : <color:#8D8D8D>1. Opens study dashboard (enrolment vs target, completeness)
YamiccFlutterAppDashboardScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>2. GET /studies/{study_id}/dashboard
YamiccFlutterAppApiClient .[#8D8D8D,thickness=2].> YamiccBackendApiStudyReviewRouter : <color:#8D8D8D>3. Fetches SQL-computed KPIs & alerts
YamiccBackendApiStudyReviewRouter .[#8D8D8D,thickness=2].> YamiccPostgresDbYammicOperationalDb : <color:#8D8D8D>4. Queries study, site, participant, ecrf_value & data_query
ResearchNurse .[#8D8D8D,thickness=2].> YamiccFlutterAppParticipantScreen : <color:#8D8D8D>5. Opens participant record (GBM-NL-00x) for screening & visit status
YamiccFlutterAppParticipantScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>6. GET /participants/{pid} & /participants/{pid}/ecrf
YamiccFlutterAppApiClient .[#8D8D8D,thickness=2].> YamiccBackendApiStudyReviewRouter : <color:#8D8D8D>7. Loads pseudonymised participant, visits & eCRF state
ClinicalMonitor .[#8D8D8D,thickness=2].> YamiccFlutterAppParticipantScreen : <color:#8D8D8D>8. Performs Source Data Verification (SDV) on verified eCRF field
YamiccFlutterAppParticipantScreen .[#8D8D8D,thickness=2].> YamiccBackendApiStudyReviewRouter : <color:#8D8D8D>9. POST /participants/{pid}/ecrf/{field}/sdv (monitor-only RBAC)
YamiccBackendApiStudyReviewRouter .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>10. Logs SDV verification in hash-chained audit ledger
@enduml
`;case`flow_governance`:return`@startuml
title "Data Flow · 3. Access Governance"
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

skinparam person<<PrincipalInvestigator>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppSessionAuth>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAuthSecurity>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppApiClient>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiApiGateway>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiFhirIngest>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccHapiFhir>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<YamiccPostgresDbIngestPseudoDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccBackendApiAuditLedger>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDbAuditChainStore>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
person "==Principal Investigator (PI)\\n\\nOversees study KPIs and enrolment, reviews AI proposals, opens and closes data queries, inspects audit trail verification, and exports verified datasets." <<PrincipalInvestigator>> as PrincipalInvestigator
rectangle "==Session & Login\\n<size:10>[app/lib/data/session.dart, features/login/login_screen.dart]</size>\\n\\nManages JWT session state, user role (nurse/pi/monitor), and read-only offline snapshot fallback." <<YamiccFlutterAppSessionAuth>> as YamiccFlutterAppSessionAuth
rectangle "==Auth & RBAC Security\\n<size:10>[backend/app/security.py]</size>\\n\\nPBKDF2 password hashing, HS256 JWT (8h), and server-side role enforcement for nurse, pi, monitor, and service accounts." <<YamiccBackendApiAuthSecurity>> as YamiccBackendApiAuthSecurity
rectangle "==API & SSE Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (Bearer JWT, camelCase JSON) and EventSource SSE subscriber for extraction run progress." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient
rectangle "==FastAPI App & OpenAPI Contract\\n<size:10>[backend/app/main.py, schemas.py, export_openapi.py]</size>\\n\\nEntry point wiring routers, CORS middleware, camelCase Pydantic schemas, and committed backend/openapi.json contract." <<YamiccBackendApiApiGateway>> as YamiccBackendApiApiGateway
rectangle "==FHIR Ingest & Pseudonymizer\\n<size:10>[backend/app/ingest/routes.py, sync.py, fhir.py, pseudo.py]</size>\\n\\nPulls Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport resources from HAPI FHIR, pseudonymizes identifiers via pseudonym_map, stores fhir_fact/source_document, and queues AI runs." <<YamiccBackendApiFhirIngest>> as YamiccBackendApiFhirIngest
database "==HAPI FHIR JPA R4\\n<size:10>[hapiproject/hapi · 127.0.0.1:8090/fhir (docker-compose.yml)]</size>\\n\\nLocal FHIR R4 server seeded by fhir-seed/load.py to simulate a hospital FHIR endpoint and receive exported QuestionnaireResponse/Observation/Provenance bundles." <<YamiccHapiFhir>> as YamiccHapiFhir
database "==Ingest & Pseudonym Tables\\n<size:10>[002_ingest.sql · fhir_sync_run, pseudonym_map, fhir_fact]</size>\\n\\nTracks FHIR synchronization runs, local-to-pseudonym ID mappings, and ingested FHIR clinical facts." <<YamiccPostgresDbIngestPseudoDb>> as YamiccPostgresDbIngestPseudoDb
rectangle "==Hash-Chained Audit Ledger\\n<size:10>[backend/app/audit.py]</size>\\n\\nAppends canonical JSON events under pg_advisory_xact_lock with SHA-256 chaining (prev_hash -> hash) and verifies full chain integrity via GET /audit/verify." <<YamiccBackendApiAuditLedger>> as YamiccBackendApiAuditLedger
database "==Append-Only Audit Chain\\n<size:10>[001_init.sql, 003_audit_grants.sql · audit_event + immutability trigger]</size>\\n\\nHash-chained audit_event table protected by PostgreSQL triggers blocking UPDATE, DELETE, and TRUNCATE, with optional off-DB head-hash anchor." <<YamiccPostgresDbAuditChainStore>> as YamiccPostgresDbAuditChainStore

PrincipalInvestigator .[#8D8D8D,thickness=2].> YamiccFlutterAppSessionAuth : <color:#8D8D8D>1. Signs in with role credentials (nurse / pi / monitor)
YamiccFlutterAppSessionAuth .[#8D8D8D,thickness=2].> YamiccBackendApiAuthSecurity : <color:#8D8D8D>2. POST /auth/login (PBKDF2 verification -> HS256 JWT, 8h)
YamiccFlutterAppApiClient .[#3b82f6,thickness=2].> YamiccBackendApiApiGateway : <color:#3b82f6>3. Sends Bearer JWT on every API & SSE request (TB1)
YamiccBackendApiApiGateway .[#3b82f6,thickness=2].> YamiccBackendApiAuthSecurity : <color:#3b82f6>4. Enforces role permissions server-side (monitor blocked from review; service restricted to runs)
YamiccBackendApiFhirIngest .[#3b82f6,thickness=2].> YamiccHapiFhir : <color:#3b82f6>5. Pulls FHIR resources read-only (no Consent check in the demo)
YamiccBackendApiFhirIngest .[#8D8D8D,thickness=2].> YamiccPostgresDbIngestPseudoDb : <color:#8D8D8D>6. Enforces pseudonymization boundary (hospital identifiers isolated in pseudonym_map)
YamiccBackendApiAuthSecurity .[#8D8D8D,thickness=2].> YamiccBackendApiAuditLedger : <color:#8D8D8D>7. Records actor, role, and action provenance on every governed mutation
YamiccBackendApiAuditLedger .[#15803d,thickness=2].> YamiccPostgresDbAuditChainStore : <color:#15803d>8. Persists immutable governance trail
@enduml
`;case`flow_ai_verify`:return`@startuml
title "Data Flow · 4. AI Proposal -> Human Verification (UI-005)"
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

skinparam person<<ResearchNurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppParticipantScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAiOrchestrator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerWorkerLoop>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiApiGateway>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerOllamaProvider>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<OllamaRuntime>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccAiWorkerRulesProvider>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDbYammicOperationalDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccBackendApiStudyReviewRouter>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppReviewWorkspace>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAuditLedger>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
person "==Research Nurse / Coordinator\\n\\nReviews AI proposals in UI-005 (Accept, Correct, Reject, Defer), manages participant screening/enrolment, triggers FHIR sync and AI runs, closes queries, and exports verified data." <<ResearchNurse>> as ResearchNurse
rectangle "==Participants & eCRF Screen\\n<size:10>[app/lib/features/participant/participant_screen.dart]</size>\\n\\nLists pseudonymised participants (GBM-NL-00x), visits, screening/enrolment status, source documents, verified eCRF values, and monitor SDV actions." <<YamiccFlutterAppParticipantScreen>> as YamiccFlutterAppParticipantScreen
rectangle "==AI Run Queue & Span Validator\\n<size:10>[backend/app/ai/routes.py, span.py, registry.py, terminology.py]</size>\\n\\nQueues extraction runs, serves prompt registry (extract_v1..v4) and eval metrics, and enforces HTTP 422 evidence-span matching against stored source_document text." <<YamiccBackendApiAiOrchestrator>> as YamiccBackendApiAiOrchestrator
rectangle "==Worker Polling Loop & API Client\\n<size:10>[backend/app/ai/service.py, client.py, __main__.py]</size>\\n\\nPolls GET /runs?status=queued, fetches source documents and eCRF fields, runs extraction with automatic fallback, and posts proposal batches." <<YamiccAiWorkerWorkerLoop>> as YamiccAiWorkerWorkerLoop
rectangle "==FastAPI App & OpenAPI Contract\\n<size:10>[backend/app/main.py, schemas.py, export_openapi.py]</size>\\n\\nEntry point wiring routers, CORS middleware, camelCase Pydantic schemas, and committed backend/openapi.json contract." <<YamiccBackendApiApiGateway>> as YamiccBackendApiApiGateway
rectangle "==Ollama LLM Provider\\n<size:10>[backend/app/ai/providers/ollama.py]</size>\\n\\nCalls local Ollama qwen2.5:7b-instruct with structured JSON schema, versioned prompt extract_v4, and confidence caps (0.45 hedged, 0.35 unsupported)." <<YamiccAiWorkerOllamaProvider>> as YamiccAiWorkerOllamaProvider
rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama · localhost:11434 · qwen2.5:7b-instruct]</size>\\n\\nLocal open-weight LLM server running on-machine with JSON-schema constrained output (temperature 0, seed 42). Zero external network egress." <<OllamaRuntime>> as OllamaRuntime
rectangle "==Deterministic Rules Provider\\n<size:10>[backend/app/ai/providers/rules.py]</size>\\n\\nOffline regex and terminology extractor (<10 ms/doc) used as deterministic baseline and automatic fallback if Ollama is unreachable or times out." <<YamiccAiWorkerRulesProvider>> as YamiccAiWorkerRulesProvider
database "==Operational & eCRF Tables\\n<size:10>[001_init.sql · study, site, app_user, participant, visit, ecrf_field, source_document, extraction_run, extraction, review_decision, ecrf_value, data_query]</size>\\n\\nStores study metadata, participants, visits, source documents, AI extraction runs/proposals, human review history, verified eCRF values, and data queries." <<YamiccPostgresDbYammicOperationalDb>> as YamiccPostgresDbYammicOperationalDb
rectangle "==Study, Review & Query Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nHandles /studies/{id}/dashboard, /participants, /ecrf, /extractions/{eid}/decision (Accept/Correct/Reject/Defer), monitor-only /sdv, /queries, and SSE /runs/{rid}/events." <<YamiccBackendApiStudyReviewRouter>> as YamiccBackendApiStudyReviewRouter
rectangle "==AI Review Workspace (UI-005)\\n<size:10>[app/lib/features/review/review_screen.dart, review_store.dart]</size>\\n\\nThree-column HITL review screen: source document with highlighted evidence spans, AI proposals with confidence/abstention badges, and target eCRF field actions (Accept, Correct, Reject, Defer)." <<YamiccFlutterAppReviewWorkspace>> as YamiccFlutterAppReviewWorkspace
rectangle "==Hash-Chained Audit Ledger\\n<size:10>[backend/app/audit.py]</size>\\n\\nAppends canonical JSON events under pg_advisory_xact_lock with SHA-256 chaining (prev_hash -> hash) and verifies full chain integrity via GET /audit/verify." <<YamiccBackendApiAuditLedger>> as YamiccBackendApiAuditLedger

ResearchNurse .[#8D8D8D,thickness=2].> YamiccFlutterAppParticipantScreen : <color:#8D8D8D>1. Queues extraction (POST /participants/{pid}/extract)
YamiccFlutterAppParticipantScreen .[#8D8D8D,thickness=2].> YamiccBackendApiAiOrchestrator : <color:#8D8D8D>2. Creates queued extraction_run
YamiccAiWorkerWorkerLoop .[#b45309,thickness=2].> YamiccBackendApiApiGateway : <color:#b45309>3. Polls GET /runs?status=queued & reads source document (service JWT, TB4)
YamiccAiWorkerWorkerLoop .[#3b82f6,thickness=2].> YamiccAiWorkerOllamaProvider : <color:#3b82f6>4. Runs structured extraction (prompt extract_v4, temp 0, confidence caps)
YamiccAiWorkerOllamaProvider .[#b45309,thickness=2].> OllamaRuntime : <color:#b45309>5. Local inference qwen2.5:7b-instruct (localhost:11434)
YamiccAiWorkerWorkerLoop .[#3b82f6,thickness=2].> YamiccAiWorkerRulesProvider : <color:#3b82f6>6. Automatic fallback if Ollama is unavailable or times out (240s)
YamiccAiWorkerWorkerLoop .[#8D8D8D,thickness=2].> YamiccBackendApiAiOrchestrator : <color:#8D8D8D>7. POST /runs/{id}/extractions (proposals + evidence spans)
YamiccBackendApiAiOrchestrator .[#8D8D8D,thickness=2].> YamiccPostgresDbYammicOperationalDb : <color:#8D8D8D>8. Verifies exact quote span in source_document (HTTP 422 on mismatch) & stores proposals
YamiccBackendApiStudyReviewRouter .[#8D8D8D,thickness=2].> YamiccFlutterAppReviewWorkspace : <color:#8D8D8D>9. Streams run progress over SSE (/runs/{rid}/events)
ResearchNurse .[#8D8D8D,thickness=2].> YamiccFlutterAppReviewWorkspace : <color:#8D8D8D>10. Inspects highlighted span & submits Accept / Correct / Reject / Defer
YamiccFlutterAppReviewWorkspace .[#8D8D8D,thickness=2].> YamiccBackendApiStudyReviewRouter : <color:#8D8D8D>11. POST /extractions/{eid}/decision
YamiccBackendApiStudyReviewRouter .[#8D8D8D,thickness=2].> YamiccPostgresDbYammicOperationalDb : <color:#8D8D8D>12. Writes review_decision & updates verified ecrf_value in one DB transaction
YamiccBackendApiStudyReviewRouter .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>13. Logs extraction.decision + ecrf.value_set/cleared (source=human + AI model/prompt)
@enduml
`;case`flow_export`:return`@startuml
title "Data Flow · 5. Export CDISC ODM & FHIR R4"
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

skinparam person<<PrincipalInvestigator>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppExportScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppApiClient>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiExportEngine>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDbYammicOperationalDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccHapiFhir>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<YamiccBackendApiAuditLedger>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDbAuditChainStore>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
person "==Principal Investigator (PI)\\n\\nOversees study KPIs and enrolment, reviews AI proposals, opens and closes data queries, inspects audit trail verification, and exports verified datasets." <<PrincipalInvestigator>> as PrincipalInvestigator
rectangle "==Export Screen\\n<size:10>[app/lib/features/export/export_screen.dart]</size>\\n\\nDownloads verified-only CDISC ODM 1.3.2 XML per study and FHIR R4 Bundles per participant, or pushes verified bundles to HAPI FHIR." <<YamiccFlutterAppExportScreen>> as YamiccFlutterAppExportScreen
rectangle "==API & SSE Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (Bearer JWT, camelCase JSON) and EventSource SSE subscriber for extraction run progress." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient
rectangle "==ODM & FHIR Export Engine\\n<size:10>[backend/app/export/routes.py, odm.py, fhir_export.py]</size>\\n\\nExports verified eCRF values only (never unverified AI proposals) as XSD-validated CDISC ODM 1.3.2 XML and FHIR R4 QuestionnaireResponse/Observation/Provenance Bundles." <<YamiccBackendApiExportEngine>> as YamiccBackendApiExportEngine
database "==Operational & eCRF Tables\\n<size:10>[001_init.sql · study, site, app_user, participant, visit, ecrf_field, source_document, extraction_run, extraction, review_decision, ecrf_value, data_query]</size>\\n\\nStores study metadata, participants, visits, source documents, AI extraction runs/proposals, human review history, verified eCRF values, and data queries." <<YamiccPostgresDbYammicOperationalDb>> as YamiccPostgresDbYammicOperationalDb
rectangle "==Sponsor / External EDC\\n\\nExternal clinical trial EDC or sponsor repository (e.g. REDCap, OpenClinica, Castor, LogiqSuite) receiving verified CDISC ODM 1.3.2 XML and FHIR R4 Bundles." <<ExternalEdc>> as ExternalEdc
database "==HAPI FHIR JPA R4\\n<size:10>[hapiproject/hapi · 127.0.0.1:8090/fhir (docker-compose.yml)]</size>\\n\\nLocal FHIR R4 server seeded by fhir-seed/load.py to simulate a hospital FHIR endpoint and receive exported QuestionnaireResponse/Observation/Provenance bundles." <<YamiccHapiFhir>> as YamiccHapiFhir
rectangle "==Hash-Chained Audit Ledger\\n<size:10>[backend/app/audit.py]</size>\\n\\nAppends canonical JSON events under pg_advisory_xact_lock with SHA-256 chaining (prev_hash -> hash) and verifies full chain integrity via GET /audit/verify." <<YamiccBackendApiAuditLedger>> as YamiccBackendApiAuditLedger
database "==Append-Only Audit Chain\\n<size:10>[001_init.sql, 003_audit_grants.sql · audit_event + immutability trigger]</size>\\n\\nHash-chained audit_event table protected by PostgreSQL triggers blocking UPDATE, DELETE, and TRUNCATE, with optional off-DB head-hash anchor." <<YamiccPostgresDbAuditChainStore>> as YamiccPostgresDbAuditChainStore

PrincipalInvestigator .[#8D8D8D,thickness=2].> YamiccFlutterAppExportScreen : <color:#8D8D8D>1. Requests study ODM XML or participant FHIR R4 export
YamiccFlutterAppExportScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>2. GET /studies/{id}/export/odm or /participants/{pid}/export/fhir
YamiccFlutterAppApiClient .[#8D8D8D,thickness=2].> YamiccBackendApiExportEngine : <color:#8D8D8D>3. Authenticated export request
YamiccBackendApiExportEngine .[#8D8D8D,thickness=2].> YamiccPostgresDbYammicOperationalDb : <color:#8D8D8D>4. Reads verified ecrf_value, ecrf_field (CDISC OIDs) & review provenance only
YamiccBackendApiExportEngine .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>5. Streams XSD-validated CDISC ODM 1.3.2 XML & FHIR R4 Bundle (TB6)
YamiccBackendApiExportEngine .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>6. Optional POST /export/fhir/push -> QuestionnaireResponse, Observation & Provenance
YamiccBackendApiExportEngine .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>7. Logs export.odm / export.fhir event with actor & timestamp
YamiccBackendApiAuditLedger .[#15803d,thickness=2].> YamiccPostgresDbAuditChainStore : <color:#15803d>8. Appends hash-chained audit_event
@enduml
`;case`flow_audit`:return`@startuml
title "Data Flow · 6. Tamper-Evident Audit & Chain Verification"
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

skinparam rectangle<<YamiccBackendApiStudyReviewRouter>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAuditLedger>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDbAuditChainStore>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<ClinicalMonitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppAuditScreen>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppApiClient>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
rectangle "==Study, Review & Query Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nHandles /studies/{id}/dashboard, /participants, /ecrf, /extractions/{eid}/decision (Accept/Correct/Reject/Defer), monitor-only /sdv, /queries, and SSE /runs/{rid}/events." <<YamiccBackendApiStudyReviewRouter>> as YamiccBackendApiStudyReviewRouter
rectangle "==Hash-Chained Audit Ledger\\n<size:10>[backend/app/audit.py]</size>\\n\\nAppends canonical JSON events under pg_advisory_xact_lock with SHA-256 chaining (prev_hash -> hash) and verifies full chain integrity via GET /audit/verify." <<YamiccBackendApiAuditLedger>> as YamiccBackendApiAuditLedger
database "==Append-Only Audit Chain\\n<size:10>[001_init.sql, 003_audit_grants.sql · audit_event + immutability trigger]</size>\\n\\nHash-chained audit_event table protected by PostgreSQL triggers blocking UPDATE, DELETE, and TRUNCATE, with optional off-DB head-hash anchor." <<YamiccPostgresDbAuditChainStore>> as YamiccPostgresDbAuditChainStore
person "==Clinical Monitor (CRA)\\n\\nPerforms source data verification (SDV), opens and closes data queries, and inspects the hash-chained audit trail. Read-only for AI proposal review." <<ClinicalMonitor>> as ClinicalMonitor
rectangle "==Audit Trail Screen\\n<size:10>[app/lib/features/audit/audit_screen.dart]</size>\\n\\nPaginated audit log viewer with actor/source/model provenance and one-click SHA-256 chain integrity verification." <<YamiccFlutterAppAuditScreen>> as YamiccFlutterAppAuditScreen
rectangle "==API & SSE Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (Bearer JWT, camelCase JSON) and EventSource SSE subscriber for extraction run progress." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient

YamiccBackendApiStudyReviewRouter .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>1. Emits mutation payload (actor, role, action, before/after, source, model, promptVersion)
YamiccBackendApiAuditLedger .[#15803d,thickness=2].> YamiccPostgresDbAuditChainStore : <color:#15803d>2. Acquires pg_advisory_xact_lock, hashes prev_hash + canonical JSON -> INSERT audit_event
ClinicalMonitor .[#8D8D8D,thickness=2].> YamiccFlutterAppAuditScreen : <color:#8D8D8D>3. Opens Audit Trail & clicks Verify Chain
YamiccFlutterAppAuditScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>4. GET /audit & GET /audit/verify
YamiccFlutterAppApiClient .[#8D8D8D,thickness=2].> YamiccBackendApiAuditLedger : <color:#8D8D8D>5. Requests full chain walk
YamiccBackendApiAuditLedger .[#15803d,thickness=2].> YamiccPostgresDbAuditChainStore : <color:#15803d>6. Recomputes SHA-256 links from genesis (64 zeros) to headHash
YamiccBackendApiAuditLedger .[#8D8D8D,thickness=2].> YamiccFlutterAppAuditScreen : <color:#8D8D8D>7. Returns {ok, count, brokenSeq, headHash}
@enduml
`;case`ontology_overview`:return`@startuml
title "Domain Ontology · Full Clinical Research & AI Verification Model"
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

skinparam rectangle<<OntologySite>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyStudy>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyAuditEvent>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyEvidenceSpan>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologySdv>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyDataQuery>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyProvenance>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyMappingSpec>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyPatient>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyVerificationDecision>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<OntologyConsent>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyCondition>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyMedicationAdmin>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyProcedure>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyObservation>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyEnrolment>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologySpecimen>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam database<<OntologyTerminologyStandard>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<OntologyVisit>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologySourceDocument>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyExtractionRun>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam database<<OntologyFhirR4Standard>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<OntologyAiProposal>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam database<<OntologyOmopCdmStandard>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<OntologyEcrfField>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam database<<OntologyCdiscStandard>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "Yamicc Clinical Research Domain Ontology" <<Ontology>> as Ontology {
  skinparam RectangleBorderColor<<Ontology>> #3b82f6
  skinparam RectangleFontColor<<Ontology>> #3b82f6
  skinparam RectangleBorderStyle<<Ontology>> dashed

  rectangle "==Site\\n\\nParticipating clinical institution or hospital node (e.g. Erasmus MC, UMC Utrecht, Amsterdam UMC)." <<OntologySite>> as OntologySite
  rectangle "==Study\\n\\nClinical research protocol or registry study with versioned ODM-shaped form definitions, milestones, and target enrolment." <<OntologyStudy>> as OntologyStudy
  rectangle "==AuditEvent\\n\\nAppend-only, SHA-256 hash-chained operational record of every creation, AI proposal, human decision, SDV, sync, and export." <<OntologyAuditEvent>> as OntologyAuditEvent
  rectangle "==EvidenceSpan\\n\\nExact character offset [start, end] and verbatim quote verified against SourceDocument text (HTTP 422 if mismatched)." <<OntologyEvidenceSpan>> as OntologyEvidenceSpan
  rectangle "==SourceDataVerification (SDV)\\n\\nMonitor-only verification attesting that a verified Observation matches primary hospital source documentation." <<OntologySdv>> as OntologySdv
  rectangle "==DataQuery\\n\\nOpen or closed discrepancy query raised by PI or Monitor on a participant eCRF field." <<OntologyDataQuery>> as OntologyDataQuery
  rectangle "==Provenance\\n\\nMandatory lineage record capturing source document, AI model/prompt version, evidence span, and human verifier for every derived value." <<OntologyProvenance>> as OntologyProvenance
  rectangle "==MappingSpec\\n\\nSemver-versioned transformation specification (T1–T7) with pinned code-system versions and explicit information-loss class (LOSSLESS, LOSSY-DOCUMENTED, UNMAPPED, UNMAPPABLE-TERM)." <<OntologyMappingSpec>> as OntologyMappingSpec
  rectangle "==Patient\\n\\nPseudonymised individual receiving care (e.g. GBM-NL-00x). Direct identifiers stay inside the hospital node (Zone Z1)." <<OntologyPatient>> as OntologyPatient
  rectangle "==VerificationDecision\\n\\nHuman review action (Accept, Correct, Reject, Defer) by Nurse or PI that gates promotion of an AiProposal into a verified Observation." <<OntologyVerificationDecision>> as OntologyVerificationDecision
  rectangle "==Consent\\n\\nGranular, revocable participant permission governing data sharing, purpose, and institutional access (enforced by policy engine)." <<OntologyConsent>> as OntologyConsent
  rectangle "==Condition\\n\\nOncology diagnosis, histology, grade, and stage (mCODE PrimaryCancerCondition / ICD-O-3 / SNOMED CT)." <<OntologyCondition>> as OntologyCondition
  rectangle "==MedicationAdministration\\n\\nRecorded clinical treatment exposure (chemotherapy, targeted therapy, dose/cycle) rather than self-reported medication." <<OntologyMedicationAdmin>> as OntologyMedicationAdmin
  rectangle "==Procedure\\n\\nClinical intervention such as surgical resection or biopsy linked to study visits and specimens." <<OntologyProcedure>> as OntologyProcedure
  rectangle "==Observation (Verified eCRF Value)\\n\\nHuman-verified clinical data point (labs, MGMT methylation, KPS, dates) linked to source document, coding, and provenance." <<OntologyObservation>> as OntologyObservation
  rectangle "==Enrolment (ResearchSubject)\\n\\nAssociation linking a Patient to a Study at a Site, tracking screening, enrolment, active treatment, and follow-up lifecycle." <<OntologyEnrolment>> as OntologyEnrolment
  rectangle "==Specimen\\n\\nBiological sample (tumour tissue, biobank material) linked to pathology documents and biomarker observations." <<OntologySpecimen>> as OntologySpecimen
  database "==Terminology Systems\\n\\nPinned clinical vocabularies served via FHIR terminology operations: SNOMED CT, LOINC, ICD-10, ICD-O-3, NCIt, RxNorm/ATC, HGNC/HGVS." <<OntologyTerminologyStandard>> as OntologyTerminologyStandard
  rectangle "==Visit\\n\\nScheduled or unscheduled clinical study encounter (e.g. Screening, Baseline, Follow-up) anchoring form capture." <<OntologyVisit>> as OntologyVisit
  rectangle "==SourceDocument\\n\\nClinical free-text or structured report (pathology, radiology/MRI, surgery note) stored with SHA-256 content hash." <<OntologySourceDocument>> as OntologySourceDocument
  rectangle "==ExtractionRun\\n\\nTracked execution of an AI provider (ollama or rules) over a participant or document with pinned model and prompt SHA-256 version." <<OntologyExtractionRun>> as OntologyExtractionRun
  database "==HL7 FHIR R4 (+ mCODE / Nictiz zib)\\n\\nD9 Canonical Operational Model (DR-01): ResearchStudy, ResearchSubject, Patient, Questionnaire/Response, Observation, Condition, MedicationAdministration, Procedure, Specimen, DocumentReference, Consent, Provenance, AuditEvent." <<OntologyFhirR4Standard>> as OntologyFhirR4Standard
  rectangle "==AiProposal (Extraction)\\n\\nUntrusted candidate value or abstention produced by AI with confidence score, proposed terminology code, and review state. Never exported unverified." <<OntologyAiProposal>> as OntologyAiProposal
  database "==OMOP CDM (+ Oncology Ext)\\n\\nD9 Derived Observational/Federated View (T3/T6): PERSON, VISIT_OCCURRENCE, CONDITION_OCCURRENCE, MEASUREMENT, OBSERVATION, DRUG_EXPOSURE, PROCEDURE_OCCURRENCE, SPECIMEN. Never an operational input." <<OntologyOmopCdmStandard>> as OntologyOmopCdmStandard
  rectangle "==EcrfField\\n\\nVersioned study data element definition carrying value type, terminology binding, and CDISC ODM/CDASH/SDTM metadata." <<OntologyEcrfField>> as OntologyEcrfField
  database "==CDISC (ODM / CDASH / SDTM / ADaM)\\n\\nD9 Study Definition (ODM/CDASH) & Derived Regulatory Tabulation View (T5/T7: SDTM domains DM, AE, MH, LB, VS, DS, EX, TU/TR/RS; ADaM deferred to post-Phase 1)." <<OntologyCdiscStandard>> as OntologyCdiscStandard
}

OntologyPatient .[#AC4D39,thickness=2].> OntologyConsent : <color:#AC4D39>grants / revokes
OntologyPatient .[#3b82f6,thickness=2].> OntologyEnrolment : <color:#3b82f6>enrolled via
OntologyPatient .[#3b82f6,thickness=2].> OntologySourceDocument : <color:#3b82f6>described by
OntologyPatient .[#3b82f6,thickness=2].> OntologyCondition : <color:#3b82f6>diagnosed with
OntologyPatient .[#3b82f6,thickness=2].> OntologyMedicationAdmin : <color:#3b82f6>receives
OntologyPatient .[#3b82f6,thickness=2].> OntologyProcedure : <color:#3b82f6>undergoes
OntologyPatient .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Patient (pseudonymised)
OntologySite .[#3b82f6,thickness=2].> OntologyPatient : <color:#3b82f6>hosts pseudonymised identity (Zone Z1 key)
OntologySite .[#3b82f6,thickness=2].> OntologyEnrolment : <color:#3b82f6>participates in
OntologyStudy .[#3b82f6,thickness=2].> OntologyEnrolment : <color:#3b82f6>includes
OntologyStudy .[#3b82f6,thickness=2].> OntologyEcrfField : <color:#3b82f6>defines versioned form items
OntologyConsent .[#AC4D39,thickness=2].> OntologyEnrolment : <color:#AC4D39>scopes permitted data use
OntologyConsent .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Consent
OntologyAuditEvent .[#AC4D39,thickness=2].> OntologyConsent : <color:#AC4D39>hash-chains consent & access events
OntologyEnrolment .[#3b82f6,thickness=2].> OntologyVisit : <color:#3b82f6>schedules
OntologyEnrolment .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>ResearchSubject + ResearchStudy
OntologyVisit .[#3b82f6,thickness=2].> OntologySourceDocument : <color:#3b82f6>captures
OntologySourceDocument .[#b45309,thickness=2].> OntologyExtractionRun : <color:#b45309>processed by
OntologySourceDocument .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>DocumentReference
OntologyObservation .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>derivedFrom
OntologySpecimen .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>reported in pathology
OntologyEvidenceSpan .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>quotes exact offsets from
OntologyEcrfField .[#15803d,thickness=2].> OntologyCdiscStandard : <color:#15803d>ODM ItemDef / CDASH / Questionnaire.item
OntologyObservation .[#3b82f6,thickness=2].> OntologyEcrfField : <color:#3b82f6>instantiates
OntologyAiProposal .[#3b82f6,thickness=2].> OntologyEcrfField : <color:#3b82f6>targets
OntologyObservation .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Observation + QuestionnaireResponse
OntologyObservation .[#15803d,thickness=2].> OntologyTerminologyStandard : <color:#15803d>coded with SNOMED CT / LOINC / ICD-O-3 / NCIt
OntologyVerificationDecision .[#15803d,thickness=2].> OntologyObservation : <color:#15803d>promotes verified value to
OntologySdv .[#AC4D39,thickness=2].> OntologyObservation : <color:#AC4D39>verifies against primary source
OntologyDataQuery .[#AC4D39,thickness=2].> OntologyObservation : <color:#AC4D39>flags discrepancy on
OntologyProvenance .[#6366f1,thickness=2].> OntologyObservation : <color:#6366f1>records lineage of
OntologyCondition .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Condition (mCODE PrimaryCancerCondition)
OntologyCondition .[#15803d,thickness=2].> OntologyTerminologyStandard : <color:#15803d>coded with ICD-O-3 / SNOMED CT / ICD-10
OntologyMedicationAdmin .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>MedicationAdministration
OntologyProcedure .[#3b82f6,thickness=2].> OntologySpecimen : <color:#3b82f6>collects
OntologyProcedure .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Procedure
OntologySpecimen .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Specimen
OntologyExtractionRun .[#b45309,thickness=2].> OntologyAiProposal : <color:#b45309>produces
OntologyAiProposal .[#6366f1,thickness=2].> OntologyEvidenceSpan : <color:#6366f1>grounded in
OntologyVerificationDecision .[#AC4D39,thickness=2].> OntologyAiProposal : <color:#AC4D39>Accept / Correct / Reject / Defer
OntologyProvenance .[#6366f1,thickness=2].> OntologyAiProposal : <color:#6366f1>captures model & prompt version
OntologyAuditEvent .[#AC4D39,thickness=2].> OntologyAiProposal : <color:#AC4D39>hash-chains every AI proposal
OntologyProvenance .[#6366f1,thickness=2].> OntologyVerificationDecision : <color:#6366f1>captures human verifier
OntologyAuditEvent .[#AC4D39,thickness=2].> OntologyVerificationDecision : <color:#AC4D39>hash-chains every decision
OntologyProvenance .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Provenance (mandatory)
OntologyAuditEvent .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>AuditEvent (export view)
OntologyMappingSpec .[#AC4D39,thickness=2].> OntologyFhirR4Standard : <color:#AC4D39>versions T1 profile & IG mappings
OntologyMappingSpec .[#AC4D39,thickness=2].> OntologyOmopCdmStandard : <color:#AC4D39>versions T3/T6 ETL & detects concept-0 loss
OntologyMappingSpec .[#AC4D39,thickness=2].> OntologyCdiscStandard : <color:#AC4D39>versions T5/T7 ODM/SDTM derivations
OntologyFhirR4Standard .[#15803d,thickness=2].> OntologyOmopCdmStandard : <color:#15803d>T3/T6 derived ETL (loss tracked; never operational input)
OntologyFhirR4Standard .[#15803d,thickness=2].> OntologyCdiscStandard : <color:#15803d>T5/T7 derived SDTM / ODM export
@enduml
`;case`ontology_standards`:return`@startuml
title "Domain Ontology · D9 Canonical Model & Standards Mappings"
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

skinparam rectangle<<OntologyPatient>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyProvenance>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyAuditEvent>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyMappingSpec>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologyCondition>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyMedicationAdmin>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyProcedure>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyObservation>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyConsent>>{
  BackgroundColor #AC4D39
  FontColor #FBD3CB
  BorderColor #853A2D
}
skinparam rectangle<<OntologySpecimen>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologyEcrfField>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam database<<OntologyTerminologyStandard>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<OntologyEnrolment>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam rectangle<<OntologySourceDocument>>{
  BackgroundColor #6366f1
  FontColor #eef2ff
  BorderColor #4f46e5
}
skinparam database<<OntologyFhirR4Standard>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<OntologyOmopCdmStandard>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam database<<OntologyCdiscStandard>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
rectangle "==Patient\\n\\nPseudonymised individual receiving care (e.g. GBM-NL-00x). Direct identifiers stay inside the hospital node (Zone Z1)." <<OntologyPatient>> as OntologyPatient
rectangle "==Provenance\\n\\nMandatory lineage record capturing source document, AI model/prompt version, evidence span, and human verifier for every derived value." <<OntologyProvenance>> as OntologyProvenance
rectangle "==AuditEvent\\n\\nAppend-only, SHA-256 hash-chained operational record of every creation, AI proposal, human decision, SDV, sync, and export." <<OntologyAuditEvent>> as OntologyAuditEvent
rectangle "==MappingSpec\\n\\nSemver-versioned transformation specification (T1–T7) with pinned code-system versions and explicit information-loss class (LOSSLESS, LOSSY-DOCUMENTED, UNMAPPED, UNMAPPABLE-TERM)." <<OntologyMappingSpec>> as OntologyMappingSpec
rectangle "==Condition\\n\\nOncology diagnosis, histology, grade, and stage (mCODE PrimaryCancerCondition / ICD-O-3 / SNOMED CT)." <<OntologyCondition>> as OntologyCondition
rectangle "==MedicationAdministration\\n\\nRecorded clinical treatment exposure (chemotherapy, targeted therapy, dose/cycle) rather than self-reported medication." <<OntologyMedicationAdmin>> as OntologyMedicationAdmin
rectangle "==Procedure\\n\\nClinical intervention such as surgical resection or biopsy linked to study visits and specimens." <<OntologyProcedure>> as OntologyProcedure
rectangle "==Observation (Verified eCRF Value)\\n\\nHuman-verified clinical data point (labs, MGMT methylation, KPS, dates) linked to source document, coding, and provenance." <<OntologyObservation>> as OntologyObservation
rectangle "==Consent\\n\\nGranular, revocable participant permission governing data sharing, purpose, and institutional access (enforced by policy engine)." <<OntologyConsent>> as OntologyConsent
rectangle "==Specimen\\n\\nBiological sample (tumour tissue, biobank material) linked to pathology documents and biomarker observations." <<OntologySpecimen>> as OntologySpecimen
rectangle "==EcrfField\\n\\nVersioned study data element definition carrying value type, terminology binding, and CDISC ODM/CDASH/SDTM metadata." <<OntologyEcrfField>> as OntologyEcrfField
database "==Terminology Systems\\n\\nPinned clinical vocabularies served via FHIR terminology operations: SNOMED CT, LOINC, ICD-10, ICD-O-3, NCIt, RxNorm/ATC, HGNC/HGVS." <<OntologyTerminologyStandard>> as OntologyTerminologyStandard
rectangle "==Enrolment (ResearchSubject)\\n\\nAssociation linking a Patient to a Study at a Site, tracking screening, enrolment, active treatment, and follow-up lifecycle." <<OntologyEnrolment>> as OntologyEnrolment
rectangle "==SourceDocument\\n\\nClinical free-text or structured report (pathology, radiology/MRI, surgery note) stored with SHA-256 content hash." <<OntologySourceDocument>> as OntologySourceDocument
database "==HL7 FHIR R4 (+ mCODE / Nictiz zib)\\n\\nD9 Canonical Operational Model (DR-01): ResearchStudy, ResearchSubject, Patient, Questionnaire/Response, Observation, Condition, MedicationAdministration, Procedure, Specimen, DocumentReference, Consent, Provenance, AuditEvent." <<OntologyFhirR4Standard>> as OntologyFhirR4Standard
database "==OMOP CDM (+ Oncology Ext)\\n\\nD9 Derived Observational/Federated View (T3/T6): PERSON, VISIT_OCCURRENCE, CONDITION_OCCURRENCE, MEASUREMENT, OBSERVATION, DRUG_EXPOSURE, PROCEDURE_OCCURRENCE, SPECIMEN. Never an operational input." <<OntologyOmopCdmStandard>> as OntologyOmopCdmStandard
database "==CDISC (ODM / CDASH / SDTM / ADaM)\\n\\nD9 Study Definition (ODM/CDASH) & Derived Regulatory Tabulation View (T5/T7: SDTM domains DM, AE, MH, LB, VS, DS, EX, TU/TR/RS; ADaM deferred to post-Phase 1)." <<OntologyCdiscStandard>> as OntologyCdiscStandard

OntologyPatient .[#3b82f6,thickness=2].> OntologyEnrolment : <color:#3b82f6>enrolled via
OntologyPatient .[#AC4D39,thickness=2].> OntologyConsent : <color:#AC4D39>grants / revokes
OntologyConsent .[#AC4D39,thickness=2].> OntologyEnrolment : <color:#AC4D39>scopes permitted data use
OntologyPatient .[#3b82f6,thickness=2].> OntologySourceDocument : <color:#3b82f6>described by
OntologyObservation .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>derivedFrom
OntologyObservation .[#3b82f6,thickness=2].> OntologyEcrfField : <color:#3b82f6>instantiates
OntologyPatient .[#3b82f6,thickness=2].> OntologyCondition : <color:#3b82f6>diagnosed with
OntologyPatient .[#3b82f6,thickness=2].> OntologyMedicationAdmin : <color:#3b82f6>receives
OntologyPatient .[#3b82f6,thickness=2].> OntologyProcedure : <color:#3b82f6>undergoes
OntologyProcedure .[#3b82f6,thickness=2].> OntologySpecimen : <color:#3b82f6>collects
OntologySpecimen .[#6366f1,thickness=2].> OntologySourceDocument : <color:#6366f1>reported in pathology
OntologyProvenance .[#6366f1,thickness=2].> OntologyObservation : <color:#6366f1>records lineage of
OntologyAuditEvent .[#AC4D39,thickness=2].> OntologyConsent : <color:#AC4D39>hash-chains consent & access events
OntologyPatient .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Patient (pseudonymised)
OntologyEnrolment .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>ResearchSubject + ResearchStudy
OntologyConsent .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Consent
OntologySourceDocument .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>DocumentReference
OntologyObservation .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Observation + QuestionnaireResponse
OntologyCondition .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Condition (mCODE PrimaryCancerCondition)
OntologyMedicationAdmin .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>MedicationAdministration
OntologyProcedure .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Procedure
OntologySpecimen .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Specimen
OntologyProvenance .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>Provenance (mandatory)
OntologyAuditEvent .[#15803d,thickness=2].> OntologyFhirR4Standard : <color:#15803d>AuditEvent (export view)
OntologyMappingSpec .[#AC4D39,thickness=2].> OntologyFhirR4Standard : <color:#AC4D39>versions T1 profile & IG mappings
OntologyMappingSpec .[#AC4D39,thickness=2].> OntologyOmopCdmStandard : <color:#AC4D39>versions T3/T6 ETL & detects concept-0 loss
OntologyFhirR4Standard .[#15803d,thickness=2].> OntologyOmopCdmStandard : <color:#15803d>T3/T6 derived ETL (loss tracked; never operational input)
OntologyEcrfField .[#15803d,thickness=2].> OntologyCdiscStandard : <color:#15803d>ODM ItemDef / CDASH / Questionnaire.item
OntologyMappingSpec .[#AC4D39,thickness=2].> OntologyCdiscStandard : <color:#AC4D39>versions T5/T7 ODM/SDTM derivations
OntologyFhirR4Standard .[#15803d,thickness=2].> OntologyCdiscStandard : <color:#15803d>T5/T7 derived SDTM / ODM export
OntologyObservation .[#15803d,thickness=2].> OntologyTerminologyStandard : <color:#15803d>coded with SNOMED CT / LOINC / ICD-O-3 / NCIt
OntologyCondition .[#15803d,thickness=2].> OntologyTerminologyStandard : <color:#15803d>coded with ICD-O-3 / SNOMED CT / ICD-10
@enduml
`;case`c4_l1_context`:return`@startuml
title "C4 Level 1 · System Context"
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

skinparam person<<ResearchNurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<PrincipalInvestigator>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<ClinicalMonitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<StudyAdmin>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<HospitalEhr>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<Yamicc>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OllamaRuntime>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<TerminologySources>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
person "==Research Nurse / Coordinator\\n\\nReviews AI proposals in UI-005 (Accept, Correct, Reject, Defer), manages participant screening/enrolment, triggers FHIR sync and AI runs, closes queries, and exports verified data." <<ResearchNurse>> as ResearchNurse
person "==Principal Investigator (PI)\\n\\nOversees study KPIs and enrolment, reviews AI proposals, opens and closes data queries, inspects audit trail verification, and exports verified datasets." <<PrincipalInvestigator>> as PrincipalInvestigator
person "==Clinical Monitor (CRA)\\n\\nPerforms source data verification (SDV), opens and closes data queries, and inspects the hash-chained audit trail. Read-only for AI proposal review." <<ClinicalMonitor>> as ClinicalMonitor
person "==Study / Platform Admin\\n\\nOperates the local/hybrid stack, seeds synthetic study definitions, monitors FHIR integration runs, and verifies platform health." <<StudyAdmin>> as StudyAdmin
rectangle "==Hospital EHR & Clinical Systems\\n\\nHospital clinical source systems (e.g. ChipSoft HiX, Epic, lab, pathology, PACS). Read-only source of FHIR R4, HL7v2, CSV, and clinical documents; Yamicc never writes back to the EHR." <<HospitalEhr>> as HospitalEhr
rectangle "==Yamicc Clinical Research Platform\\n\\nAI-native clinical oncology research data platform (Demo v3). Combines FHIR R4 ingestion, pseudonymization, source-grounded AI extraction with human verification (UI-005), tamper-evident hash-chained audit, and verified-only CDISC ODM / FHIR R4 export." <<Yamicc>> as Yamicc
rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama · localhost:11434 · qwen2.5:7b-instruct]</size>\\n\\nLocal open-weight LLM server running on-machine with JSON-schema constrained output (temperature 0, seed 42). Zero external network egress." <<OllamaRuntime>> as OllamaRuntime
rectangle "==Sponsor / External EDC\\n\\nExternal clinical trial EDC or sponsor repository (e.g. REDCap, OpenClinica, Castor, LogiqSuite) receiving verified CDISC ODM 1.3.2 XML and FHIR R4 Bundles." <<ExternalEdc>> as ExternalEdc
rectangle "==Standard Terminologies\\n\\nClinical coding systems referenced in eCRF fields and mappings: SNOMED CT, LOINC, ICD-10, ICD-O-3, NCIt, RxNorm/ATC, HGNC/HGVS." <<TerminologySources>> as TerminologySources

ResearchNurse .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>Reviews AI proposals, manages participants, triggers sync & exports
PrincipalInvestigator .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>Oversees study KPIs, reviews proposals, opens queries, exports data
ClinicalMonitor .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>Performs SDV, manages queries, verifies audit chain (read-only review)
StudyAdmin .[#3b82f6,thickness=2].> Yamicc : <color:#3b82f6>Operates stack, seeds studies, monitors FHIR integrations
HospitalEhr .[#64748b,thickness=2].> Yamicc : <color:#64748b>Provides clinical records & documents (FHIR R4 / HL7v2 / CSV, read-only)
Yamicc .[#b45309,thickness=2].> OllamaRuntime : <color:#b45309>Requests local structured extraction (no external egress)
Yamicc .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>Exports verified CDISC ODM XML & FHIR R4 Bundles
Yamicc .[#64748b,thickness=2].> TerminologySources : <color:#64748b>Validates and maps coded clinical values (SNOMED, LOINC, ICD-O-3, NCIt)
@enduml
`;case`c4_l2_containers`:return`@startuml
title "C4 Level 2 · Containers"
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

skinparam person<<ResearchNurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<PrincipalInvestigator>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<ClinicalMonitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<StudyAdmin>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<HospitalEhr>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterApp>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam queue<<YamiccAiWorker>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<YamiccBackendApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<OllamaRuntime>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccHapiFhir>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<TerminologySources>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
person "==Research Nurse / Coordinator\\n\\nReviews AI proposals in UI-005 (Accept, Correct, Reject, Defer), manages participant screening/enrolment, triggers FHIR sync and AI runs, closes queries, and exports verified data." <<ResearchNurse>> as ResearchNurse
person "==Principal Investigator (PI)\\n\\nOversees study KPIs and enrolment, reviews AI proposals, opens and closes data queries, inspects audit trail verification, and exports verified datasets." <<PrincipalInvestigator>> as PrincipalInvestigator
person "==Clinical Monitor (CRA)\\n\\nPerforms source data verification (SDV), opens and closes data queries, and inspects the hash-chained audit trail. Read-only for AI proposal review." <<ClinicalMonitor>> as ClinicalMonitor
person "==Study / Platform Admin\\n\\nOperates the local/hybrid stack, seeds synthetic study definitions, monitors FHIR integration runs, and verifies platform health." <<StudyAdmin>> as StudyAdmin
rectangle "==Hospital EHR & Clinical Systems\\n\\nHospital clinical source systems (e.g. ChipSoft HiX, Epic, lab, pathology, PACS). Read-only source of FHIR R4, HL7v2, CSV, and clinical documents; Yamicc never writes back to the EHR." <<HospitalEhr>> as HospitalEhr
rectangle "Yamicc Clinical Research Platform" <<Yamicc>> as Yamicc {
  skinparam RectangleBorderColor<<Yamicc>> #3b82f6
  skinparam RectangleFontColor<<Yamicc>> #3b82f6
  skinparam RectangleBorderStyle<<Yamicc>> dashed

  rectangle "==Flutter Web App\\n<size:10>[Flutter / Dart · :8080 (app/lib)]</size>\\n\\nRole-aware clinical research workspace (Synthetic banner, Dashboard, Participants, AI Review UI-005, Audit, Integrations, AI Quality, Export). Talks exclusively to the Backend API." <<YamiccFlutterApp>> as YamiccFlutterApp
  queue "==AI Extraction Worker\\n<size:10>[Python process · python -m app.ai (backend/app/ai)]</size>\\n\\nIsolated worker process authenticated with role "service". Holds zero database credentials; polls queued runs, extracts proposals with evidence spans, and posts them back via REST." <<YamiccAiWorker>> as YamiccAiWorker
  rectangle "==FastAPI Backend API\\n<size:10>[Python / FastAPI / uvicorn · :8000 (backend/app)]</size>\\n\\nSystem-of-record application API owning authentication, server-side RBAC, review state transitions, evidence-span validation, FHIR ingest/pseudonymization, verified-only export, and the hash-chained audit ledger." <<YamiccBackendApi>> as YamiccBackendApi
  database "==HAPI FHIR JPA R4\\n<size:10>[hapiproject/hapi · 127.0.0.1:8090/fhir (docker-compose.yml)]</size>\\n\\nLocal FHIR R4 server seeded by fhir-seed/load.py to simulate a hospital FHIR endpoint and receive exported QuestionnaireResponse/Observation/Provenance bundles." <<YamiccHapiFhir>> as YamiccHapiFhir
  database "==PostgreSQL 16\\n<size:10>[postgres:16 · 127.0.0.1:5433 (docker-compose.yml)]</size>\\n\\nRelational system of record hosting the yammic operational/audit database (least-privilege yammic_app role) and the hapi database for HAPI FHIR." <<YamiccPostgresDb>> as YamiccPostgresDb
}
rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama · localhost:11434 · qwen2.5:7b-instruct]</size>\\n\\nLocal open-weight LLM server running on-machine with JSON-schema constrained output (temperature 0, seed 42). Zero external network egress." <<OllamaRuntime>> as OllamaRuntime
rectangle "==Sponsor / External EDC\\n\\nExternal clinical trial EDC or sponsor repository (e.g. REDCap, OpenClinica, Castor, LogiqSuite) receiving verified CDISC ODM 1.3.2 XML and FHIR R4 Bundles." <<ExternalEdc>> as ExternalEdc
rectangle "==Standard Terminologies\\n\\nClinical coding systems referenced in eCRF fields and mappings: SNOMED CT, LOINC, ICD-10, ICD-O-3, NCIt, RxNorm/ATC, HGNC/HGVS." <<TerminologySources>> as TerminologySources

ResearchNurse .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>Uses web workspace (:8080)
PrincipalInvestigator .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>Uses web workspace (:8080)
ClinicalMonitor .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>Uses web workspace (:8080, read-only review)
StudyAdmin .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>Monitors integrations & AI quality
HospitalEhr .[#64748b,thickness=2].> YamiccHapiFhir : <color:#64748b>Simulates hospital FHIR R4 source feed (fhir-seed/load.py, TB3)
YamiccFlutterApp .[#3b82f6,thickness=2].> YamiccBackendApi : <color:#3b82f6>REST + SSE (Bearer JWT, camelCase JSON, TB1)
YamiccBackendApi .[#15803d,thickness=2].> YamiccPostgresDb : <color:#15803d>Reads/writes operational, ingest & append-only audit tables (psycopg, TB5)
YamiccBackendApi .[#3b82f6,thickness=2].> YamiccHapiFhir : <color:#3b82f6>Pulls clinical FHIR resources & pushes verified export bundles (FHIR R4)
YamiccAiWorker .[#b45309,thickness=2].> YamiccBackendApi : <color:#b45309>Polls queued runs, reads docs, posts span-checked proposals (service JWT, TB4)
YamiccHapiFhir .[#15803d,thickness=2].> YamiccPostgresDb : <color:#15803d>Persists FHIR R4 resources (JDBC, db hapi)
YamiccBackendApi .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>Streams verified CDISC ODM 1.3.2 XML & FHIR R4 Bundles (TB6)
YamiccBackendApi .[#64748b,thickness=2].> TerminologySources : <color:#64748b>Maps and validates field terminologies
YamiccAiWorker .[#b45309,thickness=2].> OllamaRuntime : <color:#b45309>POST /api/chat (qwen2.5:7b-instruct, JSON schema, local only)
@enduml
`;case`deployment_demo`:return`@startuml
title "Deployment · Local Demo Stack & Trust Boundaries (TB1–TB6)"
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

skinparam queue<<LocalWorkstationTb4AiZoneAiWorkerHostAiWorker>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<LocalWorkstationTb1BrowserZoneFlutterHostFlutterApp>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<LocalWorkstationTb3Tb6ExternalHospitalSiteHospitalEhr>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<LocalWorkstationTb4AiZoneOllamaHostOllamaRuntime>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<LocalWorkstationTb5AppZoneUvicornHostBackendApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<LocalWorkstationComposeNetHapiContainerHapiFhir>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<LocalWorkstationTb3Tb6ExternalSponsorEdcExternalEdc>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<LocalWorkstationComposeNetPostgresContainerPostgresDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "TB4 · Untrusted AI Execution Boundary (Role: service, No DB Creds)" <<LocalWorkstationTb4AiZone>> as LocalWorkstationTb4AiZone {
  skinparam RectangleBorderColor<<LocalWorkstationTb4AiZone>> #AC4D39
  skinparam RectangleFontColor<<LocalWorkstationTb4AiZone>> #AC4D39
  skinparam RectangleBorderStyle<<LocalWorkstationTb4AiZone>> dashed

  rectangle "AI Extraction Worker (python -m app.ai)" <<LocalWorkstationTb4AiZoneAiWorkerHost>> as LocalWorkstationTb4AiZoneAiWorkerHost {
    skinparam RectangleBorderColor<<LocalWorkstationTb4AiZoneAiWorkerHost>> #0284c7
    skinparam RectangleFontColor<<LocalWorkstationTb4AiZoneAiWorkerHost>> #0284c7
    skinparam RectangleBorderStyle<<LocalWorkstationTb4AiZoneAiWorkerHost>> dashed

    queue "==AI Extraction Worker\\n<size:10>[Python process · python -m app.ai (backend/app/ai)]</size>\\n\\nIsolated worker process authenticated with role "service". Holds zero database credentials; polls queued runs, extracts proposals with evidence spans, and posts them back via REST." <<LocalWorkstationTb4AiZoneAiWorkerHostAiWorker>> as LocalWorkstationTb4AiZoneAiWorkerHostAiWorker
  }
  rectangle "Ollama Runtime (localhost:11434)" <<LocalWorkstationTb4AiZoneOllamaHost>> as LocalWorkstationTb4AiZoneOllamaHost {
    skinparam RectangleBorderColor<<LocalWorkstationTb4AiZoneOllamaHost>> #0284c7
    skinparam RectangleFontColor<<LocalWorkstationTb4AiZoneOllamaHost>> #0284c7
    skinparam RectangleBorderStyle<<LocalWorkstationTb4AiZoneOllamaHost>> dashed

    rectangle "==Local Ollama LLM Runtime\\n<size:10>[Ollama · localhost:11434 · qwen2.5:7b-instruct]</size>\\n\\nLocal open-weight LLM server running on-machine with JSON-schema constrained output (temperature 0, seed 42). Zero external network egress." <<LocalWorkstationTb4AiZoneOllamaHostOllamaRuntime>> as LocalWorkstationTb4AiZoneOllamaHostOllamaRuntime
  }
}
rectangle "TB1 · User & Browser Boundary (JWT HS256 / Ref: OIDC + MFA)" <<LocalWorkstationTb1BrowserZone>> as LocalWorkstationTb1BrowserZone {
  skinparam RectangleBorderColor<<LocalWorkstationTb1BrowserZone>> #AC4D39
  skinparam RectangleFontColor<<LocalWorkstationTb1BrowserZone>> #AC4D39
  skinparam RectangleBorderStyle<<LocalWorkstationTb1BrowserZone>> dashed

  rectangle "==Flutter Web App\\n<size:10>[Flutter / Dart · :8080 (app/lib)]</size>\\n\\nRole-aware clinical research workspace (Synthetic banner, Dashboard, Participants, AI Review UI-005, Audit, Integrations, AI Quality, Export). Talks exclusively to the Backend API." <<LocalWorkstationTb1BrowserZoneFlutterHostFlutterApp>> as LocalWorkstationTb1BrowserZoneFlutterHostFlutterApp
}
rectangle "TB3 / TB6 · External Clinical & Sponsor Boundaries" <<LocalWorkstationTb3Tb6External>> as LocalWorkstationTb3Tb6External {
  skinparam RectangleBorderColor<<LocalWorkstationTb3Tb6External>> #AC4D39
  skinparam RectangleFontColor<<LocalWorkstationTb3Tb6External>> #AC4D39
  skinparam RectangleBorderStyle<<LocalWorkstationTb3Tb6External>> dashed

  rectangle "Hospital Clinical Site (TB3 Read-Only Source)" <<LocalWorkstationTb3Tb6ExternalHospitalSite>> as LocalWorkstationTb3Tb6ExternalHospitalSite {
    skinparam RectangleBorderColor<<LocalWorkstationTb3Tb6ExternalHospitalSite>> #64748b
    skinparam RectangleFontColor<<LocalWorkstationTb3Tb6ExternalHospitalSite>> #64748b
    skinparam RectangleBorderStyle<<LocalWorkstationTb3Tb6ExternalHospitalSite>> dashed

    rectangle "==Hospital EHR & Clinical Systems\\n\\nHospital clinical source systems (e.g. ChipSoft HiX, Epic, lab, pathology, PACS). Read-only source of FHIR R4, HL7v2, CSV, and clinical documents; Yamicc never writes back to the EHR." <<LocalWorkstationTb3Tb6ExternalHospitalSiteHospitalEhr>> as LocalWorkstationTb3Tb6ExternalHospitalSiteHospitalEhr
  }
  rectangle "Sponsor / External EDC (TB6 Export Target)" <<LocalWorkstationTb3Tb6ExternalSponsorEdc>> as LocalWorkstationTb3Tb6ExternalSponsorEdc {
    skinparam RectangleBorderColor<<LocalWorkstationTb3Tb6ExternalSponsorEdc>> #64748b
    skinparam RectangleFontColor<<LocalWorkstationTb3Tb6ExternalSponsorEdc>> #64748b
    skinparam RectangleBorderStyle<<LocalWorkstationTb3Tb6ExternalSponsorEdc>> dashed

    rectangle "==Sponsor / External EDC\\n\\nExternal clinical trial EDC or sponsor repository (e.g. REDCap, OpenClinica, Castor, LogiqSuite) receiving verified CDISC ODM 1.3.2 XML and FHIR R4 Bundles." <<LocalWorkstationTb3Tb6ExternalSponsorEdcExternalEdc>> as LocalWorkstationTb3Tb6ExternalSponsorEdcExternalEdc
  }
}
rectangle "Zone Z3 · Operational Application Boundary (Host Processes)" <<LocalWorkstationTb5AppZone>> as LocalWorkstationTb5AppZone {
  skinparam RectangleBorderColor<<LocalWorkstationTb5AppZone>> #AC4D39
  skinparam RectangleFontColor<<LocalWorkstationTb5AppZone>> #AC4D39
  skinparam RectangleBorderStyle<<LocalWorkstationTb5AppZone>> dashed

  rectangle "==FastAPI Backend API\\n<size:10>[Python / FastAPI / uvicorn · :8000 (backend/app)]</size>\\n\\nSystem-of-record application API owning authentication, server-side RBAC, review state transitions, evidence-span validation, FHIR ingest/pseudonymization, verified-only export, and the hash-chained audit ledger." <<LocalWorkstationTb5AppZoneUvicornHostBackendApi>> as LocalWorkstationTb5AppZoneUvicornHostBackendApi
}
rectangle "Docker Compose Network: yammic-demo (TB5 · Least-Privilege DB + Pinned CORS)" <<LocalWorkstationComposeNet>> as LocalWorkstationComposeNet {
  skinparam RectangleBorderColor<<LocalWorkstationComposeNet>> #6366f1
  skinparam RectangleFontColor<<LocalWorkstationComposeNet>> #6366f1
  skinparam RectangleBorderStyle<<LocalWorkstationComposeNet>> dashed

  rectangle "yammic-hapi (hapiproject/hapi R4 · 127.0.0.1:8090)" <<LocalWorkstationComposeNetHapiContainer>> as LocalWorkstationComposeNetHapiContainer {
    skinparam RectangleBorderColor<<LocalWorkstationComposeNetHapiContainer>> #3b82f6
    skinparam RectangleFontColor<<LocalWorkstationComposeNetHapiContainer>> #3b82f6
    skinparam RectangleBorderStyle<<LocalWorkstationComposeNetHapiContainer>> dashed

    database "==HAPI FHIR JPA R4\\n<size:10>[hapiproject/hapi · 127.0.0.1:8090/fhir (docker-compose.yml)]</size>\\n\\nLocal FHIR R4 server seeded by fhir-seed/load.py to simulate a hospital FHIR endpoint and receive exported QuestionnaireResponse/Observation/Provenance bundles." <<LocalWorkstationComposeNetHapiContainerHapiFhir>> as LocalWorkstationComposeNetHapiContainerHapiFhir
  }
  rectangle "yammic-postgres (postgres:16 · 127.0.0.1:5433)" <<LocalWorkstationComposeNetPostgresContainer>> as LocalWorkstationComposeNetPostgresContainer {
    skinparam RectangleBorderColor<<LocalWorkstationComposeNetPostgresContainer>> #3b82f6
    skinparam RectangleFontColor<<LocalWorkstationComposeNetPostgresContainer>> #3b82f6
    skinparam RectangleBorderStyle<<LocalWorkstationComposeNetPostgresContainer>> dashed

    database "==PostgreSQL 16\\n<size:10>[postgres:16 · 127.0.0.1:5433 (docker-compose.yml)]</size>\\n\\nRelational system of record hosting the yammic operational/audit database (least-privilege yammic_app role) and the hapi database for HAPI FHIR." <<LocalWorkstationComposeNetPostgresContainerPostgresDb>> as LocalWorkstationComposeNetPostgresContainerPostgresDb
  }
}

LocalWorkstationTb4AiZoneAiWorkerHostAiWorker .[#b45309,thickness=2].> LocalWorkstationTb4AiZoneOllamaHostOllamaRuntime : <color:#b45309>[...]
LocalWorkstationComposeNetHapiContainerHapiFhir .[#15803d,thickness=2].> LocalWorkstationComposeNetPostgresContainerPostgresDb : <color:#15803d>[...]
LocalWorkstationTb1BrowserZoneFlutterHostFlutterApp .[#3b82f6,thickness=2].> LocalWorkstationTb5AppZoneUvicornHostBackendApi : <color:#3b82f6>[...]
LocalWorkstationTb5AppZoneUvicornHostBackendApi .[#15803d,thickness=2].> LocalWorkstationComposeNetPostgresContainerPostgresDb : <color:#15803d>[...]
LocalWorkstationTb5AppZoneUvicornHostBackendApi .[#8D8D8D,thickness=2].> LocalWorkstationComposeNetHapiContainerHapiFhir : <color:#8D8D8D>[...]
LocalWorkstationTb5AppZoneUvicornHostBackendApi .[#15803d,thickness=2].> LocalWorkstationTb3Tb6ExternalSponsorEdcExternalEdc : <color:#15803d>[...]
LocalWorkstationTb4AiZoneAiWorkerHostAiWorker .[#b45309,thickness=2].> LocalWorkstationTb5AppZoneUvicornHostBackendApi : <color:#b45309>[...]
LocalWorkstationTb3Tb6ExternalHospitalSiteHospitalEhr .[#64748b,thickness=2].> LocalWorkstationComposeNetHapiContainerHapiFhir : <color:#64748b>Simulates hospital FHIR R4 source feed (fhir-seed/load.py, TB3)
@enduml
`;case`c4_l3_backend`:return`@startuml
title "app)"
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

skinparam rectangle<<YamiccFlutterApp>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam queue<<YamiccAiWorker>>{
  BackgroundColor #A35829
  FontColor #FFE0C2
  BorderColor #7E451D
}
skinparam rectangle<<YamiccBackendApiApiGateway>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAuthSecurity>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiStudyReviewRouter>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiFhirIngest>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiExportEngine>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiAiOrchestrator>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<ExternalEdc>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccHapiFhir>>{
  BackgroundColor #428a4f
  FontColor #f8fafc
  BorderColor #2d5d39
}
skinparam rectangle<<YamiccBackendApiAuditLedger>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiDbAccess>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<TerminologySources>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam database<<YamiccPostgresDbAuditChainStore>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<YamiccPostgresDbYammicOperationalDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<YamiccPostgresDbIngestPseudoDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam database<<YamiccPostgresDbHapiBackingDb>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==Flutter Web App\\n<size:10>[Flutter / Dart · :8080 (app/lib)]</size>\\n\\nRole-aware clinical research workspace (Synthetic banner, Dashboard, Participants, AI Review UI-005, Audit, Integrations, AI Quality, Export). Talks exclusively to the Backend API." <<YamiccFlutterApp>> as YamiccFlutterApp
queue "==AI Extraction Worker\\n<size:10>[Python process · python -m app.ai (backend/app/ai)]</size>\\n\\nIsolated worker process authenticated with role "service". Holds zero database credentials; polls queued runs, extracts proposals with evidence spans, and posts them back via REST." <<YamiccAiWorker>> as YamiccAiWorker
rectangle "FastAPI Backend API" <<YamiccBackendApi>> as YamiccBackendApi {
  skinparam RectangleBorderColor<<YamiccBackendApi>> #3b82f6
  skinparam RectangleFontColor<<YamiccBackendApi>> #3b82f6
  skinparam RectangleBorderStyle<<YamiccBackendApi>> dashed

  rectangle "==FastAPI App & OpenAPI Contract\\n<size:10>[backend/app/main.py, schemas.py, export_openapi.py]</size>\\n\\nEntry point wiring routers, CORS middleware, camelCase Pydantic schemas, and committed backend/openapi.json contract." <<YamiccBackendApiApiGateway>> as YamiccBackendApiApiGateway
  rectangle "==Auth & RBAC Security\\n<size:10>[backend/app/security.py]</size>\\n\\nPBKDF2 password hashing, HS256 JWT (8h), and server-side role enforcement for nurse, pi, monitor, and service accounts." <<YamiccBackendApiAuthSecurity>> as YamiccBackendApiAuthSecurity
  rectangle "==Study, Review & Query Router\\n<size:10>[backend/app/routes.py]</size>\\n\\nHandles /studies/{id}/dashboard, /participants, /ecrf, /extractions/{eid}/decision (Accept/Correct/Reject/Defer), monitor-only /sdv, /queries, and SSE /runs/{rid}/events." <<YamiccBackendApiStudyReviewRouter>> as YamiccBackendApiStudyReviewRouter
  rectangle "==FHIR Ingest & Pseudonymizer\\n<size:10>[backend/app/ingest/routes.py, sync.py, fhir.py, pseudo.py]</size>\\n\\nPulls Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport resources from HAPI FHIR, pseudonymizes identifiers via pseudonym_map, stores fhir_fact/source_document, and queues AI runs." <<YamiccBackendApiFhirIngest>> as YamiccBackendApiFhirIngest
  rectangle "==ODM & FHIR Export Engine\\n<size:10>[backend/app/export/routes.py, odm.py, fhir_export.py]</size>\\n\\nExports verified eCRF values only (never unverified AI proposals) as XSD-validated CDISC ODM 1.3.2 XML and FHIR R4 QuestionnaireResponse/Observation/Provenance Bundles." <<YamiccBackendApiExportEngine>> as YamiccBackendApiExportEngine
  rectangle "==AI Run Queue & Span Validator\\n<size:10>[backend/app/ai/routes.py, span.py, registry.py, terminology.py]</size>\\n\\nQueues extraction runs, serves prompt registry (extract_v1..v4) and eval metrics, and enforces HTTP 422 evidence-span matching against stored source_document text." <<YamiccBackendApiAiOrchestrator>> as YamiccBackendApiAiOrchestrator
  rectangle "==Hash-Chained Audit Ledger\\n<size:10>[backend/app/audit.py]</size>\\n\\nAppends canonical JSON events under pg_advisory_xact_lock with SHA-256 chaining (prev_hash -> hash) and verifies full chain integrity via GET /audit/verify." <<YamiccBackendApiAuditLedger>> as YamiccBackendApiAuditLedger
  rectangle "==Database & Migration Layer\\n<size:10>[backend/app/db.py, seed.py, devpg.py]</size>\\n\\npsycopg3 connection management using least-privilege yammic_app role, SQL migrations (001..003), synthetic study seeder, and embedded Postgres fallback." <<YamiccBackendApiDbAccess>> as YamiccBackendApiDbAccess
}
rectangle "==Sponsor / External EDC\\n\\nExternal clinical trial EDC or sponsor repository (e.g. REDCap, OpenClinica, Castor, LogiqSuite) receiving verified CDISC ODM 1.3.2 XML and FHIR R4 Bundles." <<ExternalEdc>> as ExternalEdc
database "==HAPI FHIR JPA R4\\n<size:10>[hapiproject/hapi · 127.0.0.1:8090/fhir (docker-compose.yml)]</size>\\n\\nLocal FHIR R4 server seeded by fhir-seed/load.py to simulate a hospital FHIR endpoint and receive exported QuestionnaireResponse/Observation/Provenance bundles." <<YamiccHapiFhir>> as YamiccHapiFhir
rectangle "==Standard Terminologies\\n\\nClinical coding systems referenced in eCRF fields and mappings: SNOMED CT, LOINC, ICD-10, ICD-O-3, NCIt, RxNorm/ATC, HGNC/HGVS." <<TerminologySources>> as TerminologySources
rectangle "PostgreSQL 16" <<YamiccPostgresDb>> as YamiccPostgresDb {
  skinparam RectangleBorderColor<<YamiccPostgresDb>> #64748b
  skinparam RectangleFontColor<<YamiccPostgresDb>> #64748b
  skinparam RectangleBorderStyle<<YamiccPostgresDb>> dashed

  database "==Append-Only Audit Chain\\n<size:10>[001_init.sql, 003_audit_grants.sql · audit_event + immutability trigger]</size>\\n\\nHash-chained audit_event table protected by PostgreSQL triggers blocking UPDATE, DELETE, and TRUNCATE, with optional off-DB head-hash anchor." <<YamiccPostgresDbAuditChainStore>> as YamiccPostgresDbAuditChainStore
  database "==Operational & eCRF Tables\\n<size:10>[001_init.sql · study, site, app_user, participant, visit, ecrf_field, source_document, extraction_run, extraction, review_decision, ecrf_value, data_query]</size>\\n\\nStores study metadata, participants, visits, source documents, AI extraction runs/proposals, human review history, verified eCRF values, and data queries." <<YamiccPostgresDbYammicOperationalDb>> as YamiccPostgresDbYammicOperationalDb
  database "==Ingest & Pseudonym Tables\\n<size:10>[002_ingest.sql · fhir_sync_run, pseudonym_map, fhir_fact]</size>\\n\\nTracks FHIR synchronization runs, local-to-pseudonym ID mappings, and ingested FHIR clinical facts." <<YamiccPostgresDbIngestPseudoDb>> as YamiccPostgresDbIngestPseudoDb
  database "==HAPI FHIR Backing DB\\n<size:10>[PostgreSQL database "hapi" (role hapi)]</size>\\n\\nDedicated database schema backing HAPI FHIR JPA R4 resource storage." <<YamiccPostgresDbHapiBackingDb>> as YamiccPostgresDbHapiBackingDb
}

YamiccFlutterApp .[#3b82f6,thickness=2].> YamiccBackendApiApiGateway : <color:#3b82f6>HTTP REST + SSE (Bearer JWT)
YamiccAiWorker .[#b45309,thickness=2].> YamiccBackendApiApiGateway : <color:#b45309>Polls /runs, fetches /documents & /ecrf, posts /runs/{id}/extractions
YamiccBackendApiApiGateway .[#3b82f6,thickness=2].> YamiccBackendApiAuthSecurity : <color:#3b82f6>Authenticates JWT & enforces RBAC
YamiccBackendApiApiGateway .[#3b82f6,thickness=2].> YamiccBackendApiStudyReviewRouter : <color:#3b82f6>Routes core study, review, SDV & query endpoints
YamiccBackendApiApiGateway .[#3b82f6,thickness=2].> YamiccBackendApiAiOrchestrator : <color:#3b82f6>Routes /ai/* and /participants/{id}/extract
YamiccBackendApiApiGateway .[#3b82f6,thickness=2].> YamiccBackendApiFhirIngest : <color:#3b82f6>Routes /integrations/fhir/*
YamiccBackendApiApiGateway .[#3b82f6,thickness=2].> YamiccBackendApiExportEngine : <color:#3b82f6>Routes /studies/{id}/export/odm & /participants/{id}/export/fhir*
YamiccBackendApiStudyReviewRouter .[#3b82f6,thickness=2].> YamiccBackendApiAiOrchestrator : <color:#3b82f6>Validates evidence spans on POST /runs/{id}/extractions
YamiccBackendApiStudyReviewRouter .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>Logs extraction.decision, ecrf.value_set/cleared, SDV & query events
YamiccBackendApiStudyReviewRouter .[#15803d,thickness=2].> YamiccBackendApiDbAccess : <color:#15803d>Reads/writes study, participant, ecrf_value, review_decision, data_query
YamiccBackendApiAiOrchestrator .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>Logs extraction.proposed (source=ai, model, promptVersion)
YamiccBackendApiAiOrchestrator .[#15803d,thickness=2].> YamiccBackendApiDbAccess : <color:#15803d>Queues extraction_run & stores validated extraction proposals
YamiccBackendApiFhirIngest .[#b45309,thickness=2].> YamiccBackendApiAiOrchestrator : <color:#b45309>Queues extraction run for newly arrived documents
YamiccBackendApiFhirIngest .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>Logs fhir.sync and ingest events
YamiccBackendApiFhirIngest .[#15803d,thickness=2].> YamiccBackendApiDbAccess : <color:#15803d>Persists pseudonym_map, fhir_sync_run, fhir_fact, source_document
YamiccBackendApiExportEngine .[#AC4D39,thickness=2].> YamiccBackendApiAuditLedger : <color:#AC4D39>Logs export.odm and export.fhir events
YamiccBackendApiExportEngine .[#64748b,thickness=2].> YamiccBackendApiDbAccess : <color:#64748b>Reads verified ecrf_value & study metadata only
YamiccBackendApiAiOrchestrator .[#64748b,thickness=2].> TerminologySources : <color:#64748b>Resolves clinical terminology codes
YamiccBackendApiFhirIngest .[#3b82f6,thickness=2].> YamiccHapiFhir : <color:#3b82f6>GET Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport
YamiccBackendApiExportEngine .[#15803d,thickness=2].> ExternalEdc : <color:#15803d>Generates XSD-validated CDISC ODM 1.3.2 XML & FHIR R4 Bundles
YamiccBackendApiExportEngine .[#15803d,thickness=2].> YamiccHapiFhir : <color:#15803d>POST verified FHIR R4 Bundle (QuestionnaireResponse + Provenance)
YamiccBackendApiAuditLedger .[#15803d,thickness=2].> YamiccPostgresDbAuditChainStore : <color:#15803d>Appends SHA-256 hash-chained audit_event under advisory lock
YamiccBackendApiDbAccess .[#15803d,thickness=2].> YamiccPostgresDbYammicOperationalDb : <color:#15803d>SQL via psycopg3 (yammic_app)
YamiccBackendApiDbAccess .[#15803d,thickness=2].> YamiccPostgresDbIngestPseudoDb : <color:#15803d>SQL via psycopg3 (yammic_app)
YamiccHapiFhir .[#15803d,thickness=2].> YamiccPostgresDbHapiBackingDb : <color:#15803d>Hibernate JPA / JDBC (hapi)
@enduml
`;case`c4_l3_app`:return`@startuml
title "lib)"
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

skinparam person<<ResearchNurse>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<PrincipalInvestigator>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<ClinicalMonitor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam person<<StudyAdmin>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<YamiccFlutterAppAppShell>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccFlutterAppSessionAuth>>{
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
skinparam rectangle<<YamiccFlutterAppReviewWorkspace>>{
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
skinparam rectangle<<YamiccFlutterAppApiClient>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
skinparam rectangle<<YamiccBackendApiApiGateway>>{
  BackgroundColor #0284c7
  FontColor #f0f9ff
  BorderColor #0369a1
}
person "==Research Nurse / Coordinator\\n\\nReviews AI proposals in UI-005 (Accept, Correct, Reject, Defer), manages participant screening/enrolment, triggers FHIR sync and AI runs, closes queries, and exports verified data." <<ResearchNurse>> as ResearchNurse
person "==Principal Investigator (PI)\\n\\nOversees study KPIs and enrolment, reviews AI proposals, opens and closes data queries, inspects audit trail verification, and exports verified datasets." <<PrincipalInvestigator>> as PrincipalInvestigator
person "==Clinical Monitor (CRA)\\n\\nPerforms source data verification (SDV), opens and closes data queries, and inspects the hash-chained audit trail. Read-only for AI proposal review." <<ClinicalMonitor>> as ClinicalMonitor
person "==Study / Platform Admin\\n\\nOperates the local/hybrid stack, seeds synthetic study definitions, monitors FHIR integration runs, and verifies platform health." <<StudyAdmin>> as StudyAdmin
rectangle "Flutter Web App" <<YamiccFlutterApp>> as YamiccFlutterApp {
  skinparam RectangleBorderColor<<YamiccFlutterApp>> #0284c7
  skinparam RectangleFontColor<<YamiccFlutterApp>> #0284c7
  skinparam RectangleBorderStyle<<YamiccFlutterApp>> dashed

  rectangle "==App Shell & Design System\\n<size:10>[app/lib/shell/shell.dart, theme/tokens.dart, ui/*]</size>\\n\\nPersistent synthetic-data banner, responsive sidebar, role/connection status pills, offline snapshot banner, and read-only monitor banner." <<YamiccFlutterAppAppShell>> as YamiccFlutterAppAppShell
  rectangle "==Session & Login\\n<size:10>[app/lib/data/session.dart, features/login/login_screen.dart]</size>\\n\\nManages JWT session state, user role (nurse/pi/monitor), and read-only offline snapshot fallback." <<YamiccFlutterAppSessionAuth>> as YamiccFlutterAppSessionAuth
  rectangle "==Dashboard Screen\\n<size:10>[app/lib/features/dashboard/dashboard_screen.dart]</size>\\n\\nDisplays SQL-computed study KPIs: enrolment vs target, eCRF completeness, AI acceptance rate, needs-attention count, open queries, SDV progress, and audit count." <<YamiccFlutterAppDashboardScreen>> as YamiccFlutterAppDashboardScreen
  rectangle "==Participants & eCRF Screen\\n<size:10>[app/lib/features/participant/participant_screen.dart]</size>\\n\\nLists pseudonymised participants (GBM-NL-00x), visits, screening/enrolment status, source documents, verified eCRF values, and monitor SDV actions." <<YamiccFlutterAppParticipantScreen>> as YamiccFlutterAppParticipantScreen
  rectangle "==AI Review Workspace (UI-005)\\n<size:10>[app/lib/features/review/review_screen.dart, review_store.dart]</size>\\n\\nThree-column HITL review screen: source document with highlighted evidence spans, AI proposals with confidence/abstention badges, and target eCRF field actions (Accept, Correct, Reject, Defer)." <<YamiccFlutterAppReviewWorkspace>> as YamiccFlutterAppReviewWorkspace
  rectangle "==Audit Trail Screen\\n<size:10>[app/lib/features/audit/audit_screen.dart]</size>\\n\\nPaginated audit log viewer with actor/source/model provenance and one-click SHA-256 chain integrity verification." <<YamiccFlutterAppAuditScreen>> as YamiccFlutterAppAuditScreen
  rectangle "==Integrations Screen\\n<size:10>[app/lib/features/integrations/integrations_screen.dart]</size>\\n\\nDisplays HAPI FHIR connection status, sync run history, and triggers live FHIR R4 synchronization." <<YamiccFlutterAppIntegrationsScreen>> as YamiccFlutterAppIntegrationsScreen
  rectangle "==AI Quality Screen\\n<size:10>[app/lib/features/ai_quality/ai_quality_screen.dart]</size>\\n\\nShows active AI providers (ollama/rules), prompt registry versions with SHA-256 tags, evaluation metrics, and extraction run queue status." <<YamiccFlutterAppAiQualityScreen>> as YamiccFlutterAppAiQualityScreen
  rectangle "==Export Screen\\n<size:10>[app/lib/features/export/export_screen.dart]</size>\\n\\nDownloads verified-only CDISC ODM 1.3.2 XML per study and FHIR R4 Bundles per participant, or pushes verified bundles to HAPI FHIR." <<YamiccFlutterAppExportScreen>> as YamiccFlutterAppExportScreen
  rectangle "==API & SSE Client\\n<size:10>[app/lib/api/api.dart]</size>\\n\\nTyped REST client (Bearer JWT, camelCase JSON) and EventSource SSE subscriber for extraction run progress." <<YamiccFlutterAppApiClient>> as YamiccFlutterAppApiClient
}
rectangle "FastAPI Backend API" <<YamiccBackendApi>> as YamiccBackendApi {
  skinparam RectangleBorderColor<<YamiccBackendApi>> #3b82f6
  skinparam RectangleFontColor<<YamiccBackendApi>> #3b82f6
  skinparam RectangleBorderStyle<<YamiccBackendApi>> dashed

  rectangle "==FastAPI App & OpenAPI Contract\\n<size:10>[backend/app/main.py, schemas.py, export_openapi.py]</size>\\n\\nEntry point wiring routers, CORS middleware, camelCase Pydantic schemas, and committed backend/openapi.json contract." <<YamiccBackendApiApiGateway>> as YamiccBackendApiApiGateway
}

YamiccFlutterAppAppShell .[#3b82f6,thickness=2].> YamiccFlutterAppSessionAuth : <color:#3b82f6>Reads role, auth state, and offline flag
YamiccFlutterAppAppShell .[#3b82f6,thickness=2].> YamiccFlutterAppDashboardScreen : <color:#3b82f6>Routes /
YamiccFlutterAppAppShell .[#3b82f6,thickness=2].> YamiccFlutterAppParticipantScreen : <color:#3b82f6>Routes /participants
YamiccFlutterAppAppShell .[#3b82f6,thickness=2].> YamiccFlutterAppReviewWorkspace : <color:#3b82f6>Routes /review
YamiccFlutterAppAppShell .[#3b82f6,thickness=2].> YamiccFlutterAppAuditScreen : <color:#3b82f6>Routes /audit
YamiccFlutterAppAppShell .[#3b82f6,thickness=2].> YamiccFlutterAppIntegrationsScreen : <color:#3b82f6>Routes /integrations
YamiccFlutterAppAppShell .[#3b82f6,thickness=2].> YamiccFlutterAppAiQualityScreen : <color:#3b82f6>Routes /ai-quality
YamiccFlutterAppAppShell .[#3b82f6,thickness=2].> YamiccFlutterAppExportScreen : <color:#3b82f6>Routes /export
YamiccFlutterAppSessionAuth .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>POST /auth/login, GET /me
YamiccFlutterAppDashboardScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>GET /studies/{id}/dashboard
YamiccFlutterAppParticipantScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>GET /participants, /ecrf, POST /sdv, /extract
YamiccFlutterAppReviewWorkspace .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>GET /extractions, /documents, POST /decision, SSE /runs/{id}/events
YamiccFlutterAppAuditScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>GET /audit, GET /audit/verify
YamiccFlutterAppIntegrationsScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>GET /integrations, POST /integrations/fhir/sync
YamiccFlutterAppAiQualityScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>GET /ai/providers, /prompts, /eval, /runs
YamiccFlutterAppExportScreen .[#3b82f6,thickness=2].> YamiccFlutterAppApiClient : <color:#3b82f6>GET /export/odm, /export/fhir, POST /export/fhir/push
YamiccFlutterAppApiClient .[#3b82f6,thickness=2].> YamiccBackendApiApiGateway : <color:#3b82f6>HTTP REST + SSE (Bearer JWT)
ResearchNurse .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>Uses web workspace (:8080)
PrincipalInvestigator .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>Uses web workspace (:8080)
ClinicalMonitor .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>Uses web workspace (:8080, read-only review)
StudyAdmin .[#3b82f6,thickness=2].> YamiccFlutterApp : <color:#3b82f6>Monitors integrations & AI quality
@enduml
`;default:throw Error(`Unknown viewId: `+e)}};export{e as pumlSource};