# prove-shared-code-in-the-consuming-app

**Rule:** Before building a shared-library feature, record the consuming app and revision, the behaviour it needs including negative cases, and the evidence plan; call the feature ready only when that app shows the result through the library, against independent expectations and its performance baseline.

**Why:** The consumer defines success: a reusable API, an upstream demo or a test that round-trips through the new code is not the result the app asked for, and the consumer's cost only shows in the consumer.

**Check:** A short agreement (consumer, behaviour, library-versus-app boundary, evidence, who decides scope and delivery) exists before code; the readiness report compares the consuming app's baseline and current build on the same scenario and settings, with result checks and error cases, and names any consumer or platform not checked.

**Limits:** Library work does not authorise edits to the consumer's repository; coordinate with its owner. A small feature should not grow a research programme just to follow this.

**When:** Shared-library or framework changes extracted from, or delivered to, a consuming application.

**Triggers:** starting a shared feature requested by an app; extracting shared code from a working app; a library feature works in the upstream demo; unit tests pass upstream; about to declare a library change ready for apps; preparing a release consumers will pin

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A shared rendering library release was declared ready for adoption while the consuming game paid about 4.9 ms more per frame; the owner rejected the implementation.
- Adopting a baked-lighting implementation in a consuming app exposed a measured rendering regression after upstream tests and demos had passed.
