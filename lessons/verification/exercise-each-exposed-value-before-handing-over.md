# exercise-each-exposed-value-before-handing-over

**Rule:** Before the owner tries a change, trace each exposed value that could take a different path (input device, platform, mode, flag, start state, direction) to it, find gates only one value passes, and check every other value once through the same input path.

**Why:** A passing test on one value does not reveal a disconnected path for another, and the owner then finds it on their first try.

**Check:** One focused check per exposed value that could behave differently, through the same input path a user takes; each instance of a repeated element (every route, entry point or staircase) is exercised end to end.

**Limits:** Not a sweep of every combination before the owner tries it.

**Triggers:** about to hand a control or input change to the owner; tests exist only for keyboard, one platform or one entry point; the change touches gating, clamps or early returns; verifying a mirrored behaviour such as left and right; the feature has several instances and you tested one

**Related:** [decide-scope-from-purpose-not-effort](../scope/decide-scope-from-purpose-not-effort.md), [verify-through-the-real-requested-path](../verification/verify-through-the-real-requested-path.md), [run-the-ordinary-action-yourself-before-handing-over](../delivery/run-the-ordinary-action-yourself-before-handing-over.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight game, every real-window scenario ran one start site on keyboard and nobody ran a gamepad session; the owner could not enter the spin on a gamepad.
- In a 3D walkthrough only the horizontal stair treads were tagged walkable, so the vertical risers stopped the player dead; the fix was a test that climbs every staircase end to end.
