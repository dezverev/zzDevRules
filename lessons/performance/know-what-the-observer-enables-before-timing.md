# know-what-the-observer-enables-before-timing

**Rule:** Keep observers out of measurements: check what each flag, trace category or capture enables; keep intrusive diagnostics, allocation counting and introspective assertions out of timed runs, and captures or exports outside timed intervals; disclose measured observer cost.

**Why:** A profiler, trace category or per-frame log can be the hotspot: a trace category that forced a whole-heap census produced pauses of about 2.6 s that were discussed as application garbage collection.

**Check:** Timing runs list enabled categories and flags; the hotspot persists under a lightweight observer or with instrumentation off; intrusive runs are labelled diagnostics; observer overhead is reported, captures and exports were outside timed intervals, and timing and allocation runs were kept separate.

**Limits:** Do not respond by deleting telemetry; cheap bounded statistics stay on.

**Triggers:** enabling a trace category, profiler flag or dump flag for a timing run; profiling shows long pauses or GC spikes, or a hotspot appeared only after adding instrumentation; capturing screenshots, readbacks or dumps during a performance comparison; adding an overlay, mirror view or telemetry while profiling; running timing and allocation measurements together; an assertion or counter touches the object being measured; collector numbers disagree with the product's own display

**Related:** [measure-and-bound-always-on-output](../observability/measure-and-bound-always-on-output.md), [verify-a-new-observer-through-the-real-path](../observability/verify-a-new-observer-through-the-real-path.md), [measure-observer-cost-against-a-matched-control](../performance/measure-observer-cost-against-a-matched-control.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A timing collector enabled V8's disabled-by-default gc_stats trace category, which forces a synchronous whole-heap census; the resulting pauses of about 2.6 s (over 99.8% of each was the census) were discussed as application GC until a lightweight trace showed a 5.5 ms natural major GC.
- In a call-count test, the test framework's deep argument inspection invoked a fake object's counted getter; an identity-only assertion avoided the contamination.
