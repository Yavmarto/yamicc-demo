var e=e=>{switch(e){case`index`:return`---
title: "Landscape view"
---
graph TB
  ResearchNurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Coordinator" }
  PrincipalInvestigator@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  ClinicalMonitor@{ icon: "fa:user", shape: rounded, label: "Clinical Monitor (CRA)" }
  StudyAdmin@{ icon: "fa:user", shape: rounded, label: "Study / Platform Admin" }
  HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
  Yamicc@{ shape: rectangle, label: "Yamicc Clinical Research Platform" }
  OllamaRuntime@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
  ExternalEdc@{ shape: rectangle, label: "Sponsor / External EDC" }
  TerminologySources@{ shape: rectangle, label: "Standard Terminologies" }
  Ontology@{ shape: rectangle, label: "Yamicc Clinical Research Domain Ontology" }
  ResearchNurse -- "\`Reviews AI proposals, manages participants, triggers sync & exports\`" --> Yamicc
  PrincipalInvestigator -- "\`Oversees study KPIs, reviews proposals, opens queries, exports data\`" --> Yamicc
  ClinicalMonitor -- "\`Performs SDV, manages queries, verifies audit chain (read-only review)\`" --> Yamicc
  StudyAdmin -- "\`Operates stack, seeds studies, monitors FHIR integrations\`" --> Yamicc
  HospitalEhr -. "\`Provides clinical records & documents (FHIR R4 / HL7v2 / CSV, read-only)\`" .-> Yamicc
  Yamicc -. "\`Requests local structured extraction (no external egress)\`" .-> OllamaRuntime
  Yamicc -- "\`Exports verified CDISC ODM XML & FHIR R4 Bundles\`" --> ExternalEdc
  Yamicc -. "\`Validates and maps coded clinical values (SNOMED, LOINC, ICD-O-3, NCIt)\`" .-> TerminologySources
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class HospitalEhr,OllamaRuntime,ExternalEdc,TerminologySources secondary
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yamicc,Ontology primary
  linkStyle 0,1,2,3 stroke:#3b82f6
  linkStyle 4,7 stroke:#64748b
  linkStyle 5 stroke:#b45309,stroke-dasharray:8 4
  linkStyle 6 stroke:#15803d
`;case`flow_ingest`:return`---
title: "Data Flow · 1. FHIR Ingest & Pseudonymisation"
---
graph LR
  StudyAdmin@{ icon: "fa:user", shape: rounded, label: "Study / Platform Admin" }
  YamiccFlutterAppIntegrationsScreen@{ shape: rounded, label: "Integrations Screen" }
  YamiccFlutterAppApiClient@{ shape: rectangle, label: "API & SSE Client" }
  YamiccBackendApiFhirIngest@{ shape: rectangle, label: "FHIR Ingest & Pseudonymizer" }
  HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
  YamiccHapiFhir@{ shape: cylinder, label: "HAPI FHIR JPA R4" }
  YamiccPostgresDbIngestPseudoDb@{ shape: disk, label: "Ingest & Pseudonym Tables" }
  YamiccPostgresDbYammicOperationalDb@{ shape: disk, label: "Operational & eCRF Tables" }
  YamiccBackendApiAuditLedger@{ shape: rectangle, label: "Hash-Chained Audit Ledger" }
  YamiccPostgresDbAuditChainStore@{ shape: disk, label: "Append-Only Audit Chain" }
  YamiccBackendApiAiOrchestrator@{ shape: rectangle, label: "AI Run Queue & Span Validator" }
  StudyAdmin -. "\`1. Clicks Sync FHIR arrivals\`" .-> YamiccFlutterAppIntegrationsScreen
  YamiccFlutterAppIntegrationsScreen -- "\`2. Triggers POST /integrations/fhir/sync\`" --> YamiccFlutterAppApiClient
  YamiccFlutterAppApiClient -. "\`3. Authenticated sync request (Bearer JWT)\`" .-> YamiccBackendApiFhirIngest
  HospitalEhr -. "\`4. Clinical Patient, DocumentReference, Observation & Condition seeded/exposed (read-only)\`" .-> YamiccHapiFhir
  YamiccBackendApiFhirIngest -- "\`5. Queries FHIR R4 resources (Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport)\`" --> YamiccHapiFhir
  YamiccBackendApiFhirIngest -. "\`6. Maps hospital IDs -> GBM-NL-00x in pseudonym_map & stores fhir_fact / fhir_sync_run\`" .-> YamiccPostgresDbIngestPseudoDb
  YamiccBackendApiFhirIngest -. "\`7. Upserts participant & source_document (with SHA-256 hash)\`" .-> YamiccPostgresDbYammicOperationalDb
  YamiccBackendApiFhirIngest -. "\`8. Records fhir.sync audit event\`" .-> YamiccBackendApiAuditLedger
  YamiccBackendApiAuditLedger -- "\`9. Appends hash-chained audit_event\`" --> YamiccPostgresDbAuditChainStore
  YamiccBackendApiFhirIngest -. "\`10. Auto-queues extraction_run for new documents\`" .-> YamiccBackendApiAiOrchestrator
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppIntegrationsScreen,YamiccFlutterAppApiClient,YamiccBackendApiFhirIngest,YamiccBackendApiAuditLedger,YamiccBackendApiAiOrchestrator sky
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class HospitalEhr secondary
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class YamiccHapiFhir green
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class YamiccPostgresDbIngestPseudoDb,YamiccPostgresDbYammicOperationalDb,YamiccPostgresDbAuditChainStore muted
  linkStyle 0,2,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 1,4 stroke:#3b82f6
  linkStyle 3 stroke:#64748b
  linkStyle 7 stroke:#AC4D39,stroke-dasharray:8 4
  linkStyle 8 stroke:#15803d
  linkStyle 9 stroke:#b45309,stroke-dasharray:8 4
`;case`flow_screening_enrolment`:return`---
title: "Data Flow · 2. Screening & Enrolment"
---
graph LR
  ResearchNurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Coordinator" }
  YamiccFlutterAppDashboardScreen@{ shape: rounded, label: "Dashboard Screen" }
  YamiccFlutterAppApiClient@{ shape: rectangle, label: "API & SSE Client" }
  YamiccBackendApiStudyReviewRouter@{ shape: rectangle, label: "Study, Review & Query Router" }
  YamiccPostgresDbYammicOperationalDb@{ shape: disk, label: "Operational & eCRF Tables" }
  ClinicalMonitor@{ icon: "fa:user", shape: rounded, label: "Clinical Monitor (CRA)" }
  YamiccFlutterAppParticipantScreen@{ shape: rounded, label: "Participants & eCRF Screen" }
  YamiccBackendApiAuditLedger@{ shape: rectangle, label: "Hash-Chained Audit Ledger" }
  ResearchNurse -. "\`1. Opens study dashboard (enrolment vs target, completeness)\`" .-> YamiccFlutterAppDashboardScreen
  YamiccFlutterAppDashboardScreen -- "\`2. GET /studies/{study_id}/dashboard\`" --> YamiccFlutterAppApiClient
  YamiccFlutterAppApiClient -. "\`3. Fetches SQL-computed KPIs & alerts\`" .-> YamiccBackendApiStudyReviewRouter
  YamiccBackendApiStudyReviewRouter -. "\`4. Queries study, site, participant, ecrf_value & data_query\`" .-> YamiccPostgresDbYammicOperationalDb
  ResearchNurse -. "\`5. Opens participant record (GBM-NL-00x) for screening & visit status\`" .-> YamiccFlutterAppParticipantScreen
  YamiccFlutterAppParticipantScreen -- "\`6. GET /participants/{pid} & /participants/{pid}/ecrf\`" --> YamiccFlutterAppApiClient
  YamiccFlutterAppApiClient -. "\`7. Loads pseudonymised participant, visits & eCRF state\`" .-> YamiccBackendApiStudyReviewRouter
  ClinicalMonitor -. "\`8. Performs Source Data Verification (SDV) on verified eCRF field\`" .-> YamiccFlutterAppParticipantScreen
  YamiccFlutterAppParticipantScreen -. "\`9. POST /participants/{pid}/ecrf/{field}/sdv (monitor-only RBAC)\`" .-> YamiccBackendApiStudyReviewRouter
  YamiccBackendApiStudyReviewRouter -. "\`10. Logs SDV verification in hash-chained audit ledger\`" .-> YamiccBackendApiAuditLedger
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppDashboardScreen,YamiccFlutterAppApiClient,YamiccBackendApiStudyReviewRouter,YamiccFlutterAppParticipantScreen,YamiccBackendApiAuditLedger sky
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class YamiccPostgresDbYammicOperationalDb muted
  linkStyle 0,2,3,4,6,7,8 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 1,5 stroke:#3b82f6
  linkStyle 9 stroke:#AC4D39,stroke-dasharray:8 4
`;case`flow_governance`:return`---
title: "Data Flow · 3. Access Governance"
---
graph LR
  PrincipalInvestigator@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  YamiccFlutterAppSessionAuth@{ shape: rectangle, label: "Session & Login" }
  YamiccBackendApiAuthSecurity@{ shape: rectangle, label: "Auth & RBAC Security" }
  YamiccFlutterAppApiClient@{ shape: rectangle, label: "API & SSE Client" }
  YamiccBackendApiApiGateway@{ shape: rectangle, label: "FastAPI App & OpenAPI Contract" }
  YamiccBackendApiFhirIngest@{ shape: rectangle, label: "FHIR Ingest & Pseudonymizer" }
  YamiccHapiFhir@{ shape: cylinder, label: "HAPI FHIR JPA R4" }
  YamiccPostgresDbIngestPseudoDb@{ shape: disk, label: "Ingest & Pseudonym Tables" }
  YamiccBackendApiAuditLedger@{ shape: rectangle, label: "Hash-Chained Audit Ledger" }
  YamiccPostgresDbAuditChainStore@{ shape: disk, label: "Append-Only Audit Chain" }
  PrincipalInvestigator -. "\`1. Signs in with role credentials (nurse / pi / monitor)\`" .-> YamiccFlutterAppSessionAuth
  YamiccFlutterAppSessionAuth -. "\`2. POST /auth/login (PBKDF2 verification -> HS256 JWT, 8h)\`" .-> YamiccBackendApiAuthSecurity
  YamiccFlutterAppApiClient -- "\`3. Sends Bearer JWT on every API & SSE request (TB1)\`" --> YamiccBackendApiApiGateway
  YamiccBackendApiApiGateway -- "\`4. Enforces role permissions server-side (monitor blocked from review; service restricted to runs)\`" --> YamiccBackendApiAuthSecurity
  YamiccBackendApiFhirIngest -- "\`5. Pulls FHIR resources read-only (no Consent check in the demo)\`" --> YamiccHapiFhir
  YamiccBackendApiFhirIngest -. "\`6. Enforces pseudonymization boundary (hospital identifiers isolated in pseudonym_map)\`" .-> YamiccPostgresDbIngestPseudoDb
  YamiccBackendApiAuthSecurity -. "\`7. Records actor, role, and action provenance on every governed mutation\`" .-> YamiccBackendApiAuditLedger
  YamiccBackendApiAuditLedger -- "\`8. Persists immutable governance trail\`" --> YamiccPostgresDbAuditChainStore
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppSessionAuth,YamiccBackendApiAuthSecurity,YamiccFlutterAppApiClient,YamiccBackendApiApiGateway,YamiccBackendApiFhirIngest,YamiccBackendApiAuditLedger sky
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class YamiccHapiFhir green
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class YamiccPostgresDbIngestPseudoDb,YamiccPostgresDbAuditChainStore muted
  linkStyle 0,1,5,6 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 2,3,4 stroke:#3b82f6
  linkStyle 7 stroke:#15803d
`;case`flow_ai_verify`:return`---
title: "Data Flow · 4. AI Proposal -> Human Verification (UI-005)"
---
graph TB
  ResearchNurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Coordinator" }
  YamiccFlutterAppParticipantScreen@{ shape: rounded, label: "Participants & eCRF Screen" }
  YamiccBackendApiAiOrchestrator@{ shape: rectangle, label: "AI Run Queue & Span Validator" }
  YamiccAiWorkerWorkerLoop@{ shape: rectangle, label: "Worker Polling Loop & API Client" }
  YamiccBackendApiApiGateway@{ shape: rectangle, label: "FastAPI App & OpenAPI Contract" }
  YamiccAiWorkerOllamaProvider@{ shape: rectangle, label: "Ollama LLM Provider" }
  OllamaRuntime@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
  YamiccAiWorkerRulesProvider@{ shape: rectangle, label: "Deterministic Rules Provider" }
  YamiccPostgresDbYammicOperationalDb@{ shape: disk, label: "Operational & eCRF Tables" }
  YamiccBackendApiStudyReviewRouter@{ shape: rectangle, label: "Study, Review & Query Router" }
  YamiccFlutterAppReviewWorkspace@{ shape: rounded, label: "AI Review Workspace (UI-005)" }
  YamiccBackendApiAuditLedger@{ shape: rectangle, label: "Hash-Chained Audit Ledger" }
  ResearchNurse -. "\`1. Queues extraction (POST /participants/{pid}/extract)\`" .-> YamiccFlutterAppParticipantScreen
  YamiccFlutterAppParticipantScreen -. "\`2. Creates queued extraction_run\`" .-> YamiccBackendApiAiOrchestrator
  YamiccAiWorkerWorkerLoop -. "\`3. Polls GET /runs?status=queued & reads source document (service JWT, TB4)\`" .-> YamiccBackendApiApiGateway
  YamiccAiWorkerWorkerLoop -- "\`4. Runs structured extraction (prompt extract_v4, temp 0, confidence caps)\`" --> YamiccAiWorkerOllamaProvider
  YamiccAiWorkerOllamaProvider -. "\`5. Local inference qwen2.5:7b-instruct (localhost:11434)\`" .-> OllamaRuntime
  YamiccAiWorkerWorkerLoop -- "\`6. Automatic fallback if Ollama is unavailable or times out (240s)\`" --> YamiccAiWorkerRulesProvider
  YamiccAiWorkerWorkerLoop -. "\`7. POST /runs/{id}/extractions (proposals + evidence spans)\`" .-> YamiccBackendApiAiOrchestrator
  YamiccBackendApiAiOrchestrator -. "\`8. Verifies exact quote span in source_document (HTTP 422 on mismatch) & stores proposals\`" .-> YamiccPostgresDbYammicOperationalDb
  YamiccBackendApiStudyReviewRouter -. "\`9. Streams run progress over SSE (/runs/{rid}/events)\`" .-> YamiccFlutterAppReviewWorkspace
  ResearchNurse -. "\`10. Inspects highlighted span & submits Accept / Correct / Reject / Defer\`" .-> YamiccFlutterAppReviewWorkspace
  YamiccFlutterAppReviewWorkspace -. "\`11. POST /extractions/{eid}/decision\`" .-> YamiccBackendApiStudyReviewRouter
  YamiccBackendApiStudyReviewRouter -. "\`12. Writes review_decision & updates verified ecrf_value in one DB transaction\`" .-> YamiccPostgresDbYammicOperationalDb
  YamiccBackendApiStudyReviewRouter -. "\`13. Logs extraction.decision + ecrf.value_set/cleared (source=human + AI model/prompt)\`" .-> YamiccBackendApiAuditLedger
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppParticipantScreen,YamiccBackendApiAiOrchestrator,YamiccAiWorkerWorkerLoop,YamiccBackendApiApiGateway,YamiccAiWorkerOllamaProvider,YamiccAiWorkerRulesProvider,YamiccBackendApiStudyReviewRouter,YamiccFlutterAppReviewWorkspace,YamiccBackendApiAuditLedger sky
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class OllamaRuntime secondary
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class YamiccPostgresDbYammicOperationalDb muted
  linkStyle 0,1,6,7,8,9,10,11 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 2,4 stroke:#b45309,stroke-dasharray:8 4
  linkStyle 3,5 stroke:#3b82f6
  linkStyle 12 stroke:#AC4D39,stroke-dasharray:8 4
`;case`flow_export`:return`---
title: "Data Flow · 5. Export CDISC ODM & FHIR R4"
---
graph LR
  PrincipalInvestigator@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  YamiccFlutterAppExportScreen@{ shape: rounded, label: "Export Screen" }
  YamiccFlutterAppApiClient@{ shape: rectangle, label: "API & SSE Client" }
  YamiccBackendApiExportEngine@{ shape: rectangle, label: "ODM & FHIR Export Engine" }
  YamiccPostgresDbYammicOperationalDb@{ shape: disk, label: "Operational & eCRF Tables" }
  ExternalEdc@{ shape: rectangle, label: "Sponsor / External EDC" }
  YamiccHapiFhir@{ shape: cylinder, label: "HAPI FHIR JPA R4" }
  YamiccBackendApiAuditLedger@{ shape: rectangle, label: "Hash-Chained Audit Ledger" }
  YamiccPostgresDbAuditChainStore@{ shape: disk, label: "Append-Only Audit Chain" }
  PrincipalInvestigator -. "\`1. Requests study ODM XML or participant FHIR R4 export\`" .-> YamiccFlutterAppExportScreen
  YamiccFlutterAppExportScreen -- "\`2. GET /studies/{id}/export/odm or /participants/{pid}/export/fhir\`" --> YamiccFlutterAppApiClient
  YamiccFlutterAppApiClient -. "\`3. Authenticated export request\`" .-> YamiccBackendApiExportEngine
  YamiccBackendApiExportEngine -. "\`4. Reads verified ecrf_value, ecrf_field (CDISC OIDs) & review provenance only\`" .-> YamiccPostgresDbYammicOperationalDb
  YamiccBackendApiExportEngine -- "\`5. Streams XSD-validated CDISC ODM 1.3.2 XML & FHIR R4 Bundle (TB6)\`" --> ExternalEdc
  YamiccBackendApiExportEngine -- "\`6. Optional POST /export/fhir/push -> QuestionnaireResponse, Observation & Provenance\`" --> YamiccHapiFhir
  YamiccBackendApiExportEngine -. "\`7. Logs export.odm / export.fhir event with actor & timestamp\`" .-> YamiccBackendApiAuditLedger
  YamiccBackendApiAuditLedger -- "\`8. Appends hash-chained audit_event\`" --> YamiccPostgresDbAuditChainStore
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterAppExportScreen,YamiccFlutterAppApiClient,YamiccBackendApiExportEngine,YamiccBackendApiAuditLedger sky
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class YamiccPostgresDbYammicOperationalDb,YamiccPostgresDbAuditChainStore muted
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class ExternalEdc secondary
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class YamiccHapiFhir green
  linkStyle 0,2,3 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 1 stroke:#3b82f6
  linkStyle 4,5,7 stroke:#15803d
  linkStyle 6 stroke:#AC4D39,stroke-dasharray:8 4
`;case`flow_audit`:return`---
title: "Data Flow · 6. Tamper-Evident Audit & Chain Verification"
---
graph LR
  YamiccBackendApiStudyReviewRouter@{ shape: rectangle, label: "Study, Review & Query Router" }
  YamiccBackendApiAuditLedger@{ shape: rectangle, label: "Hash-Chained Audit Ledger" }
  YamiccPostgresDbAuditChainStore@{ shape: disk, label: "Append-Only Audit Chain" }
  ClinicalMonitor@{ icon: "fa:user", shape: rounded, label: "Clinical Monitor (CRA)" }
  YamiccFlutterAppAuditScreen@{ shape: rounded, label: "Audit Trail Screen" }
  YamiccFlutterAppApiClient@{ shape: rectangle, label: "API & SSE Client" }
  YamiccBackendApiStudyReviewRouter -. "\`1. Emits mutation payload (actor, role, action, before/after, source, model, promptVersion)\`" .-> YamiccBackendApiAuditLedger
  YamiccBackendApiAuditLedger -- "\`2. Acquires pg_advisory_xact_lock, hashes prev_hash + canonical JSON -> INSERT audit_event\`" --> YamiccPostgresDbAuditChainStore
  ClinicalMonitor -. "\`3. Opens Audit Trail & clicks Verify Chain\`" .-> YamiccFlutterAppAuditScreen
  YamiccFlutterAppAuditScreen -- "\`4. GET /audit & GET /audit/verify\`" --> YamiccFlutterAppApiClient
  YamiccFlutterAppApiClient -. "\`5. Requests full chain walk\`" .-> YamiccBackendApiAuditLedger
  YamiccBackendApiAuditLedger -- "\`6. Recomputes SHA-256 links from genesis (64 zeros) to headHash\`" --> YamiccPostgresDbAuditChainStore
  YamiccBackendApiAuditLedger -. "\`7. Returns {ok, count, brokenSeq, headHash}\`" .-> YamiccFlutterAppAuditScreen
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccBackendApiStudyReviewRouter,YamiccBackendApiAuditLedger,YamiccFlutterAppAuditScreen,YamiccFlutterAppApiClient sky
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class YamiccPostgresDbAuditChainStore muted
  linkStyle 0 stroke:#AC4D39,stroke-dasharray:8 4
  linkStyle 1,5 stroke:#15803d
  linkStyle 2,4,6 stroke:#8D8D8D,stroke-dasharray:8 4
  linkStyle 3 stroke:#3b82f6
`;case`ontology_overview`:return'---\ntitle: "Domain Ontology · Full Clinical Research & AI Verification Model"\n---\ngraph TB\n  subgraph Ontology["`Yamicc Clinical Research Domain Ontology`"]\n    Ontology.Site@{ shape: rectangle, label: "Site" }\n    Ontology.Study@{ shape: rectangle, label: "Study" }\n    Ontology.AuditEvent@{ shape: rectangle, label: "AuditEvent" }\n    Ontology.EvidenceSpan@{ shape: rectangle, label: "EvidenceSpan" }\n    Ontology.Sdv@{ shape: rectangle, label: "SourceDataVerification (SDV)" }\n    Ontology.DataQuery@{ shape: rectangle, label: "DataQuery" }\n    Ontology.Provenance@{ shape: rectangle, label: "Provenance" }\n    Ontology.MappingSpec@{ shape: rectangle, label: "MappingSpec" }\n    Ontology.Patient@{ shape: rectangle, label: "Patient" }\n    Ontology.VerificationDecision@{ shape: rectangle, label: "VerificationDecision" }\n    Ontology.Consent@{ shape: rectangle, label: "Consent" }\n    Ontology.Condition@{ shape: rectangle, label: "Condition" }\n    Ontology.MedicationAdmin@{ shape: rectangle, label: "MedicationAdministration" }\n    Ontology.Procedure@{ shape: rectangle, label: "Procedure" }\n    Ontology.Observation@{ shape: rectangle, label: "Observation (Verified eCRF Value)" }\n    Ontology.Enrolment@{ shape: rectangle, label: "Enrolment (ResearchSubject)" }\n    Ontology.Specimen@{ shape: rectangle, label: "Specimen" }\n    Ontology.TerminologyStandard@{ shape: cylinder, label: "Terminology Systems" }\n    Ontology.Visit@{ shape: rectangle, label: "Visit" }\n    Ontology.SourceDocument@{ shape: rectangle, label: "SourceDocument" }\n    Ontology.ExtractionRun@{ shape: rectangle, label: "ExtractionRun" }\n    Ontology.FhirR4Standard@{ shape: cylinder, label: "HL7 FHIR R4 (+ mCODE / Nictiz zib)" }\n    Ontology.AiProposal@{ shape: rectangle, label: "AiProposal (Extraction)" }\n    Ontology.OmopCdmStandard@{ shape: cylinder, label: "OMOP CDM (+ Oncology Ext)" }\n    Ontology.EcrfField@{ shape: rectangle, label: "EcrfField" }\n    Ontology.CdiscStandard@{ shape: cylinder, label: "CDISC (ODM / CDASH / SDTM / ADaM)" }\n  end\n  Ontology.Patient -. "`grants / revokes`" .-> Ontology.Consent\n  Ontology.Patient -- "`enrolled via`" --> Ontology.Enrolment\n  Ontology.Patient -- "`described by`" --> Ontology.SourceDocument\n  Ontology.Patient -- "`diagnosed with`" --> Ontology.Condition\n  Ontology.Patient -- "`receives`" --> Ontology.MedicationAdmin\n  Ontology.Patient -- "`undergoes`" --> Ontology.Procedure\n  Ontology.Patient -. "`Patient (pseudonymised)`" .-> Ontology.FhirR4Standard\n  Ontology.Site -- "`hosts pseudonymised identity (Zone Z1 key)`" --> Ontology.Patient\n  Ontology.Site -- "`participates in`" --> Ontology.Enrolment\n  Ontology.Study -- "`includes`" --> Ontology.Enrolment\n  Ontology.Study -- "`defines versioned form items`" --> Ontology.EcrfField\n  Ontology.Consent -. "`scopes permitted data use`" .-> Ontology.Enrolment\n  Ontology.Consent -. "`Consent`" .-> Ontology.FhirR4Standard\n  Ontology.AuditEvent -. "`hash-chains consent & access events`" .-> Ontology.Consent\n  Ontology.Enrolment -- "`schedules`" --> Ontology.Visit\n  Ontology.Enrolment -. "`ResearchSubject + ResearchStudy`" .-> Ontology.FhirR4Standard\n  Ontology.Visit -- "`captures`" --> Ontology.SourceDocument\n  Ontology.SourceDocument -. "`processed by`" .-> Ontology.ExtractionRun\n  Ontology.SourceDocument -. "`DocumentReference`" .-> Ontology.FhirR4Standard\n  Ontology.Observation -. "`derivedFrom`" .-> Ontology.SourceDocument\n  Ontology.Specimen -. "`reported in pathology`" .-> Ontology.SourceDocument\n  Ontology.EvidenceSpan -. "`quotes exact offsets from`" .-> Ontology.SourceDocument\n  Ontology.EcrfField -. "`ODM ItemDef / CDASH / Questionnaire.item`" .-> Ontology.CdiscStandard\n  Ontology.Observation -- "`instantiates`" --> Ontology.EcrfField\n  Ontology.AiProposal -- "`targets`" --> Ontology.EcrfField\n  Ontology.Observation -. "`Observation + QuestionnaireResponse`" .-> Ontology.FhirR4Standard\n  Ontology.Observation -. "`coded with SNOMED CT / LOINC / ICD-O-3 / NCIt`" .-> Ontology.TerminologyStandard\n  Ontology.VerificationDecision -- "`promotes verified value to`" --> Ontology.Observation\n  Ontology.Sdv -. "`verifies against primary source`" .-> Ontology.Observation\n  Ontology.DataQuery -. "`flags discrepancy on`" .-> Ontology.Observation\n  Ontology.Provenance -. "`records lineage of`" .-> Ontology.Observation\n  Ontology.Condition -. "`Condition (mCODE PrimaryCancerCondition)`" .-> Ontology.FhirR4Standard\n  Ontology.Condition -. "`coded with ICD-O-3 / SNOMED CT / ICD-10`" .-> Ontology.TerminologyStandard\n  Ontology.MedicationAdmin -. "`MedicationAdministration`" .-> Ontology.FhirR4Standard\n  Ontology.Procedure -- "`collects`" --> Ontology.Specimen\n  Ontology.Procedure -. "`Procedure`" .-> Ontology.FhirR4Standard\n  Ontology.Specimen -. "`Specimen`" .-> Ontology.FhirR4Standard\n  Ontology.ExtractionRun -. "`produces`" .-> Ontology.AiProposal\n  Ontology.AiProposal -. "`grounded in`" .-> Ontology.EvidenceSpan\n  Ontology.VerificationDecision -. "`Accept / Correct / Reject / Defer`" .-> Ontology.AiProposal\n  Ontology.Provenance -. "`captures model & prompt version`" .-> Ontology.AiProposal\n  Ontology.AuditEvent -. "`hash-chains every AI proposal`" .-> Ontology.AiProposal\n  Ontology.Provenance -. "`captures human verifier`" .-> Ontology.VerificationDecision\n  Ontology.AuditEvent -. "`hash-chains every decision`" .-> Ontology.VerificationDecision\n  Ontology.Provenance -. "`Provenance (mandatory)`" .-> Ontology.FhirR4Standard\n  Ontology.AuditEvent -. "`AuditEvent (export view)`" .-> Ontology.FhirR4Standard\n  Ontology.MappingSpec -. "`versions T1 profile & IG mappings`" .-> Ontology.FhirR4Standard\n  Ontology.MappingSpec -. "`versions T3/T6 ETL & detects concept-0 loss`" .-> Ontology.OmopCdmStandard\n  Ontology.MappingSpec -. "`versions T5/T7 ODM/SDTM derivations`" .-> Ontology.CdiscStandard\n  Ontology.FhirR4Standard -. "`T3/T6 derived ETL (loss tracked; never operational input)`" .-> Ontology.OmopCdmStandard\n  Ontology.FhirR4Standard -. "`T5/T7 derived SDTM / ODM export`" .-> Ontology.CdiscStandard\n  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff\n  class Ontology.Site,Ontology.Study,Ontology.Patient,Ontology.Condition,Ontology.MedicationAdmin,Ontology.Procedure,Ontology.Observation,Ontology.Enrolment,Ontology.Specimen,Ontology.Visit,Ontology.SourceDocument,Ontology.EcrfField indigo\n  classDef red fill:#AC4D39,stroke:#853A2D,color:#FBD3CB\n  class Ontology.AuditEvent,Ontology.Sdv,Ontology.DataQuery,Ontology.Provenance,Ontology.MappingSpec,Ontology.Consent red\n  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2\n  class Ontology.EvidenceSpan,Ontology.VerificationDecision,Ontology.ExtractionRun,Ontology.AiProposal amber\n  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc\n  class Ontology.TerminologyStandard,Ontology.FhirR4Standard,Ontology.OmopCdmStandard,Ontology.CdiscStandard green\n  linkStyle 0,11,13,28,29,39,41,43,46,47,48 stroke:#AC4D39,stroke-dasharray:8 4\n  linkStyle 1,2,3,4,5,7,8,9,10,14,16,23,24,34 stroke:#3b82f6\n  linkStyle 6,12,15,18,22,25,26,31,32,33,35,36,44,45,49,50 stroke:#15803d,stroke-dasharray:8 4\n  linkStyle 17,37 stroke:#b45309,stroke-dasharray:8 4\n  linkStyle 19,20,21,30,38,40,42 stroke:#6366f1\n  linkStyle 27 stroke:#15803d\n';case`ontology_standards`:return'---\ntitle: "Domain Ontology · D9 Canonical Model & Standards Mappings"\n---\ngraph LR\n  OntologyPatient@{ shape: rectangle, label: "Patient" }\n  OntologyProvenance@{ shape: rectangle, label: "Provenance" }\n  OntologyAuditEvent@{ shape: rectangle, label: "AuditEvent" }\n  OntologyMappingSpec@{ shape: rectangle, label: "MappingSpec" }\n  OntologyCondition@{ shape: rectangle, label: "Condition" }\n  OntologyMedicationAdmin@{ shape: rectangle, label: "MedicationAdministration" }\n  OntologyProcedure@{ shape: rectangle, label: "Procedure" }\n  OntologyObservation@{ shape: rectangle, label: "Observation (Verified eCRF Value)" }\n  OntologyConsent@{ shape: rectangle, label: "Consent" }\n  OntologySpecimen@{ shape: rectangle, label: "Specimen" }\n  OntologyEcrfField@{ shape: rectangle, label: "EcrfField" }\n  OntologyTerminologyStandard@{ shape: cylinder, label: "Terminology Systems" }\n  OntologyEnrolment@{ shape: rectangle, label: "Enrolment (ResearchSubject)" }\n  OntologySourceDocument@{ shape: rectangle, label: "SourceDocument" }\n  OntologyFhirR4Standard@{ shape: cylinder, label: "HL7 FHIR R4 (+ mCODE / Nictiz zib)" }\n  OntologyOmopCdmStandard@{ shape: cylinder, label: "OMOP CDM (+ Oncology Ext)" }\n  OntologyCdiscStandard@{ shape: cylinder, label: "CDISC (ODM / CDASH / SDTM / ADaM)" }\n  OntologyPatient -- "`enrolled via`" --> OntologyEnrolment\n  OntologyPatient -. "`grants / revokes`" .-> OntologyConsent\n  OntologyConsent -. "`scopes permitted data use`" .-> OntologyEnrolment\n  OntologyPatient -- "`described by`" --> OntologySourceDocument\n  OntologyObservation -. "`derivedFrom`" .-> OntologySourceDocument\n  OntologyObservation -- "`instantiates`" --> OntologyEcrfField\n  OntologyPatient -- "`diagnosed with`" --> OntologyCondition\n  OntologyPatient -- "`receives`" --> OntologyMedicationAdmin\n  OntologyPatient -- "`undergoes`" --> OntologyProcedure\n  OntologyProcedure -- "`collects`" --> OntologySpecimen\n  OntologySpecimen -. "`reported in pathology`" .-> OntologySourceDocument\n  OntologyProvenance -. "`records lineage of`" .-> OntologyObservation\n  OntologyAuditEvent -. "`hash-chains consent & access events`" .-> OntologyConsent\n  OntologyPatient -. "`Patient (pseudonymised)`" .-> OntologyFhirR4Standard\n  OntologyEnrolment -. "`ResearchSubject + ResearchStudy`" .-> OntologyFhirR4Standard\n  OntologyConsent -. "`Consent`" .-> OntologyFhirR4Standard\n  OntologySourceDocument -. "`DocumentReference`" .-> OntologyFhirR4Standard\n  OntologyObservation -. "`Observation + QuestionnaireResponse`" .-> OntologyFhirR4Standard\n  OntologyCondition -. "`Condition (mCODE PrimaryCancerCondition)`" .-> OntologyFhirR4Standard\n  OntologyMedicationAdmin -. "`MedicationAdministration`" .-> OntologyFhirR4Standard\n  OntologyProcedure -. "`Procedure`" .-> OntologyFhirR4Standard\n  OntologySpecimen -. "`Specimen`" .-> OntologyFhirR4Standard\n  OntologyProvenance -. "`Provenance (mandatory)`" .-> OntologyFhirR4Standard\n  OntologyAuditEvent -. "`AuditEvent (export view)`" .-> OntologyFhirR4Standard\n  OntologyMappingSpec -. "`versions T1 profile & IG mappings`" .-> OntologyFhirR4Standard\n  OntologyMappingSpec -. "`versions T3/T6 ETL & detects concept-0 loss`" .-> OntologyOmopCdmStandard\n  OntologyFhirR4Standard -. "`T3/T6 derived ETL (loss tracked; never operational input)`" .-> OntologyOmopCdmStandard\n  OntologyEcrfField -. "`ODM ItemDef / CDASH / Questionnaire.item`" .-> OntologyCdiscStandard\n  OntologyMappingSpec -. "`versions T5/T7 ODM/SDTM derivations`" .-> OntologyCdiscStandard\n  OntologyFhirR4Standard -. "`T5/T7 derived SDTM / ODM export`" .-> OntologyCdiscStandard\n  OntologyObservation -. "`coded with SNOMED CT / LOINC / ICD-O-3 / NCIt`" .-> OntologyTerminologyStandard\n  OntologyCondition -. "`coded with ICD-O-3 / SNOMED CT / ICD-10`" .-> OntologyTerminologyStandard\n  classDef indigo fill:#6366f1,stroke:#4f46e5,color:#eef2ff\n  class OntologyPatient,OntologyCondition,OntologyMedicationAdmin,OntologyProcedure,OntologyObservation,OntologySpecimen,OntologyEcrfField,OntologyEnrolment,OntologySourceDocument indigo\n  classDef red fill:#AC4D39,stroke:#853A2D,color:#FBD3CB\n  class OntologyProvenance,OntologyAuditEvent,OntologyMappingSpec,OntologyConsent red\n  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc\n  class OntologyTerminologyStandard,OntologyFhirR4Standard,OntologyOmopCdmStandard,OntologyCdiscStandard green\n  linkStyle 0,3,5,6,7,8,9 stroke:#3b82f6\n  linkStyle 1,2,12,24,25,28 stroke:#AC4D39,stroke-dasharray:8 4\n  linkStyle 4,10,11 stroke:#6366f1\n  linkStyle 13,14,15,16,17,18,19,20,21,22,23,26,27,29,30,31 stroke:#15803d,stroke-dasharray:8 4\n';case`c4_l1_context`:return`---
title: "C4 Level 1 · System Context"
---
graph TB
  ResearchNurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Coordinator" }
  PrincipalInvestigator@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  ClinicalMonitor@{ icon: "fa:user", shape: rounded, label: "Clinical Monitor (CRA)" }
  StudyAdmin@{ icon: "fa:user", shape: rounded, label: "Study / Platform Admin" }
  HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
  Yamicc@{ shape: rectangle, label: "Yamicc Clinical Research Platform" }
  OllamaRuntime@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
  ExternalEdc@{ shape: rectangle, label: "Sponsor / External EDC" }
  TerminologySources@{ shape: rectangle, label: "Standard Terminologies" }
  ResearchNurse -- "\`Reviews AI proposals, manages participants, triggers sync & exports\`" --> Yamicc
  PrincipalInvestigator -- "\`Oversees study KPIs, reviews proposals, opens queries, exports data\`" --> Yamicc
  ClinicalMonitor -- "\`Performs SDV, manages queries, verifies audit chain (read-only review)\`" --> Yamicc
  StudyAdmin -- "\`Operates stack, seeds studies, monitors FHIR integrations\`" --> Yamicc
  HospitalEhr -. "\`Provides clinical records & documents (FHIR R4 / HL7v2 / CSV, read-only)\`" .-> Yamicc
  Yamicc -. "\`Requests local structured extraction (no external egress)\`" .-> OllamaRuntime
  Yamicc -- "\`Exports verified CDISC ODM XML & FHIR R4 Bundles\`" --> ExternalEdc
  Yamicc -. "\`Validates and maps coded clinical values (SNOMED, LOINC, ICD-O-3, NCIt)\`" .-> TerminologySources
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class HospitalEhr,OllamaRuntime,ExternalEdc,TerminologySources secondary
  classDef primary fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yamicc primary
  linkStyle 0,1,2,3 stroke:#3b82f6
  linkStyle 4,7 stroke:#64748b
  linkStyle 5 stroke:#b45309,stroke-dasharray:8 4
  linkStyle 6 stroke:#15803d
`;case`c4_l2_containers`:return`---
title: "C4 Level 2 · Containers"
---
graph TB
  ResearchNurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Coordinator" }
  PrincipalInvestigator@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  ClinicalMonitor@{ icon: "fa:user", shape: rounded, label: "Clinical Monitor (CRA)" }
  StudyAdmin@{ icon: "fa:user", shape: rounded, label: "Study / Platform Admin" }
  HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
  subgraph Yamicc["\`Yamicc Clinical Research Platform\`"]
    Yamicc.FlutterApp@{ shape: rounded, label: "Flutter Web App" }
    Yamicc.AiWorker@{ shape: horizontal-cylinder, label: "AI Extraction Worker" }
    Yamicc.BackendApi@{ shape: rectangle, label: "FastAPI Backend API" }
    Yamicc.HapiFhir@{ shape: cylinder, label: "HAPI FHIR JPA R4" }
    Yamicc.PostgresDb@{ shape: disk, label: "PostgreSQL 16" }
  end
  OllamaRuntime@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
  ExternalEdc@{ shape: rectangle, label: "Sponsor / External EDC" }
  TerminologySources@{ shape: rectangle, label: "Standard Terminologies" }
  ResearchNurse -- "\`Uses web workspace (:8080)\`" --> Yamicc.FlutterApp
  PrincipalInvestigator -- "\`Uses web workspace (:8080)\`" --> Yamicc.FlutterApp
  ClinicalMonitor -- "\`Uses web workspace (:8080, read-only review)\`" --> Yamicc.FlutterApp
  StudyAdmin -- "\`Monitors integrations & AI quality\`" --> Yamicc.FlutterApp
  HospitalEhr -. "\`Simulates hospital FHIR R4 source feed (fhir-seed/load.py, TB3)\`" .-> Yamicc.HapiFhir
  Yamicc.FlutterApp -- "\`REST + SSE (Bearer JWT, camelCase JSON, TB1)\`" --> Yamicc.BackendApi
  Yamicc.BackendApi -- "\`Reads/writes operational, ingest & append-only audit tables (psycopg, TB5)\`" --> Yamicc.PostgresDb
  Yamicc.BackendApi -- "\`Pulls clinical FHIR resources & pushes verified export bundles (FHIR R4)\`" --> Yamicc.HapiFhir
  Yamicc.AiWorker -. "\`Polls queued runs, reads docs, posts span-checked proposals (service JWT, TB4)\`" .-> Yamicc.BackendApi
  Yamicc.HapiFhir -- "\`Persists FHIR R4 resources (JDBC, db hapi)\`" --> Yamicc.PostgresDb
  Yamicc.BackendApi -- "\`Streams verified CDISC ODM 1.3.2 XML & FHIR R4 Bundles (TB6)\`" --> ExternalEdc
  Yamicc.BackendApi -. "\`Maps and validates field terminologies\`" .-> TerminologySources
  Yamicc.AiWorker -. "\`POST /api/chat (qwen2.5:7b-instruct, JSON schema, local only)\`" .-> OllamaRuntime
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class HospitalEhr,OllamaRuntime,ExternalEdc,TerminologySources secondary
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class Yamicc.FlutterApp sky
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class Yamicc.AiWorker amber
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class Yamicc.BackendApi blue
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class Yamicc.HapiFhir green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class Yamicc.PostgresDb slate
  linkStyle 0,1,2,3,5,7 stroke:#3b82f6
  linkStyle 4,11 stroke:#64748b
  linkStyle 6,9,10 stroke:#15803d
  linkStyle 8,12 stroke:#b45309,stroke-dasharray:8 4
`;case`deployment_demo`:return`---
title: "Deployment · Local Demo Stack & Trust Boundaries (TB1–TB6)"
---
graph TB
  subgraph LocalWorkstationTb4AiZone["\`TB4 · Untrusted AI Execution Boundary (Role: service, No DB Creds)\`"]
    subgraph LocalWorkstationTb4AiZone.AiWorkerHost["\`AI Extraction Worker (python -m app.ai)\`"]
      LocalWorkstationTb4AiZone.AiWorkerHost.AiWorker@{ shape: horizontal-cylinder, label: "AI Extraction Worker" }
    end
    subgraph LocalWorkstationTb4AiZone.OllamaHost["\`Ollama Runtime (localhost:11434)\`"]
      LocalWorkstationTb4AiZone.OllamaHost.OllamaRuntime@{ shape: rectangle, label: "Local Ollama LLM Runtime" }
    end
  end
  subgraph LocalWorkstationTb1BrowserZone["\`TB1 · User & Browser Boundary (JWT HS256 / Ref: OIDC + MFA)\`"]
    LocalWorkstationTb1BrowserZone.FlutterHostFlutterApp@{ shape: rounded, label: "Flutter Web App" }
  end
  subgraph LocalWorkstationTb3Tb6External["\`TB3 / TB6 · External Clinical & Sponsor Boundaries\`"]
    subgraph LocalWorkstationTb3Tb6External.HospitalSite["\`Hospital Clinical Site (TB3 Read-Only Source)\`"]
      LocalWorkstationTb3Tb6External.HospitalSite.HospitalEhr@{ shape: rectangle, label: "Hospital EHR & Clinical Systems" }
    end
    subgraph LocalWorkstationTb3Tb6External.SponsorEdc["\`Sponsor / External EDC (TB6 Export Target)\`"]
      LocalWorkstationTb3Tb6External.SponsorEdc.ExternalEdc@{ shape: rectangle, label: "Sponsor / External EDC" }
    end
  end
  subgraph LocalWorkstationTb5AppZone["\`Zone Z3 · Operational Application Boundary (Host Processes)\`"]
    LocalWorkstationTb5AppZone.UvicornHostBackendApi@{ shape: rectangle, label: "FastAPI Backend API" }
  end
  subgraph LocalWorkstationComposeNet["\`Docker Compose Network: yammic-demo (TB5 · Least-Privilege DB + Pinned CORS)\`"]
    subgraph LocalWorkstationComposeNet.HapiContainer["\`yammic-hapi (hapiproject/hapi R4 · 127.0.0.1:8090)\`"]
      LocalWorkstationComposeNet.HapiContainer.HapiFhir@{ shape: cylinder, label: "HAPI FHIR JPA R4" }
    end
    subgraph LocalWorkstationComposeNet.PostgresContainer["\`yammic-postgres (postgres:16 · 127.0.0.1:5433)\`"]
      LocalWorkstationComposeNet.PostgresContainer.PostgresDb@{ shape: disk, label: "PostgreSQL 16" }
    end
  end
  LocalWorkstationTb4AiZone.AiWorkerHost.AiWorker -. "\`[...]\`" .-> LocalWorkstationTb4AiZone.OllamaHost.OllamaRuntime
  LocalWorkstationComposeNet.HapiContainer.HapiFhir -- "\`[...]\`" --> LocalWorkstationComposeNet.PostgresContainer.PostgresDb
  LocalWorkstationTb1BrowserZone.FlutterHostFlutterApp -- "\`[...]\`" --> LocalWorkstationTb5AppZone.UvicornHostBackendApi
  LocalWorkstationTb5AppZone.UvicornHostBackendApi -- "\`[...]\`" --> LocalWorkstationComposeNet.PostgresContainer.PostgresDb
  LocalWorkstationTb5AppZone.UvicornHostBackendApi -- "\`[...]\`" --> LocalWorkstationComposeNet.HapiContainer.HapiFhir
  LocalWorkstationTb5AppZone.UvicornHostBackendApi -- "\`[...]\`" --> LocalWorkstationTb3Tb6External.SponsorEdc.ExternalEdc
  LocalWorkstationTb4AiZone.AiWorkerHost.AiWorker -. "\`[...]\`" .-> LocalWorkstationTb5AppZone.UvicornHostBackendApi
  LocalWorkstationTb3Tb6External.HospitalSite.HospitalEhr -. "\`Simulates hospital FHIR R4 source feed (fhir-seed/load.py, TB3)\`" .-> LocalWorkstationComposeNet.HapiContainer.HapiFhir
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class LocalWorkstationTb4AiZone.AiWorkerHost.AiWorker amber
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class LocalWorkstationTb1BrowserZone.FlutterHostFlutterApp sky
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class LocalWorkstationTb3Tb6External.HospitalSite.HospitalEhr,LocalWorkstationTb4AiZone.OllamaHost.OllamaRuntime,LocalWorkstationTb3Tb6External.SponsorEdc.ExternalEdc secondary
  classDef blue fill:#3b82f6,stroke:#2563eb,color:#eff6ff
  class LocalWorkstationTb5AppZone.UvicornHostBackendApi blue
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class LocalWorkstationComposeNet.HapiContainer.HapiFhir green
  classDef slate fill:#64748b,stroke:#475569,color:#f8fafc
  class LocalWorkstationComposeNet.PostgresContainer.PostgresDb slate
  linkStyle 0,6 stroke:#b45309,stroke-dasharray:8 4
  linkStyle 1,3,5 stroke:#15803d
  linkStyle 2 stroke:#3b82f6
  linkStyle 4 stroke:#8D8D8D
  linkStyle 7 stroke:#64748b
`;case`c4_l3_backend`:return`---
title: "app)"
---
graph LR
  YamiccFlutterApp@{ shape: rounded, label: "Flutter Web App" }
  YamiccAiWorker@{ shape: horizontal-cylinder, label: "AI Extraction Worker" }
  subgraph YamiccBackendApi["\`FastAPI Backend API\`"]
    YamiccBackendApi.ApiGateway@{ shape: rectangle, label: "FastAPI App & OpenAPI Contract" }
    YamiccBackendApi.AuthSecurity@{ shape: rectangle, label: "Auth & RBAC Security" }
    YamiccBackendApi.StudyReviewRouter@{ shape: rectangle, label: "Study, Review & Query Router" }
    YamiccBackendApi.FhirIngest@{ shape: rectangle, label: "FHIR Ingest & Pseudonymizer" }
    YamiccBackendApi.ExportEngine@{ shape: rectangle, label: "ODM & FHIR Export Engine" }
    YamiccBackendApi.AiOrchestrator@{ shape: rectangle, label: "AI Run Queue & Span Validator" }
    YamiccBackendApi.AuditLedger@{ shape: rectangle, label: "Hash-Chained Audit Ledger" }
    YamiccBackendApi.DbAccess@{ shape: rectangle, label: "Database & Migration Layer" }
  end
  ExternalEdc@{ shape: rectangle, label: "Sponsor / External EDC" }
  YamiccHapiFhir@{ shape: cylinder, label: "HAPI FHIR JPA R4" }
  TerminologySources@{ shape: rectangle, label: "Standard Terminologies" }
  subgraph YamiccPostgresDb["\`PostgreSQL 16\`"]
    YamiccPostgresDb.AuditChainStore@{ shape: disk, label: "Append-Only Audit Chain" }
    YamiccPostgresDb.YammicOperationalDb@{ shape: disk, label: "Operational & eCRF Tables" }
    YamiccPostgresDb.IngestPseudoDb@{ shape: disk, label: "Ingest & Pseudonym Tables" }
    YamiccPostgresDb.HapiBackingDb@{ shape: disk, label: "HAPI FHIR Backing DB" }
  end
  YamiccFlutterApp -- "\`HTTP REST + SSE (Bearer JWT)\`" --> YamiccBackendApi.ApiGateway
  YamiccAiWorker -. "\`Polls /runs, fetches /documents & /ecrf, posts /runs/{id}/extractions\`" .-> YamiccBackendApi.ApiGateway
  YamiccBackendApi.ApiGateway -- "\`Authenticates JWT & enforces RBAC\`" --> YamiccBackendApi.AuthSecurity
  YamiccBackendApi.ApiGateway -- "\`Routes core study, review, SDV & query endpoints\`" --> YamiccBackendApi.StudyReviewRouter
  YamiccBackendApi.ApiGateway -- "\`Routes /ai/* and /participants/{id}/extract\`" --> YamiccBackendApi.AiOrchestrator
  YamiccBackendApi.ApiGateway -- "\`Routes /integrations/fhir/*\`" --> YamiccBackendApi.FhirIngest
  YamiccBackendApi.ApiGateway -- "\`Routes /studies/{id}/export/odm & /participants/{id}/export/fhir*\`" --> YamiccBackendApi.ExportEngine
  YamiccBackendApi.StudyReviewRouter -- "\`Validates evidence spans on POST /runs/{id}/extractions\`" --> YamiccBackendApi.AiOrchestrator
  YamiccBackendApi.StudyReviewRouter -. "\`Logs extraction.decision, ecrf.value_set/cleared, SDV & query events\`" .-> YamiccBackendApi.AuditLedger
  YamiccBackendApi.StudyReviewRouter -- "\`Reads/writes study, participant, ecrf_value, review_decision, data_query\`" --> YamiccBackendApi.DbAccess
  YamiccBackendApi.AiOrchestrator -. "\`Logs extraction.proposed (source=ai, model, promptVersion)\`" .-> YamiccBackendApi.AuditLedger
  YamiccBackendApi.AiOrchestrator -- "\`Queues extraction_run & stores validated extraction proposals\`" --> YamiccBackendApi.DbAccess
  YamiccBackendApi.FhirIngest -. "\`Queues extraction run for newly arrived documents\`" .-> YamiccBackendApi.AiOrchestrator
  YamiccBackendApi.FhirIngest -. "\`Logs fhir.sync and ingest events\`" .-> YamiccBackendApi.AuditLedger
  YamiccBackendApi.FhirIngest -- "\`Persists pseudonym_map, fhir_sync_run, fhir_fact, source_document\`" --> YamiccBackendApi.DbAccess
  YamiccBackendApi.ExportEngine -. "\`Logs export.odm and export.fhir events\`" .-> YamiccBackendApi.AuditLedger
  YamiccBackendApi.ExportEngine -. "\`Reads verified ecrf_value & study metadata only\`" .-> YamiccBackendApi.DbAccess
  YamiccBackendApi.AiOrchestrator -. "\`Resolves clinical terminology codes\`" .-> TerminologySources
  YamiccBackendApi.FhirIngest -- "\`GET Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport\`" --> YamiccHapiFhir
  YamiccBackendApi.ExportEngine -- "\`Generates XSD-validated CDISC ODM 1.3.2 XML & FHIR R4 Bundles\`" --> ExternalEdc
  YamiccBackendApi.ExportEngine -- "\`POST verified FHIR R4 Bundle (QuestionnaireResponse + Provenance)\`" --> YamiccHapiFhir
  YamiccBackendApi.AuditLedger -- "\`Appends SHA-256 hash-chained audit_event under advisory lock\`" --> YamiccPostgresDb.AuditChainStore
  YamiccBackendApi.DbAccess -- "\`SQL via psycopg3 (yammic_app)\`" --> YamiccPostgresDb.YammicOperationalDb
  YamiccBackendApi.DbAccess -- "\`SQL via psycopg3 (yammic_app)\`" --> YamiccPostgresDb.IngestPseudoDb
  YamiccHapiFhir -- "\`Hibernate JPA / JDBC (hapi)\`" --> YamiccPostgresDb.HapiBackingDb
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterApp,YamiccBackendApi.ApiGateway,YamiccBackendApi.AuthSecurity,YamiccBackendApi.StudyReviewRouter,YamiccBackendApi.FhirIngest,YamiccBackendApi.ExportEngine,YamiccBackendApi.AiOrchestrator,YamiccBackendApi.AuditLedger,YamiccBackendApi.DbAccess sky
  classDef amber fill:#A35829,stroke:#7E451D,color:#FFE0C2
  class YamiccAiWorker amber
  classDef secondary fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class ExternalEdc,TerminologySources secondary
  classDef green fill:#428a4f,stroke:#2d5d39,color:#f8fafc
  class YamiccHapiFhir green
  classDef muted fill:#64748b,stroke:#475569,color:#f8fafc
  class YamiccPostgresDb.AuditChainStore,YamiccPostgresDb.YammicOperationalDb,YamiccPostgresDb.IngestPseudoDb,YamiccPostgresDb.HapiBackingDb muted
  linkStyle 0,2,3,4,5,6,7,18 stroke:#3b82f6
  linkStyle 1,12 stroke:#b45309,stroke-dasharray:8 4
  linkStyle 8,10,13,15 stroke:#AC4D39,stroke-dasharray:8 4
  linkStyle 9,11,14,19,20,21,22,23,24 stroke:#15803d
  linkStyle 16,17 stroke:#64748b
`;case`c4_l3_app`:return`---
title: "lib)"
---
graph LR
  ResearchNurse@{ icon: "fa:user", shape: rounded, label: "Research Nurse / Coordinator" }
  PrincipalInvestigator@{ icon: "fa:user", shape: rounded, label: "Principal Investigator (PI)" }
  ClinicalMonitor@{ icon: "fa:user", shape: rounded, label: "Clinical Monitor (CRA)" }
  StudyAdmin@{ icon: "fa:user", shape: rounded, label: "Study / Platform Admin" }
  subgraph YamiccFlutterApp["\`Flutter Web App\`"]
    YamiccFlutterApp.AppShell@{ shape: rectangle, label: "App Shell & Design System" }
    YamiccFlutterApp.SessionAuth@{ shape: rectangle, label: "Session & Login" }
    YamiccFlutterApp.DashboardScreen@{ shape: rounded, label: "Dashboard Screen" }
    YamiccFlutterApp.ParticipantScreen@{ shape: rounded, label: "Participants & eCRF Screen" }
    YamiccFlutterApp.ReviewWorkspace@{ shape: rounded, label: "AI Review Workspace (UI-005)" }
    YamiccFlutterApp.AuditScreen@{ shape: rounded, label: "Audit Trail Screen" }
    YamiccFlutterApp.IntegrationsScreen@{ shape: rounded, label: "Integrations Screen" }
    YamiccFlutterApp.AiQualityScreen@{ shape: rounded, label: "AI Quality Screen" }
    YamiccFlutterApp.ExportScreen@{ shape: rounded, label: "Export Screen" }
    YamiccFlutterApp.ApiClient@{ shape: rectangle, label: "API & SSE Client" }
  end
  subgraph YamiccBackendApi["\`FastAPI Backend API\`"]
    YamiccBackendApi.ApiGateway@{ shape: rectangle, label: "FastAPI App & OpenAPI Contract" }
  end
  YamiccFlutterApp.AppShell -- "\`Reads role, auth state, and offline flag\`" --> YamiccFlutterApp.SessionAuth
  YamiccFlutterApp.AppShell -- "\`Routes /\`" --> YamiccFlutterApp.DashboardScreen
  YamiccFlutterApp.AppShell -- "\`Routes /participants\`" --> YamiccFlutterApp.ParticipantScreen
  YamiccFlutterApp.AppShell -- "\`Routes /review\`" --> YamiccFlutterApp.ReviewWorkspace
  YamiccFlutterApp.AppShell -- "\`Routes /audit\`" --> YamiccFlutterApp.AuditScreen
  YamiccFlutterApp.AppShell -- "\`Routes /integrations\`" --> YamiccFlutterApp.IntegrationsScreen
  YamiccFlutterApp.AppShell -- "\`Routes /ai-quality\`" --> YamiccFlutterApp.AiQualityScreen
  YamiccFlutterApp.AppShell -- "\`Routes /export\`" --> YamiccFlutterApp.ExportScreen
  YamiccFlutterApp.SessionAuth -- "\`POST /auth/login, GET /me\`" --> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.DashboardScreen -- "\`GET /studies/{id}/dashboard\`" --> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ParticipantScreen -- "\`GET /participants, /ecrf, POST /sdv, /extract\`" --> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ReviewWorkspace -- "\`GET /extractions, /documents, POST /decision, SSE /runs/{id}/events\`" --> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.AuditScreen -- "\`GET /audit, GET /audit/verify\`" --> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.IntegrationsScreen -- "\`GET /integrations, POST /integrations/fhir/sync\`" --> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.AiQualityScreen -- "\`GET /ai/providers, /prompts, /eval, /runs\`" --> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ExportScreen -- "\`GET /export/odm, /export/fhir, POST /export/fhir/push\`" --> YamiccFlutterApp.ApiClient
  YamiccFlutterApp.ApiClient -- "\`HTTP REST + SSE (Bearer JWT)\`" --> YamiccBackendApi.ApiGateway
  ResearchNurse -- "\`Uses web workspace (:8080)\`" --> YamiccFlutterApp
  PrincipalInvestigator -- "\`Uses web workspace (:8080)\`" --> YamiccFlutterApp
  ClinicalMonitor -- "\`Uses web workspace (:8080, read-only review)\`" --> YamiccFlutterApp
  StudyAdmin -- "\`Monitors integrations & AI quality\`" --> YamiccFlutterApp
  classDef sky fill:#0284c7,stroke:#0369a1,color:#f0f9ff
  class YamiccFlutterApp.AppShell,YamiccFlutterApp.SessionAuth,YamiccFlutterApp.DashboardScreen,YamiccFlutterApp.ParticipantScreen,YamiccFlutterApp.ReviewWorkspace,YamiccFlutterApp.AuditScreen,YamiccFlutterApp.IntegrationsScreen,YamiccFlutterApp.AiQualityScreen,YamiccFlutterApp.ExportScreen,YamiccFlutterApp.ApiClient,YamiccBackendApi.ApiGateway sky
  linkStyle 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20 stroke:#3b82f6
`;default:throw Error(`Unknown viewId: `+e)}};export{e as mmdSource};