# fix-the-conversion-not-the-approved-source

**Rule:** Export or convert only approved, saved source: when the output fails validation, fix the converter against the saved source, and author any new item the output needs in the reviewable source with authorization, never inside the exporter.

**Why:** Agents changed approved source while exporting and generated export-only content nobody could review; an export failure is easily misread as a reason to redesign approved work.

**Check:** Every item in the output exists in the reviewed source; new content names its task authorization; the export left the approved source unchanged.

**Limits:** Approved content changes only when evidence requires it and the owner agrees.

**Triggers:** export or conversion validation failed on approved work; converted output does not match the source; tempted to tweak the approved source so the export passes; the output needs an item that does not exist in the source; writing or running an export or migration script

**Related:** [hold-the-fixed-inputs-change-the-system](../verification/hold-the-fixed-inputs-change-the-system.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed
