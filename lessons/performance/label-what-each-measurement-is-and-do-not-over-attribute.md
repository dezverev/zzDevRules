# label-what-each-measurement-is-and-do-not-over-attribute

**Rule:** Label each number, in reports and live diagnostics, with its source (CPU scope, loop interval, GPU timestamp, callback or submission cadence, user-visible output), build, window and coverage; never sum overlapping intervals, call submission cadence the displayed rate, or read wall time as CPU time.

**Why:** Unlabelled numbers get promoted into explanations they cannot support: CPU startup work was blamed for a GPU frame cost, and overlapping GPU intervals were summed.

**Check:** Each claim names its source, build, interval and workload; live diagnostics show mean/p95/p99 in ms and name the stages covered or missing; missing data stays missing and contradictory results are kept.

**Limits:** GPU execution is not presentation latency, logical bytes are not physical memory, heap deltas are not leaks, a process flag claiming a window is not a visible window, and a passing test validates its property, not the root-cause claim.

**Triggers:** reporting a rate, latency or frame-time number; adding up per-stage timings that may overlap; comparing headless benchmark results with what the owner sees; a step looks slow and I am about to blame a subsystem; reading heap or allocation numbers as memory or leak evidence; building or changing a performance overlay or dashboard; offering a passing test as proof of a root cause

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md), [label-each-claim-read-measured-estimated-or-unchecked](../claims-and-status/label-each-claim-read-measured-estimated-or-unchecked.md), [name-diagnostic-readouts-unambiguously](../observability/name-diagnostic-readouts-unambiguously.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a driving game, CPU startup work was blamed for a GPU frame cost and overlapping GPU pass intervals were summed.
- After an optimisation, moving 1440p runs improved from 107–108 to about 118 submitted frames/s, reported explicitly as headless submission rates rather than displayed frames.
