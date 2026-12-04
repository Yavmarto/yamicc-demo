# D8 — Reference architecture, stack and deployment options

**Task:** CEL-1740 (T13) · **Owner:** CTO · **Goal:** G5 · **Status:** v3, original T21 D8 corrections submitted for QA · **Date:** 2026-11-24
**Inputs:** 00 (rules), 02 §3b, 04 (FR/NFR), 06 §2–3, 07 §3–6, D9 (canonical model, DR-01), D3 §2 (`D3_s2_open_source_assessments.md`, tool tables §3.1–3.8, spike table §5), `license_register.md`, `backend_architecture.md`.
**Labels:** per 00. **Grafana OSS licence was checked against Grafana Labs on 2026-11-24.** Component licences, versions and maintenance bands are taken from D3 §2 (`[VERIFIED]` there, 2026-11-21) and cited by section. Everything else is `[INFERRED]` (my design reasoning) or `[GK]` (general knowledge, verify before relying). Nothing here has been built or load-tested; no spike has run (see §10).
**Scope:** a design to evaluate, not a final system. Gate 2 (MVP choice, D13/D14) comes before any build.

---

## 1. Summary (read this first)

1. **Shape:** a *hybrid* system, as NFR-07 requires. A **hospital data node** keeps identifiable data and runs de-identification, OMOP ETL and text-level AI inside the hospital. A small **central coordination layer** holds study configuration, workflow, pseudonymised research data (only where policy allows), audit and the user-facing portals. `[INFERRED]`, consistent with 06 §2.
2. **Canonical store:** FHIR R4 (D9 DR-01). The architecture adds no second operational model. OMOP and CDISC are derived views produced by one versioned ETL package (D9 §2, T3/T6).
3. **Small-team rule (NFR-12):** Phase 1 ships as a **modular monolith plus a short list of off-the-shelf services** (Postgres, a FHIR server, Keycloak, object store, a workflow engine). No Kubernetes, no graph DB, no message broker, no federated node in Phase 1. Each is added only when a stated trigger fires (§9).
4. **Default stack:** Python/FastAPI application services, React/TypeScript web portals, PostgreSQL, HAPI FHIR *or* Medplum (spike decides), Keycloak, Temporal, MinIO, OpenTelemetry + Grafana, Docker Compose first and Helm later. Assessed core components use Apache-2.0 or MIT licences; Grafana OSS is AGPL-3.0, while MinIO, Vault/OpenBao and OpenFGA/Cerbos need component-specific licence checks and sit behind a service boundary (D8-Q2, Q3, Q7). `[INFERRED]`
5. **Recommended deployment:** **Option B, hospital node + central coordination**, packaged so that Option C (everything on-prem at one hospital, FR-047) is the same containers with the central parts co-located. A central-only deployment (Option A) is allowed for synthetic data and for pseudonymised-only sites, never for identifiable data. §6.
6. **The demo is not this architecture.** The Flutter + FastAPI + Postgres demo (`backend_architecture.md`) is a synthetic, local, single-node, relational prototype. It proves the *review loop* (AI proposal → human decision → audit chain). It does not prove FHIR-native storage, multi-site separation, hospital connectors or hosting. §8.

**Confidence:** Medium on structure (follows 06, D9 and NFR-07 closely). Low–medium on stack details that depend on spikes (FHIR server, form engine, workflow engine). Low on Dutch EHR connectivity, which has no public source (D9 §3.3).

---

## 2. Requirements that drive the design

