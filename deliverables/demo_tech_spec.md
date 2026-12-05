# Demo tech spec (CEL-1752)

Target: stable MVP demo Monday 2026-11-23. Code freeze Sun 2026-11-22 20:00 CET. Synthetic data only. No network, backend or live AI calls. Banner "Synthetic data — prototype, not for clinical use" on every screen (rendered by the shell).

## Stack
Flutter 3.47.5 (`~/flutter/bin/flutter`), Dart ^3.13, Material 3 with the Zeta design system (`zeta_flutter 1.4.5`, exact pin; `ZetaProvider` theme, Zeta navigation rail and semantic colours). Targets: web + macOS. Only runtime package beyond the Flutter SDK: `zeta_flutter` (dev: `flutter_lints 6.0.0`). State: one `AppState` (ChangeNotifier) in an `AppScope` InheritedWidget; audit log is its own ChangeNotifier. Routing: `MaterialApp.onGenerateRoute` with named routes.

## Layout (`app/lib`)
- `main.dart`, `shell/` — app, routes, nav rail, banner (CTO)
- `api/api.dart` — HTTP API client + offline asset snapshot fallback
- `data/session.dart` — `Session` / `SessionScope` (auth, connectivity, role)
- `features/dashboard/` UI-001, `features/participant/` UI-002 (CTO)
- `features/review/` (`review_screen.dart`, `review_store.dart`), `features/audit/` (`audit_screen.dart`)
- `assets/data/` — `dashboard.json`, `participants.json`, `extractions.json` (Junior Engineer; must match API/offline contract in `api/api.dart` and `features/review/review_store.dart`)

## Routes
`/` dashboard · `/participants` list · `/participant/<id>` workspace · `/review` (optional arg: participant id) · `/audit`

## Data model
See `app/lib/api/api.dart` and `app/lib/features/review/review_store.dart` for the JSON fields and allowed enum strings. Top level:
- `dashboard.json`: `{studies, sites, milestones, alerts, tasks}`
- `participants.json`: `{participants:[{id,studyId,siteId,status,age,sex,summary,visits,ecrfs,issues,treatments}]}`
- `extractions.json`: `{extractions:[{id,participantId,field,value,sourceText,spanStart,spanEnd,confidence,model,promptVersion}]}`
Dates are ISO `yyyy-MM-dd`. Participant ids look like `SYN-0001`.

## Audit store
`AppScope.of(context).audit.record(actor, action, field, before, after, source: EventSource.ai|human, model, promptVersion)`. Append-only (no edit/delete), timestamp set on write. Read `audit.events`; listen with `ListenableBuilder(listenable: audit, ...)`.

## Ownership
CTO: main/shell/routing/api/data/dashboard/participant. Engineer: review + audit features only (coordinate API contract changes in `app/lib/api/api.dart` with CTO). Junior Engineer: `assets/data/*.json`.

## Commands (run in `app/`)
```
F=~/flutter/bin/flutter
$F pub get
$F analyze
$F run -d chrome        # or -d macos
$F build web --release
$F build macos
```
