# verify-the-produced-file-not-a-preview

**Rule:** Right after a pipeline writes output, run a verifier on the produced file itself (byte breakdown, sizes, counts, bounds, required fields, non-empty content) with hard assertions that fail the run; a preview, render or the tool's success message can look right while the file is wrong.

**Why:** Previews often read the in-memory or authoring-side data rather than what was written, so missing fields, placeholder payloads and empty outputs pass every visual check.

**Check:** The verifier's exit status on the produced file is in the handoff; the export fails when the output has no content or a payload is below its minimum size; counts, bounds and slots are checked before downstream code starts.

**Triggers:** previews look right and you are about to export or hand off; running an exporter or converter for the first time; changing how fields, attributes or materials are written; a helper or subagent reports an output structurally complete; about to build app code against a new data bundle; an exported item is invisible or empty downstream

**Related:** [claim-saved-only-from-the-reopened-file](../claims-and-status/claim-saved-only-from-the-reopened-file.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Paint written through one modelling API was missing from an exported car model until a flag was set, while every render looked correct because the render material read the attribute by name.
- An exporter silently wrote 621-byte 4×4 placeholder images and bloated the geometry to 54.36 MiB; inspecting the file's byte breakdown right after export caught both.
- A character imported hidden, so a selection-based export wrote a file with zero meshes that still loaded without error.
