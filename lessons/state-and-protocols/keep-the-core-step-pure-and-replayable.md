# keep-the-core-step-pure-and-replayable

**Rule:** Keep the core logic step free of I/O, rendering, windowing, device APIs, filesystem, wall clock, logging, mutable diagnostic state and unseeded randomness; it advances from state, explicit time and inputs, with a seed and replay flags so tests and captures reproduce exactly.

**Why:** An impure step cannot run headless, be replayed or be tested reproducibly, and a probe inside it sits in the path it measures; retrofitting purity later is the expensive path, while seeded replay turns timing bugs into instant, exact unit tests.

**Check:** The core module imports no I/O, rendering, device or clock APIs; randomness comes from a seed owned by the run's state; every time-dependent mechanic has a flag that fixes its onset in a test or capture; diagnostic formatting and export happen outside the step.

**Limits:** Diagnostics are not banned: observe into memory and do formatting and export outside the step.

**Triggers:** writing a simulation, game-loop or other core step function; core logic reads the wall clock or calls a random function directly; adding logging, a probe or diagnostic counters inside core logic; preparing logic to run headless, on a server or in a browser; a timing-dependent bug is hard to reproduce; core logic imports rendering, audio or device types

**Related:** [measure-and-bound-always-on-output](../observability/measure-and-bound-always-on-output.md)

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** advice
