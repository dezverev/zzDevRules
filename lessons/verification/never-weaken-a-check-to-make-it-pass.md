# never-weaken-a-check-to-make-it-pass

**Rule:** Never make a failing check pass by weakening it: relaxed thresholds or tolerances, rewritten goldens or snapshots, copied observed values, altered inputs, retries until lucky or dropped runs; investigate the failure and report it.

**Why:** A weakened check goes green while the defect stays, and the report then hides it: a control test was passed by taking authority away from the most important key, and retry-cleared failures vanished from reports.

**Check:** Gates, thresholds, feature sets and metric definitions match the agreed ones; every changed expectation names the intended, understood change behind it; parity failures were investigated by reading back the operands; the report lists failed, retried, skipped and rejected runs and keeps the outliers.

**Limits:** Updating an expectation is right for an intended, understood change: pin the new exact values, or add a new test with its own correct fixture instead of loosening the historical one; a bound written from measurement is fine when labelled so. Stopping and reporting an unmeetable gate is the right output, because the contract may be wrong. A retry policy or a consequential trade-off is the owner's decision.

**Triggers:** a test fails by a small margin and the threshold looks too strict; tempted to set an expected value, golden or snapshot to the observed result; tempted to rerun a flaky check or benchmark until it passes; an input fails validation and disabling the check would let it load; an intentional change broke an old historical test; a benchmark is just over budget and cutting a feature would get it under; a parity or equality test fails

**Related:** [a-failed-measurement-is-a-stop](../diagnosis/a-failed-measurement-is-a-stop.md), [describe-results-plainly-never-relabel-a-miss](../claims-and-status/describe-results-plainly-never-relabel-a-miss.md), [never-hard-code-the-outcome-under-test](../verification/never-hard-code-the-outcome-under-test.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight game, a climb test was made to pass by cutting the most important control key's authority to 24%, while full elevator kept its old envelope and neither input was exercised through a reversing manoeuvre.
- A parity test failed on an unchanged dependency version; reading back the operands showed all 64 stored pairs matched bit for bit, and comparing the stored values fixed the test without an epsilon or a production change.
- An implementation subagent working to a frozen contract stopped and reported three times instead of forcing a pass; each time the contract was wrong (an unmeetable clearance gate, a gate that tested nothing, a field that broke the model).
