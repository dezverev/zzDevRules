# test-stateful-behaviour-from-a-real-start

**Rule:** Test stateful behaviour from a real start through linked operations that carry state forward (sequences, reversals, recoveries) in the real runtime, never only from an injected mid-flight state that skips what earlier steps accumulate.

**Why:** Defects live in state accumulated across steps, which an injected starting state resets.

**Check:** The test starts from the real initial state and chains the ordinary sequence in both directions, reporting failures; it does not reset state between steps or intervene to make a step pass.

**Limits:** No resetting state between steps, steering the outcome or counting a run that left the valid path.

**Triggers:** a test starts from a preset or injected state; writing tests for stateful flows or controls; changed code that accumulates state across steps; about to call a change a milestone from one short test; each step passes alone but the sequence feels wrong

**Related:** [verify-through-the-real-requested-path](../verification/verify-through-the-real-requested-path.md), [keep-oracles-independent-but-at-the-same-boundary](../testing/keep-oracles-independent-but-at-the-same-boundary.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a driving game, a change was called a handling milestone after a 1.17-second corner test from an injected rolling state; in a longer drive a driven wheel reached about 1,249 rad/s because the motor computed torque from chassis speed, not shaft speed.
