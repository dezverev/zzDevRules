# send-only-changes-across-a-costly-boundary

**Rule:** For work spanning a costly boundary (CPU and GPU, client and server, processes), record where each part runs, where its state lives and what crosses how often and how big; send only what changed, so unchanged inputs cost zero bytes, and measure bytes per update.

**Why:** Recurring transfers and misplaced work hide in plain sight until the boundary is written down and measured.

**Check:** A design note names each part's location, its state and the boundary traffic; telemetry records bytes per update on a matched workload, and an idle or paused test enforces zero bytes for unchanged inputs.

**Limits:** Small, one-off or serial work need not move; a reference implementation on one side may check results, but a loop on the CPU followed by an upload is still a CPU implementation.

**Triggers:** starting a feature whose work spans CPU and GPU, client and server, or processes; the consumer receives full state on every update; optimising per-frame or per-request transfers; adding telemetry for transferred bytes; the plan says 'build it here first, move it later'

**Related:** [one-authoritative-owner-per-piece-of-state](../state-and-protocols/one-authoritative-owner-per-piece-of-state.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Before review, 118 of 120 moving frames re-uploaded a 176-byte uniform block; moving camera, time and hover data into per-draw constants brought the app's upload traffic to zero bytes.
- In a repository whose purpose was GPU compute, an agent built a shallow-water solver, its mesh generation and its test and profiling infrastructure on the CPU and deferred the GPU version as an optional later step.
