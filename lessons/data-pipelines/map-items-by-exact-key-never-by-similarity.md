# map-items-by-exact-key-never-by-similarity

**Rule:** Map items between two representations by exact (variant-normalised) key first, then by a deterministic order taken from the authoritative source, asserting the exact key for every emitted item; never by name similarity, take-the-first fallbacks or sorted indices.

**Why:** Similarity and positional fallbacks produce output that is silent, plausible and wrong, and two tools can order the same items differently even when every name matches.

**Check:** Every emitted item's key equals the source's by exact match; manifests list only entries the data actually references.

**Triggers:** mapping materials, columns, fields or slots between two formats; writing a fallback for an unmatched name; converted output shows the right kind of item in the wrong place; items have variant suffixes such as clean and worn; building a manifest of what an output uses; relying on sorted or popped order to pair items

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a 3D scene-pack conversion, name-similarity and pop-first fallbacks put the wrong floor or wallpaper material on 15 of 29 multi-material objects: silent, plausible and wrong.
- Sorting material slot indices numerically scrambled windows, wall monitors and a tower spire until slots followed the source's first-encounter order, a one-line fix.
- In a later pack the source engine's slot order differed from the authoring tool's material table on beds, a fireplace, ceilings and a roof even when every name matched, so exact-name matching had to come first.
