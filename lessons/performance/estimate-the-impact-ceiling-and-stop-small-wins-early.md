# estimate-the-impact-ceiling-and-stop-small-wins-early

**Rule:** Before building an optimization, estimate how much of the measured hotspot this mechanism can remove and reject it if that cannot matter; prototype cheaply first, and if the measured upside is small, stop and re-rank.

**Why:** Three quantities differ: the cost of the subsystem, the work this change affects, and the improvement users receive; borrowing the first to justify a change measured by the third is the trap.

**Check:** A decision note exists before building (problem and workload, limiting subsystem with evidence, work the mechanism removes, credible recoverable benefit, cheapest disproof and stop condition); the handoff reports the prototype upside and the stop or hardening decision.

**Limits:** Never borrow the subsystem's cost as the change's saving. A small saving is justified when it crosses a required deadline, removes a frequent stall or is a trivial incidental cleanup (say which); stopping early does not skip required correctness checks or review.

**Triggers:** about to write an implementation plan for a performance change; a profiler shows a subsystem is expensive and I want to change one part of it; justifying an optimization with a broad comparison number; the first prototype of an optimization showed a small or inconclusive gain; tempted to add variants or polish an experiment that barely helped

**Related:** [own-your-recommendation-after-the-owner-agrees](../decisions/own-your-recommendation-after-the-owner-agrees.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A broad material sensitivity of about 1.9 ms in a game scene was used to justify a narrow moving-light change; the work grew into profiling metadata, capture-reader validation, shader tests and builds, saved about 0.2 ms in one room and 0.3 ms elsewhere, and the owner rejected it.
