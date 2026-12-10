# no-generic-infrastructure-before-a-second-consumer

**Rule:** For temporary, experimental or trusted in-repo work, write the smallest explicit code or fixed pipeline; build shared or generic infrastructure only when a second real consumer needs it, because possible future reuse never justifies present delay.

**Why:** Generic machinery built for imagined consumers delays the one real consumer and adds surface nobody uses.

**Check:** Every shared or generic module names its second real consumer.

**Limits:** Not absolute: sharing code across repositories is normal once a second consumer actually uses it. A mechanism that could serve other projects can be proposed as shared work; proposing it is not permission to build it first.

**Triggers:** building a temporary lobby, test bed, importer or experiment; tempted to extract a shared package or framework 'for later'; the project belongs to a category that usually has some system; adding a generic entity system, editor, plugin registry, schema family or provenance database; designing a file format or untrusted-input parser for data your own build generates; building a framework before the first real-product slice

**Related:** [justify-new-workflow-machinery](../delegation/justify-new-workflow-machinery.md), [no-measurement-or-qualification-platform-instead-of-the-fix](../diagnosis/no-measurement-or-qualification-platform-instead-of-the-fix.md), [build-infrastructure-only-when-the-running-thing-needs-it](../delivery/build-infrastructure-only-when-the-running-thing-needs-it.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A failed deployment of generated navigation data was answered with a generalized artifact framework (custom container schemas, hostile-input parsers, provenance manifests, ABI registries and broad codec machinery) for trusted bytes embedded by the project's own build.
