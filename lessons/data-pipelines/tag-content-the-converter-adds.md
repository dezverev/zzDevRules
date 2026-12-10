# tag-content-the-converter-adds

**Rule:** When converting third-party data, tag anything your converter adds that the source did not contain (filler records, defaults, synthesized fields or geometry) in the output data and its provenance notice; never silently invent content to fill gaps.

**Why:** Untagged additions pass as part of the source, so later readers trust invented content as if the supplier shipped it.

**Check:** The output data and the provenance notice list every converter-added item.

**When:** Converting third-party data or content packs.

**Triggers:** a source pack or data set lacks something the product needs; filling gaps in converted data; adding records or fields the source did not ship; choosing a default for a missing source value; writing the provenance notice for a converted bundle

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a game, a converted third-party scene pack shipped no ground, so the converter added one flat lawn and tagged it as app-added in both the scene file and the bundle's NOTICE.
