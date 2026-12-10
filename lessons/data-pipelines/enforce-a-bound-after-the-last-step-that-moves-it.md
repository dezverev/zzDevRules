# enforce-a-bound-after-the-last-step-that-moves-it

**Rule:** Enforce a bound after the last step that can move the value (normalising, rescaling, rounding): to keep a minimum component on a direction vector, normalise first and then rescale the other components, because clamping before normalising shrinks it below the floor again.

**Why:** A renormalising step undoes a clamp applied before it.

**Check:** The bound is asserted on the final output, not on an intermediate value.

**Triggers:** clamping a component of a vector or one share of a total; a clamp floor or ceiling is not holding; normalising, rescaling or rounding after applying a limit; enforcing a minimum angle, share or margin

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Clamping a jet direction's z component to a 0.72 floor and then normalising left it at 0.657.
