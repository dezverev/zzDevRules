# performance-budgets-are-agreed-not-imported-or-invented

**Rule:** Never import another project's performance budget or a reference demo's numbers, or gate on an invented one; propose the workload, hardware, scenario and latency tail, state provisional targets with their reasons, and get the owner's agreement before using a number as a gate.

**Why:** Reference measurements describe other machines and workloads; an imported or invented gate misjudges this product's performance.

**Check:** The handoff says where every target came from: agreed with the owner, or provisional with its stated rationale.

**Limits:** Do not make the owner design the benchmark: when a task needs a target, propose a reasonable provisional one with its rationale.

**Triggers:** need a latency, throughput or frame-time target for a performance task; another project or a reference demo has a budget you could reuse; about to write a test or gate on a performance number; about to claim a budget is met; planning a large-capacity or high-concurrency benchmark before the first owner checkpoint

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md), [compare-performance-only-on-matched-workloads](../performance/compare-performance-only-on-matched-workloads.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** advice
