# keep-the-first-correction-small-with-one-owner

**Rule:** Make the first correction a small change to the responsible mechanism, with one owner per piece of state and no permanent parallel path; if it needs hundreds of runtime lines before it can be switched on and observed, redesign it.

**Why:** A second clock, buffer and lifecycle added beside the old path built state and coupling before the hypothesis was proven, and the branch had to be reset.

**Check:** The correction is activated and observed early; the losing A/B path is removed after the result.

**Limits:** A/B or a narrowly scoped switch is fine for a temporary causal experiment, if the losing path is removed afterwards.

**Triggers:** designing a fix for a timing or lifecycle bug; the fix adds a second clock, buffer, cache or lifecycle beside the old one; a correction grows to hundreds of lines before it can be switched on; keeping a legacy path as a shadow for comparison; a temporary experiment switch is still in the code

**Related:** [a-rebuild-replaces-the-old-system-once-exercised](../reuse-and-dependencies/a-rebuild-replaces-the-old-system-once-exercised.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a networked game, a correction added a second remote clock and buffer, separate membership and fade state, a cadence estimator and a visual-frame lifecycle while the renderer kept the original path; the branch was reset.
- In a multiplayer shooter, a parallel remote-clock architecture added beside the existing one failed and had to be removed; an audit then found the retained architecture coherent and the fault in one scheduler policy.
