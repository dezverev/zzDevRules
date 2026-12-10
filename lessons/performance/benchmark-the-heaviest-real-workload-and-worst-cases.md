# benchmark-the-heaviest-real-workload-and-worst-cases

**Rule:** Benchmark the heaviest real case people hit (the densest routes in motion, the owner's heaviest view, the worst inputs, representative user counts over the real network, a route through the changed area) long enough to expose growth, and report tails; idle, overview or averaged runs hide bottlenecks.

**Why:** A parked capture showed no shadow cost that, in motion, redrew on about half the frames, and a local route ran 9.57 ms while the whole-scene tour average looked fine.

**Check:** Evidence shows the motion, views or load exercised; the local route through the change (mean, p95, share of frames or requests at target) and the worst cases are reported beside any overall average; for networked systems, per-step cost p50/p95/p99/worst at representative counts, queue depth and latency under realistic network conditions; static screenshots serve only visual parity.

**Limits:** A local run, or one or two simulated clients, is not a networked benchmark.

**Triggers:** setting up a performance benchmark; performance looks fine when idle, static or zoomed out; finished work on one area of a large system; the global benchmark is within budget; measuring a multi-user or networked system with one or two clients; only screenshots or an overall mean back a smoothness claim

**Related:** [networked-work-needs-real-clients-on-a-real-server](../verification/networked-work-needs-real-clients-on-a-real-server.md), [check-the-witness-is-valid-for-this-build-and-mode](../verification/check-the-witness-is-valid-for-this-build-and-mode.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a driving game, a parked mobile capture reported 0.000 ms for shadow cascades; driving at 40–50 km/h revealed both cascades redrawing on about 50% of frames and a 52% scene-cost spike.
- In a park scene, a third-person sprint ran 9.57 ms (104.5 fps) while the 600-frame park tour looked fine; a dedicated sprint benchmark caught it and it was cut to 7.85 ms.
- Testing a racing track at 1280×720 in a chase view showed a flat 6.7 ms and masked the GPU bottleneck until the owner's 2560×1440 cockpit view with live mirrors was measured natively.
