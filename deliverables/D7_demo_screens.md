# D7 — Flutter demo screen specs (MVP)

> **SUPERSEDED — NOT A BUILD SPEC.** This historical document describes an asset-only app architecture and routes that are no longer present. The current demo visual and screen specification is [D7b visual direction, revision 3](D7b_visual_direction.md). D7b supersedes this file in full. Do not implement from D7's routes, data model, contrast values, or acceptance criteria. Retained only as source history; any interaction rule needed by the current build is restated in D7b.

**Owner:** Designer · **For:** engineer agent (DEMO-5 / CEL-1756) · **Date:** 2026-11-21
**Scope:** UI-005 (posted first), UI-002, UI-001, audit trail. Flutter + Material 3, desktop 1440 and laptop 1280.
**Sources:** `05_UX_UI_SPEC.md` §1/§3, `04_REQUIREMENTS_SPEC.md` FR-051..058, `02_YAMICC_INTEL.md`.
**Demo rules enforced here:** synthetic data only · no network, backend, or live AI calls · no paid APIs · banner **"Synthetic data — prototype, not for clinical use"** on every screen · code freeze Sun 2026-11-22 20:00 CET.

Read with the current app structure: `app/lib/api/api.dart`, `app/lib/data/session.dart`, `app/lib/features/review/review_store.dart`, `app/lib/features/audit/audit_screen.dart` (which replaced the earlier `models.dart`, `app_state.dart`, and `audit_store.dart` scaffold). All data comes from bundled `assets/data/*.json`; "loading" means asset decode, "error" means asset missing/corrupt.

---

## 0. Shell, navigation, routes

```
┌ Synthetic banner — 36 px, every screen, not dismissible ───────────────┐
├──────┬────────────────────────────────────────────────────────────────┤
│ Rail │ AppBar 56 px (screen title + screen actions)                   │
│ 80   ├────────────────────────────────────────────────────────────────┤
│      │ Screen content                                                 │
└──────┴────────────────────────────────────────────────────────────────┘
```

| Route | Screen | Rail destination | Icon |
|---|---|---|---|
| `/dashboard` | UI-001 | Dashboard | `Icons.grid_view_outlined` |
| `/participants/:id` | UI-002 | Participants | `Icons.groups_outlined` |
| `/review/:participantId?` | UI-005 | Review, with `Badge` = queue count | `Icons.auto_awesome` |
| `/audit?participant=SYN-0001` | Audit trail | Audit | `Icons.receipt_long_outlined` |

- Shell widgets: `Scaffold` → `Column` [`SyntheticBanner`, `Expanded(Row[`NavigationRail`, `Expanded(screen)`])`].
- `NavigationRail`: `labelType: NavigationRailLabelType.all`, width 80, `selectedIconTheme` = primary. Tooltips on every destination.
- Demo "today" is fixed: `const demoToday = DateTime(2026, 11, 23);` — do **not** use `DateTime.now()` for due/overdue logic, so the demo does not drift.
- Minimum window: 1200×760. Below 1200, UI-005 falls back to a two-pane layout with `TabBar` for Proposed / Target (not part of the demo path).

---

## 1. Design tokens (paste into `ThemeData`)

### 1.1 Colour

Semantic colours are **reserved**. Green means "human-verified data". Amber means "AI output, unverified". Never use green or amber for navigation, branding, or workflow status. Workflow status uses neutral chips + icon + text.

| Token | Hex | Use | Contrast check |
|---|---|---|---|
| `primary` | `#1B4D8F` | brand, links, selected nav, primary buttons | 8.38:1 on white |
| `onPrimary` | `#FFFFFF` | text on primary | 8.38:1 |
| `primaryContainer` / `onPrimaryContainer` | `#D7E3F7` / `#0A2E5C` | selected row, info surfaces | 10.6:1 |
| `surface` | `#FFFFFF` | cards, panes | — |
| `canvas` | `#F5F6F8` | scaffold background | — |
| `onSurface` | `#1A1C1E` | primary text | 17.09:1 on white |
| `onSurfaceVariant` | `#44474D` | secondary text | 9.32:1 on white |
| `outline` | `#BFC4CC` | dividers, input borders | 1.9:1 (decorative only) |
| `outlineStrong` | `#6F747C` | table rules, inactive controls that need 3:1 | 4.70:1 |
| `error` / `onError` | `#B3261E` / white | validation errors | 5.9:1 |
| `errorContainer` / `onErrorContainer` | `#FCE8E6` / `#8C1D18` | error surface | 7.74:1 |
| **AI unverified** container / border / text | `#FFF1CC` / `#8A5A00` / `#5A3D00` | AI output before human action | 8.90:1 text |
| **Human verified** container / border / text | `#E4F3E9` / `#1E6B42` / `#12452A` | accepted or corrected values | 9.58:1 text |
| **Rejected** container / border / text | `#FCE8E6` / `#A61B1B` / `#7A1010` | rejected values | 9.34:1 text |
| **Deferred** container / border / text | `#E9EDF3` / `#5A6B80` / `#303F52` | deferred / not reviewed | 9.13:1 text |
| Evidence highlight / active | `#FFE08A` / `#FFC94D` | source span behind text | 13.25:1 text on highlight |
| Focus ring | `#0B57D0` | 3 px ring, 2 px white gap | 6.39:1 on white |
| Banner bg / text | `#FFF0B3` / `#3F2E00` | synthetic-data banner | 11.46:1 |

Border contrast against white: AI 5.93:1 · verified 6.49:1 · rejected 7.52:1 · deferred 5.46:1. All exceed WCAG 2.2 AA (4.5:1 text, 3:1 non-text).

### 1.2 Type (Material 3 text theme, system font, tabular numbers)

| M3 style | Size / line | Weight | Use |
|---|---|---|---|
| `headlineSmall` | 22 / 28 | 600 | participant header, pane title |
| `titleLarge` | 20 / 28 | 600 | screen title |
| `titleMedium` | 16 / 24 | 600 | card title, field label |
| `titleSmall` | 14 / 20 | 600 | table header, section label |
| `bodyLarge` | 16 / 24 | 400 | source document text (line height 1.6) |
| `bodyMedium` | 14 / 20 | 400 | default body |
| `bodySmall` | 12 / 16 | 400 | helper, provenance |
| `labelLarge` | 14 / 20 | 500 | buttons |
| `labelMedium` | 12 / 16 | 500 | chips |
| `labelSmall` | 11 / 16 | 500 | uppercase badges only |

