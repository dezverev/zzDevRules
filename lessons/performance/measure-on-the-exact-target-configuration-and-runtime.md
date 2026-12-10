# measure-on-the-exact-target-configuration-and-runtime

**Rule:** Measure at the exact requested size (physical pixels, data volume, payload) and confirm on the runtime, backend and delivery path people use; a nearby size, a native run for a browser product, a mirror, an offscreen run or a headless proxy does not count.

**Why:** Performance does not transfer between configurations: a maximized 4K window was not a 4K render, and a native instrumented saving came with no demonstrated improvement in the browser where the product ran.

**Check:** A size claim matches the requested extent exactly (e.g. 1920×1080 or 2560×1440 physical pixels); the report states the collector's verified extent, including later resizes, and names the runtime, backend and display or delivery path each result was confirmed on.

**Triggers:** asked for performance numbers at a specific resolution or size; benchmarking in a maximized or desktop-sized window; an optimisation was measured natively but the product runs in a browser; measuring from a mirror, preview or secondary display; timings come from a hidden, offscreen or headless run; transferring a desktop result to a different device

**Related:** [verify-through-the-real-requested-path](../verification/verify-through-the-real-requested-path.md), [performance-claims-need-matched-measurements](../performance/performance-claims-need-matched-measurements.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A maximized window on a 4K desktop gave a 3840×2036 client area, not the requested 3840×2160.
