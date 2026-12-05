import 'package:flutter/material.dart';
import '../../theme/tokens.dart';
import '../../ui/widgets.dart';
import 'review_store.dart';
import 'review_widgets.dart';

class SourcePane extends StatelessWidget {
  final ReviewItem item;
  const SourcePane({super.key, required this.item});

  @override
  Widget build(BuildContext context) {
    final t = item.text;
    final body = item.spanValid
        ? TextSpan(children: [
            TextSpan(text: t.substring(0, item.start)),
            TextSpan(
              text: t.substring(item.start, item.end),
              style: const TextStyle(backgroundColor: Color(0xFFFFE3A1), fontWeight: FontWeight.w500, decoration: TextDecoration.underline, decorationColor: K.aiLine),
            ),
            TextSpan(text: t.substring(item.end)),
          ])
        : TextSpan(text: t);
    return ReviewPane(
      title: 'Source · ${item.docType} · ${item.docId}',
      body: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        if (!item.spanValid)
          Container(
            margin: const EdgeInsets.only(bottom: 12),
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: K.mutedBg, borderRadius: BorderRadius.circular(8)),
            child: const Row(children: [
              Icon(Icons.help_outline, size: 18, color: K.mutedInk),
              SizedBox(width: 8),
              Expanded(child: Text('No evidence span: the AI abstained. Accept is disabled.', style: K.small)),
            ]),
          ),
        SelectableText.rich(TextSpan(style: const TextStyle(fontSize: 14.5, height: 1.7, color: K.ink), children: [body])),
      ]),
    );
  }
}

class ProposalListPane extends StatelessWidget {
  final List<ReviewItem> items;
  final int selectedIndex;
  final ValueChanged<int> onSelect;

  const ProposalListPane({super.key, required this.items, required this.selectedIndex, required this.onSelect});

  @override
  Widget build(BuildContext context) {
    return ReviewPane(
      title: 'Proposed values · ${items.length}',
      body: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        for (var k = 0; k < items.length; k++) ...[
          InkWell(
            key: ValueKey('card-${items[k].id}'),
            borderRadius: BorderRadius.circular(10),
            onTap: () => onSelect(k),
            child: StateBox(look: lookOf(items[k], items[k].state), selected: k == selectedIndex, child: _ProposalCard(item: items[k])),
          ),
          const SizedBox(height: 10),
        ],
      ]),
    );
  }
}

class _ProposalCard extends StatelessWidget {
  final ReviewItem item;
  const _ProposalCard({required this.item});

  @override
  Widget build(BuildContext context) {
    final s = item.state;
    final shown = s == RState.corrected ? (item.correctedValue ?? '') : item.value;
    final low = item.confidence < 0.70 && !item.abstained;
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text('${item.participantId} · ${item.label}', style: K.small),
      const SizedBox(height: 4),
      Text('$shown ${item.unit}'.trim(), style: K.heading.copyWith(fontSize: 16)),
      const SizedBox(height: 10),
      Wrap(spacing: 8, runSpacing: 6, crossAxisAlignment: WrapCrossAlignment.center, children: [
        stateChip(lookOf(item, s)),
        Text('conf ${item.confidence.toStringAsFixed(2)}', style: K.small),
        if (low) const Pill('Low confidence', tone: Tone.bad, icon: Icons.warning_amber_rounded),
      ]),
    ]);
  }
}

class TargetPane extends StatelessWidget {
  final ReviewItem item;
  final String currentUsername;
  final bool canAct;
  final String? writeBlockedReason;
  final bool correcting;
  final TextEditingController editController;
  final String? editError;
  final VoidCallback onAccept;
  final VoidCallback onStartCorrect;
  final VoidCallback onSaveCorrect;
  final VoidCallback onCancelCorrect;
  final VoidCallback onDefer;
  final VoidCallback onReject;

  const TargetPane({
    super.key,
    required this.item,
    required this.currentUsername,
    required this.canAct,
    required this.writeBlockedReason,
    required this.correcting,
    required this.editController,
    required this.editError,
    required this.onAccept,
    required this.onStartCorrect,
    required this.onSaveCorrect,
    required this.onCancelCorrect,
    required this.onDefer,
    required this.onReject,
  });

