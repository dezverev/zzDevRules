# proxy-reductions-are-not-a-measured-speedup

**Rule:** Do not present fewer queries, draws, bytes or allocations, lower callback CPU time, a microbenchmark or a headless sample as a faster product; measure user-facing latency or frame time on the real workload.

**Why:** Proxies do not map linearly to cost: one small item that fills the screen can cost more than many distant ones, and removing an allocation in source is not a measured latency improvement.

**Check:** End-to-end timing on the real workload accompanies any count reduction or microbenchmark result.

**Limits:** Count reductions are supporting evidence, not worthless.

**Triggers:** a query, draw or object count went down after a change; removed allocations in source; a microbenchmark shows a speedup; using a headless or synthetic sample to claim product performance

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** advice
