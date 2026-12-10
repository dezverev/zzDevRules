# diagnostics-ship-with-the-component

**Rule:** Treat diagnostics as part of a component: every term that contributes to its result appears in a bounded per-term breakdown or debug view, existing recorder fields keep working, and every failure result carries the failing phase's reason code.

**Why:** An opaque failure or a single blended result leaves the next person unable to tell which phase or term is wrong, while a per-term breakdown turns a vague complaint into a located cause.

**Check:** The breakdown accounts for the whole result; the reason codes per phase are listed; diagnostics are fixed-size and allocation-free in hot paths.

**Limits:** Not a generalised telemetry platform, a continuous dense trace or another evidence-infrastructure project.

**Triggers:** adding a term, stage or rule to a solver, scorer or pipeline; a component returns a bare failure value; refactoring a component or its recorder; about to start long verification runs with new logic; a complaint about the result cannot be traced to one term; removing debug output for performance

**Related:** [always-on-logs-record-transitions-not-every-tick](../observability/always-on-logs-record-transitions-not-every-tick.md), [measure-and-bound-always-on-output](../observability/measure-and-bound-always-on-output.md)

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A vehicle controller's solver reported failure as an opaque fail-closed result; in the next controller attempt neither retained telemetry nor read-only debugging could identify which phase had failed.
- In the same project, per-surface force witnesses and the recorder's applied-control columns were what made a roll-reversal diagnosis possible.
