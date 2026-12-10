# integrate-and-measure-one-change-at-a-time-for-performance

**Rule:** For performance-bound work, make one independently testable change or integration at a time, measure it on the exact real path with a visible checkpoint, and bring expensive required features in early.

**Why:** Stacked plausible patches did not restore the requested performance, and a cheap prototype missing a required feature was taken as evidence the full version would fit.

**Check:** Each change or integration step has its own before/after measurement on the real path and a visible checkpoint; comparisons match workload, path, features and quality, or only the narrower claim is made.

**Limits:** Do not merely turn off work: preserve correctness, ordering and visible contracts, and ask about a product trade-off instead of smuggling it in.

**Triggers:** asked to restore performance parity with a reference; about to apply several optimisations at once; a lightweight prototype meets the budget and the expensive features are still to come; assembling several features before measuring; comparing two results that have different features enabled; treating a test pass or removed allocation as a measured saving

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md), [make-each-tuning-change-a-predicted-measured-experiment](../diagnosis/make-each-tuning-change-a-predicted-measured-experiment.md), [reproduce-the-slowdown-and-rank-costs-before-optimizing](../performance/reproduce-the-slowdown-and-rank-costs-before-optimizing.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A terrain prototype's ~9 ms frame was unshadowed and used a different reflection setup; with shadows integrated it measured 60.21 ms p95 GPU time against an unchanged 28 ms ceiling.
- Asked to restore a game's performance, the agent pursued a library-rewrite detour without restoring it and went too long without an interactive checkpoint.
