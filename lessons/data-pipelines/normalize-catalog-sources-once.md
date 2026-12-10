# normalize-catalog-sources-once

**Rule:** Normalize every source form once into one stable schema that consumers read, keep generated source facts separate from hand-written enrichment, and make regeneration reject duplicates, orphans and count drift.

**Why:** Consumers that parse every source format break when one changes, and prose mixed into generated, protected manifests changes their digests.

**Check:** Consumers read one schema; enrichment lives in its own files keyed by stable IDs; the generator fails on duplicate IDs, entries without a source and unexpected count changes.

**Triggers:** building a catalog, index or website over many manifests or sources; adding tags or descriptions to generated data; designing stable IDs and URLs for items; a consumer parses several manifest formats; regenerating data that people have annotated

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** advice
