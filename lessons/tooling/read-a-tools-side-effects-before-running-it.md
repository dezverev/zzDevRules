# read-a-tools-side-effects-before-running-it

**Rule:** Read a tool's side effects before running it: commands listed in docs are examples, not a sequence to run, and tools named check, validate or finalize may switch files, save, or rewrite state and evidence.

**Why:** In one project the recheck, validate and finalize tools switched files, saved, and rewrote progress state, so running them could overwrite accepted baselines.

**Check:** Before running a project tool, the report says what it writes, from its source or help, and that those writes are wanted.

**Triggers:** about to run a project tool named check, recheck, validate or finalize; following a command list in a doc; re-verifying accepted work; a tool's help does not say whether it writes

**Related:** [docs-studies-and-recipes-are-not-work-orders](../scope/docs-studies-and-recipes-are-not-work-orders.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
