# name-diagnostic-readouts-unambiguously

**Rule:** Name each diagnostic readout for exactly what it measures (utilisation versus capacity, requested versus delivered, signed value versus magnitude, heading versus direction of travel), and record both the request and the response.

**Why:** An ambiguous label gets read as evidence of the wrong thing, and a request logged without its response hides when something vetoed it.

**Check:** Each readout's label states the quantity and its unit; requests and responses are logged side by side.

**Triggers:** adding a debug readout, metric or dashboard value; reading a metric as evidence of a component's performance; a value could be a ratio or an absolute amount; confusing a controller's request with what actually happened; a metric's sign or direction is ambiguous

**Related:** [label-what-each-measurement-is-and-do-not-over-attribute](../performance/label-what-each-measurement-is-and-do-not-over-attribute.md)

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a driving game, a '2% grip' readout and the controller's request were taken as evidence of tyre performance; the number meant low utilisation, not lost traction, and a residual brake request could veto full throttle unnoticed.
