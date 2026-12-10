# recheck-unchanged-workloads-after-adding-a-feature

**Rule:** After adding a feature to shared code, re-measure workloads that do not use it against prior baselines on matched settings, and split or bound its cost before review if they regress.

**Why:** Shared code leaks cost: inlining a new case into a shared kernel or bundle can slow paths that never use it, or push them over a threshold such as a display refresh deadline.

**Check:** A matched comparison of unchanged workloads against prior baselines is in the handoff.

**When:** Features added to shared code paths (shared kernels, bundles, middleware, hot loops).

**Triggers:** added a feature to a shared module or kernel; adding a case to a general-purpose function or shared bundle; about to ask for review of a feature; latency rose in paths that do not use the new feature

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** advice
