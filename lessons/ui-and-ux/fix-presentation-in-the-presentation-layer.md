# fix-presentation-in-the-presentation-layer

**Rule:** Fix how something is displayed (framing, scaling, thumbnails, galleries, labels) in the presentation layer; never scale, crop or bake a view fix into the source data, which falsifies it for every other consumer.

**Why:** Changing source data to make one view look right breaks relative scale and meaning everywhere else the data is used.

**Check:** Overview, small, large and extreme items are inspected in the presentation, and the source data is unchanged by the fix.

**Limits:** A detail crop must not be presented as a view of the whole.

**Triggers:** thumbnails or previews look wrong; small items are tiny in an overview; tempted to resize or edit source data to make a view look right; building a gallery or catalogue page; previews show review furniture or labels

**Related:** [observers-only-read-accepted-state](../observability/observers-only-read-accepted-state.md)

**Theme:** [User interface and interaction](../../index/ui-and-ux.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Building galleries passed validation while looking nearly empty, because outliers spanning hundreds of units sat beside a 0.256-unit radio; shrinking the source models would have falsified their relative scale.