| Driver | Source | Architectural consequence |
|---|---|---|
| No raw identifiable data leaves the hospital by default | NFR-07, FR-048 | Identifiable store, de-identification and text AI sit in the hospital node |
| Hospital-controlled / on-prem option | FR-047 | Node is self-contained and runnable without the central layer |
| FHIR R4 API, Bulk FHIR, provenance on every imported value | FR-040, FR-046 | FHIR server in node and in the central research store; `Provenance` mandatory |
| Connectors incl. HL7v2/CSV, with health monitoring | FR-041, FR-045 | Connector layer in node; metrics + alerts per connector |
| Audit trail on every data point, tamper-evident | FR-038, NFR-02 | Hash-chained append-only audit store (proven in demo) plus FHIR `AuditEvent` export |
| AI is a proposal; evidence span; human verifies; full traceability | FR-051..053, FR-058, 06 §3 | AI service is a separate, untrusted process behind the API; it never writes values (§5) |
| Access enforced at query time, per purpose and institution | FR-063, FR-005, FR-060 | Central policy decision point (Keycloak + OpenFGA/Cerbos), enforced in the API, not the UI |
| Federated analysis (later) | FR-061 | Node reserves a slot for a vantage6 node; not in Phase 1 |
| Openness, no mandatory proprietary licence | NFR-09, NFR-12 | Permissive core; copyleft and non-OSI tools behind a service boundary only (D3 §1 item 2) |
| Validation readiness from day one | NFR-11, 07 §5 | Requirement→test→evidence traceability in repo and CI; pinned versions; change control |
| Scale from one hospital to dozens | NFR-10 | Stateless app services, site-scoped tenancy keys, horizontal scale only where measured |

---

## 3. System context and containers (C4 L1–L2)

### 3.1 Context (L1)

```
  Research nurse / coordinator / data manager / PI / monitor / admin (portals, 05)
                         │ HTTPS, OIDC
                         ▼
 ┌────────────────────────────────────────────────────────────────────────┐
 │                    THE PLATFORM (this design)                          │
 │   Central coordination layer   ◄── pseudonymised, policy-filtered ──   │
 │                                         Hospital data node (per site)  │
 └───────▲──────────────────────────────────────▲────────────────▲───────┘
         │ ODM/SDTM/FHIR export, REST (FR-035/036)│ FHIR R4 / HL7v2 / CSV │ DICOMweb (P2)
         │                                        │ (read only `[INFERRED]` from the 06 no-write-back rule; FR-042 says "controlled retrieval and synchronization")   │
 External EDC (REDCap, OpenClinica,      Hospital EHR / lab / PACS /      Terminology sources
 Castor, LogiqSuite)                     document stores                  (SNOMED, LOINC, Athena…)
```
Hard rules carried from 06: the platform **never writes back to the EHR**; AI **never makes treatment decisions** (04 §2.6).

### 3.2 Containers (L2)

```
 ┌─────────────────── HOSPITAL DATA NODE (inside site, one per site) ───────────────────┐
 │ Connectors ──► Normaliser(T1) ──► Local FHIR store (identifiable) ──► De-identify(T2)│
 │ (FHIR/HL7v2/CSV)                       │  ▲                              │           │
 │                                        ▼  │                              ▼           │
 │                                   Document store          Pseudonymised FHIR ──► OMOP ETL (T3) ──► local OMOP
 │                                        │                         │                    │
 │                                        ▼                         │            [P2] vantage6 node
 │                                Local AI extraction service       │
 │                                (text never leaves node)          │
 │ Node agent: policy cache · sync (T4) · metrics/logs (OTel) · pseudonym key vault     │
 └───────────────────────────────────────┬──────────────────────────────────────────────┘
                              mTLS, signed batches (consent-filtered, Provenance per batch)
 ┌─────────────────────────────────────▼─── CENTRAL COORDINATION LAYER ────────────────┐
 │ Web portals (React) ─► API gateway / Application API (FastAPI, modular monolith)     │
 │      │                  modules: study config · participants · eCRF/review · queries │
 │      │                  · tasks · dashboards · exports · audit · terminology proxy   │
 │      ▼                                                                               │
 │ Keycloak (OIDC, MFA) · Policy engine (OpenFGA or Cerbos)                             │
 │ Temporal (workflows) · Postgres (operational + audit) · Central FHIR store (pseud.)  │
 │ Object store (MinIO) · Terminology service · AI service (central docs only, if any)  │
 │ Observability: OTel Collector → Grafana stack · Model/prompt registry (git + table)  │
 └──────────────────────────────────────────────────────────────────────────────────────┘
```