Numbers, IDs, timestamps: `fontFeatures: [FontFeature.tabularFigures()]`, `fontFamily: 'monospace'` for before/after values and audit times.

### 1.3 Space, radius, size

- Spacing: `4 · 8 · 12 · 16 · 24 · 32 · 48`. Page padding 24 (1440) / 20 (1280). Pane gap 16.
- Radius: inputs/chips 4 · cards 8 · panes/dialogs 12 · pills 999. Elevation 0; use 1 px `outline` borders.
- Chrome: banner 36, app bar 56, toolbar 52, nav rail 80. Table row 48 (40 dense). Primary button height 40, min hit target 24×24 (WCAG 2.2), aim 40.

### 1.4 Copy-ready theme

```dart
// lib/theme/demo_theme.dart
import 'package:flutter/material.dart';

@immutable
class StatePalette {
  final Color container, border, foreground;
  const StatePalette({required this.container, required this.border, required this.foreground});
  static StatePalette lerp(StatePalette a, StatePalette b, double t) => StatePalette(
        container: Color.lerp(a.container, b.container, t)!,
        border: Color.lerp(a.border, b.border, t)!,
        foreground: Color.lerp(a.foreground, b.foreground, t)!,
      );
}

@immutable
class DemoStatusColors extends ThemeExtension<DemoStatusColors> {
  final StatePalette aiUnverified, humanVerified, rejected, deferred;
  final Color evidence, evidenceActive, focusRing;
  const DemoStatusColors({
    required this.aiUnverified, required this.humanVerified,
    required this.rejected, required this.deferred,
    required this.evidence, required this.evidenceActive, required this.focusRing,
  });

  static const light = DemoStatusColors(
    aiUnverified:   StatePalette(container: Color(0xFFFFF1CC), border: Color(0xFF8A5A00), foreground: Color(0xFF5A3D00)),
    humanVerified:  StatePalette(container: Color(0xFFE4F3E9), border: Color(0xFF1E6B42), foreground: Color(0xFF12452A)),
    rejected:       StatePalette(container: Color(0xFFFCE8E6), border: Color(0xFFA61B1B), foreground: Color(0xFF7A1010)),
    deferred:       StatePalette(container: Color(0xFFE9EDF3), border: Color(0xFF5A6B80), foreground: Color(0xFF303F52)),
    evidence: const Color(0xFFFFE08A),
    evidenceActive: const Color(0xFFFFC94D),
    focusRing: const Color(0xFF0B57D0),
  );

  static DemoStatusColors of(BuildContext c) => Theme.of(c).extension<DemoStatusColors>()!;

  @override
  DemoStatusColors copyWith({
    StatePalette? aiUnverified, StatePalette? humanVerified,
    StatePalette? rejected, StatePalette? deferred,
    Color? evidence, Color? evidenceActive, Color? focusRing,
  }) => DemoStatusColors(
        aiUnverified: aiUnverified ?? this.aiUnverified,
        humanVerified: humanVerified ?? this.humanVerified,
        rejected: rejected ?? this.rejected,
        deferred: deferred ?? this.deferred,
        evidence: evidence ?? this.evidence,
        evidenceActive: evidenceActive ?? this.evidenceActive,
        focusRing: focusRing ?? this.focusRing,
      );

  @override
  DemoStatusColors lerp(ThemeExtension<DemoStatusColors>? o, double t) {
    if (o is! DemoStatusColors) return this;
    return DemoStatusColors(
      aiUnverified: StatePalette.lerp(aiUnverified, o.aiUnverified, t),
      humanVerified: StatePalette.lerp(humanVerified, o.humanVerified, t),
      rejected: StatePalette.lerp(rejected, o.rejected, t),
      deferred: StatePalette.lerp(deferred, o.deferred, t),
      evidence: Color.lerp(evidence, o.evidence, t)!,
      evidenceActive: Color.lerp(evidenceActive, o.evidenceActive, t)!,
      focusRing: Color.lerp(focusRing, o.focusRing, t)!,
    );
  }
}

ThemeData buildDemoTheme() {
  const primary = Color(0xFF1B4D8F);
  final scheme = ColorScheme.fromSeed(seedColor: primary).copyWith(
    primary: primary,
    onPrimary: Colors.white,
    primaryContainer: const Color(0xFFD7E3F7),
    onPrimaryContainer: const Color(0xFF0A2E5C),
    surface: Colors.white,
    onSurface: const Color(0xFF1A1C1E),
    onSurfaceVariant: const Color(0xFF44474D),
    outline: const Color(0xFFBFC4CC),
    outlineVariant: const Color(0xFFDDE1E6),
    error: const Color(0xFFB3261E),
    onError: Colors.white,
    errorContainer: const Color(0xFFFCE8E6),
    onErrorContainer: const Color(0xFF8C1D18),
  );
  return ThemeData(
    useMaterial3: true,
    colorScheme: scheme,
    scaffoldBackgroundColor: const Color(0xFFF5F6F8),
    fontFamily: null, // system font; no extra asset
    textTheme: const TextTheme(
      headlineSmall: TextStyle(fontSize: 22, height: 28 / 22, fontWeight: FontWeight.w600),
      titleLarge:    TextStyle(fontSize: 20, height: 28 / 20, fontWeight: FontWeight.w600),
      titleMedium:   TextStyle(fontSize: 16, height: 24 / 16, fontWeight: FontWeight.w600),
      titleSmall:    TextStyle(fontSize: 14, height: 20 / 14, fontWeight: FontWeight.w600),
      bodyLarge:     TextStyle(fontSize: 16, height: 1.6),
      bodyMedium:    TextStyle(fontSize: 14, height: 20 / 14),
      bodySmall:     TextStyle(fontSize: 12, height: 16 / 12),
      labelLarge:    TextStyle(fontSize: 14, height: 20 / 14, fontWeight: FontWeight.w500),
      labelMedium:   TextStyle(fontSize: 12, height: 16 / 12, fontWeight: FontWeight.w500),
      labelSmall:    TextStyle(fontSize: 11, height: 16 / 11, fontWeight: FontWeight.w500),
    ).apply(bodyColor: scheme.onSurface, displayColor: scheme.onSurface),
    dividerTheme: const DividerThemeData(color: Color(0xFFDDE1E6), thickness: 1, space: 1),
    cardTheme: const CardThemeData(
      elevation: 0, margin: EdgeInsets.zero,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.all(Radius.circular(8)),
        side: BorderSide(color: Color(0xFFDDE1E6)),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true, fillColor: Colors.white,
      isDense: true,
      contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      border: OutlineInputBorder(borderRadius: BorderRadius.circular(4)),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(4),
        borderSide: const BorderSide(color: Color(0xFFBFC4CC)),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(4),
        borderSide: const BorderSide(color: Color(0xFF1B4D8F), width: 2),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size(64, 40),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
      ),
    ),
    extensions: const <ThemeExtension<dynamic>>[DemoStatusColors.light],
  );
}

abstract final class Gap {
  static const s1 = 4.0, s2 = 8.0, s3 = 12.0, s4 = 16.0, s6 = 24.0, s8 = 32.0, s12 = 48.0;
}
abstract final class Radii {
  static const input = 4.0, card = 8.0, pane = 12.0, pill = 999.0;
}
```

