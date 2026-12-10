# consumers-read-the-producers-own-values

**Rule:** Have every consumer (UI, audio, effects, logs, tools) read the producing system's own values; define each quantity once and never re-derive, smooth or proxy it in a consumer, even when the numbers agree today.

**Why:** A second formula for the same quantity drifts from the first and shows what the system did not do.

**Check:** A test fails on the approximated version (for example, a locked wheel at speed must read as locked); consumers reference the producer's field, not a recomputation.

**Limits:** Before saying 'that data isn't available', read the producer's structures.

**Triggers:** mapping internal state to UI, sound or effects; tempted to estimate a value from other inputs to stay out of the core; smoothing or filtering a value inside a consumer; writing a second formula for a quantity the system already computes; a display disagrees with what the system did

**Related:** [observers-only-read-accepted-state](../observability/observers-only-read-accepted-state.md), [screen-figures-come-from-the-code-that-runs](../ui-and-ux/screen-figures-come-from-the-code-that-runs.md)

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a driving game, wheel spin was drawn from road speed, so a wheel looked like it was rolling when the brake should have locked it.
- Suspension travel, damping and visual wheel spin used three different measures, so on a banked road the drawn wheels and the force geometry disagreed.