### 3.3 Container responsibilities

| Container | Where | Owns | Must not |
|---|---|---|---|
| Connectors + Normaliser | Node | Pull from EHR/lab/CSV; map to profiled FHIR (T1); keep source value verbatim; reject report | Write to the EHR; push identifiable data out |
| Local FHIR store | Node | Identifiable clinical data for the site | Be reachable from the central layer |
| De-identifier / pseudonymiser | Node | T2; holds the pseudonym key | Export the key |
| OMOP ETL | Node (T3) and optionally central (T6) | Derived OMOP, same versioned package both places | Be an input to the operational system (D9 §4.1) |
| Local AI extraction | Node | Document → proposals with evidence spans, offline | Write values; call out to the internet with patient text |
| Node agent | Node | Sync of approved batches, policy cache, telemetry | Hold more data than the site policy allows |
| Application API | Central | Auth, role/purpose checks, review decisions, eCRF values, audit chain, exports | Trust the AI service for correctness |
| Policy engine | Central | Consent, institution and purpose rules, evaluated per request | Rely on FHIR `Consent` alone for enforcement (D9 §3.1) |
| Workflow engine | Central | Explicit states across systems (FR-006) | Hold clinical truth; it holds process state only |
| Central FHIR store | Central | Pseudonymised research data permitted to leave a site | Hold identifiers |
| Audit store | Central + node | Append-only hash chain; FHIR `AuditEvent` is an export | Be editable (trigger blocks UPDATE/DELETE/TRUNCATE, as in demo) |

---

## 4. Data separation and trust zones

Per 06 §2 "Data separation". Eight classes, each with one home and a rule on copies. `[INFERRED]`

| Data class | Home | Copies allowed | Notes |
|---|---|---|---|
| Identifiable clinical data | Node (local FHIR, doc store) | None outside the node | Zone Z1 |
| Pseudonym key | Node vault | None | Re-identification stays inside the site |
| Pseudonymised research data | Central FHIR store, local OMOP | Consent- and agreement-filtered subsets | Zone Z2. Pseudonymised is **not** anonymous (07 §1) |
| Source documents | Node doc store; central object store only for pseudonymised/permitted docs | Minimise | Evidence spans reference them by hash |
| Operational app data (study, tasks, review state) | Central Postgres | Backups only | Zone Z3, no clinical identifiers |
| Audit events | Central Postgres + node log | Export as `AuditEvent` | Append-only, chain head anchored off-system (§8, §10 R6) |
| Terminology | Terminology service | Pinned versions mirrored per node | Licence per vocabulary (`license_register.md` §4) |
| Model evaluation data | Evaluation store with its own access list | Synthetic first; real only under Gate 3 | Kept apart so test data never leaks into prompts |

**Trust boundaries (numbered, used in §6):**
- **TB1** User ↔ portal/API: OIDC, MFA, roles + purpose enforced server-side.
- **TB2** Node ↔ central: mTLS, signed batches, outbound-only connections from the node (no inbound hole into the hospital). `[INFERRED]`
- **TB3** Node ↔ hospital systems: read-only service accounts, per-site allow-list.
- **TB4** AI service ↔ API: AI is untrusted for correctness. It posts proposals, the API checks span = stored text, field exists, document belongs to the run's participant (this exact control exists in the demo).
- **TB5** App ↔ DB / object store: only the API holds credentials; least-privilege DB roles (demo SEC fix, CEL-1785).
- **TB6** Platform ↔ external EDC: service boundary, API only. No embedding of copyleft or non-OSI products.

---

## 5. AI placement (input to D10; D10 owns the evaluation plan)

