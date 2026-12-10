# capped-rates-hide-headroom

**Rule:** Do not infer throughput or capacity from a rate at or near a cap (vsync or a frame cap, a rate limiter, a fixed tick or poll interval, a client's concurrency limit), nor read a result at the cap as proof an operation is free.

**Why:** A capped result measures the cap and hides headroom: two changes that both hit it look identical, and with vsync, crossing one refresh interval halves the presented rate.

**Check:** Capacity and speedup claims come from runs with the cap removed or well above the measured rate, or the report says the result was capped.

**Triggers:** the measured rate is pinned at the display refresh or a configured limit; comparing two changes that both hit the cap; claiming capacity from a capped run; the rate suddenly halves near a refresh or tick interval

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** advice
