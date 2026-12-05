# Demo QA report (advisory, not a gate) — CEL-1757
Date: 2026-11-21 · Commit: 48e846f + uncommitted data files (CEL-1753) · Machine: local macOS

## Advisory verdict: CONDITIONAL GO
Automated checks and both builds pass. The interactive click path (3× web, 3× macOS) was NOT run: this agent session has no browser and no GUI control (screenshot returns the desktop only). A human must do the pre-flight click path in `deliverables/demo_script.md` §1 before Monday.

## Evidence
| Check | Result |
|---|---|
| `flutter analyze` | No issues found |
| `flutter test` | 8 tests, all passed (audit append-only, accept, keyboard A/X reject, correct before/after, audit list) |
| `flutter build web --release` | OK (warning only: CupertinoIcons font missing, harmless) |
| `flutter build macos` | OK, yamicc_demo.app 44.1 MB |
| macOS app launch | Starts, still running after 6 s, no crash |
| No network code | grep of `lib/` for http(s)://, HttpClient, dart:io, WebSocket: no hits |
| Dashboard data | GBM study (`GBM-NL-2026-01`); no "Synthetic Cardio" string in assets |
| Zeta | `zeta_flutter` 1.4.5 in pubspec; `ZetaProvider` in `lib/main.dart`. Rendering NOT visually verified |
| Banner | String defined once, in `lib/shell/shell.dart` (so it covers screens inside the shell). Not visually verified per screen |

## Not verified (needs human, 10 min)
1. Click path §2–§3: dashboard → SYN-0001/GBM-NL-001 → review (accept, correct, defer, reject) → audit. Web offline and macOS.
2. Banner on every route; unverified AI output visually distinct; Zeta styling on web and macOS.
3. Window resize to 1280 px; keyboard shortcuts in the browser.
4. Timings (10:00 total, review 4:30–7:45).
5. Participant id: script says SYN-0001, data uses GBM-NL-001. Check the script matches the build.

## Defects
None found. No child issues filed.
