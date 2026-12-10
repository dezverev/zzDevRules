# compare-a-conversion-with-the-source-as-a-whole

**Rule:** Before trusting a conversion, compare the assembled output with the source in the source's own view, plus one overview and a few items sampled and read numerically; per-item, bounds and slot assertions pass straight through a wrong axis, unit or coordinate-frame convention.

**Why:** A wrong convention can still produce plausible-looking output item by item; only sampled numbers plus a whole-output comparison with the source told the candidate conventions apart.

**Check:** The comparison of the assembled output with the source, at the source's own view and one overview, is attached with the sampled items and their values.

**When:** Converting scenes, geometry, geospatial or other structured data between formats or conventions.

**Triggers:** converted a scene, model pack or dataset from another format; per-item tests pass after a conversion; choosing between candidate axis, unit or coordinate conventions; the converted output looks plausible at a glance

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a converted game scene, the wrong axis convention stood rugs upright and laid fences flat yet still looked plausible; about 8 sampled props plus a render at the scene's authored camera settled which convention was right.
