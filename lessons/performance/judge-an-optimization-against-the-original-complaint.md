# judge-an-optimization-against-the-original-complaint

**Rule:** Judge an optimization by whether it meaningfully improves the original complaint's workload; show the combined result there, and never present a small or narrow win, or separate wins summed, as the fix.

**Why:** 'Statistically real' and 'worth doing' are different gates: a real 0.2–0.3 ms saving was presented too positively although it did nothing demonstrable for the owner's complaint.

**Check:** The report states the original complaint, absolute before/after on that workload, whether the complaint is resolved, and keeps neutral and negative results.

**Limits:** Do not retroactively call a tiny gain a success; small savings that cross a deadline or remove a stall are still legitimate when named as such. Savings measured in experiments on different workloads are not summed.

**Triggers:** writing up the result of an optimization; a change produced a real but small measured improvement; listing several micro-optimizations as the performance result; a fix improved a metric but the owner's complaint may remain; adding up savings from different experiments

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md), [describe-results-plainly-never-relabel-a-miss](../claims-and-status/describe-results-plainly-never-relabel-a-miss.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A native, instrumented saving of about 0.2 ms in one room and 0.3 ms in others came with no demonstrated frame-rate improvement in the browser build the owner used, and was presented too positively.
