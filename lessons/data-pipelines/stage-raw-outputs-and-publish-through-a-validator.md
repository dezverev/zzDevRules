# stage-raw-outputs-and-publish-through-a-validator

**Rule:** Have a producing tool write only raw outputs with a matching sidecar (identity, inputs, state hashes) to an unpublished location, and let a separate validating converter create the published derivatives; a raw output without its sidecar is not a success.

**Why:** Pointing a producer at the public folder, or trusting file presence or caller-supplied notes, loses per-item provenance.

**Check:** The converter verifies each sidecar's identity and input hashes before marking an item published.

**Triggers:** building a batch render, preview or export pipeline; publishing generated files to a site or catalogue; an output exists but its metadata is missing; pointing a tool's output at a public folder

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** advice
