# compare-performance-only-on-matched-workloads

**Rule:** Compare performance only on matched workloads (same build profile, runtime or backend, hardware, input size or resolution, scene or dataset, route, counts, settings, seed and instrumentation state), with every sample bound to that identity.

**Why:** Unmatched scenes, quality settings or inputs get called a speedup, and a run that strays onto a cheaper path reads faster than the real one.

**Check:** Each sample records build profile, backend, device, size, workload, counts, settings and interval; anything unmatched and every discarded outlier (with the reason) is listed; runs go original / candidate / original where practical, with equal warm-up and nothing else building or testing on the machine.

**Limits:** Side-by-side windows are visual evidence, not timing; compare profiling builds with profiling builds and say which build users run; startup or one-time work is budgeted separately from steady state.

**Triggers:** running a before/after performance comparison; comparing a new benchmark against an earlier baseline; the baseline was captured on a different route, input or resolution; benchmarking a simulation with random inputs; a perf run shows an outlier; claiming an area now meets its target

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md), [record-machine-and-build-identity-with-every-finding](../claims-and-status/record-machine-and-build-identity-with-every-finding.md), [freeze-everything-but-the-change-in-comparisons](../verification/freeze-everything-but-the-change-in-comparisons.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a game, an early unfenced sprint ran off the track into flat water at 6.70 ms and could not be compared with the real fenced-track sprint.
- Two anomalous readings (4.937 ms and 6.503 ms) each cost reruns; both were recorded as excluded, with the evidence, rather than averaged into the budget.