> `CardThemeData` is correct for the current SDK (`sdk: ^3.13.4`). On an older Flutter (<3.27), use `CardTheme` instead. Do not add font or chart packages.

### 1.5 Suggested file layout

```
lib/theme/demo_theme.dart          tokens + ThemeData
lib/widgets/synthetic_banner.dart  banner
lib/widgets/status_chip.dart       AI/verified/rejected/deferred chip (3 cues)
lib/widgets/state_views.dart       EmptyState, ErrorState, SkeletonBox
lib/features/review/               UI-005
lib/features/participant/          UI-002
lib/features/dashboard/            UI-001
lib/features/audit/                audit trail
```

Runtime review state lives outside the immutable model:

```dart
enum ReviewState { unverified, accepted, corrected, rejected, deferred }
// AppState: Map<String, ReviewState> reviewState; // key = AiExtraction.id
// AppState: Map<String, String?> correctedValue;  // key = AiExtraction.id
```
Every action also calls `AppState.audit.record(...)` — append-only, no edit/delete API.

---

## 2. UI-005 — AI extraction review (centrepiece)

### 2.1 Purpose and journey

Research nurse (R4), treating clinician (R3), or data manager (R5) reviews AI-proposed values against the source document, then accepts, corrects, rejects, or defers each value. Nothing unverified may enter the eCRF or the participant summary. This screen is safety-critical: provenance and reviewer action are always visible and audit-logged (FR-051/052/058).

Journey: UI-002 "Review AI (n)" → UI-005 filtered to that participant → per-field action → back to UI-002.

### 2.2 Layout

```
┌ Synthetic banner (36) ─────────────────────────────────────────────────────────┐
│Rail│ Toolbar (52): SYN-0001 · Visit W4 · [All fields ▾]  [Batch]  [Shortcuts ?] │
│ 80 │ ┌───────────────────────┬─────────────────┬──────────────────────────────┐ │
│    │ │ SOURCE                │ PROPOSED VALUES │ TARGET eCRF                  │ │
│    │ │ Pathology report      │ 3 of 7 pending  │ Haemoglobin                  │ │
│    │ │ SYN-DOC-014 · p.2     │ ┌─────────────┐ │ 7.2 mmol/L                   │ │
│    │ │                       │ │ Haemoglobin │ │ AI · Unverified  ⚠           │ │
│    │ │ …text with the        │ │ 7.2 mmol/L  │ │ [Accept] [Correct]           │ │
│    │ │  highlighted span…    │ │ conf 0.94   │ │ [Reject] [Defer]             │ │
│    │ │                       │ │ [A][C][X][D]│ │ Provenance ▾  Audit #0007    │ │
│    │ │                       │ └─────────────┘ │                              │ │
│    │ └───────────────────────┴─────────────────┴──────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

| Width | Rail | Page padding | Gap | Source | Proposed | Target |
|---|---|---|---|---|---|---|
| 1440 | 80 | 24 | 16 | **512** | **360** | **408** |
| 1280 | 80 | 20 | 16 | **448** | **320** | **360** |

Pane minimums: source 420, proposed 300, target 340. Panes are separate `ScrollController`s, each with a `Scrollbar`. The toolbar and panes stay fixed; only pane bodies scroll.

### 2.3 Component map

| Region | Content | Material 3 widget |
|---|---|---|
| Shell | persistent banner | `SyntheticBanner` (`Container` + `Row` + `Icon`), see §6 |
| Rail | navigation | `NavigationRail` + `Badge` |
| Toolbar | participant, visit, filter, batch, help | `AppBar` (`bottom:` `PreferredSize`) with `DropdownMenu`, `FilterChip`, `FilledButton.tonalIcon`, `IconButton` |
| Source header | doc type, doc id, page, evidence count | `Row` of `Text` + `Chip` |
| Source body | document text + spans | `SelectableText.rich` inside `SingleChildScrollView`, `TextSpan(background: Paint()..color = …)` |
| Evidence navigator | "Evidence 1 of 2 · p.2 ¶3" | `Row` + `IconButton` prev/next + `TextButton` |
| Proposed list | one card per field | `ListView.separated` of `Card.outlined` |
| Proposed row | field, value, confidence, mapping, actions | `Column` + `Row`; confidence = `Chip`; status = `StatusChip` |
| Confidence | number + band | `Chip` neutral; `Tooltip` "Model confidence 0.94 (high)" |
| Target header | field, required, unit | `Text` + `Badge` |
| Target value | current value / empty | `Text` (`headlineSmall`) or read-only `TextField` when correcting |
| Target status | verification state | `StatusChip` |
| Validation | inline errors | `Text` + `Icon` in `errorContainer` box |
| Actions | accept/correct/reject/defer | `FilledButton` · `FilledButton.tonal` · `TextButton` · `OutlinedButton` |
| Provenance | model, prompt, extraction, reviewer, audit id | `ExpansionTile` (collapsed by default) |
| Dialogs | reject reason, batch confirm, shortcuts | `AlertDialog`, `SimpleDialog` |
| Feedback | action confirmation | `SnackBar` + `SemanticsService.announce` |

### 2.4 Verification states (the 05 §1 rule)

Unverified AI output and human-verified data must differ by **three independent cues: colour, icon/shape, and text**. Colour alone is never the signal (WCAG 2.2 1.4.1).

| State | Surface | Border | Icon | Label (exact) | Target pane |
|---|---|---|---|---|---|
| Unverified AI | `#FFF1CC` | 2 px **dashed** `#8A5A00` | `Icons.auto_awesome` | **AI · Unverified** | Ghost value, same chip, not written |
| Accepted | `#E4F3E9` | 2 px solid `#1E6B42` | `Icons.check_circle_outline` | **Verified · Accepted** | Value + "JD · 14:02" |
| Corrected | `#E4F3E9` | 2 px solid `#1E6B42` | `Icons.edit_note` | **Verified · Corrected** | New value + "Corrected by JD · 14:04" |
| Rejected | `#FCE8E6` | 2 px solid `#A61B1B` | `Icons.block` | **Rejected** | "Not entered — rejected: reason" |
| Deferred | `#E9EDF3` | 2 px solid `#5A6B80` | `Icons.schedule` | **Deferred** | "Pending review" |
| Conflict | `#FCE8E6` | 2 px solid `#A61B1B` + 3 px left bar | `Icons.warning_amber_rounded` | **Conflict** | Existing value kept; both values shown |
| Abstained | `#E9EDF3` | 2 px dashed `#5A6B80` | `Icons.help_outline` | **AI abstained** | Empty; manual correct/reject/defer |

Chip anatomy (`StatusChip`): `[icon 16] [label]`, 28 px high, horizontal padding 8, radius 4, background = container, `foreground` text, border as above. Use `Semantics(label: 'Status: AI unverified')`. Dashed borders: `CustomPainter` (no package) — keep a `DashedBorderPainter` widget.

Rules:
1. The default state of every `AiExtraction` is **unverified**.
2. Only Accept or Correct moves a value to **verified**; both write an audit event.
3. Rejected and Deferred never write to the target eCRF.
4. Unverified values never appear in the UI-002 clinical summary, exports, or KPI counts labelled "data completeness". They appear only as "Pending AI review".
5. Verified state always shows the human reviewer's initials and time — AI alone can never produce green.

### 2.5 Evidence highlighting in the source pane

- Source document body: `SelectableText.rich`, `bodyLarge`, max width 72 ch, line height 1.6, white surface, 24 px padding.
- Highlight the `spanStart..spanEnd` range of `AiExtraction.sourceText` using `TextSpan(background: Paint()..color = active ? evidenceActive : evidence)`.
- The **active** span also gets a 2 px `evidenceActive` underline and a 3 px `#8A5A00` bar in the left gutter. Inactive spans from other fields stay `evidence` (soft).
- The span start carries a superscript marker `¹` (`evidence` container chip) so the link is visible without colour.
- Selecting a proposed field scrolls the source pane to its span (`ScrollController.animateTo` or `Scrollable.ensureVisible`, 200 ms, `Curves.easeOut`; `Duration.zero` when `MediaQuery.disableAnimations` is true).
- Clicking a highlight selects the matching proposed card and scrolls the list.
- Evidence navigator shows: `Evidence 1 of 2 · Pathology report SYN-DOC-014 · p.2 ¶3`. If `spanStart/spanEnd` are invalid or missing, show `No evidence span — AI abstained` in `deferred` style and block Accept.
- Screen reader: `Semantics(label: 'Evidence for haemoglobin: "Hb 7.2 mmol/L"')` around the highlighted span is not practical inside `TextSpan`; instead expose the same sentence in the evidence navigator as a `Text` with `Semantics`.
- Low confidence (<0.70) shows an amber "Low confidence" tag next to confidence. Never tint the evidence or the value by confidence — confidence is not verification.

### 2.6 Actions

| Action | Mouse | Keyboard | Behaviour | Audit `action` |
|---|---|---|---|---|
| Accept | `FilledButton` "Accept" | `Enter` or `A` | Proposed value → target, state `accepted`, next field | `accept` |
| Correct | `FilledButton.tonal` "Correct" | `C` then edit, `Ctrl/Cmd+Enter` or `Enter` to save | Inline editor prefilled; validate; state `corrected`; keeps original in provenance | `correct` (with before/after) |
| Reject | `TextButton` "Reject" | `X` or `Delete` | Reason `AlertDialog` (required): Wrong patient · Not in source · Wrong field · Duplicate · Other (free text ≤200) → state `rejected`, target empty | `reject` (reason in `after`) |
| Defer | `OutlinedButton` "Defer" | `D` | State `deferred`, stays in queue, next field | `defer` |
| Undo | toolbar `IconButton` | `Ctrl/Cmd+Z` | Reverts the last action in this session and appends `undo` | `undo` |
| Next / previous | list click | `J` / `↓`, `K` / `↑` | Move selection; focus follows; source scrolls | — |
| Toggle highlight | toolbar `IconButton` | `H` | Show/hide inactive spans | — |
| Batch mode | toolbar toggle | `B` | See 2.7 | — |
| Shortcut help | toolbar `?` | `?` | `SimpleDialog` list | — |
| Close / cancel | `Esc` | `Esc` | Close dialog, clear selection, exit correction | — |

Shortcut implementation: `Shortcuts` + `Actions` at screen level. Single-letter shortcuts are **disabled while a text field has focus**. Use `CallbackShortcuts` for the screen and a `Focus` node per pane so `J/K` do not fire inside `TextField`. All actions available by mouse and keyboard (WCAG 2.1.1).

After each action: `SnackBar` "Haemoglobin accepted — verified by JD" (3 s) + `SemanticsService.announce(...)`. Undo button inside the SnackBar. Focus moves to the next proposed field, not to the top of the page.

Correct-mode editor: `TextField` with the unit suffix (`suffixText`), `autofocus: true`, inline validation (required, numeric range from a small demo rule set), and a "Save correction" / "Cancel" pair. Invalid save keeps the field unverified and shows the error below (`errorContainer`).