  Widget _kv(String k, String v) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 5),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          SizedBox(width: 92, child: Text(k, style: K.small)),
          Expanded(child: Text(v, style: K.body.copyWith(fontSize: 13))),
        ]),
      );

  Widget _act(String label, String key, VoidCallback? onTap, {bool primary = false, bool danger = false}) {
    final kb = Kbd(key, color: primary ? Colors.white70 : null);
    final row = Row(children: [Text(label), const Spacer(), kb]);
    return SizedBox(
      width: double.infinity,
      child: primary
          ? FilledButton(onPressed: onTap, child: row)
          : danger
              ? TextButton(style: TextButton.styleFrom(foregroundColor: K.badInk), onPressed: onTap, child: row)
              : OutlinedButton(onPressed: onTap, child: row),
    );
  }

  @override
  Widget build(BuildContext context) {
    final s = item.state;
    final l = lookOf(item, s);
    final pending = s == RState.unverified;
    final written = s == RState.accepted ? item.value : s == RState.corrected ? item.correctedValue : null;
    final code = item.code;
    final low = item.confidence < 0.70 && !item.abstained;
    return ReviewPane(
      title: 'Target eCRF · ${item.label}',
      body: AnimatedSwitcher(
        duration: const Duration(milliseconds: 180),
        child: Column(
          key: ValueKey('${item.id}-$s-$correcting'),
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            StateBox(
              look: l,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                stateChip(l),
                const SizedBox(height: 10),
                Text(
                  written != null
                      ? '$written ${item.unit}'.trim()
                      : s == RState.rejected
                          ? 'Not entered. Rejected: ${item.reason}'
                          : pending
                              ? (item.abstained ? 'Not stated in source' : 'Not entered (AI proposes: ${item.value} ${item.unit})'.replaceAll(' )', ')'))
                              : 'Pending review',
                  style: K.heading.copyWith(fontSize: 16, color: l.fg),
                ),
                if (written != null) Padding(padding: const EdgeInsets.only(top: 4), child: Text('Verified by ${item.last?['username'] ?? currentUsername}', style: K.small.copyWith(color: l.fg))),
              ]),
            ),
            const SizedBox(height: K.s16),
            Row(children: [
              const SizedBox(width: 92, child: Text('Confidence', style: K.small)),
              Expanded(child: Bar(item.confidence, color: low ? K.badLine : K.accent, height: 5)),
              const SizedBox(width: 10),
              Text(item.confidence.toStringAsFixed(2), style: K.mono),
            ]),
            if (low) Padding(padding: const EdgeInsets.only(top: 6, left: 92), child: Text('Low confidence: check the source closely.', style: K.small.copyWith(color: K.badInk))),
            const SizedBox(height: 6),
            if (code != null)
              _kv('Code', '${code['system']} ${code['code']} (${code['display']})'
                  '${code['codeVerified'] == true ? '' : ' · placeholder, unverified'}'),
            _kv('Model', item.model),
            _kv('Prompt', item.prompt),
            _kv('Provider', item.provider),
            const SizedBox(height: K.s16),
            if (correcting)
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                TextField(
                  controller: editController,
                  autofocus: true,
                  decoration: InputDecoration(labelText: 'Corrected value', suffixText: item.unit, errorText: editError),
                  onSubmitted: (_) => onSaveCorrect(),
                ),
                const SizedBox(height: 12),
                Wrap(spacing: 8, runSpacing: 8, children: [
                  FilledButton(onPressed: onSaveCorrect, child: const Text('Save correction')),
                  TextButton(onPressed: onCancelCorrect, child: const Text('Cancel')),
                ]),
              ])
            else
              Column(children: [
                _act('Accept', 'A', pending && item.canAccept && canAct ? onAccept : null, primary: true),
                const SizedBox(height: 8),
                _act('Correct', 'C', pending && canAct ? onStartCorrect : null),
                const SizedBox(height: 8),
                Row(children: [
                  Expanded(child: _act('Defer', 'D', pending && canAct ? onDefer : null)),
                  const SizedBox(width: 8),
                  Expanded(child: _act('Reject', 'X', pending && canAct ? onReject : null, danger: true)),
                ]),
              ]),
            if (pending && !canAct)
              Padding(padding: const EdgeInsets.only(top: 10), child: Text(writeBlockedReason ?? '', style: K.small)),
            if (pending && canAct && !item.canAccept)
              const Padding(padding: EdgeInsets.only(top: 10), child: Text('Accept is disabled: no evidence in source. Correct, reject or defer.', style: K.small)),
            const SizedBox(height: K.s16),
            const Divider(),
            const SizedBox(height: 4),
            TextButton.icon(
              onPressed: () => Navigator.of(context).pushReplacementNamed('/audit', arguments: item.participantId),
              icon: const Icon(Icons.history, size: 18),
              label: const Text('View audit trail'),
            ),
          ],
        ),
      ),
    );
  }
}
