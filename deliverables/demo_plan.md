# Synthetic demo plan — MVP B+

Owner: CTO · 22 November 2026 · Status: revised for targeted T21 recheck; acceptance results below are not a claim that this plan has passed.

## Decision and boundaries

Internal decision record: Gate 2 releases one local, synthetic MVP B+ workflow: source-grounded document-to-electronic case report form (eCRF) capture, human review, audit, and verified export or simulated EDC handoff. The installed EDC remains the intended system of record; the demo does not establish an external EDC integration. No real patient data, outreach, Claude API, paid services or public publication is authorized by this release. Gate 0 and Gate 3 remain applicable. Source: [Gate 2 decision](/CEL/issues/CEL-1750#document-gate-2-decision), accessed 2026-11-22.

[INFERRED] Plan recommendation: Use the existing v5 web candidate and synthetic local services as the initial demonstration vehicle, subject to a fresh preflight. This is a bounded proof of concept, not a pilot, clinical deployment, production architecture, validation or a claim of regulatory compliance. The broader v5 screening, enrolment, timeline and protocol-to-form demonstrations are outside this MVP B+ acceptance path. D13 proposes deferring FR-021/022; the Gate 2 record keeps that priority decision open in D15 G01. Do not treat demo availability as approval of those features for the MVP.

## Setup and flow

1. **Preflight.** On an isolated local stack, use a known synthetic seed and identify the build, dataset, model/provider and role accounts. Confirm services and audit verification. Record the reset method and check that it affects only the demo environment. Do not paste credentials or patient-like identifying data into evidence.
2. **Ingest.** As an authorized user, sync or select one synthetic GBM source report and its participant. Show the source document and record its synthetic document ID and the ingest result. If live generation is used, identify it as such; distinguish seeded proposals from live model results.
3. **Extract.** Open the review queue (UI-005). Show a proposed trial field with the exact supporting source span and confidence, plus a field that abstains or says not stated when evidence is absent. Do not describe an unsupported value as a fact.
4. **Human review.** As nurse, accept one supported proposal, correct one using the source, and defer or reject another. Show the decision, source and before/after value. For an abstained or missing value, enter a value from a synthetic report manually, retain the exact quote and show the human-entry attribution (FR-037). A monitor role must not be able to make a nurse/PI decision.
5. **Audit and handoff.** Show the corresponding human decisions and entry in the audit trail and run integrity verification. As PI, preview/export the checked participant data and verify the accepted/corrected or manually entered value and provenance. Use a verified local export or explicitly simulated EDC handoff; do not claim a real EDC write or an SDTM export unless independently demonstrated.
6. **Close.** State the synthetic and local limits, unverified production access policy and pending pilot evidence. Preserve a run record. If a step fails, record the failure and stop that claim; a seeded fallback may illustrate UI only and must be labelled as such.

## Acceptance and evidence to collect

These are proposed PoC checks for the selected run, not pilot acceptance thresholds. The verifier records build/tag, timestamp, seed version, provider/model, role, expected and actual result, pass/fail, and evidence link for each row. Redact secrets. A failed or unrun row is not a pass.

| ID | Pass criterion | Evidence |
|---|---|---|
| AC1 | Fresh local synthetic setup starts; selected document and participant are present; no external clinical source is used. | Build and seed identifiers, health output, source ID and screenshot. |
| AC2 | A proposal's value and displayed span match the source; absent evidence produces abstention/not stated rather than a fabricated value. | Source and review screenshots or structured response, including one absent-evidence case. |
| AC3 | Accept, correction, defer/reject and manual source entry produce their distinct expected states; quote and human attribution survive navigation. | Before/after screenshots or responses and source ID. |
| AC4 | A monitor cannot execute a nurse/PI review decision, and the denial leaves the value unchanged. | Role, request/action, denied result and subsequent state. |
| AC5 | Audit identifies actor, action and relevant value/source; verification succeeds after normal actions. | Audit events and verification result. Integrity success alone does not prove compliance or resistance to compromise of the key and anchor. |
| AC6 | Export or simulated handoff contains the checked value and traceable source/author; a deferred or rejected candidate is not represented as a checked value. | Saved output and comparison to review/audit records; validate the format if a schema is available. |
| AC7 | Presenter identifies seeded vs live extraction and local/synthetic limits; no real-EDC, clinical accuracy, compliance or pilot-readiness claim is made. | Annotated run notes and reviewer verdict. |

Internal run record, not this plan's acceptance: The [v5 run card](/CEL/issues/CEL-1727#document-demo-v5), accessed 2026-11-22, records a Chromium manual-entry rehearsal, local HTTP checks and ODM schema validation for candidate `514f9d8`; it reports the native macOS click-through unverified. Those observations support a starting point, not a fresh AC1–AC7 pass. The earlier same-generator synthetic extraction evaluation does not establish accuracy on independent Dutch clinical text. See [D13 v3](/CEL/issues/CEL-1745#document-artifact-review-daee312e-93c1-4186-aec0-1c122e04b292), accessed 2026-11-22.

## Scope exclusions and open decisions

No real hospital/EHR or external EDC connection, real patient data, paid or hosted AI, outreach, clinical decision support, matching, diagnostic or treatment advice, production security or regulatory validation, OMOP cohorts, or full form-builder work is included. The X7 ruling leaves production forms and formal query/SDV workflows with the site's EDC where supported; use the existing synthetic entry surface. Source: [Gate 2 decision](/CEL/issues/CEL-1750#document-gate-2-decision), accessed 2026-11-22.

[CONFLICT] Open decision: FR-063 calls for purpose- and institution-specific query-time governance. The narrower extraction, write-back and export boundary and failure behaviour are not baselined. Product and Regulatory own D15 G02; do not use this demo as proof of that control. For D15 G01, Product proposes the FR-021/022 priority changes and the Board decides. Both remain P0 in 04 until a decision and reconciliation; their exclusion from this local demo does not change their priority. Funding and phase sequencing remain open. These existing questions are recorded in [D15](/CEL/issues/CEL-1747#document-d15), accessed 2026-11-22; no new decision is introduced here.

## Review and completion

CTO requests a targeted T21 recheck of this revised snapshot against 09 §5: source support and dates, evidence labels, conflicts, FR/UI identifiers, privacy and plain language. CTO will correct any findings and attach the revised file before closing T22. Acceptance execution is a later demo run; this document specifies its evidence rather than claiming the run occurred.

Sources: [Project Context and source pack](/CEL/issues/CEL-1727), [Gate 2 decision](/CEL/issues/CEL-1750#document-gate-2-decision), [D13 v3](/CEL/issues/CEL-1745#document-artifact-review-daee312e-93c1-4186-aec0-1c122e04b292), [D15](/CEL/issues/CEL-1747#document-d15), and [v5 run card](/CEL/issues/CEL-1727#document-demo-v5), all accessed 2026-11-22. Requirement identifiers refer to `04_REQUIREMENTS_SPEC.md`; definitions and evidence labels follow `00_README_INDEX.md` and `09_AGENT_ORG_AND_TASKS.md`, accessed locally 2026-11-22.
