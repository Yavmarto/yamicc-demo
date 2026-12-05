# Interface and message specification — demo and target

The demo contract is reconciled against the delivery code, commit `8ddd656` (branch `cel-1857-extraction-accuracy`, the newest commit descending from `demo-v5`): 64 paths in `backend/openapi.json` under that commit. It is a synthetic local prototype; role restrictions below come from route dependencies, because the generated schema does not fully express them. Legacy alias routes hidden from the schema are not listed. `[TARGET]` identifies proposed interfaces, not implemented promises.

![Demo API components](diagrams/backend-components.svg)

| Area | Endpoint / method | Allowed role or access |
|---|---|---|
| System and identity | GET /health; POST /auth/login; GET /me | Health and login public; /me any authenticated role |
| Study and participant reads | GET /studies/{study_id}/dashboard, /studies/{study_id}/sites, /participants, /participants/{pid}, /participants/{pid}/documents, /documents/{did}, /participants/{pid}/extractions, /participants/{pid}/ecrf, /participants/{pid}/timeline | Any authenticated role |
| Review | POST /extractions/{eid}/decision; POST /participants/{pid}/ecrf/{field}/manual | nurse, pi |
| Review assignment | GET /reviewers; POST /extractions/{eid}/assignment | pi |
| Source verification | POST /participants/{pid}/ecrf/{field}/sdv | monitor |
| Queries | GET /queries; POST /queries; POST /queries/{qid}/answer; POST /queries/{qid}/close | Read: any authenticated; open: monitor or pi; answer: nurse or pi; close: nurse, pi or monitor |
| Data quality | GET /data-quality/rules; POST /participants/{pid}/data-quality/run | Rules: any authenticated; run: monitor, nurse, pi or service |
| Screening and enrolment | GET /screening, /participants/{pid}/screening; POST /participants/{pid}/screening/check, /screening/checks, /screening/criteria/{cid}/confirm, /screening/sign-off, /screening/consent, /screening/screen-fail | Reads: any authenticated; check: nurse, pi or service; checks (bulk write): service; confirm, sign-off, consent, screen-fail: nurse or pi |
| Screening enrolment | POST /participants/{pid}/screening/enrol | pi |
| eCRF forms | GET /studies/{study_id}/forms, /forms/current; POST /studies/{study_id}/forms/propose; POST /studies/{study_id}/forms/{version}/approve | Reads: any authenticated; propose: nurse, pi or service; approve: pi |
| Audit | GET /audit, /audit/verify | Any authenticated role |
| Runs | POST /participants/{pid}/extraction-runs; POST /runs/{rid}/retry; GET /runs, /runs/{rid}, /runs/{rid}/events; PATCH /runs/{rid}; POST /runs/{rid}/extractions | Create and retry: nurse or pi; reads and SSE: any authenticated; update and proposals: service |
| AI | GET /ai/providers, /ai/prompts, /ai/runs, /ai/eval, /ai/criteria, /ai/screening/eval; POST /participants/{pid}/extract, /ai/participants/{pid}/screen, /ai/participants/{pid}/screening/check, /ai/protocol/proposals (also GET), /ai/protocol-to-form | Reads: any authenticated; POST: nurse, pi or service |
| Assistant | POST /assistant/turn, /assistant/action | nurse, pi or monitor |
| Integration | GET /integrations, /integrations/fhir/runs; POST /integrations/fhir/sync, /integrations/fhir/{source_id}/sync | Reads: any authenticated; sync: nurse, pi or service |
| Export | GET /studies/{study_id}/export/odm, /participants/{pid}/export/fhir; POST /participants/{pid}/export/fhir/push; GET and POST /participants/{pid}/export/synthetic-writeback | ODM and FHIR download: pi, monitor or service; push and synthetic write-back preview/send: pi or monitor |

## Messages and events

- The AI worker polls `GET /runs?status=queued`, retrieves run, participant and document data, posts proposals to `POST /runs/{rid}/extractions`, and updates progress with `PATCH /runs/{rid}`. The API checks participant ownership, field existence and evidence spans. These are HTTP calls, not a message broker.
- `GET /runs/{rid}/events` emits SSE `progress` events containing a Run representation when status, done or total changes, and closes on completion or failure. EventSource can use a query token; avoid exposing URLs in logs.
- Audit events are persisted hash-chained records, not published messages. Actions include `auth.login`, `run.created`, `run.<status>`, `extraction.proposed`, `extraction.decision`, `ecrf.value_set`, `ecrf.value_cleared`, `ecrf.sdv`, `query.opened`, `query.closed`, `fhir.sync`, `fhir.participant_created`, `fhir.document_ingested`, and `export.odm`, `export.fhir`, `export.fhir_push`. Records carry actor, role, action, entity, before/after, source, model and prompt where applicable, plus previous and current hashes.
- ODM export is CDISC ODM 1.3.2 XML with verified values; FHIR export is an R4 collection bundle containing QuestionnaireResponse, Provenance and AuditEvent resources. FHIR push validates resources then submits a transaction to the configured endpoint. This demo write-back differs from the target read-only connector assumption in D8.
- `[TARGET]` Hospital-to-central sync would send signed, consent-filtered pseudonymised FHIR batches over an outbound mTLS connection; versioned mappings and acknowledgement semantics remain design work. `[TARGET]` OMOP, SDTM and federated analytics interfaces are not implemented by this demo.

Journey views: [review and audit](diagrams/review-sequence.svg), [SDV](diagrams/sdv-sequence.svg), [export](diagrams/export-sequence.svg), [demo connector sync](diagrams/sync-demo.svg), [target onboarding](diagrams/onboarding-target.svg). The demo uses synthetic data; the target onboarding diagram labels identifiable and pseudonymised crossings.
