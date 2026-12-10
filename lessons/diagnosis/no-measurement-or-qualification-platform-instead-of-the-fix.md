# no-measurement-or-qualification-platform-instead-of-the-fix

**Rule:** Do not build a benchmark, tracing, replay, recording or qualification platform to answer a question or verify a change; use existing tools and reach the fix, or the first working interaction, on the real path.

**Why:** Evidence infrastructure displaces the product: about 4,936 lines of instrumentation were written before the first collision kernel existed, and verification campaigns produced timed-out analyzers and capture caps that blocked a release.

**Check:** Name the existing tool used and confirm no new framework was added; state whether the work tests the requested change or maintains invented test machinery.

**Limits:** Evidence is still mandatory: thin product instrumentation at a boundary that cannot be measured externally, or high-fidelity capture for a bounded investigation with a named question, is allowed.

**Triggers:** about to write timing, profiling or replay infrastructure; the experiment has more measurement code than product code; verification is taking longer than the change itself; building an all-device or all-platform qualification harness for a first feature; test count and review rounds grow while the reported symptom is unchanged

**Related:** [build-infrastructure-only-when-the-running-thing-needs-it](../delivery/build-infrastructure-only-when-the-running-thing-needs-it.md), [progress-is-runnable-behaviour-not-artifacts](../claims-and-status/progress-is-runnable-behaviour-not-artifacts.md), [checkpoint-drift-check](../delivery/checkpoint-drift-check.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A follow-up to a failed game controller built roughly 4,936 lines of compile-time instrumentation, allocator tracking, asynchronous writing, signal handling and artifact manifests before the first collision kernel.
- A netcode correction accumulated phases, duplicate state, diagnostics and shadow comparisons with no early gate requiring visible improvement; test volume and adversarial review became proxies for progress.
