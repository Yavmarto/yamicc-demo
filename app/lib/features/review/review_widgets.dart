import 'package:flutter/material.dart';
import '../../theme/tokens.dart';
import '../../ui/widgets.dart';
import 'review_store.dart';

// Provenance semantics (deliverables/D7_demo_screens.md §1.1, §2.4):
// amber dashed = AI proposal, green solid = human verified, red = rejected, grey = neutral.
class ReviewLook {
  final Tone tone;
  final IconData icon;
  final String label;
  final bool dashed;
  const ReviewLook(this.tone, this.icon, this.label, {this.dashed = false});
  Color get bg => toneColors(tone).$1;
  Color get border => toneColors(tone).$2;
  Color get fg => toneColors(tone).$3;
}

ReviewLook lookOf(ReviewItem i, RState s) => switch (s) {
      RState.unverified => i.abstained
          ? const ReviewLook(Tone.muted, Icons.help_outline, 'AI abstained', dashed: true)
          : const ReviewLook(Tone.ai, Icons.auto_awesome, 'AI · Unverified', dashed: true),
      RState.accepted => const ReviewLook(Tone.ok, Icons.check_circle_outline, 'Verified · Accepted'),
      RState.corrected => const ReviewLook(Tone.ok, Icons.edit_note, 'Verified · Corrected'),
      RState.rejected => const ReviewLook(Tone.bad, Icons.block, 'Rejected'),
      RState.deferred => const ReviewLook(Tone.muted, Icons.schedule, 'Deferred'),
    };

class _Dashed extends CustomPainter {
  final Color c;
  _Dashed(this.c);
  @override
  void paint(Canvas canvas, Size s) {
    final p = Paint()..color = c..style = PaintingStyle.stroke..strokeWidth = 1.5;
    final path = Path()..addRRect(RRect.fromRectAndRadius(Offset.zero & s, const Radius.circular(10)));
    for (final m in path.computeMetrics()) {
      for (double d = 0; d < m.length; d += 9) {
        canvas.drawPath(m.extractPath(d, d + 5), p);
      }
    }
  }
  @override
  bool shouldRepaint(_Dashed o) => o.c != c;
}

/// Box with the state's colour + (dashed|solid) border.
class StateBox extends StatelessWidget {
  final ReviewLook look;
  final Widget child;
  final bool selected;
  const StateBox({super.key, required this.look, required this.child, this.selected = false});
  @override
  Widget build(BuildContext context) => CustomPaint(
        foregroundPainter: look.dashed ? _Dashed(look.border) : null,
        child: AnimatedContainer(
          duration: K.fast,
          curve: K.ease,
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: look.bg,
            borderRadius: BorderRadius.circular(10),
            border: look.dashed ? null : Border.all(color: look.border, width: 1.5),
            boxShadow: selected ? const [BoxShadow(color: K.accent, spreadRadius: 2)] : null,
          ),
          child: child,
        ),
      );
}

Widget stateChip(ReviewLook l) => Pill(l.label, tone: l.tone, icon: l.icon);

class ReviewPane extends StatelessWidget {
  final String title;
  final Widget body;
  const ReviewPane({super.key, required this.title, required this.body});
  @override
  Widget build(BuildContext context) => DecoratedBox(
        decoration: BoxDecoration(color: K.surface, borderRadius: BorderRadius.circular(12), border: Border.all(color: K.line)),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(K.s16, 14, K.s16, 12),
            child: Text(title.toUpperCase(), style: K.label, overflow: TextOverflow.ellipsis),
          ),
          const Divider(),
          Expanded(child: Scrollbar(child: SingleChildScrollView(padding: const EdgeInsets.all(K.s16), child: body))),
        ]),
      );
}

class RejectDialog extends StatefulWidget {
  const RejectDialog({super.key});
  @override
  State<RejectDialog> createState() => _RejectDialogState();
}

class _RejectDialogState extends State<RejectDialog> {
  static const reasons = ['Wrong patient', 'Not in source', 'Wrong field', 'Duplicate'];
  String? r;
  @override
  Widget build(BuildContext context) => AlertDialog(
        title: const Text('Reject AI value — reason required'),
        content: RadioGroup<String>(
          groupValue: r,
          onChanged: (v) => setState(() => r = v),
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            for (final x in reasons) RadioListTile<String>(value: x, title: Text(x)),
          ]),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          FilledButton(onPressed: r == null ? null : () => Navigator.pop(context, r), child: const Text('Reject')),
        ],
      );
}
