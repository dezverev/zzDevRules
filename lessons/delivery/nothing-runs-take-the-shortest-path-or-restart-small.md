# nothing-runs-take-the-shortest-path-or-restart-small

**Rule:** When nothing runs, stop adding layers and take the shortest path to a running build; if that is not one small integration away, archive the branch under an honest name and restart small from the smallest reusable commit.

**Why:** Finishing the current layer or protecting sunk cost stacks more architecture on a direction that cannot deliver while the owner waits.

**Check:** A salvage note lists the product call sites found, the reusable pieces carried forward and the restart commit.

**Limits:** Keep what was built as history and truthful evidence; do not pretend it was the plan working, do not rewrite past results, and do not offer a partial build to make the wait feel shorter.

**Triggers:** many pieces are committed and nothing can be opened; a branch or checkpoint has nothing that runs; integration needs another major abstraction; tempted to finish the current layer before integrating; reluctant to abandon a branch full of tested code

**Related:** [stop-patching-a-dead-end-and-restart](../iteration/stop-patching-a-dead-end-and-restart.md), [restart-a-failed-attempt-from-fresh-main](../preserving-work/restart-a-failed-attempt-from-fresh-main.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A terrain-controller branch full of tested kernels was never called by the game; the correct response was to archive it, keep the directly reusable primitives, and restart with one incomplete general slope-and-wall path wired into the real game.
- Trying to rescue a bad map broke known-good jumping; the failed branch was archived under an honest name.
