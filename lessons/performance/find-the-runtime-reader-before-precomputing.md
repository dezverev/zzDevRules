# find-the-runtime-reader-before-precomputing

**Rule:** Before moving a computation offline, caching it or optimizing it, find its production reader; if nothing at runtime consumes the data, delete it instead of making it cheaper.

**Why:** Precomputed data was moved from server startup into an offline build step although no runtime code had read it for months, so the work only moved dead computation into the repository.

**Check:** Name the runtime code that reads the precomputed data.

**Triggers:** a service spends seconds computing data at startup; about to move a precomputation into an offline build step; optimizing a slow preprocessing step; a precomputed or cached representation whose consumer is unclear

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A game server spent 22–509 s per cold start computing map visibility data; it was moved into an offline step, then an audit found no replication check had consulted the coarse visibility bits for months, so the data was deleted from both the server and the offline step.
