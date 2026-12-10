# ratchet-from-the-best-anchor-and-revert-regressions

**Rule:** In a multi-round loop, keep a score ledger and one best version, compare every view or case side by side with it before the next round, and revert any change that made one worse; a round may batch root-cause fixes across everything they affect.

**Why:** A loop that never compared against its best round layered fixes on regressions for 80 rounds, while reverting to the best round and fixing from there kept improving.

**Check:** A ledger row per round lists touched files and scores; side-by-side comparisons against the best round were made before each round; locked parts hash unchanged; regressions were answered with a revert.

**Limits:** Do not blanket-revert a round that is below the best but inside the noise: redesign only the change the reviewer clearly punished and keep objective fixes. Before locking a borderline pass, fix what shared views expose. Batching fixes across subsystems is fine; one-tweak micro-rounds cause side effects and more rounds.

**Triggers:** running a multi-round visual, tuning or review-driven loop; a new round scores lower than the best one; the previous round scored well and several fixes are queued; the score rose but something looks worse; about to add a hack to compensate for an earlier regression; planning the next fix round when several defects share a cause

**Related:** [approved-parts-are-read-only](../preserving-work/approved-parts-are-read-only.md), [compare-with-the-approved-version-and-references-first](../delivery/compare-with-the-approved-version-and-references-first.md)

**Theme:** [Iteration after rejection](../../index/iteration.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a character loop, face, eye, hair, clothing and shader edits were bundled into the same rounds; the loop never opened the current result beside the best round and never reverted when scores fell from 7.1 to 5.0–6.5.
- After a 7.67 best round, broad simultaneous edits caused regressions until the agent reverted to it and made isolated fixes, which reached 8.10.
- In a park scene, small single-shot tweaks introduced side effects and pushed two areas to 13–16 critic rounds; batching root-cause fixes brought the next area back to 10.
