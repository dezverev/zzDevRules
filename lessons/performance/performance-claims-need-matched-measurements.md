# performance-claims-need-matched-measurements

**Rule:** Back every performance or scale claim (speedup, parity, fix, met budget, 'cheap', 'handles N users') with matched before/after measurements of the same workload through the real path, name the timer, and claim nothing beyond the counts and workload measured.

**Why:** A number from another workload, timer or scale answers a different question, and a small or render-only scenario does not establish scale; a README once quoted an inner loop as a whole step's cost and the owner read the wrong number.

**Check:** The claim states workload and counts, build, device, timer scope, warm-up and samples, and mean or median with p95/p99 in absolute time, plus what is not covered; CPU, GPU, wall-clock and cadence numbers are labelled separately and overlapping intervals are never summed; overload is reported, never hidden by lowering rate or count, enlarging queues or caps, or suppressing telemetry; a build-time fix gives before/after elapsed time, command and cache state for a changed-source build and a no-op repeat.

**Limits:** A missed capacity target is a disclosed limitation of the current build, not an assignment to solve all performance before merging an unrelated bounded change.

**Triggers:** writing 'faster', 'cheap' or 'no regression' in a report; quoting a timing in a README or PR; claiming a budget was met, or parity after a port; an allocation or call count went down and you want to call it faster; claiming a slow build is fixed because it got fast again; a demo shows thousands of items and you want to claim scale; tempted to raise a queue, cap or limit to make an overload go away; adding up per-stage timings or reporting a rate from a headless run

**Related:** [judge-an-optimization-against-the-original-complaint](../performance/judge-an-optimization-against-the-original-complaint.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md), [label-what-each-measurement-is-and-do-not-over-attribute](../performance/label-what-each-measurement-is-and-do-not-over-attribute.md), [report-absolute-ms-tails-and-capture-coverage](../performance/report-absolute-ms-tails-and-capture-coverage.md), [proxy-reductions-are-not-a-measured-speedup](../performance/proxy-reductions-are-not-a-measured-speedup.md), [never-buy-performance-by-lowering-quality](../scope/never-buy-performance-by-lowering-quality.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A README quoted a blend loop's 10-13 microseconds as the cost of the whole pose step, which actually took 43-70 microseconds; vetting corrected it after the owner had read the wrong number.
- Artifact-lookup overhead in a slow build was measured, but the original multi-minute stall was never attributed, so a later fast run was not accepted as proof it was fixed.
