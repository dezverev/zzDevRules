# design-shared-features-without-the-consumers-words

**Rule:** Before proposing a shared-library feature, describe the capability without the requesting app's words and name at least two other kinds of app that would use it; the requester is its witness, never its shape, and where the code lives is the owner's call.

**Why:** Features scoped to one consumer cannot be used or combined by others, and agents stretched 'design decisions are up to you' to architecture without ever asking where reusable techniques should live.

**Check:** The design states the capability, two other kinds of consumer and the library/app line (library: techniques, resources, math, generic inputs; app: content, authored data, selection policy, tuning); each piece judged app content is recorded with why; placement questions went to the owner in the same turn.

**Limits:** A general shape does not mean building every use, only not ruling them out; the first slice stays small. If only the requester could use it, it is app code. Freedom over look and layout does not cover where code lives.

**Triggers:** proposing a library feature for my app's need; designing a library API driven by one use case; naming a library feature after my app's use case; unsure whether code belongs in the app or the shared library; the owner said design decisions are up to me; not authorized to change the library, so building it in the app

**Related:** [no-generic-infrastructure-before-a-second-consumer](../reuse-and-dependencies/no-generic-infrastructure-before-a-second-consumer.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A proposal to move one landscape app's terrain code into a dedicated terrain package of the shared engine was rejected by the owner: engine features must also be usable by ordinary scenes and combinable with the engine's other features.
