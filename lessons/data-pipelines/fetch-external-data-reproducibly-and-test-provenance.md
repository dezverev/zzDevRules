# fetch-external-data-reproducibly-and-test-provenance

**Rule:** Fetch external data with a deterministic script that verifies hashes programmatically and writes a manifest (URLs, sizes, hashes, revisions, credits, licences), keep fetched data out of git, and make a test fail when the recorded provenance and the installed bytes disagree.

**Why:** Hand-typed digests, manual downloads and provenance kept in memory go stale and leave data unverifiable and unreproducible; recorded hashes make a portable copy verifiable without depending on another checkout's path.

**Check:** A generated manifest exists; no digest was typed by hand; the fetched-data directory is git-ignored; a test compares the recorded revision, hashes and measured properties with the installed files.

**Triggers:** downloading datasets, maps or other external data; importing data or generated files from another repository; recording where data came from; tempted to hand-type a SHA-256 digest; recording measured properties such as durations or counts by hand; checking in a generated binary

**Related:** [record-licence-per-asset-never-infer-rights](../reuse-and-dependencies/record-licence-per-asset-never-infer-rights.md), [copy-the-smallest-piece-in-with-provenance](../reuse-and-dependencies/copy-the-smallest-piece-in-with-provenance.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** advice
