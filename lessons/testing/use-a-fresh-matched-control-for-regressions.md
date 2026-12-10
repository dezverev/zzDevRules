# use-a-fresh-matched-control-for-regressions

**Rule:** Judge a regression against a control made now from the same build, data, starting state and explicit inputs; a saved report from an older build, or a run that passed earlier, is not a control.

**Why:** Old baselines and earlier runs differ in ways that look like regressions or hide them.

**Check:** Describe the control's build, data, starting state and exact inputs; regenerate the baseline from a clean rebuild; prove that locked files did not change with before and after hashes.

**Triggers:** deciding whether a change introduced a regression; comparing check or audit output before and after a change; reusing a saved baseline file or report; comparing against a test or route that used to pass; bisecting a failure; proving a locked file or asset did not change

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md), [make-each-tuning-change-a-predicted-measured-experiment](../diagnosis/make-each-tuning-change-a-predicted-measured-experiment.md), [freeze-everything-but-the-change-in-comparisons](../verification/freeze-everything-but-the-change-in-comparisons.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A saved check report predated the last build and reported long-standing occlusions as new.
- A collision test route had passed before, but those runs held the forward key for 11 or 12 ticks instead of 8 and approached from a different position, so they were not a matched control.
