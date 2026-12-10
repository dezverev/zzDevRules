# exhaust-lossless-work-removal-before-quality-cuts

**Rule:** Before cutting output quality (resolution, sampling, density, precision, result detail) for speed, exhaust lossless wins: skip work whose result is never seen or used, compute values that do not change once instead of per frame or item, and remove zero-weighted work.

**Why:** Lossless removal can beat any quality cut: culling unseen work alone gave one game a 4.4× GPU speedup, while lowering resolution on a phone did not stop throttling that pass-architecture and memory-lifecycle fixes then cured at full internal resolution.

**Check:** Resolution, sampling, density and similar quality settings stayed fixed; before and after outputs match (byte-identical where possible); only values constant over the frame or run were hoisted, and input-dependent terms still run per item.

**Limits:** Remove work only where measured cost makes the mechanism worthwhile; moving a working implementation into a shared library does not buy its saving a second time. Quality cuts that change what people see are owner decisions.

**Triggers:** frame time or latency is too high; porting to a weaker device or the browser and performance is poor; about to lower quality settings for performance; a stage costs more than expected in per-stage timings; code computes terms whose weight is zero or that never change during a run; a lookup table or cache is rebuilt every frame or request although its inputs did not change

**Related:** [integrate-and-measure-one-change-at-a-time-for-performance](../performance/integrate-and-measure-one-change-at-a-time-for-performance.md), [get-approval-before-cutting-or-substituting-the-result](../scope/get-approval-before-cutting-or-substituting-the-result.md), [cut-content-not-correctness](../scope/cut-content-not-correctness.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- On one racing track, lossless culling alone delivered a 4.4× native GPU speedup and held 164 Hz at 2560×1440 in a WebGPU browser build with quality unchanged.
- Resolution scaling and disabling effects got a driving game onto a phone but did not stop throttling; a sky lookup table had been refreshed every frame, along with an unused 3D compute pass, despite a fixed sun, and gating the refresh dropped that pass to 0 ms in steady state.
- Computing an upper-sky fill once after the lookup-table update saved 0.31–0.63 ms with all 21 comparison images byte-identical.
