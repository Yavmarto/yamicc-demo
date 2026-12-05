# Demo architecture reconciliation — progress

The recovered architecture branch is based on the committed demo code, not the uncommitted changes in the shared `dev` checkout. It is not yet a representation of a finalized delivery revision. Do not copy or commit the shared changes as part of this documentation branch without their owner's intended delivery boundary.

On 2026-12-04, generated `app.openapi()` using the existing local Python environment and placeholder process-only secrets, with no database, container or device. The result is semantically identical to the branch's `backend/openapi.json` (JSON string escaping differs). A separate generation from the shared checkout is byte-identical to that checkout's `backend/openapi.json`; its only schema difference from the branch is the API title.

The shared tracked changes under `app/lib`, `backend/app` and `backend/migrations` were inspected. They include renamed environment variables, database and audit-anchor defaults, database grant role, FHIR identifier namespaces and ODM labels, plus branding and a Flutter callback syntax change. These do not introduce new API routes but change operational settings and exported identifiers. Reconcile again against the actual delivery commit once those changes are committed or otherwise selected; do not assume the shared state is the final release.

The 19 remaining UI wireframes have Mermaid sources and SVGs linked from their documents and the architecture index, and all 39 diagrams in `deliverables/diagrams/` render locally with matching `.mmd`/`.svg` pairs. A detailed fidelity review against the original ASCII wireframes at commit `082cb39` completed on 2026-12-05:

- Fixed `ui-visual-dashboard` to separate the 12-column grid into its 8/4 upper rows (Recruitment, Site performance | AI review queue, Alerts + next milestone) and 7/5 lower row (Tasks due | Recent activity).
- Restored the active-route marker (`Participants *`) and `(answer)` hint in `ui-ux-participant-workspace`, and fixed the `AI review layout` alt text in `D7b_visual_direction.md`.
- Verified all 19 UI layouts preserve every panel, control, state, and structural section from the original wireframes.

A parent acceptance audit against CEL-2804 (`06_ARCHITECTURE_STANDARDS_AI.md` §4 and all five action items) against the committed baseline (`bcc0f74`) also completed on 2026-12-05:

- Separate docs-only preservation commit (`4562f75`) is intact; unrelated shared-checkout changes remain untouched.
- Zero ASCII box-drawing diagrams remain in `deliverables/*.md`. (The non-deliverable root org chart in `09_AGENT_ORG_AND_TASKS.md` still uses a 9-line text tree.)
- Every item in `06_ARCHITECTURE_STANDARDS_AI.md` §4 has a deliverable and rendered Mermaid diagrams: C4 L1/L2 (target + demo), C4 L3 (backend + Flutter), all five deployment/trust-boundary options (D8 §6 A–E), 16-table ER diagram matching `backend/migrations`, AI pipeline + review sequence (D10), canonical FHIR → OMOP/CDISC flow (D9), and all main journeys (`review-sequence`, `sdv-sequence`, `export-sequence`, `onboarding-target`, `sync-demo`).
- Updated `review-sequence` and `sdv-sequence` so every journey explicitly marks pseudonymised/synthetic data crossing each boundary, and re-rendered their SVGs.
- Verified `interface_spec.md` covers all 32 OpenAPI paths in `backend/openapi.json` (matching the committed baseline) with `[TARGET]` markers, `architecture_index.md` indexes all 39 diagrams, `00_README_INDEX.md` links `architecture_index.md`, and all relative Markdown links resolve.

Acceptance still requires only the selected, immutable delivery revision (pending question on CEL-2815). Once Yoshi identifies either the committed baseline (`bcc0f74`) or a newer delivery commit, reconcile the demo diagrams, `interface_spec.md`, and `backend/openapi.json` against that commit if it differs from the baseline. No container, simulator or device was used.
