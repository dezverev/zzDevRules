# budget-cost-driving-choices-before-integrating-them

**Rule:** Before integrating a cost-driving algorithm or architecture, state a provisional budget per boundary (request, tick, frame, replay) and measure a representative kernel against it; measure cost-driving behaviour as it is integrated, not after assembly.

**Why:** Whole-system timing after assembly is too late to justify an architecture: by then the cost may already have invalidated the design and the layers built on it.

**Check:** The design note states a provisional budget per boundary and the kernel's median, p95, p99 and worst time on each target, including worst-case depth; if it does not fit comfortably, stop and redesign before wiring it in.

**Limits:** Debug timings do not certify release builds, release builds do not excuse pathological scaling, and timings on one platform do not certify another.

**Triggers:** choosing an algorithm for a per-request, per-tick or per-frame path; a correct, deterministic prototype is about to be wired into the main loop; planning to 'optimise later' or to measure only once everything is built; the same code runs on both server and client; adding a layer on top of an unmeasured one; planning a long feature chain before anyone has used the first slice

**Related:** [budget-new-work-on-a-critical-path-before-building-it](../performance/budget-new-work-on-a-critical-path-before-building-it.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- An exact-arithmetic movement step entered a game's 64 Hz server and client rollback paths after passing deterministic tests; at up to about 7.8 ms per step, two players could consume the whole 15.625 ms tick, and the first two-player run was an unplayable slideshow.
- That controller had grown through thousands of lines and several layers before its first manual two-player playtest.
