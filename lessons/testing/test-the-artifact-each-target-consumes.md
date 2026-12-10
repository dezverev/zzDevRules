# test-the-artifact-each-target-consumes

**Rule:** Validate generated or compiled code by running it on each target that consumes it and by testing the artifact that target actually loads (generated code, transpiled bundle, compiled output), not only the source-language validator; fix a reported defect rather than silencing validation.

**Why:** Source validation passing says nothing about what a target accepts: shaders that parsed cleanly were rejected by one GPU backend, and valid source produced generated code that failed.

**Check:** A run on each target platform or backend, and a regression test on the generated artifact itself.

**Limits:** Fix a proven defect with an equivalent construction; a flag that hides the message does not repair the code.

**Triggers:** the source passes its validator or type-checker and I am about to call it done; a target reports errors although source validation passed; code is compiled or transpiled for several targets; tempted to change validation flags to silence an error; relying on an automatically derived layout or schema

**Related:** [verify-through-the-real-requested-path](../verification/verify-through-the-real-requested-path.md), [verify-the-produced-file-not-a-preview](../data-pipelines/verify-the-produced-file-not-a-preview.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A shader passed source validation, but one GPU backend rejected a matrix passed outside a struct; wrapping it in a struct fixed it.
- Shader validation passed while the generated intermediate code failed through a compiler lowering bug; it was fixed by constructing the output value directly and guarded by a test on the generated artifact.
