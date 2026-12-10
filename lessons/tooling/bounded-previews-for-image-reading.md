# bounded-previews-for-image-reading

**Rule:** Convert screenshots, renders and texture atlases to bounded-size JPEG previews before reading them with an agent's image reader, never feed raw atlases or full-size captures, and treat a generated preview as transport, not a visual review.

**Why:** Raw atlases and full-size captures are too large for image readers, and converting a preview is not looking at it.

**Check:** Reports name the previews actually opened and looked at separately from previews merely generated.

**When:** Agents reading images.

**Triggers:** about to open a screenshot, render or atlas with an image reader; generating contact sheets for review; an image read fails or the file is too large; reporting images as reviewed after converting them

**Related:** [look-at-every-output-yourself-before-anyone-else](../delivery/look-at-every-output-yourself-before-anyone-else.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
