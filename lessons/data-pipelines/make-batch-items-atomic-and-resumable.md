# make-batch-items-atomic-and-resumable

**Rule:** Put every step of a batch item (import, naming, serialisation, manifest entry) in one rollback block, write its completion marker last, delete only data the item positively owns, and after an interruption inspect state and resume the unfinished items instead of resending the batch.

**Why:** A half-failed item leaves orphans or a stale completion marker that blocks retry or collides on resume, a name prefix can match unrelated data, and resending discards work already done.

**Check:** Failures injected at each step leave no orphans or stale markers; an interrupted run resumes only the remaining items.

**Limits:** A failed finish is not automatically safe to retry; after an unexplained crash, inspect first and take one visible, guarded step.

**Triggers:** writing a batch import, generation or conversion loop; a batch failed midway; designing resumable processing; cleaning up after a failed item; a long batch timed out or was cancelled; tempted to resend the whole batch

**Related:** [inspect-state-before-retrying-a-mutating-call](../diagnosis/inspect-state-before-retrying-a-mutating-call.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Interrupted render calls were recovered by converting the pending entries that already had valid raw outputs, and a child-process crash was handled by inspecting status and resuming only the remaining libraries.
