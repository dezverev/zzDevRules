# read-setting-docs-before-calling-a-library-defect

**Rule:** Before calling a library or framework feature defective, or adding a clamp, cap or app-side override around it, read the documentation of every setting you pass and the feature's source; a documented trade-off is not a bug.

**Why:** A misused setting was reported to the owner as a library bug and patched with an app-only override, and 'fixing' a documented trade-off shipped a regression that had to be reverted.

**Check:** The finding states whether the setting was misused (doc line cited) or the feature is deficient (an upstream proposal with the evidence).

**Triggers:** a library feature's output looks wrong; about to add a clamp, cap or override to hide what a library feature did; about to report a library or framework bug; about to 'fix' behaviour that a design note documents as intentional

**Related:** [capability-claims-from-pinned-source](../grounding/capability-claims-from-pinned-source.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A game set its engine's bloom radius to 1.0 against the setting's documented meaning, got ghost copies of bright sources, added a second radius for that one app and told the owner the engine's bloom was broken.
- An agent 'fixed' lag-compensation behaviour that a design note documented as intentional; it shipped, rocket jumps felt delayed, and it was reverted.
