# no-optimization-campaign-before-it-runs

**Rule:** Do not build baselines, cost tables or optimisation passes before the thing runs and the owner has tried it, unless a decision depends on the number; build performance in through bounded design instead.

**Why:** A long measurement or optimisation campaign before the first working version postpones the owner's first look and measures something not yet accepted.

**Check:** Pools, queues and buffers state their bounds and overflow behaviour; the first owner checkpoint is not gated on optimisation; a notable cost in an experiment gets one line in the report.

**Limits:** One quick number along the way is fine, and an experiment must still respond at interactive speed. This does not licence deferring cost evidence for a cost-driving architecture or algorithm choice.

**Triggers:** about to set up baselines or noise floors before a feature works; tempted to optimise every hot path before the owner has tried it; building an experiment whose question is about behaviour or appearance; designing storage for many entities, requests, events or effects; planning a performance pass before the first prototype exists

**Related:** [reproduce-the-slowdown-and-rank-costs-before-optimizing](../performance/reproduce-the-slowdown-and-rank-costs-before-optimizing.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Tables of measurements accumulated over a day of work on a sound demo, with no window of the requested scene.
