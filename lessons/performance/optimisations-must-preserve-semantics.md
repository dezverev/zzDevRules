# optimisations-must-preserve-semantics

**Rule:** Make sure an optimisation keeps semantics: pooling or buffer reuse must not alias retained snapshots or returned values, faster or parallel iteration must not reorder order-dependent resolution, and caching needs complete keys and invalidation, never skipped freshness.

**Why:** These are the ways a speedup silently changes determinism, results or diagnostics while the number improves.

**Check:** State which invariants were checked: ordering of order-dependent steps, snapshot and return-value independence, cache keys and invalidation, resource freshness, visible output, timing.

**Limits:** Moving work between layers is fine, but authority over outcomes stays where it was (a presentation layer never starts deciding results).

**Triggers:** introducing object pooling or buffer reuse; reordering or parallelising a loop with order-dependent effects; moving work from the authoritative layer into a presentation or client layer; caching results to skip refresh work

**Related:** [one-authoritative-owner-per-piece-of-state](../state-and-protocols/one-authoritative-owner-per-piece-of-state.md), [trace-every-consumer-of-a-changed-value](../verification/trace-every-consumer-of-a-changed-value.md), [cache-needs-owner-invalidation-paths-and-old-path-oracle](../state-and-protocols/cache-needs-owner-invalidation-paths-and-old-path-oracle.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** advice
