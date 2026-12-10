# restart-a-failed-attempt-from-fresh-main

**Rule:** Restart a failed attempt from freshly fetched main on a new feature branch, archiving the failed branch and its uncommitted work rather than merging it wholesale or resetting over newer legitimate work.

**Why:** A failed investigation has to come off the path forward without erasing work that landed meanwhile and without carrying its probes and observers into the next attempt.

**Check:** The report records the fetched main revision, the archived branch name, and, separately, what is actually deployed.

**Limits:** A clean source checkout does not roll back a deployment or rebuild ignored binaries; never wipe evidence, overwrite unrelated work or remove possibly live markers by guesswork. If the owner ordered the work scrapped or removed, delete it instead of archiving unless they agree; after a rollback order keep at most a labelled out-of-tree record the handoff names, nothing runnable.

**Triggers:** the owner asks to retire an investigation and start over; a branch accumulated failed probes and tooling; tempted to reset to an old accepted commit; starting a second attempt at a bug

**Related:** [scrap-a-rejected-design-and-restart-with-a-new-idea](../iteration/scrap-a-rejected-design-and-restart-with-a-new-idea.md), [nothing-runs-take-the-shortest-path-or-restart-small](../delivery/nothing-runs-take-the-shortest-path-or-restart-small.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- The owner asked to retire an accumulated investigation stack and restart; the failed branch and uncommitted work were archived and the new attempt started from freshly fetched main on a feature branch.
