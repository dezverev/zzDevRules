# sort-design-accidents-and-quirks-when-porting

**Rule:** When porting, carry the design (formulas, tables, policy), fix accidents under an explicit new contract, keep and label quirks that may be intended until the owner decides, and declare every omitted behaviour in the status report; never silently 'improve' a rule.

**Why:** Silently normalizing an odd behaviour (faster diagonal movement in a game) changes the product, carrying an accident (unclamped damage falloff) reproduces a bug, and 'not identical to the original' can absorb unlimited work unless the owner sets how close is close enough.

**Check:** For each differing behaviour, whether it is an unexported override, a deliberately unported defect or an undecided quirk was established before fixing; the handoff records each quirk, the recommendation and the owner's choice; the status report lists known differences from the reference.

**Limits:** Fixing an accident and changing a rule are different acts. The agent neither picks how close is close enough nor discovers it by iterating. Exceptions logged by the old build are evidence of a bug, not a specification.

**Triggers:** finding odd behaviour in the source system; porting behaviour that looks buggy or logs exceptions; tempted to fix a quirk or improve a rule while porting; changing rules or balance 'while we are in there'; deciding a simplified version is close enough; leaving out a behaviour or effect the original had

**Related:** [get-approval-before-cutting-or-substituting-the-result](../scope/get-approval-before-cutting-or-substituting-the-result.md), [keep-existing-behaviour-unless-the-owner-removes-it](../scope/keep-existing-behaviour-unless-the-owner-removes-it.md), [product-identity-is-the-owners-choice](../decisions/product-identity-is-the-owners-choice.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** advice

## What happened

- Converting sprite characters to 3D, an agent measured their two-pixel eyes and enlarged the eyes to match; the owner explained they were big only because of sprite limits.
