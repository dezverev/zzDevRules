# record-each-probe-and-update-in-a-small-ledger

**Rule:** Use the smallest reversible probe, record its answer and its disposition (retain, remove or quarantine) before the next, and make each update say what changed, what was answered, what is unknown, what was removed and the next decision.

**Why:** Observer stacks were carried forward because each layer passed its tests, and a running catalogue of tools built hid whether the original objective was any closer.

**Check:** A ledger row per probe (answer, disposition, which evidence survives removal); the original request stays in the first line of each update; negative and inconclusive results are reported promptly.

**Limits:** Removal does not invalidate sound observations: keep patches, raw captures and interpretation. Fixes that exist only to make an observer safe leave with it.

**Triggers:** an experiment just finished; about to stack a second probe on the first; tempted to build a collector hierarchy, storage schema or supervisor; deciding whether to keep diagnostic code; writing a status during a debugging session; reporting a negative or inconclusive result

**Related:** [close-out-remove-temporary-observers-check-the-final-tree](../git-and-machine/close-out-remove-temporary-observers-check-the-final-tree.md), [record-probe-parameters-in-a-file](../tooling/record-probe-parameters-in-a-file.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed
