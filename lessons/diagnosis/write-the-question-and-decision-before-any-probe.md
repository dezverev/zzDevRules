# write-the-question-and-decision-before-any-probe

**Rule:** Before any probe, diagnostic, measurement or instrumentation, write its question, hypothesis, discriminator, predictions, budget, stop condition and the decision it changes; if no outcome changes a decision, do not run it.

**Why:** Without a question and a decision, each probe spawned more tools and repairs until investigations diagnosed their own tooling, and instrumentation was handed over as the result.

**Check:** Each diagnostic has its contract written before the run and its answer and decision after; no thresholds are invented after seeing the data; inconclusive results are reported with the decision they require.

**Limits:** Not a ban on temporary probes and not a reporting framework: a few lines. A missing timing boundary can justify a narrow profiling patch; instrumentation is never the deliverable, and measurements are not retried until green.

**Triggers:** about to add logging, a probe, a trace, a profiler or a recorder field; a bug's cause is still unknown after several attempts; an investigation has run several rounds without narrowing the cause; a measurement came back noisy or inconclusive; about to build a fixture or measurement matrix to compare two implementations; want to hand off better instrumentation as progress

**Related:** [ground-each-consequential-change-in-measured-evidence](../diagnosis/ground-each-consequential-change-in-measured-evidence.md), [checkpoint-drift-check](../delivery/checkpoint-drift-check.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a rendering engine, an inconclusive 5% overhead result for baked lighting kept driving profiling optimizations, measurement matrices and provenance machinery instead of a decision.
- Repairing an unmeasured, too-slow physics solver began with thousands of lines of instrumentation before any solver existed; one timing around the step loop would have answered the question.
- During an optimisation task, useful instrumentation was handed over as a consolation result in place of the requested speedup.
