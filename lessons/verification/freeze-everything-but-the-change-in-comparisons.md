# freeze-everything-but-the-change-in-comparisons

**Rule:** In a before/after comparison, freeze everything but the change (inputs, start state, build, settings, viewport or camera, scale, crop), check both sides' recorded settings field by field, and compare decoded content, not file hashes.

**Why:** A confounded comparison credits the change with setup differences: fitting each side independently can normalise away the very change being shown, and files can differ in metadata while their content is identical.

**Check:** Settings manifests for baseline and candidate are compared field by field before composing; identity claims rest on decoded-content comparison; any baseline mismatch is reported.

**Limits:** Review-only crops, hides and fixtures must never be saved back into the product; include a whole view as well as close-ups.

**Triggers:** building a before/after comparison; auto-fitting or auto-scaling each side independently; claiming two outputs are identical; comparing two builds' behaviour; showing the owner a fix next to the old version; cropping or hiding parts for a close-up review

**Related:** [use-a-fresh-matched-control-for-regressions](../testing/use-a-fresh-matched-control-for-regressions.md), [compare-performance-only-on-matched-workloads](../performance/compare-performance-only-on-matched-workloads.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Two off-state renders had different PNG hashes because of metadata while their decoded RGB pixels were identical.
- Some review images contained overlapping geometry because scene-copy handlers had unhidden the originals, so the comparison showed more than the change.
