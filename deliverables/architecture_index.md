# Architecture deliverables index

This index separates the proposed reference design from the committed synthetic demo. Demo views describe the repository baseline at the docs preservation commit; the shared checkout also has uncommitted changes that require reconciliation before claiming they are represented here. The target diagrams are design proposals, not implemented controls.

| Deliverable | Content |
|---|---|
| [D8 reference architecture](D8_reference_architecture.md) | Target C4 context and containers, trust zones and five deployment options |
| [Demo backend architecture](backend_architecture.md) | Demo containers, components, relational model and boundaries |
| [D9 canonical model and standards](D9_canonical_model_standards.md) | Decision DR-01, transformations and mapping versioning |
| [D10 AI architecture and evaluation](D10_ai_architecture_evaluation.md) | Demo AI pipeline, review sequence and evaluation plan |
| [Interface specification](interface_spec.md) | Roles, HTTP endpoints, messages, audit and export contracts |
| [OpenAPI](../backend/openapi.json) | Machine-readable FastAPI contract |
| [D5 users and workflows](D5_users_workflows.md), [D6 requirements](D6_requirements_matrix.md) | Journey and requirement context |

## Rendered diagrams

| View | Mermaid | Rendered SVG |
|---|---|---|
| ai pipeline demo | [Source](diagrams/ai-pipeline-demo.mmd) | [SVG](diagrams/ai-pipeline-demo.svg) |
| backend components | [Source](diagrams/backend-components.mmd) | [SVG](diagrams/backend-components.svg) |
| canonical target | [Source](diagrams/canonical-target.mmd) | [SVG](diagrams/canonical-target.svg) |
| containers demo | [Source](diagrams/containers-demo.mmd) | [SVG](diagrams/containers-demo.svg) |
| containers target | [Source](diagrams/containers-target.mmd) | [SVG](diagrams/containers-target.svg) |
| context target | [Source](diagrams/context-target.mmd) | [SVG](diagrams/context-target.svg) |
| data model demo | [Source](diagrams/data-model-demo.mmd) | [SVG](diagrams/data-model-demo.svg) |
| deploy a target | [Source](diagrams/deploy-a-target.mmd) | [SVG](diagrams/deploy-a-target.svg) |
| deploy b target | [Source](diagrams/deploy-b-target.mmd) | [SVG](diagrams/deploy-b-target.svg) |
| deploy c target | [Source](diagrams/deploy-c-target.mmd) | [SVG](diagrams/deploy-c-target.svg) |
| deploy d target | [Source](diagrams/deploy-d-target.mmd) | [SVG](diagrams/deploy-d-target.svg) |
| deploy e target | [Source](diagrams/deploy-e-target.mmd) | [SVG](diagrams/deploy-e-target.svg) |
| export sequence | [Source](diagrams/export-sequence.mmd) | [SVG](diagrams/export-sequence.svg) |
| flutter components | [Source](diagrams/flutter-components.mmd) | [SVG](diagrams/flutter-components.svg) |
| onboarding target | [Source](diagrams/onboarding-target.mmd) | [SVG](diagrams/onboarding-target.svg) |
| review sequence | [Source](diagrams/review-sequence.mmd) | [SVG](diagrams/review-sequence.svg) |
| sync demo | [Source](diagrams/sync-demo.mmd) | [SVG](diagrams/sync-demo.svg) |
| sdv sequence | [Source](diagrams/sdv-sequence.mmd) | [SVG](diagrams/sdv-sequence.svg) |

## UI layouts

Earlier converted views: [information architecture](diagrams/d7-ux-spec-ia-permissions-01.svg) ([source](diagrams/d7-ux-spec-ia-permissions-01.mmd)) and [demo script context](diagrams/demo-script-v4-1-1-t21-01.svg) ([source](diagrams/demo-script-v4-1-1-t21-01.mmd)).


| View | Mermaid | Rendered SVG |
|---|---|---|
| ui demo audit | [Source](diagrams/ui-demo-audit.mmd) | [SVG](diagrams/ui-demo-audit.svg) |
| ui demo dashboard | [Source](diagrams/ui-demo-dashboard.mmd) | [SVG](diagrams/ui-demo-dashboard.svg) |
| ui demo participant | [Source](diagrams/ui-demo-participant.mmd) | [SVG](diagrams/ui-demo-participant.svg) |
| ui demo review | [Source](diagrams/ui-demo-review.mmd) | [SVG](diagrams/ui-demo-review.svg) |
| ui demo shell | [Source](diagrams/ui-demo-shell.mmd) | [SVG](diagrams/ui-demo-shell.svg) |
| ui ux consent | [Source](diagrams/ui-ux-consent.mmd) | [SVG](diagrams/ui-ux-consent.svg) |
| ui ux extraction review | [Source](diagrams/ui-ux-extraction-review.mmd) | [SVG](diagrams/ui-ux-extraction-review.svg) |
| ui ux mapping workspace | [Source](diagrams/ui-ux-mapping-workspace.mmd) | [SVG](diagrams/ui-ux-mapping-workspace.svg) |
| ui ux participant workspace | [Source](diagrams/ui-ux-participant-workspace.mmd) | [SVG](diagrams/ui-ux-participant-workspace.svg) |
| ui ux quality workbench | [Source](diagrams/ui-ux-quality-workbench.mmd) | [SVG](diagrams/ui-ux-quality-workbench.svg) |
| ui ux screening list | [Source](diagrams/ui-ux-screening-list.mmd) | [SVG](diagrams/ui-ux-screening-list.svg) |
| ui visual ai review | [Source](diagrams/ui-visual-ai-review.mmd) | [SVG](diagrams/ui-visual-ai-review.svg) |
| ui visual audit | [Source](diagrams/ui-visual-audit.mmd) | [SVG](diagrams/ui-visual-audit.svg) |
| ui visual dashboard | [Source](diagrams/ui-visual-dashboard.mmd) | [SVG](diagrams/ui-visual-dashboard.svg) |
| ui visual export | [Source](diagrams/ui-visual-export.mmd) | [SVG](diagrams/ui-visual-export.svg) |
| ui visual integrations | [Source](diagrams/ui-visual-integrations.mmd) | [SVG](diagrams/ui-visual-integrations.svg) |
| ui visual login | [Source](diagrams/ui-visual-login.mmd) | [SVG](diagrams/ui-visual-login.svg) |
| ui visual participant | [Source](diagrams/ui-visual-participant.mmd) | [SVG](diagrams/ui-visual-participant.svg) |
| ui visual shell | [Source](diagrams/ui-visual-shell.mmd) | [SVG](diagrams/ui-visual-shell.svg) |

Sources are standalone Mermaid files. Render with `mmdc -i <source.mmd> -o <source.svg>` using a supported local Chromium browser. The demo uses synthetic data. Target trust zones are called Z1–Z3 in D8; D9 T1–T7 are transformation steps.
