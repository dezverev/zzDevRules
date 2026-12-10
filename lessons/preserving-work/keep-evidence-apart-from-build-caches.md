# keep-evidence-apart-from-build-caches

**Rule:** Write saved evidence (screenshots, measurements, reports, replay scripts) outside compiler and build caches such as target/ or build/; archived experiments keep manifests, lockfiles and evidence, not build caches, and never keep a whole cache to keep a small report.

**Why:** Evidence mixed into a build cache makes every cleanup risky and keeps gigabytes of cache alive for a small report.

**Check:** Evidence paths cited in records sit outside any cache directory; an archive lists its manifest, lockfile and evidence and holds no build output.

**Limits:** Do not reuse one output directory across runs to keep the count down; each run still gets its own directory.

**Triggers:** choosing where a benchmark, test scenario or probe writes its output; verification records cite paths under a build directory; archiving an old experiment or dependency pin; cleaning up after a performance investigation; about to run a clean command in a repo that holds evidence

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- One project kept compiler caches mixed with saved results and assets under directories named target.
- In another, target/ was both the Cargo cache and where verification records pointed for evidence, so cargo clean would have deleted the evidence.
