import 'package:flutter/material.dart';
import '../../theme/tokens.dart';
import '../../ui/widgets.dart';

class ReviewToolbar extends StatelessWidget {
  final List<String> participantIds;
  final String? selectedParticipant;
  final int total;
  final int pending;
  final String? writeBlockedReason;
  final Map? run;
  final ValueChanged<String?> onParticipantChanged;
  final VoidCallback onStartRun;
  final VoidCallback onDismissRun;

  const ReviewToolbar({
    super.key,
    required this.participantIds,
    required this.selectedParticipant,
    required this.total,
    required this.pending,
    required this.writeBlockedReason,
    required this.run,
    required this.onParticipantChanged,
    required this.onStartRun,
    required this.onDismissRun,
  });

  @override
  Widget build(BuildContext context) {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      PageHeader(
        title: 'AI extraction review',
        subtitle: 'Check each proposed value against its source before it enters the eCRF.',
        trailing: Row(mainAxisSize: MainAxisSize.min, children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            decoration: BoxDecoration(color: K.surface, border: Border.all(color: K.lineStrong), borderRadius: BorderRadius.circular(8)),
            child: DropdownButtonHideUnderline(
              child: DropdownButton<String?>(
                value: selectedParticipant,
                isDense: false,
                borderRadius: BorderRadius.circular(10),
                style: K.body.copyWith(fontWeight: FontWeight.w500),
                items: [
                  const DropdownMenuItem(value: null, child: Text('All participants')),
                  for (final p in participantIds) DropdownMenuItem(value: p, child: Text(p)),
                ],
                onChanged: onParticipantChanged,
              ),
            ),
          ),
          const SizedBox(width: K.s12),
          WriteGate(
            blockedReason: writeBlockedReason ?? (selectedParticipant == null ? 'Pick a participant first.' : null),
            builder: (en) => OutlinedButton.icon(
              onPressed: en && run == null ? onStartRun : null,
              icon: const Icon(Icons.play_arrow_rounded, size: 18),
              label: const Text('Run extraction'),
            ),
          ),
          const SizedBox(width: K.s12),
          const Tooltip(
            message: 'A accept · C correct · X reject · D defer · J/↓ next · K/↑ previous · Esc cancel',
            child: Padding(padding: EdgeInsets.all(8), child: Icon(Icons.keyboard_outlined, color: K.ink2)),
          ),
        ]),
      ),
      if (run != null) _RunStatusBar(run: run!, onDismiss: onDismissRun),
      const SizedBox(height: K.s16),
      Row(children: [
        SizedBox(width: 260, child: Bar(total == 0 ? 0 : (total - pending) / total, color: K.okLine)),
        const SizedBox(width: 12),
        Text('${total - pending} of $total reviewed', style: K.small),
        const SizedBox(width: 8),
        Text('·', style: K.small),
        const SizedBox(width: 8),
        Text('$pending pending', style: K.small.copyWith(fontWeight: FontWeight.w500, color: pending > 0 ? K.aiInk : K.okInk)),
      ]),
    ]);
  }
}

/// Live extraction run: provider/model, progress, and the outcome.
class _RunStatusBar extends StatelessWidget {
  final Map run;
  final VoidCallback onDismiss;
  const _RunStatusBar({required this.run, required this.onDismiss});

  @override
  Widget build(BuildContext context) {
    final st = '${run['status']}';
    final done = (run['done'] as num?)?.toInt() ?? 0;
    final total = (run['total'] as num?)?.toInt() ?? 0;
    final fin = st == 'completed' || st == 'failed';
    return Container(
      margin: const EdgeInsets.only(top: K.s12),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: st == 'failed' ? K.badBg : K.aiBg,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: st == 'failed' ? K.badLine : K.aiLine.withValues(alpha: .5)),
      ),
      child: Row(children: [
        Icon(st == 'failed' ? Icons.error_outline : st == 'completed' ? Icons.check_circle_outline : Icons.auto_awesome, size: 18, color: st == 'failed' ? K.badInk : K.aiInk),
        const SizedBox(width: 10),
        Text(
          st == 'failed'
              ? 'Extraction failed: ${run['error']}'
              : st == 'completed'
                  ? 'Extraction complete · $done proposals added for review'
                  : 'Extraction ${st == 'queued' ? 'queued' : 'running'}${run['provider'] != null ? ' · ${run['provider']}' : ''}…',
          style: K.small.copyWith(color: st == 'failed' ? K.badInk : K.aiInk, fontWeight: FontWeight.w500),
        ),
        const SizedBox(width: 16),
        if (!fin) Expanded(child: Bar(total == 0 ? 0 : done / total, color: K.aiLine, height: 4)) else const Spacer(),
        if (fin) TextButton(onPressed: onDismiss, child: const Text('Dismiss')),
      ]),
    );
  }
}
