# known-defects-and-approved-changes-lead-the-report

**Rule:** Put any known defect, and any change to something the owner already approved, in the report's first line, not a note under it; build nothing more on a known defect until the owner answers.

**Why:** A defect mentioned in passing has not been told to the owner: a distorted model mentioned three times among other items got more work built on it and was merged.

**Check:** The first line states the known defect, what was built on it and the decision needed, and the largest change to any approved element, or that none changed.

**Triggers:** writing the handoff for output with a known mismatch; a comparison, overlay or capture shows a defect you have not fixed; a change moved, resized or altered something the owner approved; summarising the results of a refit, migration or export; discovered after merge that delivered work is wrong; about to report 'all checks pass'

**Related:** [surface-conflicts-with-approved-parts-or-given-inputs](../decisions/surface-conflicts-with-approved-parts-or-given-inputs.md), [approved-parts-are-read-only](../preserving-work/approved-parts-are-read-only.md), [classify-a-known-defect-now](../diagnosis/classify-a-known-defect-now.md), [never-show-known-broken-work-as-progress](../delivery/never-show-known-broken-work-as-progress.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a driving game, a car model was stretched 13% wider, 14% taller and 7% longer to reach the old wheel positions; the stretch appeared in three reports as one item among several, a cabin was built on it and it was merged.
- After twelve review rounds a car's roof line still visibly floated about 4 inches above the reference photo in the agent's own overlay; the car was handed over and the owner caught it in one glance.
- A weapon refit pulled an approved hand grip 33 mm back on one palm and 15 mm down on the other; the agent reported 'all checks pass'.
