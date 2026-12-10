# reference-parity-is-the-floor

**Rule:** Treat a reference implementation as defining the required result, not how it is produced; where the reference was limited by its platform, do it properly on the new one, and treat matching it as the floor, not done.

**Why:** Carrying over the reference's method carries over its platform's ceiling, so the new implementation can never do better than the one it replaces.

**Check:** Parity tests are kept and gate the result, not the method.

**Triggers:** porting from a reference client or legacy system; declaring done because it matches the reference; copying the reference's technique along with its result; a reference output is provided for a new feature

**Related:** [sort-design-accidents-and-quirks-when-porting](../reuse-and-dependencies/sort-design-accidents-and-quirks-when-porting.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A WebGPU renderer reached pixel parity with its three.js reference client and stopped there, because rules derived from WebGL pinned it to three.js's ceiling.