| Use case (06 §3 rank) | Runs where | Why |
|---|---|---|
| 1. Document → eCRF extraction with evidence spans | **Node** by default; central only for documents already permitted centrally | Free text is the most identifying data; it should not leave the site (06 §2 layer 1) |
| 2. Terminology / schema mapping suggestions | Central or node (operates on codes and labels, little personal data) | Low risk, high value |
| 3. Data-quality anomaly detection | Central on pseudonymised data; node-local rules too | Medium value, low risk |
| 4. Eligibility pre-screening, 7. variant→drug evidence | **Out of Phase 1 architecture.** MDR-sensitive (07 §3, NFR-04); decide scope first | A separate module behind its own gate, not part of the core |

Architecture constraints for every AI feature (apply to D10): provider interface with a local backend and fixture replay (as in the demo); structured output validated against a schema; abstain path; pinned model and prompt versions in a registry; every run logged with model, prompt version, inputs hash, output, reviewer action (FR-058); AI service holds only role `service` and can only post proposals. A self-hosted open-weight model inside the node and an EU-hosted API under a DPA are both supported by the interface. **Which one is chosen is D10's decision**, not made here. `[INFERRED]`

---

## 6. Deployment options and trust boundaries

Five options were compared (06 §2 asks for each). "Z1/Z2/Z3" are the zones in §4.

| | A. Central SaaS (EU) | **B. Hospital node + central (hybrid) — recommended** | C. Hospital-only on-prem | D. Federated-only | E. Consortium private cloud |
|---|---|---|---|---|---|
| Where identifiable data lives | Must not live here (only pseudonymised, or synthetic) | Node only (Z1) | Hospital only (Z1) | Node only | Not allowed without per-site legal basis |
| What leaves the hospital | Pseudonymised data under agreement | Consent-filtered pseudonymised batches (T4), telemetry | Nothing by default | Only aggregates / model updates | As A |
| Fit with NFR-07 | Weak alone | **Direct fit** | Fits FR-047 | Fits "no raw data leaves" | Weak alone |
| Multi-site studies (FR-060/061) | Easy (pooled) | Yes, pooled where allowed; federated later | No (single site) | Yes, analytics only; no operational workflow | Yes |
| Operator burden | Low for sites, high for operator (processor role) | Medium: site runs a node | Highest for the site | Medium, plus algorithm governance | Medium |
| Cost to a small group (NFR-12) | Lowest | Medium | Site pays all | Medium | Medium–high |
| Main risk | Controller/processor and transfer questions (07 §1); breach blast radius | Node ops across many sites; version skew | Fragmentation, no cross-site view | Cannot do eCRF, review or SDV | Shared-tenant trust |
| Phase | Demo, synthetic, pseudonymised pilots | **Reference. Pilot from one site** | Packaging of B for sites that refuse any central link | Phase 2 add-on (FR-061) | Not recommended |

**Recommendation `[INFERRED]`:** build once as B. Ship C as "B with central components co-located in the hospital" (same images, one compose file). Treat A as a configuration for synthetic data and for sites that only contribute pseudonymised data under agreement. D is an add-on node module for Phase 2.

**Boundary rules per option** (what Gate 3 and the DPIA must confirm, D11):
- A: no Z1 data; hosting EU-only (NFR-02); operator is processor, role of each party written in the DPA; **no non-synthetic data before Gate 3**.
- B: TB2 outbound-only; batches are signed and consent-filtered; the central layer cannot query the node's identifiable store.
- C: no TB2; export is manual and logged.
- D: algorithm review before run; disclosure control on results (FR-066).

Hosting is **EU sovereign cloud or on-prem** (06 §2, NFR-02). A specific provider is not chosen here: price, certification (ISO 27001, NEN 7510 scope) and Dutch hospital acceptance are unsourced. Open question Q4.

---

## 7. Reference stack

