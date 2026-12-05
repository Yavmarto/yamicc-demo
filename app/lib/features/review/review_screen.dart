import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../data/session.dart';
import '../../theme/tokens.dart';
import '../../ui/widgets.dart';
import 'review_panes.dart';
import 'review_store.dart';
import 'review_toolbar.dart';
import 'review_widgets.dart';

class ReviewScreen extends StatefulWidget {
  final String? participantId;
  const ReviewScreen({super.key, this.participantId});
  @override
  State<ReviewScreen> createState() => _ReviewScreenState();
}

class _ReviewScreenState extends State<ReviewScreen> {
  late ReviewStore store;
  late Session session;
  Map? run; // live extraction run being polled
  bool _polling = false;
  String? pid;
  int sel = 0;
  bool correcting = false;
  final edit = TextEditingController();
  String? editError;
  bool _init = false;

  @override
  void initState() {
    super.initState();
    pid = widget.participantId;
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_init) return;
    _init = true;
    session = SessionScope.read(context);
    store = ReviewStore(session)..load();
  }

  List<ReviewItem> get visible => [for (final i in store.items) if (pid == null || i.participantId == pid) i];
  ReviewItem? get cur => visible.isEmpty ? null : visible[sel.clamp(0, visible.length - 1)];

  bool get _typing => FocusManager.instance.primaryFocus?.context?.widget is EditableText;

  void _move(int d) {
    if (_typing || visible.isEmpty) return;
    setState(() { sel = (sel + d).clamp(0, visible.length - 1); correcting = false; });
  }

  void _next() => _move(1);

  bool get _canAct => session.canWrite;

  Future<bool> _write(ReviewItem i, String action, {String? value, String? why}) async {
    final err = await store.act(i, action, value: value, why: why);
    if (err != null && mounted) {
      ScaffoldMessenger.of(context)
        ..clearSnackBars()
        ..showSnackBar(SnackBar(content: Text('Could not save: $err')));
    }
    return err == null;
  }

  Future<void> _accept() async {
    final i = cur;
    if (_typing || !_canAct || i == null || !i.canAccept || i.state != RState.unverified) return;
    if (await _write(i, 'accept') && mounted) _done('${i.label} accepted — verified by ${session.username}');
  }

  Future<void> _defer() async {
    final i = cur;
    if (_typing || !_canAct || i == null || i.state != RState.unverified) return;
    if (await _write(i, 'defer') && mounted) _done('${i.label} deferred');
  }

  void _startCorrect() {
    final i = cur;
    if (_typing || !_canAct || i == null || i.state != RState.unverified) return;
    setState(() { correcting = true; editError = null; edit.text = i.abstained ? '' : i.value; });
  }

  Future<void> _saveCorrect() async {
    final i = cur!;
    final err = store.validate(i, edit.text);
    if (err != null) { setState(() => editError = err); return; }
    if (await _write(i, 'correct', value: edit.text.trim()) && mounted) _done('${i.label} corrected — verified by ${session.username}');
  }

  Future<void> _reject() async {
    final i = cur;
    if (_typing || !_canAct || i == null || i.state != RState.unverified) return;
    final why = await showDialog<String>(context: context, builder: (_) => const RejectDialog());
    if (why == null || !mounted) return;
    if (await _write(i, 'reject', why: why) && mounted) _done('${i.label} rejected');
  }

  void _done(String msg) {
    correcting = false;
    // jump to the next pending field
    final v = visible;
    for (var k = 1; k <= v.length; k++) {
      final n = (sel + k) % v.length;
      if (v[n].state == RState.unverified) { sel = n; break; }
    }
    setState(() {});
    ScaffoldMessenger.of(context)
      ..clearSnackBars()
      ..showSnackBar(SnackBar(content: Text(msg), duration: const Duration(seconds: 3)));
  }

  Future<void> _startRun() async {
    setState(() => run = {'status': 'queued', 'done': 0, 'total': 0});
    try {
      run = await session.api.post('/participants/$pid/extract?provider=auto') as Map;
    } catch (e) {
      setState(() => run = {'status': 'failed', 'error': '$e', 'done': 0, 'total': 0});
      return;
    }
    setState(() {});
    _poll();
  }

  Future<void> _poll() async {
    if (_polling) return;
    _polling = true;
    final started = DateTime.now();
    while (mounted && run != null && run!['status'] != 'completed' && run!['status'] != 'failed') {
      await Future.delayed(const Duration(milliseconds: 700));
      try {
        final r = await session.api.get('/runs/${run!['id']}') as Map;
        if (mounted) setState(() => run = r);
      } catch (_) {}
      if (DateTime.now().difference(started).inSeconds > 90 && mounted) {
        setState(() => run = {...?run, 'status': 'failed', 'error': 'Timed out. Is the AI service running?'});
      }
    }
    _polling = false;
    if (mounted && run?['status'] == 'completed') {
      await store.load();
      if (mounted) setState(() {});
    }
  }

  @override
  Widget build(BuildContext context) => ListenableBuilder(
        listenable: store,
        builder: (context, _) {
          if (store.error != null) {
            return ErrorState(
              message: '${store.error}',
              onRetry: () { store.load(); setState(() {}); },
            );
          }
          if (!store.loaded) return const PageSkeleton();
          final v = visible;
          final i = cur;
          return CallbackShortcuts(
            bindings: {
              const SingleActivator(LogicalKeyboardKey.keyA): _accept,
              const SingleActivator(LogicalKeyboardKey.keyX): _reject,
              const SingleActivator(LogicalKeyboardKey.keyD): _defer,
              const SingleActivator(LogicalKeyboardKey.keyC): _startCorrect,
              const SingleActivator(LogicalKeyboardKey.keyJ): _next,
              const SingleActivator(LogicalKeyboardKey.arrowDown): _next,
              const SingleActivator(LogicalKeyboardKey.keyK): () => _move(-1),
              const SingleActivator(LogicalKeyboardKey.arrowUp): () => _move(-1),
              const SingleActivator(LogicalKeyboardKey.escape): () { if (correcting) setState(() => correcting = false); },
            },
            child: Focus(
              autofocus: true,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(K.s32, 28, K.s32, K.s24),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  ReviewToolbar(
                    participantIds: store.participantIds,
                    selectedParticipant: pid,
                    total: v.length,
                    pending: store.pending(pid),
                    writeBlockedReason: session.writeBlockedReason,
                    run: run,
                    onParticipantChanged: (nextPid) => setState(() { pid = nextPid; sel = 0; correcting = false; }),
                    onStartRun: _startRun,
                    onDismissRun: () => setState(() => run = null),
                  ),
                  const SizedBox(height: K.s16),
                  Expanded(
                    child: i == null
                        ? const Panel(child: SizedBox(height: 240, child: EmptyState(icon: Icons.fact_check_outlined, title: 'Queue is empty', hint: 'No AI extractions for this selection. Pick another participant.')))
                        : Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                            Expanded(flex: 448, child: SourcePane(item: i)),
                            const SizedBox(width: K.s16),
                            Expanded(
                              flex: 320,
                              child: ProposalListPane(
                                items: v,
                                selectedIndex: sel,
                                onSelect: (k) => setState(() { sel = k; correcting = false; }),
                              ),
                            ),
                            const SizedBox(width: K.s16),
                            Expanded(
                              flex: 360,
                              child: TargetPane(
                                item: i,
                                currentUsername: session.username,
                                canAct: _canAct,
                                writeBlockedReason: session.writeBlockedReason,
                                correcting: correcting,
                                editController: edit,
                                editError: editError,
                                onAccept: _accept,
                                onStartCorrect: _startCorrect,
                                onSaveCorrect: _saveCorrect,
                                onCancelCorrect: () => setState(() => correcting = false),
                                onDefer: _defer,
                                onReject: _reject,
                              ),
                            ),
                          ]),
                  ),
                ]),
              ),
            ),
          );
        },
      );
}
