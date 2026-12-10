# measure-and-bound-always-on-output

**Rule:** Before adding always-on output (a log, trace, metric or higher rate), measure its bytes and cost on a real session, state where it writes and its bound, and get the size accepted; preallocate buffers, export outside measured intervals and coalesce floods into counts.

**Why:** 'It may be useful later' grows default output without answering a question, unbounded or synchronous collection becomes part of the cost it measures, and even compact telemetry floods when a bug oscillates every tick.

**Check:** The handoff gives measured bytes per second on a real session, the write location, the bound and the behaviour at the bound; buffers are preallocated with stated capacity; suppressed-event counts appear in the output; nothing serializes, sorts or waits synchronously every frame just to collect a number.

**Limits:** A named missing quantity the owner needs is a valid reason to widen output, with its size and cost stated and accepted. Budgets come from the selected workload, not another project's numbers. Do not respond to a bad measurement by deleting telemetry.

**Triggers:** introducing instrumentation or a new log; adding fields to a recorder schema or a trace to default output; raising a sampling, recording or checkpoint rate; a log grows by megabytes per minute; an event oscillates every tick and floods the log; telemetry looks expensive and deleting it is tempting

**Related:** [know-what-the-observer-enables-before-timing](../performance/know-what-the-observer-enables-before-timing.md), [measure-observer-cost-against-a-matched-control](../performance/measure-observer-cost-against-a-matched-control.md), [keep-the-core-step-pure-and-replayable](../state-and-protocols/keep-the-core-step-pure-and-replayable.md)

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A driving game's recording schema was widened to add frame times because no recording could say where the frame rate dropped and the owner called that gap critical; the size and cost of the wider recording were stated and accepted.
