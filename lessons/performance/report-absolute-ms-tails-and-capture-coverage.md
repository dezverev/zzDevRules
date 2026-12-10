# report-absolute-ms-tails-and-capture-coverage

**Rule:** Report frame, step or request times in absolute ms (mean plus p95, p99 and worst) with the window, warm-up and capture coverage (start and stop, first and last sample, exclusions); a better mean is not fewer stalls or a met deadline.

**Why:** Averages hid stalls, and one timing summary missed a large pause near the capture boundary because coverage was assumed.

**Check:** The report gives duration and warm-up, window, sampled boundaries, exclusions and any coverage mismatch, and mean plus p95/p99/worst in ms.

**Limits:** Percentages are secondary and name their denominator; zero reported undercoverage does not prove exact coverage.

**Triggers:** writing up latency, frame-time or step-time results; quoting a percentage speedup; claiming a steady rate or met deadline; summarising a capture or reporting stall counts from a trace; excluding warm-up or preload samples; a pause near the start or end of a capture

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a browser game, the agent relied too confidently on incomplete frame-callback summaries, and one summary missed a large pause near the capture boundary.
- After an optimisation, a driving game averaged about 118 frames/s while its p95 frame interval at 1440p was still 10.02–10.19 ms, so no locked rate could be promised from the mean.
