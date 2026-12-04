# Interface and message specification — demo and target

The demo contract is generated from the committed FastAPI application in [backend/openapi.json](../backend/openapi.json). It is a synthetic local prototype; role restrictions below come from route dependencies, because the generated schema does not fully express them. The shared development checkout has additional uncommitted code, so regenerate the contract after that code is incorporated. `[TARGET]` identifies proposed interfaces, not implemented promises.

![Demo API components](diagrams/backend-components.svg)

| Area | Endpoint / method | Allowed role or access |
|---|---|---|
| System and identity | GET /health; POST /auth/login | Public |
| Identity | GET /me | Any authenticated role |
| Study and participant reads | GET /studies/{study_id}/dashboard, /participants, /participants/{pid}, /participants/{pid}/documents, /documents/{did}, /participants/{pid}/extractions, /participants/{pid}/ecrf | Any authenticated role |
| Review | POST /extractions/{eid}/decision | nurse, pi |
| Source verification | POST /participants/{pid}/ecrf/{field}/sdv | monitor |
| Queries | GET /queries; POST /queries; POST /queries/{qid}/close | Read: any authenticated; open: monitor or pi; close: nurse, pi or monitor |
| Audit | GET /audit, /audit/verify | Any authenticated role |
| Runs | POST /participants/{pid}/extraction-runs; GET /runs, /runs/{rid}, /runs/{rid}/events; PATCH /runs/{rid}; POST /runs/{rid}/extractions | Create: nurse or pi; reads and SSE: any authenticated; update and proposals: service |
| AI | GET /ai/providers, /ai/prompts, /ai/runs, /ai/eval; POST /participants/{pid}/extract | Reads: any authenticated; extract: nurse, pi or service |
| Integration | GET /integrations, /integrations/fhir/runs; POST /integrations/fhir/sync | Reads: any authenticated; sync: nurse, pi or service |
| Export | GET /studies/{study_id}/export/odm, /participants/{pid}/export/fhir; POST /participants/{pid}/export/fhir/push | Download: pi, monitor or service; push: pi or monitor |

## Messages and events

- The AI worker polls `GET /runs?status=queued`, retrieves run, participant and document data, posts proposals to `POST /runs/{rid}/extractions`, and updates progress with `PATCH /runs/{rid}`. The API checks participant ownership, field existence and evidence spans. These are HTTP calls, not a message broker.
- `GET /runs/{rid}/events` emits SSE `progress` events containing a Run representation when status, done or total changes, and closes on completion or failure. EventSource can use a query token; avoid exposing URLs in logs.
- Audit events are persisted hash-chained records, not published messages. Actions include `auth.login`, `run.created`, `run.<status>`, `extraction.proposed`, `extraction.decision`, `ecrf.value_set`, `ecrf.value_cleared`, `ecrf.sdv`, `query.opened`, `query.closed`, `fhir.sync`, `fhir.participant_created`, `fhir.document_ingested`, and `export.odm`, `export.fhir`, `export.fhir_push`. Records carry actor, role, action, entity, before/after, source, model and prompt where applicable, plus previous and current hashes.
- ODM export is CDISC ODM 1.3.2 XML with verified values; FHIR export is an R4 collection bundle containing QuestionnaireResponse, Provenance and AuditEvent resources. FHIR push validates resources then submits a transaction to the configured endpoint. This demo write-back differs from the target read-only connector assumption in D8.
- `[TARGET]` Hospital-to-central sync would send signed, consent-filtered pseudonymised FHIR batches over an outbound mTLS connection; versioned mappings and acknowledgement semantics remain design work. `[TARGET]` OMOP, SDTM and federated analytics interfaces are not implemented by this demo.

Journey views: [review and audit](diagrams/review-sequence.svg), [SDV](diagrams/sdv-sequence.svg), [export](diagrams/export-sequence.svg), [demo connector sync](diagrams/sync-demo.svg), [target onboarding](diagrams/onboarding-target.svg). The demo uses synthetic data; the target onboarding diagram labels identifiable and pseudonymised crossings.
