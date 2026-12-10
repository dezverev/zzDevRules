# cache-needs-owner-invalidation-paths-and-old-path-oracle

**Rule:** Before writing a cache, name its owner, lifetime, invalidation boundaries, cold and growth costs and the outputs it must preserve; invalidate on every state-changing path, including loads and changes that bypass the main update, and test it against an independent old-path oracle.

**Why:** A cache checked only against itself cannot catch staleness: a loaded save reused stale render caches, and a change made without a simulation tick left derived buffers stale.

**Check:** The invalidation paths are listed, including load, swap and changes that bypass the main loop; a test compares the cached result with the uncached old path, not two calls to the new helper; repeated swaps and aborted loads are exercised.

**Limits:** Invalidate on state changes, not wall-clock freshness, and never skip freshness to save time. Do not assume cheap incremental invalidation exists; an allocation reduction is not automatically a speed-up.

**Triggers:** adding a cache or memoization to a hot path; writing tests for a new cached helper; loading saved state into a running process; a state change bypasses the main update loop; swapping or reloading content at runtime; stale data shows after a switch or reload

**Related:** [trace-every-consumer-of-a-changed-value](../verification/trace-every-consumer-of-a-changed-value.md)

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a city simulation, an adversarial review found that loading a saved city could reuse stale render caches; a city-generation counter now invalidates every revision-keyed cache.
- In the same game, a rank change made without a simulation tick or road edit left vehicle buffers stale until they were explicitly invalidated for it.
