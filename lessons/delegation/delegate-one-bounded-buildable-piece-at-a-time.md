# delegate-one-bounded-buildable-piece-at-a-time

**Rule:** Delegate exactly one already-designed, independently reviewable and buildable outcome to one implementation child at a time, with acceptance criteria and focused checks; never a whole feature, several stages or 'finish the rest'.

**Why:** Feature-sized or concurrent delegation produces unbounded implementation, silent uncertainty, colliding writers and a child owning integration.

**Check:** Each child has one outcome, acceptance criteria, focused validation and a ledger, and each handoff builds on its own; a piece that cannot be reviewed independently is split first, and a 'needs decomposition' return is answered by splitting, not by redispatching unchanged.

**Limits:** Parallel agents are fine for disjoint research and code reading; only implementation is serial. A blocked child is diagnosed by the parent and followed by a fresh bounded handoff, not advanced or handed to a read agent.

**Triggers:** splitting a feature or port across implementation subagents; tempted to tell a child to 'finish the rest'; about to start a second implementation child while one is working; a child returns needs-decomposition; delegating a large adaptation of donor code; one piece deletes an API the next piece's tests use; a child stopped on failing tests

**Related:** [stop-when-a-key-decision-appears-mid-implementation](../decisions/stop-when-a-key-decision-appears-mid-implementation.md), [one-bounded-foundation-then-wire-into-the-real-path](../delivery/one-bounded-foundation-then-wire-into-the-real-path.md)

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A child returned needs-decomposition instead of starting a 7,078-line donor-code adaptation it could not validate; splitting it into four pieces made each one reviewable.
- Upfront review of a split caught that deleting an old API in one piece would have made the next piece's loader and geometry tests unrunnable.
- In one project, ten implementation children each landed with a ledger, focused tests and a report naming what they had not done.
