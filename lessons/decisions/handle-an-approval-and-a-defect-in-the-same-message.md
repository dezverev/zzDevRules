# handle-an-approval-and-a-defect-in-the-same-message

**Rule:** When one owner message both approves or stops something and reports a defect, do both: keep the approval or honour the stop within its scope, and investigate the defect that turn unless told to defer it.

**Why:** Committing the approved part and filing the reported defect away as a screenshot leaves the owner doing triage.

**Check:** The report says what the owner's example shows, what was reproduced independently, and what remains unknown.

**Limits:** Approval to diagnose is not permission to change another project's release, publish a PR, or declare a fix without rerunning the failing case.

**Triggers:** the owner approves a checkpoint and mentions a bug in the same message; the owner asks to stop or reset one thing and also reports a failure; about to commit and end the turn; a reported defect is 'existing' and you assume someone else owns it

**Related:** [classify-a-known-defect-now](../diagnosis/classify-a-known-defect-now.md)

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight game, the owner approved new daylight lighting and said a seam between terrain chunks showed now and then; the agent committed the lighting, saved the screenshot and stopped.
