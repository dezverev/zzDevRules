# precompute-static-data-offline-and-load-it-verified

**Rule:** Derive static data the runtime reads (converted content, indexes, lookup tables) offline on the target platform, ship it with source revision, tool version and length and hash checks, and at runtime load only verified data, failing visibly on mismatch; never rebuild it at startup.

**Why:** Startup conversion is paid on every cold start and can differ between platforms, a silent substitute shows fake data as if it were real, and overcorrecting into a general artifact framework adds machinery nobody needs.

**Check:** Each precomputed product names its runtime reader (data with no reader is deleted, not precomputed); startup logs say loaded, not built; two builds on the production platform are byte-identical; a mismatch produces a visible error, not a placeholder.

**Limits:** Identities, hashes and notices are enough: no general container format, plugin registry or hostile-input parser for trusted embedded bytes. Runtime state stays runtime, and generating data at load is fine until launch time is measured as a problem.

**Triggers:** a service takes minutes to start because it builds derived data; the app converts or re-exports content at startup; about to add a container format, schema or manifest for generated data; precomputing indexes, navigation or visibility tables; generator output differs between platforms; a failed load would fall back to a placeholder

**Related:** [find-the-runtime-reader-before-precomputing](../performance/find-the-runtime-reader-before-precomputing.md), [no-generic-infrastructure-before-a-second-consumer](../reuse-and-dependencies/no-generic-infrastructure-before-a-second-consumer.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A game server rebuilt its static visibility data on every cold start, taking 22–43 s on one map and 348–509 s on another; the fix overcorrected into a general artifact framework, and the visibility half turned out to have no runtime reader.
- A deployment built navigation data on its Linux production instance and failed because the pinned library's output there differed from the developer machine's.
