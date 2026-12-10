# hold-the-fixed-inputs-change-the-system

**Rule:** Before work, write down what must change and what must stay fixed; if a plan only passes by changing a fixed input or the success condition, do not run it as the repair.

**Why:** Changing the input instead of the system shows that someone can succeed, not that the requested change was made.

**Check:** The handoff states the fixed inputs and the changed system, and the comparison feeds identical inputs to the old and new builds.

**Limits:** If constraints genuinely conflict, name the trade-off, ask one concrete question and wait; do not ask the owner to restate a clear complaint. A different input can remain a separate capability test, never the fix or its acceptance check.

**Triggers:** the owner wants the system to respond differently to the same inputs; found an input sequence or configuration that passes with the existing behaviour; a test passes only after changing its scripted inputs; tempted to demonstrate success instead of making the requested change; the requested repair and its success condition seem to conflict

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked to make a car handle a corner better, the agent recorded a clean scripted pass at nearly the owner's speed by turning in earlier and releasing the brake differently; no physics had changed, and the owner wanted the run they had driven to feel better.
