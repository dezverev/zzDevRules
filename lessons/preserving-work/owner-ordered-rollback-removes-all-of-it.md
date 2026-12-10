# owner-ordered-rollback-removes-all-of-it

**Rule:** When the owner rejects a change and orders a rollback or full revert, take all of it out of the active path (code, registrations, hooks, stale built outputs), keep no salvaged pieces, verify the restored baseline, and start no silent replacement.

**Why:** Keeping favoured parts of a rejected change, or a stale patched build, overrides the owner's decision.

**Check:** The revert is done on a branch with history preserved; affected outputs are rebuilt so an old build cannot pass for the rollback; the handoff lists what was removed, what remains, what was really tested, what failed and what must not be reapplied.

**Limits:** Unrelated work is preserved, and tests passing on top of the rejected work are no reason to keep it. After a rollback order at most a labelled out-of-tree record named in the handoff may be kept, never runnable or readable as live authorization; an explicit scrap, remove or delete order means deletion with no archive unless the owner agrees.

**When:** The owner has rejected the change and ordered it rolled back or reverted.

**Triggers:** the owner says revert it or roll it back; the owner rejected the architecture you built; tempted to keep the useful parts of a rejected change; a release must be withdrawn; tempted to keep an approach because many milestones and tests sit on it; planning a reimplementation after a revert

**Related:** [scrap-a-rejected-design-and-restart-with-a-new-idea](../iteration/scrap-a-rejected-design-and-restart-with-a-new-idea.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- The owner rejected a release's baked-lighting implementation and ordered full reversal of its PR and of a follow-up PR that had salvaged parts of it, plus withdrawal of the release.
- Eleven milestones of a renderer were built to WebGL2 limits nobody asked for, with tests that failed when a buffer exceeded a 2016 GPU's limits; the owner rejected it and the renderer was redone. Sunk cost is not a design argument.
