# convert-only-what-the-next-checkpoint-uses

**Rule:** In a migration, port or bulk import, take one item through the whole pipeline into the running product before starting the next, and convert only what the next working checkpoint uses; never convert a whole legacy catalogue or walk its dependency graph first.

**Why:** Whole-catalogue conversion imports the bloat a rewrite exists to escape and makes progress look larger than it is, while half-done items spread across the project.

**Check:** The handoff names each converted item and the checkpoint that uses it; a small first result came before any broad conversion.

**Limits:** If the first item fails or balloons, stop and re-estimate; do not start broad conversion to make progress look larger.

**When:** Rewrites, ports and bulk imports of content or data from an older system.

**Triggers:** given a large asset pack, dataset or legacy catalogue; migrating content from an old system or engine; a converter walks the dependency graph; item counts are being treated as a work list; about to start the second item before the first works in place; tempted to convert everything up front

**Related:** [pilot-a-representative-sample-before-bulk-processing](../data-pipelines/pilot-a-representative-sample-before-bulk-processing.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** advice
