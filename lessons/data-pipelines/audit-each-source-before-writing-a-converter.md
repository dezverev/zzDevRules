# audit-each-source-before-writing-a-converter

**Rule:** Before writing or reusing a converter for a new source, audit that source's own reference data, samples and conventions and choose its authoritative format from a representative comparison; reuse tested mechanics, never another source's skip lists, corrections or format assumptions.

**Why:** Each source has its own facts and quirks, so a skip list or correction that was right for the last one silently damages the next, and which format is better differs from source to source.

**Check:** Audit findings (conventions, counts, preview observations, the format trade-off) are recorded before converter code is written; duplicates are identified by content hash, never by similar filenames.

**Limits:** A content-hash match between two formats is not a claim that their structure is identical.

**When:** Converting third-party or external data, exports or content packs.

**Triggers:** starting a converter for a new data source or content pack; copying an earlier source's import script, skip list or drop list; extending an existing import backend to a new source; a source ships the same data in two formats; deduplicating files across formats or folders; two files have similar names and may be duplicates

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a 3D scene-pack conversion, a drop list copied from an earlier pack's script removed a large plane as a studio backdrop; in the new pack that plane was the whole street floor, leaving giant voids.
- One asset pack converted better from FBX (less-split geometry) while another needed GLB to keep its embedded material graphs and foliage masks; neither format was better everywhere.
