# keep-shared-code-free-of-instance-specific-cases

**Rule:** Keep library, controller and solver code free of the IDs, coordinates, counts, start states or scenarios of one level, dataset or customer; select per-instance behaviour only at the application's composition boundary.

**Why:** Shared code that recognizes one instance cannot accept a second one and has to be rewritten later.

**Check:** Shared code accepts a second valid instance without code changes; tests may name specific instances, runtime behaviour may not.

**Limits:** Tests and end-to-end routes may use instance-specific fixtures; a narrow first slice may support fewer general cases, but not by recognizing one instance.

**Triggers:** the shortest integration path seems to need an instance check in shared code; sizing runtime buffers from one dataset's manifest; the solver needs to know the specific start state or scenario; fixing a defect in authored data with a special case in code

**Related:** [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md), [design-for-known-growth-not-a-singleton](../scope/design-for-known-growth-not-a-singleton.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** advice
