# localise-cost-by-measurement-before-prescribing-a-fix

**Rule:** Before prescribing a performance change, localise the cost by measurement: one-time setup versus steady state, CPU versus GPU versus I/O or waiting, end-to-end wall time beside component timers, then non-overlapping per-stage timings; work confirmed in source is not localised cost.

**Why:** A low component timer says nothing about the whole, and extra work visible in source may not be where the time goes; CPU startup work was once blamed for a GPU frame cost.

**Check:** The report names each measurement's category (startup, load, precompute, steady frame or request, step, stall, memory) and gives end-to-end wall time beside the CPU/GPU/waiting split with non-overlapping per-stage timings.

**Limits:** Evidence for one category is not evidence for another; CPU scopes and GPU intervals do not add up to a frame time; a tiny workload's CPU/GPU ratio does not justify an architecture change; a missing timing capability calls for minimal opt-in observation, not a tooling campaign. Performance numbers come from the optimised build.

**Triggers:** the system is slow and I think I know which stage is responsible; planning a performance fix from reading source; only whole-frame or whole-request timing is available; about to propose moving work to another processor or service; a load-time speedup is being reported as a steady-state speedup; a component timer is low but the product still feels slow

**Related:** [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a 3D walkthrough, GPU timers read 1.2–3.8 ms while the scene ran at about 42 FPS in a debug build, because about 1,850 per-mesh draw calls cost about 18 ms of CPU per frame.
- Source inspection showed multiplied shadow work in a terrain scene, but the final trace held only whole-frame GPU time, so 60 ms could not be split between shadow-map production, shadow reception and an enlarged reflection pass.
