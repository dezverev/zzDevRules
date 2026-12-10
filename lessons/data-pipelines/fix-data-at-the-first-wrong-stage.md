# fix-data-at-the-first-wrong-stage

**Rule:** When pipeline output looks wrong, compare the data with its source at each stage boundary (source values, import, export, transform, cache, loader, display), checking that boundary's conventions, and fix it at the first stage where it is wrong instead of compensating downstream.

**Why:** A downstream scale factor, flipped axis or per-item special case hides the defect from every other consumer of the same data and from the next item through the pipeline.

**Check:** The fix names the first wrong stage and the boundary comparison that shows it; conventions (units, axes, orientation, encoding, colour space) are stated and checked at import; no consumer-side fudge or reapplied correction was added.

**Limits:** Changing the real size or content of the data is an explicit content decision, not a pipeline fix.

**Triggers:** imported data looks wrong in the consuming app; tempted to add a scale factor, axis flip or offset in the consumer; a per-item special case would fix the output; imported content looks untextured, white or otherwise broken; copying another item's correction factor; stacking corrective offsets until the result looks right

**Related:** [find-the-first-diverging-boundary-before-correcting](../diagnosis/find-the-first-diverging-boundary-before-correcting.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- An imported character looked metallic because the importer set its metallic value to 1 without connecting the supplied texture maps; the fault was in the import translation, not the model.
- An imported radio looked like a white silhouette but had a valid texture, UVs and an intended constant white emission; the material graph was kept and the limitation documented instead of swapping in another texture.