Conflict handling: if a target eCRF value already exists and differs from the AI value, show both with the **Conflict** state. Accept is replaced by "Keep existing" / "Replace with AI value" (both audit-logged). Never silently overwrite.

### 2.7 Batch mode

- Toolbar `B` or "Batch" → checkboxes appear on proposed cards plus a sticky footer: `[3 selected] [Accept selected] [Clear]`.
- `Space` toggles selection of the focused card; `Shift`+`J/K` extends selection.
- "Accept selected" opens `AlertDialog`: "Accept 3 AI values as verified? This writes 3 audit events." Confirm `FilledButton` "Accept 3 values".
- Validation failures block the batch and list the offending fields in the dialog ("1 field has no evidence — excluded").
- One audit event per field (not one per batch). Accepted fields turn green immediately; rejected/deferred fields are skipped.

### 2.8 Provenance footer (target pane, `ExpansionTile`, collapsed)

Line 1: `Extraction ext-1042 · demo-extractor-v0.3 · prompt p-2026-11-07`
Line 2: `Proposed 2026-11-20 15:42 CET · Reviewer SYN-JD · Audit #0007`
Line 3: `[View audit trail]` → `/audit?participant=SYN-0001`
All values come from `AiExtraction.model`, `promptVersion`, `id`, and the `AuditEvent`; do not invent provenance.

### 2.9 States

**Loading**
- First load (<400 ms): skeleton panes — 3 grey bars in source, 4 card skeletons in proposed, 2 bars in target. Pulse opacity 0.4↔0.7, 900 ms; static (no pulse) when `disableAnimations`.
- Asset decode >500 ms: `LinearProgressIndicator` under the toolbar with `Text('Loading synthetic study data…')`.
- Field switch: no full-screen spinner; the selected card gains a 2 px primary left bar and the target pane shows skeletons for one frame.

**Empty**
- No extractions: centred `EmptyState` (`Icons.task_alt`, title "No AI extractions in this queue", body "All proposed values for this participant are reviewed.", actions: "Back to participant", "Open audit trail").
- No extractions matching the filter: "No fields match 'haem'. Clear filter." with `TextButton`.
- Empty target field: dashed 1 px `outline` box, text "Not entered", plus the unverified chip — this is the visible gap the reviewer fills.

**Error**
- Asset load failure: `MaterialBanner` at top of content, `Icons.error_outline`, "Could not load synthetic data", expandable detail (exception string), `FilledButton.tonal` "Retry" → `AppState.load()`. No network call.
- Invalid evidence span: card-level `MaterialBanner` "Evidence span invalid — accept is disabled" + `IconButton` "Reject". Do not crash.
- Validation failure on Accept: inline error "Value must be between 0 and 25 mmol/L"; keep unverified; focus the value; `SnackBar` "Not accepted — fix the validation error".
- Missing participant: full-pane empty state "Participant not found in synthetic set" + "Back to participants".

### 2.10 Accessibility (UI-005)

- Full keyboard path: rail → toolbar → source → proposed list → target → actions. `FocusTraversalGroup` per pane, reading order source → proposed → target.
- Focus ring 3 px `#0B57D0` with 2 px white offset; never use `FocusOutline` removal. Sticky banner must not cover a focused control: `scrollPadding: EdgeInsets.only(top: 56)` (WCAG 2.2 2.4.11).
- Status is conveyed by icon + text + colour. Grayscale check must still distinguish unverified (sparkle/dashed) from verified (check/solid).
- Confidence is text (`0.94 · high`), not a colour bar; screen reader label "Confidence 0.94 of 1, high".
- Hit targets ≥24×24, primary ≥40×40, spacing ≥8.
- 200% text scale: source and target stack internally; proposed cards grow vertically; no clipped text or horizontal scroll (`MediaQuery.textScaler` test).
- `SemanticsService.announce` after every decision; `Semantics(button: true, label: …)` on icon-only buttons.
- Contrast: all token pairs in §1.1 pass AA; no text on `evidence` below 4.5:1 (13.25:1 actual).

### 2.11 Acceptance criteria (UI-005)

- [ ] At 1440 and 1280 the three panes fit with no horizontal scroll; numeric widths match §2.2.
- [ ] Unverified vs verified is distinguishable in greyscale (dashed vs solid, sparkle vs check, label text).
- [ ] Accept moves the value to the target and writes one `AuditEvent` with actor, field, before/after, model, prompt, timestamp.
- [ ] Correct saves an edited value and logs `correct` with before/after.
- [ ] Reject requires a reason, leaves the target empty, logs `reject`.
- [ ] Defer keeps the field in the queue and logs `defer`.
- [ ] Evidence span highlights and scrolls both ways; invalid span degrades safely and blocks Accept.
- [ ] `Enter/A`, `C`, `X`, `D`, `J/K`, `H`, `B`, `Ctrl/Cmd+Z`, `Esc`, `?` all work; single letters do not fire in a `TextField`.
- [ ] Batch accept produces one audit event per field and blocks invalid fields.
- [ ] Banner present; empty, loading, error states implemented; AA contrast verified; keyboard-only run completed.

---

## 3. UI-002 — Participant workspace

**Purpose:** single place for site staff (R2/R3/R4) and data managers (R5) to see one pseudonymized participant: status, visits, clinical summary, eCRF progress, quality issues, treatment history, tasks, and the AI review queue. Journey entry from UI-001 and UI-005.

### 3.1 Layout

```
┌ banner ─────────────────────────────────────────────────────────────────────┐
│Rail│ SYN-0001  [Active]  GBM-001 · Erasmus MC · 58 / F   [Review AI (3)] [eCRF]│
│ 80 ├───────────────────────────────────────────────┬─────────────────────────┤
│    │ Clinical summary                              │ Tasks (2)               │
│    │ Visit timeline                                │ AI review queue (3)     │
│    │ eCRF status                                   │ Demographics            │
│    │ Quality issues                                │ Recent audit            │
│    │ Treatment history                             │                         │
└────┴───────────────────────────────────────────────┴─────────────────────────┘
```

| Width | Rail | Padding | Gap | Main | Right rail |
|---|---|---|---|---|---|
| 1440 | 80 | 24 | 16 | **880** | **416** |
| 1280 | 80 | 20 | 16 | **760** | **384** |

Main column scrolls; right rail 416/384, also scrollable. Header is sticky under the app bar (56 px).

