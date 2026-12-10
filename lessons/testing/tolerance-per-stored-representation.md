# tolerance-per-stored-representation

**Rule:** Classify each fidelity check by what the system actually stores (exact integers and topology, float32 values, quantised encodings, derived display state) and set a measured, scoped tolerance per class; never one global tolerance.

**Why:** Stored precision differs by field, so a single tolerance is either too loose for exact data or fails quantised data that is correct.

**Check:** Per-item errors are recorded per class, and thresholds are re-measured for unfamiliar data or a new tool version.

**Limits:** A measured threshold is this data set's acceptance, not a universal bound; widening it until a failure passes is not this rule.

**Triggers:** writing import or round-trip fidelity checks; a float comparison fails by a small margin; tempted to relax all tolerances globally; comparing encoded or quantised values after conversion

**Related:** [never-weaken-a-check-to-make-it-pass](../verification/never-weaken-a-check-to-make-it-pass.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- An imported mesh failed a 2e-5 normal comparison though its positions, faces and UVs matched; Blender stores custom normals as pairs of 16-bit integers, and the observed directional error was about 0.000108.
