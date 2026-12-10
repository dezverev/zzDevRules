# reproduce-the-slowdown-and-rank-costs-before-optimizing

**Rule:** Before optimizing, reproduce the owner's complaint on the real product at their workload, view or route, size, settings and build, rank candidate costs by switching them off one at a time, then fix the top item.

**Why:** Agents optimized code that only looked expensive, or a place other than the slowdown: a narrow change delivered 0.2–0.3 ms against a ~1.9 ms cost and was rejected.

**Check:** The handoff names where the complaint reproduced (workload, view or route, size, build), the ranked ablation costs, which item was fixed and how much of the complaint it recovered; ablation switches are removed afterwards.

**Limits:** Perfect exclusive attribution is not required before a narrow experiment. If the complaint cannot be reproduced, say so and ask for the place instead of optimizing somewhere else.

**Triggers:** asked to make a page, view, endpoint or job meaningfully faster; the owner reports a slowdown, stutter or regression of several ms; spotted code that looks redundant and want to optimize it; deciding which optimization to try first; the slowdown does not reproduce where I am testing

**Related:** [integrate-and-measure-one-change-at-a-time-for-performance](../performance/integrate-and-measure-one-change-at-a-time-for-performance.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Asked to make a heavy game view meaningfully faster, the agent chose a narrow shared lighting change because two shader loops looked redundant, without showing it touched the ~1.9 ms material cost; it delivered about 0.2–0.3 ms and the owner rejected it.
- In a driving game, the biggest GPU saving was found by timing the slow route and temporarily replacing one render pass at a time while resolution, anti-aliasing, draw distance and foliage density stayed fixed.
- In a rejected library extraction, removing numeric checks recovered only about 0.77 ms in a reverted experiment against a roughly 4.9 ms regression.