### 3.2 Component map

| Region | Content | Widget |
|---|---|---|
| Header | `SYN-0001`, status, study/site, age/sex | `Text` (`headlineSmall`, tabular) + `StatusChip` neutral + `Text` |
| Header actions | "Review AI (3)", "Open eCRF" | `FilledButton.tonalIcon`, `OutlinedButton.icon` |
| Section card | title + body | `Card.outlined` + `Padding(16)` + `titleMedium` |
| Clinical summary | synthetic text, "verified data only" note | `Text` (`bodyMedium`), `SelectableText` |
| Visit timeline | vertical timeline | `Column` of custom `_VisitTile` (24 px dot, 2 px connector) |
| eCRF status | form + progress + state | `ListTile` with `LinearProgressIndicator` + `StatusChip` |
| Quality issues | severity + field + message | `ListTile` leading severity icon, `bodyMedium` |
| Treatment history | name, dose, start, end | `DataTable` (3–5 rows) |
| Tasks | due date, assignee | `CheckboxListTile` read-only or `ListTile` |
| Right rail | AI queue, demographics, audit | `Card` stack, 16 gap |
| Audit preview | last 3 events | `ListTile` with source dot + action text, "View all" |

### 3.3 Visual rules

- **Verified data only:** the clinical summary and treatment history show only human-verified data. AI proposals never appear here. The right rail shows "3 proposed values awaiting review" with the amber AI icon and a link to UI-005. This is a hard rule from 05 §1.
- Participant status uses **neutral** chips with an icon + text, not green/amber (those are reserved for verification): `screening` `Icons.search`, `enrolled` `Icons.person_add_alt`, `active` `Icons.play_circle_outline`, `completed` `Icons.check_circle_outline`, `withdrawn` `Icons.logout`. Container `#E9EDF3`, text `#303F52`, 1 px `#5A6B80` border.
- eCRF status: `not_started` neutral · `in_progress` info (`#E7F0FB`/`#0B3D7A`) · `complete` neutral strong with check · `awaiting_review` AI amber with sparkle. Text + icon always present.
- Quality severity: low `#E9EDF3` (`Icons.info_outline`), medium `#FFF1CC` (`Icons.warning_amber_rounded`), high `#FCE8E6` (`Icons.error_outline`). The verification chip is a different component with different text, so the amber reuse is unambiguous.
- Timeline: completed = filled primary dot + "Completed"; scheduled = outline dot + "Scheduled"; missed = `#A61B1B` outline + "Missed" + `Icons.event_busy`.
- Progress: eCRF `completePct` as `LinearProgressIndicator(value: pct/100)` + `62%` tabular. Never show AI-filled content as progress.

### 3.4 Interactions

- `Review AI (3)` → `/review/SYN-0001`.
- `Open eCRF` → UI-004 placeholder route (out of scope for this ticket); if not built, a `SnackBar` "eCRF form opens in UI-004 (not in this demo build)".
- Click a visit → detail `AlertDialog` with name, date, status, note.
- Click an eCRF row → form summary dialog (status, %, pending fields count).
- Click a quality issue → `SnackBar` "Opens data-quality workbench (UI-006, out of scope)".
- Click an audit preview row → `/audit?participant=SYN-0001`.
- Keyboard: `Tab` through header actions → main cards → right rail; `Enter` activates; `Esc` closes dialogs. `/` focuses participant search on UI-001 only.
- Back button: `IconButton(Icons.arrow_back)` → `/dashboard` or `/participants` preserving the list filter.

### 3.5 States

- **Loading:** header skeleton (3 bars), 3 card skeletons in main, 2 in rail. Same pulse as UI-005.
- **Empty (per section):**
  - Visits: "No visits scheduled yet." + `Icons.event_available`.
  - eCRFs: "No eCRF forms for this visit." 
  - Issues: "No open quality issues." + check icon.
  - Treatments: "No treatment recorded."
  - Tasks: "No tasks assigned."
  - AI queue: "Nothing awaiting review." + check icon (this is the good state).
- **Error / not found:** "Participant SYN-9999 not found in the synthetic set." + "Back to participants". Asset error → global banner + retry.
- **Withdrawn participant:** neutral banner in content: "Participant withdrawn — data is read-only." Disable eCRF and review actions; keep audit accessible.

### 3.6 Acceptance criteria (UI-002)

- [ ] Header shows pseudonymized ID, status, study/site, age/sex; no real identifiers.
- [ ] Unverified AI values never appear in summary or treatments; only the queue count.
- [ ] All five model collections render; empty state per section.
- [ ] Review CTA deep-links to UI-005 filtered by participant.
- [ ] 1440/1280 layouts match widths; no overflow at 200% text scale.
- [ ] Withdrawn state disables write actions.

---

## 4. UI-001 — Thin study dashboard

**Purpose:** PI (R1) and coordinator (R2) see study progress, recruitment, site performance, completeness, alerts, milestones, and tasks. Thin: read-only, one screen, no drill-down beyond participant and review links. Journey 6.

### 4.1 Layout

```
┌ banner ─────────────────────────────────────────────────────────────────────┐
│Rail│ Research dashboard                    [Study: All ▾]  [demoToday: 23 Nov]│
│ 80 ├─────────────────────────────────────────────────────────────────────────┤
│    │ [Enrolled 42/120] [Active 31] [Open queries 7] [eCRF 86%] [AI review 5]  │
│    ├───────────────────────────────────────────────┬─────────────────────────┤
│    │ Studies (DataTable)                           │ Alerts (3)              │
│    │ Site performance                              │ Milestones              │
│    │                                               │ Tasks due               │
└────┴───────────────────────────────────────────────┴─────────────────────────┘
```

| Width | Rail | Padding | Gap | Left (studies + sites) | Right (alerts/milestones/tasks) |
|---|---|---|---|---|---|
| 1440 | 80 | 24 | 16 | **872** | **424** |
| 1280 | 80 | 20 | 16 | **752** | **392** |

KPI strip: 5 cards, 16 gap. At 1440 each ≈ 249 px; at 1280 ≈ 219 px. Below 1200 wrap to 3 + 2. Card height 96 (label 12, value 28 tabular, sub 12).

### 4.2 Component map

