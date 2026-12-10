# verify-a-fix-under-the-original-reproduction

**Rule:** Accept a fix only when the changed code runs in the real product and the original symptom is gone under its exact original reproduction; passing probes and other tests only support it.

**Why:** A passing diagnostic or other test does not show the original failure is repaired, and end-to-end runs can pass while the product still runs the old path.

**Check:** The same witness (ordinary action and its follow-up, data, position, view, settings, build) was rerun after the fix and shows the defect gone, and the product was confirmed to use the changed path.

**Triggers:** about to declare a reported bug fixed; a fix is in and the diagnostic probe passes; the owner supplied a recording, input or recipe showing the defect; tests pass but the owner's scenario has not been rerun; a result from a different view, place or mode looks better; new code runs alongside the old path or behind a switch

**Related:** [reproduce-the-reported-symptom-before-fixing](../diagnosis/reproduce-the-reported-symptom-before-fixing.md), [a-reproduced-failure-is-the-start-of-the-fix](../scope/a-reproduced-failure-is-the-start-of-the-fix.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Browser end-to-end runs passed after each stage of a netcode correction, but the renderer still used the legacy APIs, so they only proved the unused new state had not broken the old path.
