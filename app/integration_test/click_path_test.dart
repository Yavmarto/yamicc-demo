// QA click path against the REAL backend (CEL-1781). Run: qa/run_click_path.sh
import 'dart:io';
import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:yamicc_demo/api/api.dart';
import 'package:yamicc_demo/data/session.dart';
import 'package:yamicc_demo/main.dart';

final shotDir = '${Directory.systemTemp.path}/qa-shots';
const api = 'http://127.0.0.1:8000';

Future<void> until(WidgetTester t, Finder f, {int secs = 60, String? what}) async {
  for (var i = 0; i < secs * 5; i++) {
    await t.pump(const Duration(milliseconds: 200));
    if (f.evaluate().isNotEmpty) return;
  }
  throw TestFailure('Timed out waiting for ${what ?? f.describeMatch(Plurality.one)}');
}

Future<void> shot(WidgetTester t, String name) async {
  await t.pump(const Duration(milliseconds: 400));
  final b = t.renderObject<RenderRepaintBoundary>(find.byType(RepaintBoundary).first);
  final img = await t.runAsync(() => b.toImage(pixelRatio: 1));
  final data = await t.runAsync(() => img!.toByteData(format: ui.ImageByteFormat.png));
  Directory(shotDir).createSync(recursive: true);
  File('$shotDir/$name.png').writeAsBytesSync(data!.buffer.asUint8List());
}

Future<void> tapText(WidgetTester t, String s, {bool last = false}) async {
  await until(t, find.text(s), secs: 20, what: 'text "$s"');
  final f = last ? find.text(s).last : find.text(s).first;
  await t.tap(f);
  await t.pump(const Duration(milliseconds: 500));
}

/// Press J until the Correct button is enabled (= the selected item is still pending).
Future<void> nextPending(WidgetTester t, [String label = 'Correct', Type kind = OutlinedButton]) async {
  for (var i = 0; i < 200; i++) {
    // selected item is pending when the target panel shows no 'Verified by …' and not a rejected state
    final done = find.textContaining('Verified by').evaluate().isNotEmpty || find.textContaining('Rejected by').evaluate().isNotEmpty;
    final b = find.widgetWithText(kind, label);
    if (!done && b.evaluate().isNotEmpty && (t.widget(b.first) as ButtonStyleButton).onPressed != null) return;
    await t.sendKeyEvent(LogicalKeyboardKey.keyJ);
    await t.pump(const Duration(milliseconds: 60));
  }
  throw TestFailure('no pending extraction left to review');
}

Future<void> nav(WidgetTester t, IconData i) async {
  await until(t, find.byIcon(i), secs: 20, what: 'nav icon');
  await t.tap(find.byIcon(i).first);
  await t.pump(const Duration(milliseconds: 600));
}

Future<void> login(WidgetTester t, String role) async {
  await until(t, find.byKey(ValueKey('role-$role')), secs: 30);
  await t.tap(find.byKey(ValueKey('role-$role')));
  await t.pump(const Duration(milliseconds: 300));
  await t.tap(find.text('Use demo account'));
  await until(t, find.text('Dashboard'), secs: 30, what: 'dashboard after login');
}

Future<void> switchRole(WidgetTester t, String role) async {
  await t.tap(find.byTooltip('Account'));
  await t.pump(const Duration(milliseconds: 500));
  await tapText(t, 'Switch demo role');
  await login(t, role);
}

Future<void> boot(WidgetTester t) async {
  t.view.physicalSize = const Size(1440, 1300);
  t.view.devicePixelRatio = 1;
  await t.pumpWidget(DemoApp(session: Session(http: HttpApi(baseUrl: api))));
}

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();
  final runs = int.tryParse(Platform.environment['QA_RUNS'] ?? '') ?? 3;
  for (var n = 1; n <= runs; n++) {
    testWidgets('click path run $n', (t) async {
      final p = 'r$n';
      await boot(t);
      await login(t, 'nurse');
      await shot(t, '$p-01-dashboard');

      await nav(t, Icons.hub_outlined);
      await until(t, find.text('Sync now'));
      await shot(t, '$p-02-integrations');
      await tapText(t, 'Sync now');
      await until(t, find.textContaining('resources fetched'), secs: 120, what: 'sync result');
      await shot(t, '$p-03-sync-done');

      await nav(t, Icons.fact_check_outlined);
      await until(t, find.text('Run extraction'));
      await t.tap(find.text('All participants'));
      await t.pump(const Duration(milliseconds: 500));
      final items = find.byType(DropdownMenuItem<String?>);
      await t.tap(items.at(1 + (n - 1) % (items.evaluate().length - 1)), warnIfMissed: false);
      await t.pump(const Duration(milliseconds: 500));
      await tapText(t, 'Run extraction');
      await until(t, find.textContaining('Extraction complete'), secs: 240, what: 'extraction complete (needs AI worker)');
      await shot(t, '$p-04-extraction-complete');
      await t.tap(find.text('Dismiss'));
      await t.pump(const Duration(milliseconds: 400));

      await nextPending(t, 'Accept', FilledButton);
      await tapText(t, 'Accept');
      await shot(t, '$p-05-accepted');
      await nextPending(t);
      await tapText(t, 'Correct');
      await t.pump(const Duration(seconds: 1));
      await shot(t, '$p-05b-correct-open');
      await until(t, find.byType(TextField), secs: 10);
      await t.enterText(find.byType(TextField).last, '80');
      await tapText(t, 'Save correction');
      await shot(t, '$p-06-corrected');
      await nextPending(t, 'Reject', TextButton);
      await tapText(t, 'Reject');
      await until(t, find.text('Not in source'), secs: 10);
      await t.tap(find.text('Not in source'));
      await t.pump(const Duration(milliseconds: 300));
      await t.tap(find.text('Reject').last);
      await t.pump(const Duration(seconds: 1));
      await shot(t, '$p-07-rejected');

      await nav(t, Icons.history);
      await tapText(t, 'Verify chain');
      await until(t, find.textContaining('Chain verified'), secs: 30, what: 'chain verified');
      await shot(t, '$p-08-audit-verified');

      await nav(t, Icons.insights_outlined);
      await t.pump(const Duration(seconds: 2));
      await shot(t, '$p-09-ai-quality');

      // export is PI/monitor only in the UI: switch role to PI
      await switchRole(t, 'pi');
      await nav(t, Icons.ios_share_outlined);
      await tapText(t, 'Generate export');
      await t.pump(const Duration(seconds: 3));
      await shot(t, '$p-10a-export-click');
      await until(t, find.textContaining('PREVIEW ·'), secs: 30, what: 'ODM preview');
      await shot(t, '$p-10-export-odm');
      await tapText(t, 'FHIR R4 bundle');
      await t.pump(const Duration(seconds: 1));
      await shot(t, '$p-10b-fhir-selected');
      await tapText(t, 'Generate export');
      await until(t, find.textContaining('FHIR BUNDLE'), secs: 30, what: 'FHIR preview');
      await shot(t, '$p-11-export-fhir');

      // monitor: sign out, sign in read-only
      await switchRole(t, 'monitor');
      await nav(t, Icons.fact_check_outlined);
      await until(t, find.textContaining('Monitor role is read-only'), secs: 20, what: 'read-only banner');
      await shot(t, '$p-12-monitor-readonly');
    });
  }
}