| Region | Content | Widget |
|---|---|---|
| AppBar | title, study filter, fixed date chip | `AppBar` + `DropdownMenu<String>` + `Chip` |
| KPI strip | 5 metrics | `Row` of `_KpiCard` (`Card.outlined`) |
| Enrolled KPI | enrolled/target + bar | `LinearProgressIndicator` + text |
| Studies table | study, phase, sites, enrolled, completeness, queries, alerts | `DataTable` inside `SingleChildScrollView` (vertical) |
| Enrolled cell | `42 / 120` + bar | `Column` + `LinearProgressIndicator` |
| Completeness cell | `86%` + bar | same |
| Alerts cell | count badge | `Badge` |
| Row action | open study / participants | chevron `IconButton` |
| Site performance | site, enrolled/target, open queries | `DataTable`, 40 px dense rows |
| Alerts | severity, message | `ListTile` (`Icons.info_outline` / `warning_amber_rounded` / `error_outline`) |
| Milestones | date, name, done | `ListTile` trailing check; group Upcoming / Done |
| Tasks due | title, due, assignee | `ListTile`, overdue text in `#A61B1B` |
| Empty/loading | see §4.4 | `EmptyState`, `SkeletonBox` |

### 4.3 Interactions and rules

- No KPI drill-down except: Enrolled → participants filtered by study; Open queries → UI-006 SnackBar (out of scope); AI review → `/review`.
- Click a study row → filters site table and participant list; `SnackBar` "Filtered to GBM-001" (demo). Double-click → participants.
- Study filter `All studies` + IDs from `Dashboard.studies`.
- `demoToday` fixed chip: "Data as of 23 Nov 2026". Never render a live clock.
- Completeness counts verified eCRF fields only; pending AI review is a separate KPI (never added to completeness).
- Alert severity: info `#E7F0FB`/`#0B3D7A`, warning `#FFF1CC`/`#5A3D00`, critical `#FCE8E6`/`#7A1010`; icon + text always.
- Site table sorted by open queries desc; milestone list sorted by date ascending; tasks by due ascending.
- Table header `titleSmall` on `#F5F6F8`; row divider 1 px `#DDE1E6`; hover `#F0F4FA`; selected study `primaryContainer`.

### 4.4 States

- **Loading:** 5 KPI skeletons, 1 table skeleton (header + 4 rows), 2 rail card skeletons.
- **Empty:** no studies → "No studies in this synthetic set." + "Reload data"; no alerts → "No alerts." with check; no tasks → "No tasks due."
- **Error:** asset banner + Retry; if `Dashboard` parses but a list is empty, show the section empty state, not an error.
- **No data for filter:** "No sites for this study." + "Show all studies".

### 4.5 Acceptance criteria (UI-001)

- [ ] Five KPIs render from `Dashboard`; enrolled bar correct.
- [ ] Studies table and site table render all fields; 1440/1280 widths match.
- [ ] AI review KPI is separate from completeness and links to `/review`.
- [ ] Alerts/milestones/tasks render with empty states; overdue uses the fixed demo date.
- [ ] Read-only: no editing controls.

---

## 5. Audit trail view

**Purpose:** R5/R10/R11 review who did what, when, on which field, with which evidence and model. Read-only by construction (`AuditStore` has no edit/delete). Supports FR-058 and ICH E6(R3) traceability.

### 5.1 Layout

```
┌ banner ─────────────────────────────────────────────────────────────────────┐
│Rail│ Audit trail                    [All | AI | Human]  [Action ▾]  [Search] │
│ 80 ├──────────────────────────────────────────────────┬──────────────────────┤
│    │ Time · Actor · Source · Action · Participant · Field · Change          │
│    │ 14:04  SYN-JD  [AI]  correct  SYN-0001  Hb  7.1 → 7.2                 │
│    │ …                                                                    │
│    │                                                    │ Event detail       │
│    │                                                    │ (drawer 400/360)   │
└────┴──────────────────────────────────────────────────┴──────────────────────┘
```

| Width | Rail | Padding | Gap | Table | Detail panel |
|---|---|---|---|---|---|
| 1440 | 80 | 24 | 16 | **896** | **400** |
| 1280 | 80 | 20 | 16 | **784** | **360** |

Detail panel opens on row selection (inline side panel, not a modal, so the table stays visible). On <1200 it becomes a `Drawer`.

### 5.2 Table

| Column | Width | Content | Widget |
|---|---|---|---|
| Time | 96 | `14:04:22` CET, tabular; tooltip full ISO | `Text` |
| Actor | 96 | `SYN-JD` | `Text` |
| Source | 96 | AI amber / Human green badge | `SourceBadge` (icon + label) |
| Action | 120 | extract · accept · correct · reject · defer · undo | `Chip` neutral + icon |
| Participant | 104 | `SYN-0001` | `TextButton` → UI-002 |
| Field | 160 | `Haemoglobin` | `Text` |
| Change | flex | `7.1 → 7.2` (before/after), empty `—` | `Text` monospace, tabular |

- Source badge: AI = `Icons.auto_awesome` on `aiUnverified` palette, label "AI"; Human = `Icons.person_outline` on `humanVerified` palette, label "Human". Icon + text, not colour-only.
- Action chips: extract (sparkle, neutral), accept (check, neutral), correct (edit, neutral), reject (block, neutral), defer (schedule, neutral), undo (undo, neutral). Keep the action chip neutral so the **Source** column owns the AI/verified colour meaning.
- Row hover `#F0F4FA`; selected row `primaryContainer`; 48 px rows; sticky header; `Divider` 1 px.
- Sort: time desc by default; clickable headers for time/actor/action (demo: time only is fine).
- Horizontal overflow is not allowed at 1280; field names truncate with `Tooltip`.

### 5.3 Filters and search

- `SegmentedButton<SourceFilter>`: All · AI · Human.
- `DropdownMenu<String>` action filter: All actions, Extract, Accept, Correct, Reject, Defer, Undo.
- `SearchBar`: actor, participant ID, or field; debounce 150 ms; `Esc` clears.
- Date chips: Today · 7 days · All (static demo dates around 2026-11-20..23).
- Result count: "18 events" (`bodySmall`, tabular). Empty filter result: "No events match these filters." + "Clear filters".