Versions are from D3 §2 on 2026-11-21 and **must be re-pinned at build start**. "Licence/maint." is quoted from D3 §2, not re-verified here.

| Concern | Decision (default → alternative) | Licence / maintenance (D3 §2) | Why / reversal trigger |
|---|---|---|---|
| Web UI | **React + TypeScript** SPA (Vite), shadcn/ui, TanStack Table, React Hook Form | Permissive `[GK]` | Matches Medplum React components if chosen; accessible components for WCAG 2.2 AA (NFR-08). Mendix rejected: lock-in and Yamicc's likely platform (02 §3b `[INFERRED]`). Trigger: team has no React skill |
| Forms (eCRF render) | **SurveyJS** → LHC-Forms if FHIR `Questionnaire` is the render source | MIT / NLM BSD-style (D3 §3.8) | D3 spike table. D9 says study definition is ODM-shaped, so the renderer must consume a generated JSON schema |
| Dashboards | **Apache Superset** (embedded) | Apache-2.0, 6.1.0 | Metabase is AGPL → service boundary only |
| App backend | **Python / FastAPI** modular monolith | Permissive `[GK]` | Demo code and AI tooling are Python; one deployable. Alternative: TypeScript/NestJS if Medplum wins and the team is TS-only. Trigger: spike §10 |
| Operational DB | **PostgreSQL** | `[GK]` | Postgres first (06). Also backs Temporal, Keycloak, audit |
| FHIR store | **HAPI FHIR** (v9.0.0) *or* **Medplum** (v5.2.18), decided by spike | Apache-2.0 both, active | HAPI: mature Java/JPA, Bulk, subscriptions, terminology module `[GK]`. Medplum: TS, closer to UI. **Unresolved (D9 Q2)** |
| Terminology | **HAPI terminology module** or Medplum + **Snowstorm** for SNOMED; **OHDSI Athena** data for OMOP | No D3 row for Snowstorm `[UNVERIFIED]`. Licence per vocabulary, not per software; SNOMED affiliate/NRC terms apply (`license_register.md` §4) | One FHIR terminology API (`$lookup/$validate-code/$translate/$expand`) |
| Identity | **Keycloak** (OIDC/SAML, MFA) | Apache-2.0, 26.8.2 | FR-001 |
| Authorisation | **OpenFGA or Cerbos** (relationship / policy) | not assessed in D3 §2 | Needed for purpose + institution rules (FR-063). Not yet in D3: spike + licence check. `[UNVERIFIED]` |
| Workflow | **Temporal** | MIT, v1.32.2 | FR-006. Camunda 8 not OSI → avoided for core (D3 §3.7). Trigger: BPMN modelling by non-developers becomes a hard need |
| Messaging | **Postgres transactional outbox + Temporal signals**; no broker in Phase 1 | — | NATS/Kafka only past the §9 trigger |
| Object store | **MinIO** (S3 API) or the hosting provider's S3 | `[GK]` AGPL for MinIO server, verify before use. Treat as service boundary | Any S3-compatible store works; keep the interface S3. `[UNVERIFIED]` licence |
| ETL | **Custom, versioned package** + OHDSI tools (DQD Apache-2.0, Achilles Apache-2.0) | D3 §3.2 | NiFi optional. Airbyte (ELv2) avoided inside the product |
| OMOP | **OHDSI CommonDataModel + Atlas/WebAPI** (P2) | Apache-2.0 (D3 §3.2) | FR-065/066 |
| Federated | **vantage6** (P2) | Apache-2.0; confirm v5.1.0 GA before pinning (D3 §3.3) | DataSHIELD only behind a service boundary if R-centric |
| Observability | **OpenTelemetry Collector → Grafana stack** | Apache-2.0 (OTel). Grafana OSS is **AGPL-3.0**, the same copyleft class as Metabase ([Grafana Labs licensing](https://grafana.com/licensing/), checked 2026-11-24). Check each other stack component, edition and version separately | FR-045 |
| Packaging | **Docker + Compose** in Phase 1 (meets NFR-07 "containerized"); **Helm/Kubernetes** when ≥3 sites or HA is required `[INFERRED]` | — | "Operational simplicity first" (06). A hospital IT team can run Compose; Kubernetes is a bigger ask |
| Secrets | Hosting KMS or **HashiCorp Vault / OpenBao** `[GK]` | licence of Vault changed from MPL; verify `[UNVERIFIED]` | Pseudonym key must be in an HSM-class store for production |
| CI / supply chain | GitHub Actions, SBOM (CycloneDX), SAST, dependency + container scan | — | 07 §4; traceability req→test→evidence (NFR-11) |

**Note on `[GK]` rows:** Postgres, FastAPI, React, shadcn/ui, TanStack, Vite and similar are outside D3 §2 and the licence register; their licences are `[GK]` and must be added to the register before build. Maintenance bands: D3 rates Achilles, WhiteRabbit and Usagi "Slowing" (Atlas is not separately rated in the rows read here); pin versions and monitor advisories.

**Not adopted:** graph DB (Postgres + FHIR links cover the digital thread until proven otherwise, 06); Appsmith, tranSMART (D3 §1 item 4); copyleft or non-OSI tools inside the core (OpenStudyBuilder, Metabase, DataSHIELD, Airbyte, Camunda 8, REDCap, OncoKB; integrate across a service boundary, D3 §1 item 2).

**cBioPortal warning (D3 §1 item 5):** the latest tagged release predates the Oct 2026 Apache-2.0 relicense and is AGPL-3.0. If used in Phase 2, pin a post-change release or isolate it behind a service boundary.

---

## 8. Phasing and how the demo maps

| Phase | Includes | Excludes | Trigger to move on |
|---|---|---|---|
| **0 (now): demo** | Flutter app, FastAPI, Postgres, hash-chained audit, local AI/fixture replay, synthetic only | FHIR-native store, node, multi-site, hosting | Gate 2 decision |
| **1: single-site pilot** | One node (Compose), central layer co-located or EU-hosted, FHIR store, Keycloak, Temporal, React portals, connector for the pilot site, review loop, ODM/SDTM export, pseudonymised batches; purpose- and institution-specific policy enforcement at query time with decision logging (FR-063, P0) | vantage6, Atlas, imaging, genomics, matching, patient app | Pilot site live, loss tests green |
| **2: multi-site** | 3+ nodes, Helm, OMOP ETL + DQD cross-site, vantage6 node, Atlas, policy engine expanded for multi-site scope | Decision support | ≥3 sites, federated need confirmed |
| **3: modules** | Genomics/tumor board (cBioPortal, igv.js, CIViC), imaging (OHIF/XNAT), matching if MDR path accepted | — | Separate gate (NFR-04) |

**FR-063 Phase 1:** The P0 requirement is query-time purpose and institution enforcement with logged decisions (D6 FR-063); it is a Phase 1 design requirement, not a claim of demo implementation. D16 proposes a narrower initial movement gate and a trigger for wider query enforcement; that proposal awaits Product, Regulatory and Board decisions and does not amend the requirement. Resolve the discrepancy before pilot scope is approved.

**Demo → reference mapping** (reuse what is proven, replace what is not; table links to D9 §7):

| Demo component | Reference component | Carry over? |
|---|---|---|
| FastAPI app, role checks, review rules | Application API | **Yes**, same pattern; add purpose/institution policy |
| Hash-chained `audit_event` + trigger | Audit store | **Yes**; add off-system anchoring of the chain head (see §10 risk R6) |
| AI provider interface + fixture replay + span check | AI service contract | **Yes** |
| Relational `ecrf_value`, `extraction` | FHIR `Observation` + `Provenance` | **No**, replaced through the façade spike (D9 §7) |
| Flutter desktop app | React web portals | **Not carried**: demo UI only; web is the reference because hospitals need browser access without installs `[INFERRED]` |
| Demo CORS permits all origins (`backend/app/main.py`); JWT secret has no committed default and must be at least 32 characters (`backend/app/security.py`) | Keycloak OIDC, pinned origins | CORS remains open in the demo; JWT default was removed. Reference controls are planned, not implemented by this document |

---

## 9. Scaling and "add it when…" triggers

All thresholds in §9, §10 R3 and the spikes (≥3 sites, N/N-1, ≤1 day, p95 targets) are `[INFERRED]` design values to calibrate, not sourced numbers.

| Add | Only when | Measure |
|---|---|---|
| Kafka / NATS | Outbox polling > one Postgres can carry, or ≥3 independent consumers need replay | p95 outbox lag; consumer count |
| Kubernetes / Helm | ≥3 sites, or a site demands HA/zero-downtime | Number of nodes; SLA in pilot agreement |
| Graph DB | A required query (cross-entity lineage) is unreasonable in SQL/FHIR after profiling | Query time on synthetic cohort |
| Separate AI worker pool / GPU | Extraction backlog exceeds reviewer capacity | Queue depth; seconds per document |
| Camunda / BPMN | Non-developers must edit workflows | Stakeholder need, plus legal review of licence |
| Per-tenant DB | A site's legal basis forbids shared Postgres | DPIA result (D11) |

Tenancy: one `site_id` and `study_id` on every row and FHIR resource from day one; row-level security in Postgres; policy engine checks on every request. No shared identifiable data across tenants because identifiable data is not central. `[INFERRED]`

---

## 10. Risks, spikes and open questions

### Risks
| # | Risk | Mitigation |
|---|---|---|
| R1 | Dutch EHR connectivity (HiX, Epic) unknown (D9 §3.3) | Connector layer absorbs variation; CSV/HL7v2 first; Gate 0 for site interviews |
| R2 | FHIR modelling drift and profile sprawl | One IG, ≤15 profiles in Phase 1 (D9 §3.2); CI validation |
| R3 | Node ops burden across sites (version skew, patching) | Signed, versioned node bundle; telemetry; N and N-1 supported |
| R4 | Copyleft or non-OSI creep into core | Licence register gate in CI; service-boundary rule (D3 §1 item 2) |
| R5 | Two-language stack (Python API + Java HAPI) raises ops cost | If Medplum wins the spike, collapse to TypeScript |
| R6 | A deleted last audit event is invisible (demo limitation, `backend_architecture.md` §2) | Anchor the head hash externally on schedule (second system or signed timestamp), verify on a timer |
| R7 | Pseudonymised data treated as anonymous | Keep it in Z2 under the DPIA; never describe it as anonymous (07 §1) |
| R8 | Hosting provider and its certifications unverified | Q4; decision before any non-synthetic data (Gate 3) |

### Spikes needed before Gate 2 (D3 §5 plus this design)
1. **HAPI vs Medplum** with D9's `Observation`/`Provenance` façade over demo data (owner CTO + Engineer). Success: round-trip an AI-proposed value with span, profile validation passes, p95 read < agreed target.
2. **Node bundle on Compose**: install on a clean VM in ≤1 working day by a non-author (install target is `[INFERRED]`; FR-041's ≤5-day target measures connecting a FHIR R4 endpoint by configuration, a different thing).
3. **Policy engine choice** (OpenFGA vs Cerbos): express consent + institution + purpose rule; measure decision latency.
4. **Audit anchoring**: external head-hash anchor and verification.

### Open questions → D15 (handed to T19, CEL-1747)
| # | Question | Owner | Close by |
|---|---|---|---|
| D8-Q1 | HAPI vs Medplum | CTO + Engineer | Spike 1 |
| D8-Q2 | OpenFGA vs Cerbos; licence and maintenance | CTO | Spike 3, add to D3/licence register |
| D8-Q3 | MinIO (AGPL `[GK]`) vs provider S3 for the object store | CTO + Regulatory | Licence check, `license_register.md` |
| D8-Q4 | EU hosting provider and certification scope (ISO 27001, NEN 7510) | Regulatory + CTO | Sourced comparison; Board for spend (Gate 3) |
| D8-Q5 | Can pilot sites run an outbound-only node (network policy)? | Product | Gate 0, then site contact |
| D8-Q6 | Local AI in the node: hardware per site (GPU?) vs EU API under DPA | AI/ML Architect | D10 |
| D8-Q7 | Other Grafana stack components/editions and Vault/OpenBao licence status | CTO | Source with URL + date |
| D8-Q8 | Do pilot hospitals accept Docker Compose, or require Kubernetes / VM images? | Product | Gate 0 |
| D8-Q9 | Form engine: SurveyJS vs LHC-Forms (D3 §5 spike); SurveyJS add-on terms `[GK]` (register §5 item 8) | Engineer | Spike, before Gate 2 |
| D8-Q10 | SNOMED route (NL NRC membership) and Snowstorm vs Ontoserver (D9 Q4, register §5 item 4) | Regulatory | Licence check, before any vocabulary is bundled |
| D8-Q11 | First-site EHR/FHIR endpoints (D9 Q1); R1 depends on it | Interop | Gate 0 |
| D8-Q12 | Pin vantage6 v5.1.0 GA status and a post-relicense cBioPortal release (D3 §8 item 4) | CTO | Before Phase 2 / 3 start |
| D8-Q13 | API language, Python vs TypeScript; follows D8-Q1 and R5 | CTO | Spike 1 |
| D8-Q14 | ADaM deferral (D9 Q5/Q10) | Product | Gate 2 |
| D8-Q15 | Core licence policy: permissive-only, copyleft behind service boundary (register §5 item 1) | CTO + Regulatory | Before build |
Dates: "Gate 0"/"Gate 2" are the 09 §4 gates; spike closes are before Gate 2. D8-Q5 owner is Product (CEO escalates).

---

## 11. Requirement traceability

| Req | Covered by |
|---|---|
| FR-001, FR-063, FR-005, FR-060 | §3.3 policy engine, §4 TB1, §7 Keycloak/OpenFGA, §8 Phase 1 query-time requirement and D16 decision, §9 tenancy |
| FR-006 | §7 Temporal, §3.3 |
| FR-038, FR-046 | §3.3 audit, §4, D9 `Provenance` |
| FR-040, FR-041, FR-042, FR-045 | §3.2 connectors, §7 FHIR store, observability |
| FR-047 | §6 Option C |
| FR-048 | §3.2 de-identifier (T2) |
| FR-050..053, FR-058 | §5, §4 TB4 |
| FR-061, FR-065, FR-066 | §3.2, §7, §8 Phase 2 |
| FR-062 (hybrid pooling) | §6 Option B/A, §3.2 T4 |
| FR-064 (cross-site DQ) | §7 ETL/DQD, §8 Phase 2 |
| FR-043, FR-044 (terminology, mapping review UI) | §7 Terminology; review UI per D9 §6.6 |
| FR-035, FR-036 | §3.1, §4 TB6, D9 §4.2 |
| NFR-02 | §6 hosting, §4, §7 secrets |
| NFR-07 | §1, §3, §6 |
| NFR-09, NFR-12 | §7 licences, §9, "Not adopted" |
| NFR-10 | §9 tenancy and triggers |
| NFR-11 | §7 CI row |
| NFR-04 | §5 row 4 (out of Phase 1) |
| NFR-05 | D9; ADaM deferral still open (D9 Q5/Q10) |
| NFR-08 | §7 UI row |

D8 meets 09 §5 once T21 reviews it and the open items above are in D15. Until then: sources for component facts rest on D3 §2 (itself QA-reviewed); items marked `[UNVERIFIED]` carry no URL.
