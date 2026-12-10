# measure-against-independent-references

**Rule:** Check a model or simulation against independent real-world references (published measurements, empirical methods, recorded real data) at the states the model actually reaches, and turn 'feels off' into numeric targets with tests.

**Why:** Independent data finds errors nobody has described, and checking only at hand-posed states hides how the model really behaves.

**Check:** Each comparison names its reference, the model states it ran at and the numeric target a test now enforces.

**Triggers:** balancing a simulation, model or estimator; something feels off with no measurable target; validating a model against the real world; tuning a model by eye; tests only use hand-picked inputs

**Related:** [ground-models-in-primary-sources](../grounding/ground-models-in-primary-sources.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A tennis match engine's mean rally length was 8.81 shots against 4.02 in charted professional matches; measuring against the charted data gave numeric targets and caught two imbalances nobody had described.
- A boat wake grounded in the hull's per-section forces matched a published wedge-angle measurement within 0.2 degrees at 42 knots without tuning.
