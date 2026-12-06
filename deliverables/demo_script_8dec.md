# Demo 8 Dec — architecture-first walkthrough (≈15 min + Q&A)

Owner: CTO (CEL-2909) · Demo: **Tuesday 2026-12-08** · Script due: Sun 2026-12-06
Flow: context → **LikeC4 architecture** → **Repowise** → **live app** → Q&A
Supersedes for 8 Dec: the 23 Nov 10-minute script ([demo_script.md](demo_script.md)). Its app click-path (sync, review, audit, export) is reused in Segment 4; its Ollama timing numbers still apply (queue 3–6 min).
Data: **synthetic only**, everything local. Not a medical device.

**One sentence:** *"We can show you how the platform is built, why each part is there, and the working review loop on top of it, and every claim is traceable to a model, a code path or a live screen."*

**Ask at the end:** keep MVP B (AI-assisted data capture) and the D8 hybrid architecture as the direction, so Gate 2 can fix scope, roadmap and cost.

---

## Run sheet

| Time | Segment | Screen | Fallback |
|---|---|---|---|
| 0:00–2:00 | 1. Problem and context | Slide / spoken | none needed |
| 0:30 | **Hidden start:** press **Sync now** in the app (tab B), so the AI queue runs while you talk | app `/integrations` | skip; use GBM-NL-002 in §4 |
| 2:00–7:30 | 2. LikeC4 architecture | LikeC4 site | PNG exports (§2.6) |
| 7:30–10:00 | 3. Repowise | Repowise web UI | screenshots (§3.4) |
| 10:00–14:00 | 4. Live app | `http://127.0.0.1:8083` | recording + PNG (§4.5) |
| 14:00–15:00 | 5. Is / is not, ask | Slide | none |
| 15:00+ | Q&A | — | Q&A section |

Pacing: ≈140 words/min. If you are late at 7:30, cut the ontology and hybrid-deployment beats (2.5), never the flows or the live loop.

---

## Pre-flight (do 30 min before; Mac mini/laptop on power, Do Not Disturb on)

```bash
cd ~/yamicc-demo && git rev-parse --short HEAD     # write down the build: ______
make demo                                           # Postgres, HAPI FHIR, backend, AI worker, web
make health STRICT=1                                # expect: OK — full demo stack is healthy
make stage-arrivals                                 # 3 new patients wait in the hospital FHIR server
ops/ai-workers.sh                                   # exactly one pid
make arch                                           # validates model, builds site + PNGs (needs `likec4` on PATH)
likec4 start architecture/likec4                    # live viewer, default http://localhost:61000
repowise serve --no-open                            # only if the shared server below is down
```

| # | Check | Pass |
|---|---|---|
| 1 | Tab A `http://127.0.0.1:8083`, PI login (role card → **Use demo account**) | dashboard, "Connected · N ms" |
| 2 | Tab B same URL, **Integrations**, "Last sync **never**", participants **8** | ready to sync |
| 3 | Tab C LikeC4 viewer (or `architecture/site/index.html` via `likec4 preview`, below) | views load |
| 4 | Tab D `https://macbook-pro-m2-pro.tailedb64d.ts.net:7338/` (Tailscale on) | Repowise lists **yamicc-demo** |
| 5 | Tab E: `architecture/png/` open in Finder/Preview, **fallback only** | 14 PNGs present |
| 6 | Screen recording of §4 (2–3 min, local file) | plays offline |

If "Last sync" is not "never": `make reset && make stage-arrivals`, then recheck.

---

## Segment 1 — Problem and context (0:00–2:00)

> "Clinical research sites re-type data from hospital records into an eCRF. It is slow and error-prone, and the evidence trail is weak. Our direction, MVP B, is AI-assisted capture: a local model reads the source document, proposes eCRF values with the evidence sentence, and a person accepts, corrects or defers. Nothing becomes research data until a human acts.
> Today I show three things: how it is designed, how we keep that design honest in code, and the platform running. All data is synthetic and all of it runs on this laptop."

**Hidden start (0:30):** switch to tab B and press **Sync now** (leave *Full re-sync* off). Expect "Sync completed … 7 new documents, 7 extraction runs queued." Return to the slide. The local model needs 3–6 min; you open the first finished arrival at 10:00.
**Recovery:** result says 0 new documents → arrivals were already synced; continue, use GBM-NL-009 anyway if present. Panel "Unreachable" → skip the sync, run §4 on GBM-NL-002.

