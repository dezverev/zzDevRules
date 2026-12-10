# no-storage-or-build-management-machinery

**Rule:** Handle disk and build-cache bloat with the build tool's normal commands, a short inspection and targeted cleanup; do not build wrappers, watchdogs, auto-cleaners, custom linkers, cache layers or policy systems unless the owner asks.

**Why:** Machinery added in response to bloat turns a habits problem into another project to maintain.

**Check:** The response to bloat is an inspection and a listed, targeted cleanup; no new wrapper, monitor or policy code appears in the diff.

**Limits:** A diagnostic view used once to discriminate a cause is fine; it is not a production solution.

**Triggers:** tempted to write a build wrapper or disk monitor; designing automatic retention or cleanup; the build is slow and a custom linker or dependency view looks like a fix; a management issue is becoming its own project

**Related:** [justify-new-workflow-machinery](../delegation/justify-new-workflow-machinery.md), [no-measurement-or-qualification-platform-instead-of-the-fix](../diagnosis/no-measurement-or-qualification-platform-instead-of-the-fix.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- After compiler caches bloated, the response added wrappers, monitors, locks and budget machinery; the owner's rule calls that the wrong response.
