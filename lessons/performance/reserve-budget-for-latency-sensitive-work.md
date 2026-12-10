# reserve-budget-for-latency-sensitive-work

**Rule:** In a work-budgeted queue, give latency-sensitive, visible work its own priority queue with a reserved share of each cycle's budget, rather than one FIFO where it waits behind bulk background work.

**Why:** With a single FIFO, a large backlog of bulk work starves the small items people are watching.

**Check:** A test with a large bulk backlog shows urgent items processed within their latency bound.

**Triggers:** a scheduler processes a capped amount of work per tick or cycle; small visible events stall during large updates; designing the queue of a budgeted worker; bulk background work shares a queue with interactive work

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a voxel water simulation, 15 airborne splash cells sat behind more than 2,000 pool-levelling cells for 15 to 150 ticks (0.25 to 2.5 seconds), so droplets hung in mid-air.