---

## Segment 2 — LikeC4 architecture (2:00–7:30)

**Source of truth:** `architecture/likec4/*.c4` (single model, 14 views). Merged in PR #2 (CEL-2879). Details: [architecture/README.md](../architecture/README.md).
**Open:** `likec4 start architecture/likec4` (viewer on `http://localhost:61000`) or the static site built by `make arch` (`likec4 preview architecture/likec4`, or open `architecture/site/index.html`).

### 2.1 L1 System context — view `index` (2:00–2:45)
> "Who and what touches the platform: nurse, PI, monitor, sponsor, patient; the hospital EHR as the data source; a local Ollama model; terminology services. Everything inside the box is ours and local."

### 2.2 L2 Containers — view `containers` (2:45–3:45)
> "Five runtime parts: Flutter app, FastAPI backend, PostgreSQL 16, HAPI FHIR R4 standing in for the hospital, and the AI worker. The worker is a **separate, untrusted** container. It talks to the backend only with a service token, so a model mistake cannot write to the database directly."

### 2.3 L3 Components — `components_backend`, then `components_app` (3:45–4:45)
> "Inside the backend: routers, the auth guard, the FHIR sync with its pseudonymiser, ODM and FHIR exporters, the hash-chained audit service. The worker has a span verifier: a proposal whose quote is not in the source text is rejected with 422. Every box maps to a file — the README has the table."
Click one component and show the code path in the side panel (e.g. `pseudonymiser` → `backend/app/ingest/pseudo.py`).

### 2.4 Deployment and trust boundaries — `deploy_demo` (4:45–5:30)
> "This is the as-built laptop deployment. Three trust boundaries are real in the code: TB1 user to API with JWT, TB4 untrusted AI worker to API, TB5 least-privilege database role. Zero network egress: no data leaves the machine."

### 2.5 Data flows — dynamic views (5:30–7:30; pick 3 if short)
Play the step sequence in each view (use the step arrows).
1. `journey_ingest` — "Sync pulls FHIR, hashes the MRN with a keyed HMAC, stores facts and documents, queues AI runs. This is what I pressed at 0:30."
2. `journey_ai_verify` — "The worker runs the local model, checks the quote offsets, posts proposals. A person decides. That is the screen you see in the live demo."
3. `journey_export` — "Exporters read **only human-verified** values, never AI proposals."
4. `journey_audit` — "Every ingest and decision goes into one SHA-256 chain, anchored outside the database. Verify detects edits and deletions."

**Optional (only if on time):**
- `deploy_hybrid_target` — "The D8 target: identifiable data stays in the hospital zone Z1; only pseudonymised data leaves, outbound-only mTLS, to EU central zones Z2/Z3."
- `ontology_standards` — "How our concepts map to FHIR R4, CDISC ODM/SDTM and derived OMOP (D9)."

**Say plainly if asked:** `journey_consent` is a **D8 target, not built**; there is no consent code in `backend/`.

### 2.6 Fallback for this segment
- Viewer will not start → open the PNGs from `architecture/png/` (`index.png`, `containers.png`, `components_backend.png`, `components_app.png`, `deploy_demo.png`, `journey_*.png`). Regenerate with `make arch` (PNGs and site are git-ignored, so they only exist after a build).
- No PNGs and no `likec4` → Mermaid sources render in GitHub: `architecture/generated/mermaid/<view>.mmd` (also PlantUML and D2 in `architecture/generated/`).

---

## Segment 3 — Repowise (7:30–10:00)

**URL:** `https://macbook-pro-m2-pro.tailedb64d.ts.net:7338/` (Tailscale tailnet; repo **yamicc-demo**). The MCP/CLI equivalent runs from the repo root.
**Framing:** *"The model shows the design we intend. Repowise shows what the code actually does and where it is risky, built from the code with no model needed."* Repowise is a code index, not a clinical component. Note: it says "Index is behind HEAD" if code changed after indexing; run `repowise update` before the demo.

### 3.1 Overview (7:30–8:15)
Open the repo **yamicc-demo**. Show languages/size, hot spots and the dependency graph.
> "Python backend, Flutter app, SQL migrations. Repowise indexes files, symbols, git history and ownership."