### 5.4 Event detail panel

```
Event #0008 · 2026-11-20 14:04:22 CET
Actor        SYN-JD (human)
Source       Human · verified
Action       Correct
Participant  SYN-0001
Field        Haemoglobin
Before       7.1 mmol/L
After        7.2 mmol/L
Evidence     Pathology report SYN-DOC-014 · p.2 ¶3   [Open in review]
Model        demo-extractor-v0.3
Prompt       p-2026-11-07
Extraction   ext-1042
Immutable    Append-only demo audit store; no edit or delete controls.
```

- Rows are label/value `Row`s; values `SelectableText`.
- `[Copy event JSON]` uses `Clipboard.setData` (no network) and shows a SnackBar.
- `[Open in review]` only for `extract` events whose extraction is still in the queue; otherwise disabled with tooltip "Extraction no longer in queue".
- "Immutable" chip + helper text makes the audit guarantee explicit; do not show hash chains the demo does not have.

### 5.5 States

- **Loading:** 8 skeleton rows + detail skeleton.
- **Empty (no events at all):** `EmptyState` with `Icons.receipt_long_outlined`, "No audit events yet", "Accept, correct, reject, or defer an AI value in review to create the first entry.", `FilledButton` "Open review".
- **Error:** asset/store banner + Retry.
- **Filtered empty:** as §5.3.
- **Deleted/unknown event:** if selection is cleared by filtering, close the detail panel and restore focus to the table.

### 5.6 Accessibility and acceptance

- Table is keyboard navigable: `↑/↓` move row focus, `Enter` opens detail, `Esc` closes. `Semantics` row label includes time, actor, action, field.
- Time is not the only cue for order; row focus and the detail timestamp are explicit.
- No colour-only meaning: source badges and action labels both have text.
- [ ] Every UI-005 action appears with correct actor, source, before/after, model, prompt, timestamp.
- [ ] Filters and search work; empty/loading/error states present.
- [ ] Detail panel shows provenance and copy action; no edit/delete controls exist.
- [ ] 1440/1280 widths match; no horizontal scroll.

---

## 6. Cross-screen components and global states

### 6.1 Synthetic-data banner (all screens)

```
[flask icon] Synthetic data — prototype, not for clinical use        EN | NL   (demo)
```

- `Container` height 36, background `#FFF0B3`, bottom border 1 px `#8A5A00`, text `#3F2E00` (11.46:1), `labelLarge` 13 px.
- Leading `Icons.science_outlined` 16; text is exact and not dismissible. No close button.
- `Semantics(header: true, label: 'Synthetic data — prototype, not for clinical use')`.
- Sits above the app bar, spans the full window width, including over the rail. At 200% text it wraps to two lines and height grows (`minHeight: 36`), never clips.
- The language toggle is a demo-only `SegmentedButton` (EN/NL); if not implemented, omit it — do not fake translation.

### 6.2 State components

| Component | Anatomy | Rule |
|---|---|---|
| `SkeletonBox` | `Container` radius 4, `#E9EDF3`, pulse 0.4↔0.7 900 ms | static when `disableAnimations` |
| `EmptyState` | icon 40 `outlineStrong`, title `titleMedium`, body `bodyMedium`, optional `FilledButton.tonal` | one per region, never full-screen unless the route is empty |
| `ErrorState` | `Icons.error_outline` `#A61B1B`, title, message, detail `ExpansionTile`, Retry | inline for region failures; `MaterialBanner` for asset failure |
| `LoadingBar` | `LinearProgressIndicator(minHeight: 3)` under toolbar | only after 500 ms |
| `SnackBar` | action result, 3 s, `behavior: floating`, Undo when applicable | announce to screen readers |
| `StatusChip` | icon 16 + label, 28 px, radius 4 | always icon + text; colour never alone |
| `SourceBadge` | AI / Human with icon + label | audit + provenance only |

### 6.3 Global rules

- **No network.** No `http`, `dio`, `url_launcher` to remote content, no `Image.network`. All assets are bundled. Any "integration" affordance is a labelled placeholder (`SnackBar` or disabled with tooltip).
- **No real data.** IDs are `SYN-*`; documents are synthetic; no names, MRNs, dates of birth.
- **Banner every screen,** including dialogs and the audit drawer (dialogs are within the shell; do not use `Dialog.fullscreen` that covers the banner without repeating it).
- **Contrast:** any new colour must be checked against its actual background to ≥4.5:1 (text) / ≥3:1 (UI).
- **Reduced motion:** 120–200 ms `easeOut` for state changes; zero when `MediaQuery.disableAnimations`.
- **Text scale:** 100% and 200% are the test targets; no clipping, no horizontal page scroll.
- **Copy:** Dutch + English strings live in one `l10n`-ready map; the demo may ship English only, but do not hard-code mixed languages.
- **Data contract:** read from `assets/data/dashboard.json`, `participants.json`, `extractions.json`; `AiExtraction` additions for the demo are asset-only and optional (`docTitle`, `page`, `targetPath`, `unit`, `terminology`). Do not break existing JSON contract fields consumed by `app/lib/api/api.dart` and `app/lib/features/review/review_store.dart`.

---

## 7. Demo acceptance checklist (whole deliverable)

- [ ] UI-005, UI-002, UI-001, audit trail all reachable from the rail; back navigation works.
- [ ] Banner exact text on every route, 11.46:1, non-dismissible.
- [ ] AI vs verified distinguishable in greyscale on every screen that shows both.
- [ ] Accept / Correct / Reject / Defer work end-to-end and appear in the audit trail immediately.
- [ ] No unverified AI value appears in summary, completeness, or exports.
- [ ] 1440×900 and 1280×800: no horizontal scroll, no clipped text, all panes usable.
- [ ] Keyboard-only pass on UI-005 and audit trail; focus always visible.
- [ ] Empty, loading, and error states exist for every screen and are demonstrable.
- [ ] `~/flutter/bin/flutter analyze` clean; `flutter test` for `StatusChip`, `audit.record`, and the evidence-span mapper.
- [ ] No network calls, no paid APIs, no real data, no outreach.

---

*Posted UI-005 first per the ticket. If a spec detail conflicts with the scaffold, the scaffold wins for data shape; this document wins for visual and interaction behaviour.*
