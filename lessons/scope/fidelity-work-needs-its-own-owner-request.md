# fidelity-work-needs-its-own-owner-request

**Rule:** Do no extra accuracy, realism, calibration, generality or qualification work without its own explicit owner request; 'continue', 'fix it', 'make it better' or 'make it realistic' is not that request, and 'more faithful' alone justifies no change.

**Why:** Without that line, a product request drifts into a research programme the owner cannot see or judge, while the product does not visibly improve.

**Check:** Each change traces to something users see or experience in the product, or to an explicit owner request for fidelity.

**Limits:** Fidelity is not banned: when the owner asks, it is scoped, bounded and checked like any feature, and a difference from a reference model is a finding to put to the owner as what users would notice. Nor is this careless engineering: crashes, invalid state, leaks, unbounded work and performance regressions still get checked. Never use it to drop behaviour the request or the existing system needs.

**Triggers:** about to change a model because it would be more accurate; a visual or behaviour request is turning into calibration tables or a comparison against a reference model; asked to 'make it better' or 'make it look realistic'; a difference from a reference model or real-world data was found; tempted to make a port more faithful, more general or more complete; words like 'physically correct' or 'ground truth' appear in a product task

**Related:** [never-invent-a-requirement-or-gate](../scope/never-invent-a-requirement-or-gate.md), [sort-design-accidents-and-quirks-when-porting](../reuse-and-dependencies/sort-design-accidents-and-quirks-when-porting.md), [prototype-before-perfection](../delivery/prototype-before-perfection.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A game-water demo drifted into physical-scale droplet seeds, mass quadrature, connectivity diagnostics, oscillation fitting and prerequisites for a surface-tension map, while the demo itself did not visibly improve.
- The owner renamed a proposed flight-simulator project to drop 'sim' from its name, so that it would not carry a simulation requirement.