### 3.2 Trace a design claim into code (8:15–9:15)
Search `run_sync` (or open `backend/app/ingest/sync.py`).
> "The model said Sync pseudonymises at the boundary. Here is `run_sync` at `backend/app/ingest/sync.py:106`: pull, pseudonymise, store, queue AI extraction, audit. One file, and the model's `fhirSync` and `pseudonymiser` components point at it."
CLI equivalent (no LLM needed):
```bash
repowise context backend/app/ingest/sync.py       # summary, symbols, relationships
repowise context backend/app/audit.py
```
(`repowise ask "<question>"` needs an LLM provider key; without one it only ranks likely files. Do not run it on stage.)

### 3.3 Risk and change view (9:15–10:00)
Show hot spots / churn for `backend/app/audit.py` or `backend/app/ai/`.
> "Where change is frequent and ownership thin, we review harder. The same index is what our agents read before editing, so the architecture and the code stay linked."

### 3.4 Fallback
- Tailscale down or server unreachable → run locally: `repowise serve --no-open` in `~/yamicc-demo`, then open the printed UI URL, or use `repowise context <file>` in a terminal.
- Nothing works → show 3 prepared screenshots (overview, `sync.py` page, hot spots) saved in the backup folder `deliverables/demo_8dec_backup/` (create them in the dry run; this folder is not committed yet).

---

## Segment 4 — Live app (10:00–14:00)

Tab A (PI). Reuse the click-paths from [demo_script.md §4](demo_script.md); demo clock is fixed at 23 Nov 2026. Four beats:

| Time | Click | Say |
|---|---|---|
| 10:00–10:30 | **Participants → GBM-NL-009** | "This patient arrived through the Sync I pressed ten minutes ago. Only the pseudonymised id, no name, no date of birth." |
| 10:30–11:30 | **Review AI (N)** | "Local Qwen 2.5 7B on this laptop read the Dutch pathology report. Each card has the evidence sentence highlighted, a confidence value and the model/prompt/provider on the right. Where the report is silent, the model abstains." Press **Accept** (`A`) on *Histology*. |
| 11:30–12:15 | `/review` on **GBM-NL-002** | Correct the MGMT value that contradicts the pathology report (before/after). Defer one abstained card. "Baseline cards on 002 are pre-computed fixtures, not live model output." |
| 12:15–13:00 | **Audit → Verify chain** | "Each human decision is in the hash chain. Verify walks the chain and the external anchor." |
| 13:00–14:00 | **Export** | Generate ODM and FHIR; "only verified values, as the `journey_export` view said." |

### 4.5 Fallback
- 009 shows "Queue is empty" → say "the model is still reading; the platform does not block on it", continue on GBM-NL-002 (fixture cards, same loop).
- Ollama slow → service falls back to `rules`; same story, provider `rules`.
- Backend down → do not debug on stage: play the local recording and show the matching `journey_*` PNG.

---

## Segment 5 — Is / is not, ask (14:00–15:00)

> "This **is** a connected local slice: FHIR in, live local model, human review, audit, standards-based export, a model of the architecture and an index of the code.
> It is **not** a medical device, not validated on real patients, no accuracy claim beyond a synthetic gold set, and consent, multi-site hosting and EDC integration are D8 targets, not built.
> The decision we ask for: keep MVP B and the D8 hybrid architecture as the direction, so Gate 2 can decide scope, roadmap and cost."

---

## Q&A prompts (have these ready)

| Question | Answer / where to look |
|---|---|
| Is the architecture real or a drawing? | Every component has a code path (architecture/README.md table); Repowise shows the file. Items marked "target, not built" (consent, hybrid zones) are labelled in the model. |
| Where does patient data go? | Nowhere: zero egress; Ollama is local; pseudonymised at ingest (`deploy_demo`, `journey_ingest`). |
| Why a separate AI worker? | Untrusted by design: TB4, service token, span verifier rejects mismatching quotes. |
| Is the live AI accurate? | Only a synthetic gold set; hard cases are in `/ai-quality`. |
| Standards? | FHIR R4 canonical, CDISC ODM 1.3.2 export, SDTM/OMOP derived — `ontology_standards`, D9. |
| What if the model changes? | Prompt and model are versioned and shown per proposal; review loop unchanged. |

## Open items before 8 Dec (not blocking this PR)
- Capture the 3 Repowise screenshots and the §4 recording in the dry run (they need the running stack and the shared Repowise server).
- App click-path steps were last verified against the 23 Nov build; re-run `make health STRICT=1` and one end-to-end pass on the final 8 Dec build. **Not run in this task** (no containers/devices, per the current development pause).
