# one-canonical-constant-set-no-shadow-tables

**Rule:** Keep one canonical definition of each set of tuned constants, read by every mode, role and caller; never create mode- or role-prefixed shadow tables, and when changing a constant, search the whole workspace for parallel copies and delete them.

**Why:** A constant changed in one table and not in its shadow copy silently splits behaviour, and the split then looks like a regression to everyone diagnosing it.

**Check:** A workspace search finds no other table restating the constant; role- or mode-specific types delegate to the canonical definition.

**Triggers:** tuning a speed, damage, limit or other shared constant; adding a mode or AI that uses existing constants; seeing mode- or role-prefixed copies of constants; a benchmark shows one option dominating unexpectedly; changing a physical constant such as gravity

**Related:** [bots-and-scripts-use-the-real-command-path](../testing/bots-and-scripts-use-the-real-command-path.md), [pin-cross-component-cap-invariants](../testing/pin-cross-component-cap-invariants.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A game's skirmish AI got its own prefixed speed and damage tables; a PR updated only the canonical weapon table, so the AI fired shells 2.6x to 10x slower and one unit won 88% of benchmarked matches purely because of the forked constants, and benchmark diagnosis was wasted on an imaginary regression.
