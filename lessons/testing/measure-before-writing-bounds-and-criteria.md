# measure-before-writing-bounds-and-criteria

**Rule:** Write acceptance criteria and test bounds from a probe of the source data or one measuring run, label guessed ones as hypotheses, and commit the calibration's conclusion as an assertion rather than leaving it in scratch scripts.

**Why:** Guessed criteria contradict the real data, stopping work or failing runs for nothing, and a calibration that lives only in scratch scripts is lost.

**Check:** Each bound is labelled measured (a regression pin) or a correctness requirement, with the run it came from; units are cross-checked against the state or data the assertion reads.

**Triggers:** writing acceptance criteria for a conversion or import task; writing thresholds for a new scenario or test; a delegated piece is blocked on criteria the source cannot meet; a guessed bound failed; calibrating thresholds from state dumps or scratch scripts; an assertion's units may not match the system's

**Related:** [settle-facts-with-direct-probes](../grounding/settle-facts-with-direct-probes.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Acceptance criteria for an asset-pack conversion demanded flat display plates and fences of at least 2.2 m, while the pack authored leaning plates and 2.014 m fence panels, so the attempt stopped.
- A flight scenario's first three runs failed on bounds the agent had guessed.
- Calibrating thresholds took 14 probe directories and five one-off scripts, and a 1.699° pitch 'failure' turned out to be half the physically correct response once units were cross-checked.
