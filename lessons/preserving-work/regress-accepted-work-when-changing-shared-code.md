# regress-accepted-work-when-changing-shared-code

**Rule:** When changing shared code that accepted features or outputs depend on, keep the change small and gated to the new work, rerun every previously accepted scenario right away before resuming new work, require zero unexplained difference, and revert and consult the owner at the first regression.

**Why:** Shared edits silently change work that already passed, and a regression found only after the new work looks finished is buried under it.

**Check:** Control outputs or exact tests of every previously accepted consumer are unchanged after the shared change (byte-identical rebuilds, max_diff = 0), any tolerance is documented with its reason, and old-scenario results are reported before new work resumes.

**Limits:** This guards code the change touches; it is not a call for frozen references around code the change leaves alone.

**When:** A change to code, a library or a module that accepted work also uses.

**Triggers:** editing a shared module, library or renderer for a new feature; adding a second or third consumer to a shared path; copying an existing script as the starting point for a variant; changing a shared routine to fix one case; the new feature looks nearly done but old scenarios have not been rerun; unit tests pass but the accepted product behaves worse; about to merge or show a change to shared code

**Related:** [trace-every-consumer-of-a-changed-value](../verification/trace-every-consumer-of-a-changed-value.md)

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a driving game, parameterising the car code for a second car moved the first car's redline from 7,200 to 7,600 rpm until an integration reviewer caught it.
- Sharing one scene's renderer with another moved an accepted scene's pixels by one step, and bisecting the cause cost hours.
- A map task changed shared movement, collision clipping, snapshot velocity and jump-input code, and jumping regressed on maps that had worked.
