# ablation-locates-cost-it-is-not-a-shipping-saving

**Rule:** Use switched-off components only to locate cost: restore them afterwards, and never ship the removal or quote its saving as achievable, since the accepted form of the change may save far less.

**Why:** An ablation measures a feature's total cost, not what an acceptable change recovers.

**Check:** Diagnostic switches are removed; reported savings come from the shipped form of the change; any ablation toggle really disables the targeted work on every affected path.

**Triggers:** disabling a component showed a big saving; about to ship a feature removal found while profiling; quoting a diagnostic off-number as the expected gain; using a debug toggle to estimate what a feature costs

**Related:** [get-approval-before-cutting-or-substituting-the-result](../scope/get-approval-before-cutting-or-substituting-the-result.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a driving game, replacing terrain shading with flat colour showed 8.52 ms; what shipped was drawing opaque objects first so depth testing rejected hidden land, not flat terrain.
