# parity-test-every-hand-transcribed-copy

**Rule:** In the same commit as any hand-transcribed copy of another implementation's logic (shader math in CPU code, a formula ported to another language, duplicated sampling, positions hard-coded from data), add parity tests against the original's own arithmetic.

**Why:** Each copy is one refactor away from drifting from the original, and parity tests are the only thing keeping it honest.

**Check:** Parity tests compare the copy with the original implementation, not with another copy, within a stated tolerance, and they run in the gate.

**Limits:** Prefer calling the one implementation; this covers copies that cannot call it, such as across languages or between GPU and CPU.

**Triggers:** copying GPU or shader math into CPU code; porting a formula or algorithm to another language or runtime; duplicating a library's sampling or validation code in the app; hard-coding positions or constants that live in data; writing a simulation that must match another component's arithmetic

**Related:** [call-the-one-implementation-and-extend-it-in-place](../reuse-and-dependencies/call-the-one-implementation-and-extend-it-in-place.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Parity tests pinned a boat simulation's hand-copied wave, noise, sea-table and heightfield code to the engine's arithmetic within 2e-3 m, which made a further analytic derivative safe to write.
