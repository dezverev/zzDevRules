# ground-each-consequential-change-in-measured-evidence

**Rule:** Ground every consequential change from the first one: evidence, then a causal hypothesis, then the smallest bounded change, then a measured result in the real consumer, then the next decision.

**Why:** Implementing on 'this should be cheaper' and measuring the real workload afterwards leaves a result that misses its target with no way to attribute the cost.

**Check:** The task notes record the consumer and its baseline, the observed need, a causal hypothesis with a distinguishing alternative, the smallest change, and a falsifier or stop rule; the first measurement in the real consumer comes before dependent implementation.

**Limits:** Proportionate: an exact source defect plus a focused test may suffice, a documentation typo needs no profiling, and routine grounded diagnosis within authorised scope needs no repeated owner permission.

**Triggers:** choosing an implementation or architecture for a feature; about to optimise or move cost- or quality-sensitive work; extracting application code into a shared library; the first attempt failed and you want to try another execution model; the owner approved an experiment and you are about to build it out; a key premise is unknown and you are tempted to assume it

**Related:** [make-each-tuning-change-a-predicted-measured-experiment](../diagnosis/make-each-tuning-change-a-predicted-measured-experiment.md), [write-the-question-and-decision-before-any-probe](../diagnosis/write-the-question-and-decision-before-any-probe.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- The agent added two four-cascade animated shadow systems and filtered shadow sampling to a terrain scene without measuring them as they went in; the result was 60.21 ms GPU p95 against a 28 ms ceiling, and the trace could not attribute the cost.
