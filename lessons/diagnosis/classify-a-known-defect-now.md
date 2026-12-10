# classify-a-known-defect-now

**Rule:** Do not defer a known defect to a later pass when the evidence is already in hand; classify it now, because a 'cosmetic' deviation may break more than looks.

**Why:** A frame-of-reference bug recorded as a cosmetic deviation for a later visual pass was a geometry-contract bug that affected collision too.

**Check:** Every defect seen during the work carries a classification (cosmetic, functional, contract) made from the evidence at hand, not a 'check later' note.

**Limits:** Rare, brief, harmless cosmetic cases and sub-visible marks are sized by impact or triaged for the owner instead.

**Triggers:** noting a defect as cosmetic to check later; writing a deviation into a notes or known-issues file instead of fixing it; planning to look at it in a later polish pass; thinking 'I'll check it later' with the evidence already open

**Related:** [known-defects-and-approved-changes-lead-the-report](../claims-and-status/known-defects-and-approved-changes-lead-the-report.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a 3D asset build, the first child agent documented an axis-frame bug as a cosmetic deviation in a notice file; it was a geometry-contract bug that affected collision.
