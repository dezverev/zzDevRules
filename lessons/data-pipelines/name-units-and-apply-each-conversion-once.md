# name-units-and-apply-each-conversion-once

**Rule:** Document the units, axes and conventions of every quantity that crosses an interface, express limits in the unit the behaviour is about rather than in resolution-dependent counts (cells, pixels, ticks), apply each conversion exactly once, and have every consumer read the same converted state.

**Why:** Unstated units get converted twice or not at all, and a limit counted in cells or pixels changes meaning whenever the resolution changes.

**Check:** Each interface names its units and conventions; limits are tested at more than one resolution or scale; queries, hit-testing and overlays use the same transform as the displayed output.

**Limits:** A different kind of view is not the same view at another scale: do not copy a conversion that only holds for one projection or mode into another.

**Triggers:** adding a new view, camera or coordinate system; a simulation or layout supports several resolutions; writing a per-tick, per-pixel or per-cell limit; labels, markers or hit-testing drift from what is drawn; porting a constant to a different scale or grid; a value passes through several layers that might each convert it

**Related:** [assert-source-data-format-assumptions](../data-pipelines/assert-source-data-format-assumptions.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A water simulation's fall cap of 4 voxels per tick made splashes fall at 15 m/s at 64-cubed resolution but 0.12 m/s at 8192-cubed.
