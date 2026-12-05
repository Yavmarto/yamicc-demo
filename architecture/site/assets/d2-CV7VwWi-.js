var e=e=>{switch(e){case`index`:return`direction: down

"ResearchNurse": {
  label: "Research Nurse / Coordinator"
  shape: c4-person
}
"PrincipalInvestigator": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"ClinicalMonitor": {
  label: "Clinical Monitor (CRA)"
  shape: c4-person
}
"StudyAdmin": {
  label: "Study / Platform Admin"
  shape: c4-person
}
"HospitalEhr": {
  label: "Hospital EHR & Clinical Systems"
}
"Yamicc": {
  label: "Yamicc Clinical Research Platform"
}
"OllamaRuntime": {
  label: "Local Ollama LLM Runtime"
}
"ExternalEdc": {
  label: "Sponsor / External EDC"
}
"TerminologySources": {
  label: "Standard Terminologies"
}
"Ontology": {
  label: "Yamicc Clinical Research Domain Ontology"
}

"ResearchNurse" -> "Yamicc": "Reviews AI proposals, manages participants, triggers sync & exports"
"PrincipalInvestigator" -> "Yamicc": "Oversees study KPIs, reviews proposals, opens queries, exports data"
"ClinicalMonitor" -> "Yamicc": "Performs SDV, manages queries, verifies audit chain (read-only review)"
"StudyAdmin" -> "Yamicc": "Operates stack, seeds studies, monitors FHIR integrations"
"HospitalEhr" -> "Yamicc": "Provides clinical records & documents (FHIR R4 / HL7v2 / CSV, read-only)"
"Yamicc" -> "OllamaRuntime": "Requests local structured extraction (no external egress)"
"Yamicc" -> "ExternalEdc": "Exports verified CDISC ODM XML & FHIR R4 Bundles"
"Yamicc" -> "TerminologySources": "Validates and maps coded clinical values (SNOMED, LOINC, ICD-O-3, NCIt)"
`;case`flow_ingest`:return`direction: right

"StudyAdmin": {
  label: "Study / Platform Admin"
  shape: c4-person
}
"YamiccFlutterAppIntegrationsScreen": {
  label: "Integrations Screen"
}
"YamiccFlutterAppApiClient": {
  label: "API & SSE Client"
}
"YamiccBackendApiFhirIngest": {
  label: "FHIR Ingest & Pseudonymizer"
}
"HospitalEhr": {
  label: "Hospital EHR & Clinical Systems"
}
"YamiccHapiFhir": {
  label: "HAPI FHIR JPA R4"
  shape: cylinder
}
"YamiccPostgresDbIngestPseudoDb": {
  label: "Ingest & Pseudonym Tables"
  shape: stored_data
}
"YamiccPostgresDbYammicOperationalDb": {
  label: "Operational & eCRF Tables"
  shape: stored_data
}
"YamiccBackendApiAuditLedger": {
  label: "Hash-Chained Audit Ledger"
}
"YamiccPostgresDbAuditChainStore": {
  label: "Append-Only Audit Chain"
  shape: stored_data
}
"YamiccBackendApiAiOrchestrator": {
  label: "AI Run Queue & Span Validator"
}

"StudyAdmin" -> "YamiccFlutterAppIntegrationsScreen": "1. Clicks Sync FHIR arrivals"
"YamiccFlutterAppIntegrationsScreen" -> "YamiccFlutterAppApiClient": "2. Triggers POST /integrations/fhir/sync"
"YamiccFlutterAppApiClient" -> "YamiccBackendApiFhirIngest": "3. Authenticated sync request (Bearer JWT)"
"HospitalEhr" -> "YamiccHapiFhir": "4. Clinical Patient, DocumentReference, Observation & Condition seeded/exposed (read-only)"
"YamiccBackendApiFhirIngest" -> "YamiccHapiFhir": "5. Queries FHIR R4 resources (Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport)"
"YamiccBackendApiFhirIngest" -> "YamiccPostgresDbIngestPseudoDb": "6. Maps hospital IDs -> GBM-NL-00x in pseudonym_map & stores fhir_fact / fhir_sync_run"
"YamiccBackendApiFhirIngest" -> "YamiccPostgresDbYammicOperationalDb": "7. Upserts participant & source_document (with SHA-256 hash)"
"YamiccBackendApiFhirIngest" -> "YamiccBackendApiAuditLedger": "8. Records fhir.sync audit event"
"YamiccBackendApiAuditLedger" -> "YamiccPostgresDbAuditChainStore": "9. Appends hash-chained audit_event"
"YamiccBackendApiFhirIngest" -> "YamiccBackendApiAiOrchestrator": "10. Auto-queues extraction_run for new documents"
`;case`flow_screening_enrolment`:return`direction: right

"ResearchNurse": {
  label: "Research Nurse / Coordinator"
  shape: c4-person
}
"YamiccFlutterAppDashboardScreen": {
  label: "Dashboard Screen"
}
"YamiccFlutterAppApiClient": {
  label: "API & SSE Client"
}
"YamiccBackendApiStudyReviewRouter": {
  label: "Study, Review & Query Router"
}
"YamiccPostgresDbYammicOperationalDb": {
  label: "Operational & eCRF Tables"
  shape: stored_data
}
"ClinicalMonitor": {
  label: "Clinical Monitor (CRA)"
  shape: c4-person
}
"YamiccFlutterAppParticipantScreen": {
  label: "Participants & eCRF Screen"
}
"YamiccBackendApiAuditLedger": {
  label: "Hash-Chained Audit Ledger"
}

"ResearchNurse" -> "YamiccFlutterAppDashboardScreen": "1. Opens study dashboard (enrolment vs target, completeness)"
"YamiccFlutterAppDashboardScreen" -> "YamiccFlutterAppApiClient": "2. GET /studies/{study_id}/dashboard"
"YamiccFlutterAppApiClient" -> "YamiccBackendApiStudyReviewRouter": "3. Fetches SQL-computed KPIs & alerts"
"YamiccBackendApiStudyReviewRouter" -> "YamiccPostgresDbYammicOperationalDb": "4. Queries study, site, participant, ecrf_value & data_query"
"ResearchNurse" -> "YamiccFlutterAppParticipantScreen": "5. Opens participant record (GBM-NL-00x) for screening & visit status"
"YamiccFlutterAppParticipantScreen" -> "YamiccFlutterAppApiClient": "6. GET /participants/{pid} & /participants/{pid}/ecrf"
"YamiccFlutterAppApiClient" -> "YamiccBackendApiStudyReviewRouter": "7. Loads pseudonymised participant, visits & eCRF state"
"ClinicalMonitor" -> "YamiccFlutterAppParticipantScreen": "8. Performs Source Data Verification (SDV) on verified eCRF field"
"YamiccFlutterAppParticipantScreen" -> "YamiccBackendApiStudyReviewRouter": "9. POST /participants/{pid}/ecrf/{field}/sdv (monitor-only RBAC)"
"YamiccBackendApiStudyReviewRouter" -> "YamiccBackendApiAuditLedger": "10. Logs SDV verification in hash-chained audit ledger"
`;case`flow_governance`:return`direction: right

"PrincipalInvestigator": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"YamiccFlutterAppSessionAuth": {
  label: "Session & Login"
}
"YamiccBackendApiAuthSecurity": {
  label: "Auth & RBAC Security"
}
"YamiccFlutterAppApiClient": {
  label: "API & SSE Client"
}
"YamiccBackendApiApiGateway": {
  label: "FastAPI App & OpenAPI Contract"
}
"YamiccBackendApiFhirIngest": {
  label: "FHIR Ingest & Pseudonymizer"
}
"YamiccHapiFhir": {
  label: "HAPI FHIR JPA R4"
  shape: cylinder
}
"YamiccPostgresDbIngestPseudoDb": {
  label: "Ingest & Pseudonym Tables"
  shape: stored_data
}
"YamiccBackendApiAuditLedger": {
  label: "Hash-Chained Audit Ledger"
}
"YamiccPostgresDbAuditChainStore": {
  label: "Append-Only Audit Chain"
  shape: stored_data
}

"PrincipalInvestigator" -> "YamiccFlutterAppSessionAuth": "1. Signs in with role credentials (nurse / pi / monitor)"
"YamiccFlutterAppSessionAuth" -> "YamiccBackendApiAuthSecurity": "2. POST /auth/login (PBKDF2 verification -> HS256 JWT, 8h)"
"YamiccFlutterAppApiClient" -> "YamiccBackendApiApiGateway": "3. Sends Bearer JWT on every API & SSE request (TB1)"
"YamiccBackendApiApiGateway" -> "YamiccBackendApiAuthSecurity": "4. Enforces role permissions server-side (monitor blocked from review; service restricted to runs)"
"YamiccBackendApiFhirIngest" -> "YamiccHapiFhir": "5. Pulls FHIR resources read-only (no Consent check in the demo)"
"YamiccBackendApiFhirIngest" -> "YamiccPostgresDbIngestPseudoDb": "6. Enforces pseudonymization boundary (hospital identifiers isolated in pseudonym_map)"
"YamiccBackendApiAuthSecurity" -> "YamiccBackendApiAuditLedger": "7. Records actor, role, and action provenance on every governed mutation"
"YamiccBackendApiAuditLedger" -> "YamiccPostgresDbAuditChainStore": "8. Persists immutable governance trail"
`;case`flow_ai_verify`:return`direction: down

"ResearchNurse": {
  label: "Research Nurse / Coordinator"
  shape: c4-person
}
"YamiccFlutterAppParticipantScreen": {
  label: "Participants & eCRF Screen"
}
"YamiccBackendApiAiOrchestrator": {
  label: "AI Run Queue & Span Validator"
}
"YamiccAiWorkerWorkerLoop": {
  label: "Worker Polling Loop & API Client"
}
"YamiccBackendApiApiGateway": {
  label: "FastAPI App & OpenAPI Contract"
}
"YamiccAiWorkerOllamaProvider": {
  label: "Ollama LLM Provider"
}
"OllamaRuntime": {
  label: "Local Ollama LLM Runtime"
}
"YamiccAiWorkerRulesProvider": {
  label: "Deterministic Rules Provider"
}
"YamiccPostgresDbYammicOperationalDb": {
  label: "Operational & eCRF Tables"
  shape: stored_data
}
"YamiccBackendApiStudyReviewRouter": {
  label: "Study, Review & Query Router"
}
"YamiccFlutterAppReviewWorkspace": {
  label: "AI Review Workspace (UI-005)"
}
"YamiccBackendApiAuditLedger": {
  label: "Hash-Chained Audit Ledger"
}

"ResearchNurse" -> "YamiccFlutterAppParticipantScreen": "1. Queues extraction (POST /participants/{pid}/extract)"
"YamiccFlutterAppParticipantScreen" -> "YamiccBackendApiAiOrchestrator": "2. Creates queued extraction_run"
"YamiccAiWorkerWorkerLoop" -> "YamiccBackendApiApiGateway": "3. Polls GET /runs?status=queued & reads source document (service JWT, TB4)"
"YamiccAiWorkerWorkerLoop" -> "YamiccAiWorkerOllamaProvider": "4. Runs structured extraction (prompt extract_v4, temp 0, confidence caps)"
"YamiccAiWorkerOllamaProvider" -> "OllamaRuntime": "5. Local inference qwen2.5:7b-instruct (localhost:11434)"
"YamiccAiWorkerWorkerLoop" -> "YamiccAiWorkerRulesProvider": "6. Automatic fallback if Ollama is unavailable or times out (240s)"
"YamiccAiWorkerWorkerLoop" -> "YamiccBackendApiAiOrchestrator": "7. POST /runs/{id}/extractions (proposals + evidence spans)"
"YamiccBackendApiAiOrchestrator" -> "YamiccPostgresDbYammicOperationalDb": "8. Verifies exact quote span in source_document (HTTP 422 on mismatch) & stores proposals"
"YamiccBackendApiStudyReviewRouter" -> "YamiccFlutterAppReviewWorkspace": "9. Streams run progress over SSE (/runs/{rid}/events)"
"ResearchNurse" -> "YamiccFlutterAppReviewWorkspace": "10. Inspects highlighted span & submits Accept / Correct / Reject / Defer"
"YamiccFlutterAppReviewWorkspace" -> "YamiccBackendApiStudyReviewRouter": "11. POST /extractions/{eid}/decision"
"YamiccBackendApiStudyReviewRouter" -> "YamiccPostgresDbYammicOperationalDb": "12. Writes review_decision & updates verified ecrf_value in one DB transaction"
"YamiccBackendApiStudyReviewRouter" -> "YamiccBackendApiAuditLedger": "13. Logs extraction.decision + ecrf.value_set/cleared (source=human + AI model/prompt)"
`;case`flow_export`:return`direction: right

"PrincipalInvestigator": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"YamiccFlutterAppExportScreen": {
  label: "Export Screen"
}
"YamiccFlutterAppApiClient": {
  label: "API & SSE Client"
}
"YamiccBackendApiExportEngine": {
  label: "ODM & FHIR Export Engine"
}
"YamiccPostgresDbYammicOperationalDb": {
  label: "Operational & eCRF Tables"
  shape: stored_data
}
"ExternalEdc": {
  label: "Sponsor / External EDC"
}
"YamiccHapiFhir": {
  label: "HAPI FHIR JPA R4"
  shape: cylinder
}
"YamiccBackendApiAuditLedger": {
  label: "Hash-Chained Audit Ledger"
}
"YamiccPostgresDbAuditChainStore": {
  label: "Append-Only Audit Chain"
  shape: stored_data
}

"PrincipalInvestigator" -> "YamiccFlutterAppExportScreen": "1. Requests study ODM XML or participant FHIR R4 export"
"YamiccFlutterAppExportScreen" -> "YamiccFlutterAppApiClient": "2. GET /studies/{id}/export/odm or /participants/{pid}/export/fhir"
"YamiccFlutterAppApiClient" -> "YamiccBackendApiExportEngine": "3. Authenticated export request"
"YamiccBackendApiExportEngine" -> "YamiccPostgresDbYammicOperationalDb": "4. Reads verified ecrf_value, ecrf_field (CDISC OIDs) & review provenance only"
"YamiccBackendApiExportEngine" -> "ExternalEdc": "5. Streams XSD-validated CDISC ODM 1.3.2 XML & FHIR R4 Bundle (TB6)"
"YamiccBackendApiExportEngine" -> "YamiccHapiFhir": "6. Optional POST /export/fhir/push -> QuestionnaireResponse, Observation & Provenance"
"YamiccBackendApiExportEngine" -> "YamiccBackendApiAuditLedger": "7. Logs export.odm / export.fhir event with actor & timestamp"
"YamiccBackendApiAuditLedger" -> "YamiccPostgresDbAuditChainStore": "8. Appends hash-chained audit_event"
`;case`flow_audit`:return`direction: right

"YamiccBackendApiStudyReviewRouter": {
  label: "Study, Review & Query Router"
}
"YamiccBackendApiAuditLedger": {
  label: "Hash-Chained Audit Ledger"
}
"YamiccPostgresDbAuditChainStore": {
  label: "Append-Only Audit Chain"
  shape: stored_data
}
"ClinicalMonitor": {
  label: "Clinical Monitor (CRA)"
  shape: c4-person
}
"YamiccFlutterAppAuditScreen": {
  label: "Audit Trail Screen"
}
"YamiccFlutterAppApiClient": {
  label: "API & SSE Client"
}

"YamiccBackendApiStudyReviewRouter" -> "YamiccBackendApiAuditLedger": "1. Emits mutation payload (actor, role, action, before/after, source, model, promptVersion)"
"YamiccBackendApiAuditLedger" -> "YamiccPostgresDbAuditChainStore": "2. Acquires pg_advisory_xact_lock, hashes prev_hash + canonical JSON -> INSERT audit_event"
"ClinicalMonitor" -> "YamiccFlutterAppAuditScreen": "3. Opens Audit Trail & clicks Verify Chain"
"YamiccFlutterAppAuditScreen" -> "YamiccFlutterAppApiClient": "4. GET /audit & GET /audit/verify"
"YamiccFlutterAppApiClient" -> "YamiccBackendApiAuditLedger": "5. Requests full chain walk"
"YamiccBackendApiAuditLedger" -> "YamiccPostgresDbAuditChainStore": "6. Recomputes SHA-256 links from genesis (64 zeros) to headHash"
"YamiccBackendApiAuditLedger" -> "YamiccFlutterAppAuditScreen": "7. Returns {ok, count, brokenSeq, headHash}"
`;case`ontology_overview`:return`direction: down

"Ontology": {
  label: "Yamicc Clinical Research Domain Ontology"

  "Site": {
    label: "Site"
  }
  "Study": {
    label: "Study"
  }
  "AuditEvent": {
    label: "AuditEvent"
  }
  "EvidenceSpan": {
    label: "EvidenceSpan"
  }
  "Sdv": {
    label: "SourceDataVerification (SDV)"
  }
  "DataQuery": {
    label: "DataQuery"
  }
  "Provenance": {
    label: "Provenance"
  }
  "MappingSpec": {
    label: "MappingSpec"
  }
  "Patient": {
    label: "Patient"
  }
  "VerificationDecision": {
    label: "VerificationDecision"
  }
  "Consent": {
    label: "Consent"
  }
  "Condition": {
    label: "Condition"
  }
  "MedicationAdmin": {
    label: "MedicationAdministration"
  }
  "Procedure": {
    label: "Procedure"
  }
  "Observation": {
    label: "Observation (Verified eCRF Value)"
  }
  "Enrolment": {
    label: "Enrolment (ResearchSubject)"
  }
  "Specimen": {
    label: "Specimen"
  }
  "TerminologyStandard": {
    label: "Terminology Systems"
    shape: cylinder
  }
  "Visit": {
    label: "Visit"
  }
  "SourceDocument": {
    label: "SourceDocument"
  }
  "ExtractionRun": {
    label: "ExtractionRun"
  }
  "FhirR4Standard": {
    label: "HL7 FHIR R4 (+ mCODE / Nictiz zib)"
    shape: cylinder
  }
  "AiProposal": {
    label: "AiProposal (Extraction)"
  }
  "OmopCdmStandard": {
    label: "OMOP CDM (+ Oncology Ext)"
    shape: cylinder
  }
  "EcrfField": {
    label: "EcrfField"
  }
  "CdiscStandard": {
    label: "CDISC (ODM / CDASH / SDTM / ADaM)"
    shape: cylinder
  }
}

"Ontology"."Patient" -> "Ontology"."Consent": "grants / revokes"
"Ontology"."Patient" -> "Ontology"."Enrolment": "enrolled via"
"Ontology"."Patient" -> "Ontology"."SourceDocument": "described by"
"Ontology"."Patient" -> "Ontology"."Condition": "diagnosed with"
"Ontology"."Patient" -> "Ontology"."MedicationAdmin": "receives"
"Ontology"."Patient" -> "Ontology"."Procedure": "undergoes"
"Ontology"."Patient" -> "Ontology"."FhirR4Standard": "Patient (pseudonymised)"
"Ontology"."Site" -> "Ontology"."Patient": "hosts pseudonymised identity (Zone Z1 key)"
"Ontology"."Site" -> "Ontology"."Enrolment": "participates in"
"Ontology"."Study" -> "Ontology"."Enrolment": "includes"
"Ontology"."Study" -> "Ontology"."EcrfField": "defines versioned form items"
"Ontology"."Consent" -> "Ontology"."Enrolment": "scopes permitted data use"
"Ontology"."Consent" -> "Ontology"."FhirR4Standard": "Consent"
"Ontology"."AuditEvent" -> "Ontology"."Consent": "hash-chains consent & access events"
"Ontology"."Enrolment" -> "Ontology"."Visit": "schedules"
"Ontology"."Enrolment" -> "Ontology"."FhirR4Standard": "ResearchSubject + ResearchStudy"
"Ontology"."Visit" -> "Ontology"."SourceDocument": "captures"
"Ontology"."SourceDocument" -> "Ontology"."ExtractionRun": "processed by"
"Ontology"."SourceDocument" -> "Ontology"."FhirR4Standard": "DocumentReference"
"Ontology"."Observation" -> "Ontology"."SourceDocument": "derivedFrom"
"Ontology"."Specimen" -> "Ontology"."SourceDocument": "reported in pathology"
"Ontology"."EvidenceSpan" -> "Ontology"."SourceDocument": "quotes exact offsets from"
"Ontology"."EcrfField" -> "Ontology"."CdiscStandard": "ODM ItemDef / CDASH / Questionnaire.item"
"Ontology"."Observation" -> "Ontology"."EcrfField": "instantiates"
"Ontology"."AiProposal" -> "Ontology"."EcrfField": "targets"
"Ontology"."Observation" -> "Ontology"."FhirR4Standard": "Observation + QuestionnaireResponse"
"Ontology"."Observation" -> "Ontology"."TerminologyStandard": "coded with SNOMED CT / LOINC / ICD-O-3 / NCIt"
"Ontology"."VerificationDecision" -> "Ontology"."Observation": "promotes verified value to"
"Ontology"."Sdv" -> "Ontology"."Observation": "verifies against primary source"
"Ontology"."DataQuery" -> "Ontology"."Observation": "flags discrepancy on"
"Ontology"."Provenance" -> "Ontology"."Observation": "records lineage of"
"Ontology"."Condition" -> "Ontology"."FhirR4Standard": "Condition (mCODE PrimaryCancerCondition)"
"Ontology"."Condition" -> "Ontology"."TerminologyStandard": "coded with ICD-O-3 / SNOMED CT / ICD-10"
"Ontology"."MedicationAdmin" -> "Ontology"."FhirR4Standard": "MedicationAdministration"
"Ontology"."Procedure" -> "Ontology"."Specimen": "collects"
"Ontology"."Procedure" -> "Ontology"."FhirR4Standard": "Procedure"
"Ontology"."Specimen" -> "Ontology"."FhirR4Standard": "Specimen"
"Ontology"."ExtractionRun" -> "Ontology"."AiProposal": "produces"
"Ontology"."AiProposal" -> "Ontology"."EvidenceSpan": "grounded in"
"Ontology"."VerificationDecision" -> "Ontology"."AiProposal": "Accept / Correct / Reject / Defer"
"Ontology"."Provenance" -> "Ontology"."AiProposal": "captures model & prompt version"
"Ontology"."AuditEvent" -> "Ontology"."AiProposal": "hash-chains every AI proposal"
"Ontology"."Provenance" -> "Ontology"."VerificationDecision": "captures human verifier"
"Ontology"."AuditEvent" -> "Ontology"."VerificationDecision": "hash-chains every decision"
"Ontology"."Provenance" -> "Ontology"."FhirR4Standard": "Provenance (mandatory)"
"Ontology"."AuditEvent" -> "Ontology"."FhirR4Standard": "AuditEvent (export view)"
"Ontology"."MappingSpec" -> "Ontology"."FhirR4Standard": "versions T1 profile & IG mappings"
"Ontology"."MappingSpec" -> "Ontology"."OmopCdmStandard": "versions T3/T6 ETL & detects concept-0 loss"
"Ontology"."MappingSpec" -> "Ontology"."CdiscStandard": "versions T5/T7 ODM/SDTM derivations"
"Ontology"."FhirR4Standard" -> "Ontology"."OmopCdmStandard": "T3/T6 derived ETL (loss tracked; never operational input)"
"Ontology"."FhirR4Standard" -> "Ontology"."CdiscStandard": "T5/T7 derived SDTM / ODM export"
`;case`ontology_standards`:return`direction: right

"OntologyPatient": {
  label: "Patient"
}
"OntologyProvenance": {
  label: "Provenance"
}
"OntologyAuditEvent": {
  label: "AuditEvent"
}
"OntologyMappingSpec": {
  label: "MappingSpec"
}
"OntologyCondition": {
  label: "Condition"
}
"OntologyMedicationAdmin": {
  label: "MedicationAdministration"
}
"OntologyProcedure": {
  label: "Procedure"
}
"OntologyObservation": {
  label: "Observation (Verified eCRF Value)"
}
"OntologyConsent": {
  label: "Consent"
}
"OntologySpecimen": {
  label: "Specimen"
}
"OntologyEcrfField": {
  label: "EcrfField"
}
"OntologyTerminologyStandard": {
  label: "Terminology Systems"
  shape: cylinder
}
"OntologyEnrolment": {
  label: "Enrolment (ResearchSubject)"
}
"OntologySourceDocument": {
  label: "SourceDocument"
}
"OntologyFhirR4Standard": {
  label: "HL7 FHIR R4 (+ mCODE / Nictiz zib)"
  shape: cylinder
}
"OntologyOmopCdmStandard": {
  label: "OMOP CDM (+ Oncology Ext)"
  shape: cylinder
}
"OntologyCdiscStandard": {
  label: "CDISC (ODM / CDASH / SDTM / ADaM)"
  shape: cylinder
}

"OntologyPatient" -> "OntologyEnrolment": "enrolled via"
"OntologyPatient" -> "OntologyConsent": "grants / revokes"
"OntologyConsent" -> "OntologyEnrolment": "scopes permitted data use"
"OntologyPatient" -> "OntologySourceDocument": "described by"
"OntologyObservation" -> "OntologySourceDocument": "derivedFrom"
"OntologyObservation" -> "OntologyEcrfField": "instantiates"
"OntologyPatient" -> "OntologyCondition": "diagnosed with"
"OntologyPatient" -> "OntologyMedicationAdmin": "receives"
"OntologyPatient" -> "OntologyProcedure": "undergoes"
"OntologyProcedure" -> "OntologySpecimen": "collects"
"OntologySpecimen" -> "OntologySourceDocument": "reported in pathology"
"OntologyProvenance" -> "OntologyObservation": "records lineage of"
"OntologyAuditEvent" -> "OntologyConsent": "hash-chains consent & access events"
"OntologyPatient" -> "OntologyFhirR4Standard": "Patient (pseudonymised)"
"OntologyEnrolment" -> "OntologyFhirR4Standard": "ResearchSubject + ResearchStudy"
"OntologyConsent" -> "OntologyFhirR4Standard": "Consent"
"OntologySourceDocument" -> "OntologyFhirR4Standard": "DocumentReference"
"OntologyObservation" -> "OntologyFhirR4Standard": "Observation + QuestionnaireResponse"
"OntologyCondition" -> "OntologyFhirR4Standard": "Condition (mCODE PrimaryCancerCondition)"
"OntologyMedicationAdmin" -> "OntologyFhirR4Standard": "MedicationAdministration"
"OntologyProcedure" -> "OntologyFhirR4Standard": "Procedure"
"OntologySpecimen" -> "OntologyFhirR4Standard": "Specimen"
"OntologyProvenance" -> "OntologyFhirR4Standard": "Provenance (mandatory)"
"OntologyAuditEvent" -> "OntologyFhirR4Standard": "AuditEvent (export view)"
"OntologyMappingSpec" -> "OntologyFhirR4Standard": "versions T1 profile & IG mappings"
"OntologyMappingSpec" -> "OntologyOmopCdmStandard": "versions T3/T6 ETL & detects concept-0 loss"
"OntologyFhirR4Standard" -> "OntologyOmopCdmStandard": "T3/T6 derived ETL (loss tracked; never operational input)"
"OntologyEcrfField" -> "OntologyCdiscStandard": "ODM ItemDef / CDASH / Questionnaire.item"
"OntologyMappingSpec" -> "OntologyCdiscStandard": "versions T5/T7 ODM/SDTM derivations"
"OntologyFhirR4Standard" -> "OntologyCdiscStandard": "T5/T7 derived SDTM / ODM export"
"OntologyObservation" -> "OntologyTerminologyStandard": "coded with SNOMED CT / LOINC / ICD-O-3 / NCIt"
"OntologyCondition" -> "OntologyTerminologyStandard": "coded with ICD-O-3 / SNOMED CT / ICD-10"
`;case`c4_l1_context`:return`direction: down

"ResearchNurse": {
  label: "Research Nurse / Coordinator"
  shape: c4-person
}
"PrincipalInvestigator": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"ClinicalMonitor": {
  label: "Clinical Monitor (CRA)"
  shape: c4-person
}
"StudyAdmin": {
  label: "Study / Platform Admin"
  shape: c4-person
}
"HospitalEhr": {
  label: "Hospital EHR & Clinical Systems"
}
"Yamicc": {
  label: "Yamicc Clinical Research Platform"
}
"OllamaRuntime": {
  label: "Local Ollama LLM Runtime"
}
"ExternalEdc": {
  label: "Sponsor / External EDC"
}
"TerminologySources": {
  label: "Standard Terminologies"
}

"ResearchNurse" -> "Yamicc": "Reviews AI proposals, manages participants, triggers sync & exports"
"PrincipalInvestigator" -> "Yamicc": "Oversees study KPIs, reviews proposals, opens queries, exports data"
"ClinicalMonitor" -> "Yamicc": "Performs SDV, manages queries, verifies audit chain (read-only review)"
"StudyAdmin" -> "Yamicc": "Operates stack, seeds studies, monitors FHIR integrations"
"HospitalEhr" -> "Yamicc": "Provides clinical records & documents (FHIR R4 / HL7v2 / CSV, read-only)"
"Yamicc" -> "OllamaRuntime": "Requests local structured extraction (no external egress)"
"Yamicc" -> "ExternalEdc": "Exports verified CDISC ODM XML & FHIR R4 Bundles"
"Yamicc" -> "TerminologySources": "Validates and maps coded clinical values (SNOMED, LOINC, ICD-O-3, NCIt)"
`;case`c4_l2_containers`:return`direction: down

"ResearchNurse": {
  label: "Research Nurse / Coordinator"
  shape: c4-person
}
"PrincipalInvestigator": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"ClinicalMonitor": {
  label: "Clinical Monitor (CRA)"
  shape: c4-person
}
"StudyAdmin": {
  label: "Study / Platform Admin"
  shape: c4-person
}
"HospitalEhr": {
  label: "Hospital EHR & Clinical Systems"
}
"Yamicc": {
  label: "Yamicc Clinical Research Platform"

  "FlutterApp": {
    label: "Flutter Web App"
  }
  "AiWorker": {
    label: "AI Extraction Worker"
    shape: queue
  }
  "BackendApi": {
    label: "FastAPI Backend API"
  }
  "HapiFhir": {
    label: "HAPI FHIR JPA R4"
    shape: cylinder
  }
  "PostgresDb": {
    label: "PostgreSQL 16"
    shape: stored_data
  }
}
"OllamaRuntime": {
  label: "Local Ollama LLM Runtime"
}
"ExternalEdc": {
  label: "Sponsor / External EDC"
}
"TerminologySources": {
  label: "Standard Terminologies"
}

"ResearchNurse" -> "Yamicc"."FlutterApp": "Uses web workspace (:8080)"
"PrincipalInvestigator" -> "Yamicc"."FlutterApp": "Uses web workspace (:8080)"
"ClinicalMonitor" -> "Yamicc"."FlutterApp": "Uses web workspace (:8080, read-only review)"
"StudyAdmin" -> "Yamicc"."FlutterApp": "Monitors integrations & AI quality"
"HospitalEhr" -> "Yamicc"."HapiFhir": "Simulates hospital FHIR R4 source feed (fhir-seed/load.py, TB3)"
"Yamicc"."FlutterApp" -> "Yamicc"."BackendApi": "REST + SSE (Bearer JWT, camelCase JSON, TB1)"
"Yamicc"."BackendApi" -> "Yamicc"."PostgresDb": "Reads/writes operational, ingest & append-only audit tables (psycopg, TB5)"
"Yamicc"."BackendApi" -> "Yamicc"."HapiFhir": "Pulls clinical FHIR resources & pushes verified export bundles (FHIR R4)"
"Yamicc"."AiWorker" -> "Yamicc"."BackendApi": "Polls queued runs, reads docs, posts span-checked proposals (service JWT, TB4)"
"Yamicc"."HapiFhir" -> "Yamicc"."PostgresDb": "Persists FHIR R4 resources (JDBC, db hapi)"
"Yamicc"."BackendApi" -> "ExternalEdc": "Streams verified CDISC ODM 1.3.2 XML & FHIR R4 Bundles (TB6)"
"Yamicc"."BackendApi" -> "TerminologySources": "Maps and validates field terminologies"
"Yamicc"."AiWorker" -> "OllamaRuntime": "POST /api/chat (qwen2.5:7b-instruct, JSON schema, local only)"
`;case`deployment_demo`:return`direction: down

"LocalWorkstationTb4AiZone": {
  label: "TB4 · Untrusted AI Execution Boundary (Role: service, No DB Creds)"

  "AiWorkerHost": {
    label: "AI Extraction Worker (python -m app.ai)"

    "AiWorker": {
      label: "AI Extraction Worker"
      shape: queue
    }
  }
  "OllamaHost": {
    label: "Ollama Runtime (localhost:11434)"

    "OllamaRuntime": {
      label: "Local Ollama LLM Runtime"
    }
  }
}
"LocalWorkstationTb1BrowserZone": {
  label: "TB1 · User & Browser Boundary (JWT HS256 / Ref: OIDC + MFA)"

  "FlutterHostFlutterApp": {
    label: "Flutter Web App"
  }
}
"LocalWorkstationTb3Tb6External": {
  label: "TB3 / TB6 · External Clinical & Sponsor Boundaries"

  "HospitalSite": {
    label: "Hospital Clinical Site (TB3 Read-Only Source)"

    "HospitalEhr": {
      label: "Hospital EHR & Clinical Systems"
    }
  }
  "SponsorEdc": {
    label: "Sponsor / External EDC (TB6 Export Target)"

    "ExternalEdc": {
      label: "Sponsor / External EDC"
    }
  }
}
"LocalWorkstationTb5AppZone": {
  label: "Zone Z3 · Operational Application Boundary (Host Processes)"

  "UvicornHostBackendApi": {
    label: "FastAPI Backend API"
  }
}
"LocalWorkstationComposeNet": {
  label: "Docker Compose Network: yammic-demo (TB5 · Least-Privilege DB + Pinned CORS)"

  "HapiContainer": {
    label: "yammic-hapi (hapiproject/hapi R4 · 127.0.0.1:8090)"

    "HapiFhir": {
      label: "HAPI FHIR JPA R4"
      shape: cylinder
    }
  }
  "PostgresContainer": {
    label: "yammic-postgres (postgres:16 · 127.0.0.1:5433)"

    "PostgresDb": {
      label: "PostgreSQL 16"
      shape: stored_data
    }
  }
}

"LocalWorkstationTb4AiZone"."AiWorkerHost"."AiWorker" -> "LocalWorkstationTb4AiZone"."OllamaHost"."OllamaRuntime": "[...]"
"LocalWorkstationComposeNet"."HapiContainer"."HapiFhir" -> "LocalWorkstationComposeNet"."PostgresContainer"."PostgresDb": "[...]"
"LocalWorkstationTb1BrowserZone"."FlutterHostFlutterApp" -> "LocalWorkstationTb5AppZone"."UvicornHostBackendApi": "[...]"
"LocalWorkstationTb5AppZone"."UvicornHostBackendApi" -> "LocalWorkstationComposeNet"."PostgresContainer"."PostgresDb": "[...]"
"LocalWorkstationTb5AppZone"."UvicornHostBackendApi" -> "LocalWorkstationComposeNet"."HapiContainer"."HapiFhir": "[...]"
"LocalWorkstationTb5AppZone"."UvicornHostBackendApi" -> "LocalWorkstationTb3Tb6External"."SponsorEdc"."ExternalEdc": "[...]"
"LocalWorkstationTb4AiZone"."AiWorkerHost"."AiWorker" -> "LocalWorkstationTb5AppZone"."UvicornHostBackendApi": "[...]"
"LocalWorkstationTb3Tb6External"."HospitalSite"."HospitalEhr" -> "LocalWorkstationComposeNet"."HapiContainer"."HapiFhir": "Simulates hospital FHIR R4 source feed (fhir-seed/load.py, TB3)"
`;case`c4_l3_backend`:return`direction: right

"YamiccFlutterApp": {
  label: "Flutter Web App"
}
"YamiccAiWorker": {
  label: "AI Extraction Worker"
  shape: queue
}
"YamiccBackendApi": {
  label: "FastAPI Backend API"

  "ApiGateway": {
    label: "FastAPI App & OpenAPI Contract"
  }
  "AuthSecurity": {
    label: "Auth & RBAC Security"
  }
  "StudyReviewRouter": {
    label: "Study, Review & Query Router"
  }
  "FhirIngest": {
    label: "FHIR Ingest & Pseudonymizer"
  }
  "ExportEngine": {
    label: "ODM & FHIR Export Engine"
  }
  "AiOrchestrator": {
    label: "AI Run Queue & Span Validator"
  }
  "AuditLedger": {
    label: "Hash-Chained Audit Ledger"
  }
  "DbAccess": {
    label: "Database & Migration Layer"
  }
}
"ExternalEdc": {
  label: "Sponsor / External EDC"
}
"YamiccHapiFhir": {
  label: "HAPI FHIR JPA R4"
  shape: cylinder
}
"TerminologySources": {
  label: "Standard Terminologies"
}
"YamiccPostgresDb": {
  label: "PostgreSQL 16"
  shape: stored_data

  "AuditChainStore": {
    label: "Append-Only Audit Chain"
    shape: stored_data
  }
  "YammicOperationalDb": {
    label: "Operational & eCRF Tables"
    shape: stored_data
  }
  "IngestPseudoDb": {
    label: "Ingest & Pseudonym Tables"
    shape: stored_data
  }
  "HapiBackingDb": {
    label: "HAPI FHIR Backing DB"
    shape: stored_data
  }
}

"YamiccFlutterApp" -> "YamiccBackendApi"."ApiGateway": "HTTP REST + SSE (Bearer JWT)"
"YamiccAiWorker" -> "YamiccBackendApi"."ApiGateway": "Polls /runs, fetches /documents & /ecrf, posts /runs/{id}/extractions"
"YamiccBackendApi"."ApiGateway" -> "YamiccBackendApi"."AuthSecurity": "Authenticates JWT & enforces RBAC"
"YamiccBackendApi"."ApiGateway" -> "YamiccBackendApi"."StudyReviewRouter": "Routes core study, review, SDV & query endpoints"
"YamiccBackendApi"."ApiGateway" -> "YamiccBackendApi"."AiOrchestrator": "Routes /ai/* and /participants/{id}/extract"
"YamiccBackendApi"."ApiGateway" -> "YamiccBackendApi"."FhirIngest": "Routes /integrations/fhir/*"
"YamiccBackendApi"."ApiGateway" -> "YamiccBackendApi"."ExportEngine": "Routes /studies/{id}/export/odm & /participants/{id}/export/fhir*"
"YamiccBackendApi"."StudyReviewRouter" -> "YamiccBackendApi"."AiOrchestrator": "Validates evidence spans on POST /runs/{id}/extractions"
"YamiccBackendApi"."StudyReviewRouter" -> "YamiccBackendApi"."AuditLedger": "Logs extraction.decision, ecrf.value_set/cleared, SDV & query events"
"YamiccBackendApi"."StudyReviewRouter" -> "YamiccBackendApi"."DbAccess": "Reads/writes study, participant, ecrf_value, review_decision, data_query"
"YamiccBackendApi"."AiOrchestrator" -> "YamiccBackendApi"."AuditLedger": "Logs extraction.proposed (source=ai, model, promptVersion)"
"YamiccBackendApi"."AiOrchestrator" -> "YamiccBackendApi"."DbAccess": "Queues extraction_run & stores validated extraction proposals"
"YamiccBackendApi"."FhirIngest" -> "YamiccBackendApi"."AiOrchestrator": "Queues extraction run for newly arrived documents"
"YamiccBackendApi"."FhirIngest" -> "YamiccBackendApi"."AuditLedger": "Logs fhir.sync and ingest events"
"YamiccBackendApi"."FhirIngest" -> "YamiccBackendApi"."DbAccess": "Persists pseudonym_map, fhir_sync_run, fhir_fact, source_document"
"YamiccBackendApi"."ExportEngine" -> "YamiccBackendApi"."AuditLedger": "Logs export.odm and export.fhir events"
"YamiccBackendApi"."ExportEngine" -> "YamiccBackendApi"."DbAccess": "Reads verified ecrf_value & study metadata only"
"YamiccBackendApi"."AiOrchestrator" -> "TerminologySources": "Resolves clinical terminology codes"
"YamiccBackendApi"."FhirIngest" -> "YamiccHapiFhir": "GET Patient, Condition, Observation, Procedure, MedicationRequest, MedicationStatement, MedicationAdministration, Medication, DocumentReference, DiagnosticReport"
"YamiccBackendApi"."ExportEngine" -> "ExternalEdc": "Generates XSD-validated CDISC ODM 1.3.2 XML & FHIR R4 Bundles"
"YamiccBackendApi"."ExportEngine" -> "YamiccHapiFhir": "POST verified FHIR R4 Bundle (QuestionnaireResponse + Provenance)"
"YamiccBackendApi"."AuditLedger" -> "YamiccPostgresDb"."AuditChainStore": "Appends SHA-256 hash-chained audit_event under advisory lock"
"YamiccBackendApi"."DbAccess" -> "YamiccPostgresDb"."YammicOperationalDb": "SQL via psycopg3 (yammic_app)"
"YamiccBackendApi"."DbAccess" -> "YamiccPostgresDb"."IngestPseudoDb": "SQL via psycopg3 (yammic_app)"
"YamiccHapiFhir" -> "YamiccPostgresDb"."HapiBackingDb": "Hibernate JPA / JDBC (hapi)"
`;case`c4_l3_app`:return`direction: right

"ResearchNurse": {
  label: "Research Nurse / Coordinator"
  shape: c4-person
}
"PrincipalInvestigator": {
  label: "Principal Investigator (PI)"
  shape: c4-person
}
"ClinicalMonitor": {
  label: "Clinical Monitor (CRA)"
  shape: c4-person
}
"StudyAdmin": {
  label: "Study / Platform Admin"
  shape: c4-person
}
"YamiccFlutterApp": {
  label: "Flutter Web App"

  "AppShell": {
    label: "App Shell & Design System"
  }
  "SessionAuth": {
    label: "Session & Login"
  }
  "DashboardScreen": {
    label: "Dashboard Screen"
  }
  "ParticipantScreen": {
    label: "Participants & eCRF Screen"
  }
  "ReviewWorkspace": {
    label: "AI Review Workspace (UI-005)"
  }
  "AuditScreen": {
    label: "Audit Trail Screen"
  }
  "IntegrationsScreen": {
    label: "Integrations Screen"
  }
  "AiQualityScreen": {
    label: "AI Quality Screen"
  }
  "ExportScreen": {
    label: "Export Screen"
  }
  "ApiClient": {
    label: "API & SSE Client"
  }
}
"YamiccBackendApi": {
  label: "FastAPI Backend API"

  "ApiGateway": {
    label: "FastAPI App & OpenAPI Contract"
  }
}

"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."SessionAuth": "Reads role, auth state, and offline flag"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."DashboardScreen": "Routes /"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."ParticipantScreen": "Routes /participants"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."ReviewWorkspace": "Routes /review"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."AuditScreen": "Routes /audit"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."IntegrationsScreen": "Routes /integrations"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."AiQualityScreen": "Routes /ai-quality"
"YamiccFlutterApp"."AppShell" -> "YamiccFlutterApp"."ExportScreen": "Routes /export"
"YamiccFlutterApp"."SessionAuth" -> "YamiccFlutterApp"."ApiClient": "POST /auth/login, GET /me"
"YamiccFlutterApp"."DashboardScreen" -> "YamiccFlutterApp"."ApiClient": "GET /studies/{id}/dashboard"
"YamiccFlutterApp"."ParticipantScreen" -> "YamiccFlutterApp"."ApiClient": "GET /participants, /ecrf, POST /sdv, /extract"
"YamiccFlutterApp"."ReviewWorkspace" -> "YamiccFlutterApp"."ApiClient": "GET /extractions, /documents, POST /decision, SSE /runs/{id}/events"
"YamiccFlutterApp"."AuditScreen" -> "YamiccFlutterApp"."ApiClient": "GET /audit, GET /audit/verify"
"YamiccFlutterApp"."IntegrationsScreen" -> "YamiccFlutterApp"."ApiClient": "GET /integrations, POST /integrations/fhir/sync"
"YamiccFlutterApp"."AiQualityScreen" -> "YamiccFlutterApp"."ApiClient": "GET /ai/providers, /prompts, /eval, /runs"
"YamiccFlutterApp"."ExportScreen" -> "YamiccFlutterApp"."ApiClient": "GET /export/odm, /export/fhir, POST /export/fhir/push"
"YamiccFlutterApp"."ApiClient" -> "YamiccBackendApi"."ApiGateway": "HTTP REST + SSE (Bearer JWT)"
"ResearchNurse" -> "YamiccFlutterApp": "Uses web workspace (:8080)"
"PrincipalInvestigator" -> "YamiccFlutterApp": "Uses web workspace (:8080)"
"ClinicalMonitor" -> "YamiccFlutterApp": "Uses web workspace (:8080, read-only review)"
"StudyAdmin" -> "YamiccFlutterApp": "Monitors integrations & AI quality"
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};