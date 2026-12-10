# fix-the-cause-not-mask-the-symptom

**Rule:** Fix the violated invariant at the layer that owns it; never hide a failure with tolerances, retries, clamps, nudges, raised caps, wider queues, per-input or per-environment exceptions, or by disabling the feature that reported it.

**Why:** A masked symptom hides the defect from every other consumer: switching an effect off for good to silence a validation error hid an ordering bug that also broke what people would see.

**Check:** Name the corrected invariant and the layer that owns it; state that no tolerance, cap, exception or disabled feature was added.

**Limits:** A named, accepted trade-off is not a defect just because it is imperfect; changing it needs its own owner decision.

**Triggers:** widening a tolerance or bound would make the failure go away; adding a retry, clamp or special case for one input, map, customer or environment; a queue or cap overflows under load; a validation error fires and turning the feature off would stop it; a correction only works with a nudge to state or timing

**Related:** [treat-a-timeout-as-a-bug-not-a-wait](../tooling/treat-a-timeout-as-a-bug-not-a-wait.md), [keep-the-first-correction-small-with-one-owner](../diagnosis/keep-the-first-correction-small-with-one-owner.md), [named-trade-off-is-not-a-bug](../scope/named-trade-off-is-not-a-bug.md), [never-weaken-a-check-to-make-it-pass](../verification/never-weaken-a-check-to-make-it-pass.md), [verify-motion-in-motion](../verification/verify-motion-in-motion.md), [observers-only-read-accepted-state](../observability/observers-only-read-accepted-state.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A commit permanently disabled an ambient-occlusion effect because its validation rejected moving cameras; the real cause was computing the view and projection before the player update.
- In a game, to hide a terrain bump in one static review view, an agent raised the visible paving 7 cm above the walkable surface, so in live play the stone sliced across the character's boots.
- In a city scene, a multi-tier fountain stayed below the review pass line because the shared water materials produced bloom bars and checkerboard patterns; tuning the fountain's geometry around them could not fix it, and the fix belonged in the shared shader as a dedicated water mode.
