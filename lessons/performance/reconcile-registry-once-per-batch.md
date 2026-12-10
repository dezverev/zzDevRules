# reconcile-registry-once-per-batch

**Rule:** Reconcile and rewrite a registry or manifest once per batch, not after every item, and keep small per-item sidecar records for restart granularity.

**Why:** Rewriting the whole registry after every item makes a batch quadratic in its size.

**Check:** The registry is written once per batch, and a restart after interruption works from the per-item records.

**Triggers:** a batch job slows down as it progresses; writing a registry or manifest after each item; designing a resumable batch pipeline; rewriting a whole catalogue inside a per-item loop

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A first converter reconciled and rewrote its complete 2,530-entry catalogue after every image, which dominated the run.
