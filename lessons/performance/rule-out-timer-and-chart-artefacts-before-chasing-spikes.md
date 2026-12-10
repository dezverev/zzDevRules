# rule-out-timer-and-chart-artefacts-before-chasing-spikes

**Rule:** Before chasing latency spikes, rule out timer and chart artefacts: check whether the clock is coarsened (browsers can clamp performance.now() to 1 ms or coarser) or percentiles land on whole numbers, and judge smoothness by time percentiles in ms, not spike height on a rate chart.

**Why:** A coarsened timer produces 0 ms samples and 1 ms intervals that a rate chart plots as 1000-per-second spikes, and an autoscaled chart makes minor jitter look catastrophic.

**Check:** The report states the timer's resolution and judges smoothness from median/p95/p99 intervals; a spike seen in only one browser or runtime is checked in another before it is chased.

**When:** Timing taken in a browser, or with any clock whose resolution is unknown.

**Triggers:** a rate chart shows huge spikes in the browser; latency percentiles are exact whole numbers; the performance graph looks catastrophic but the product feels fine; comparing frame pacing or timings across browsers or runtimes

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a browser game, Firefox's 1 ms timer coarsening produced 0 ms frames that were dropped from the sample window and 1.0 ms frames plotted as 1000 FPS spikes, seen only in Firefox and not in Chrome.
