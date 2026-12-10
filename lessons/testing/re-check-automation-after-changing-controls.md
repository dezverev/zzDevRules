# re-check-automation-after-changing-controls

**Rule:** When UI controls move or lists of variants change, regenerate or re-check every automation script that addresses them by position, index or press count, and make sure some script actually exercises every control.

**Why:** Suites that never touch a control pass whatever it does, and scripts that step through a list by counts silently land on different items once the list changes.

**Check:** A probe that hovers or clicks every moved control passes; scripted step and cycle counts were re-checked after the list changed.

**Triggers:** moved interactive controls or their hit areas; added an item to a list that scripts cycle through; all automation passes after a big change to controls; scripts step through a list by key-press counts or indices; a new control was added and no test touches it

**Related:** [assert-events-and-state-not-incidental-values](../testing/assert-events-and-state-not-incidental-values.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a flight sim, the smoke, sensor, weapon and flight suites all passed whatever the throttle looked like because no script clicked a throttle control; a new pick probe found overlapping hit boxes and a ~6 mm aiming error.
- Adding variants to a cycling list broke two scripted steps: one key no longer wrapped to the intended item, and one press landed on a different variant.
