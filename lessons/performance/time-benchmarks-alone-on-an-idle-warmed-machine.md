# time-benchmarks-alone-on-an-idle-warmed-machine

**Rule:** Run timing benchmarks alone on an idle, warmed machine: no other heavy apps, builds, tests or launched windows, clocks and caches warmed up, one system under test and one collector at a time, and calibrate against a known workload's number.

**Why:** Contention and cold clocks fake costs: another GPU-heavy app doubled every frame-cost number, background work adds milliseconds of noise, and short headless runs often execute at base clocks.

**Check:** Report which competing processes were stopped, the warm-up, that timings came from one system at a time, and the calibration workload's number.

**Limits:** Functional runs may overlap; timing runs may not. Side-by-side windows are visual evidence, not timing.

**Triggers:** about to benchmark while a build, test or another app is running; the owner has other heavy apps open; running several performance captures in parallel; a short headless automation run is used for timing; comparing two implementations in side-by-side windows; timing results jump between identical runs

**Related:** [serialize-contending-builds-and-time-runs-alone](../tooling/serialize-contending-builds-and-time-runs-alone.md), [stop-at-sandbox-boundaries](../git-and-machine/stop-at-sandbox-boundaries.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a space rendering project, the owner's open Blender session doubled every frame-cost measurement; the recorded fix was to calibrate each run against a known scene's 6.6 ms before trusting it.
