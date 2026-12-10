# measure-observer-cost-against-a-matched-control

**Rule:** Measure observer cost with paired recording-off and recording-on runs against an identical control that keeps ordinary statistics on; report absolute ms and percent, take benchmark numbers from the off runs, and label instrumented numbers.

**Why:** Instrumented timings get cited as uninstrumented latency or production capacity, and on a tiny workload a fraction of a millisecond reads as a large percentage.

**Check:** The report gives recording-off and recording-on results in absolute ms and percent and labels instrumented runs.

**Limits:** A diagnostic's zero or default setting is not automatically the old program path; an overhead warning is reported, not silently waived, and is not by itself a reason to postpone other work.

**Triggers:** adding recording or profiling instrumentation to a run used for timing; quoting numbers from an instrumented build; claiming telemetry has no overhead; a calibration gate reports overhead above target; reporting a percentage overhead on a tiny workload

**Related:** [verify-a-new-observer-through-the-real-path](../observability/verify-a-new-observer-through-the-real-path.md), [measure-and-bound-always-on-output](../observability/measure-and-bound-always-on-output.md), [know-what-the-observer-enables-before-timing](../performance/know-what-the-observer-enables-before-timing.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a rendering engine, recording materially slowed a tiny scene; the final runs showed about a tenth of a millisecond of extra CPU with large relative percentages, so both were reported.
