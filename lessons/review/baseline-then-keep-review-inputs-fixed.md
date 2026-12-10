# baseline-then-keep-review-inputs-fixed

**Rule:** Before changing anything, run a baseline review round on the untouched build; script the reviewer's inputs then and keep inputs and brief fixed across rounds, and if references, views or brief scope must change, report that scores are no longer comparable.

**Why:** A baseline gives a number to ratchet from and a ranked defect list, often including defects older than the work, and rounds are comparable only if their inputs and brief never change.

**Check:** The ledger has a round-0 baseline row before the first change; every later brief matches except output paths and updated owner quotes; each round report says whether views, brief or references changed.

**Limits:** Change an input only to fix a broken capture (such as a camera inside geometry); update the owner's quotes in the brief when the owner changes the bar.

**Triggers:** starting a polish pass with a reviewer; the owner asks to work with a reviewer to improve the result; about to make the first change in a review-scored pass; tempted to change the reviewer's inputs between rounds; adding or swapping references mid-iteration; scores from different rounds don't seem comparable

**Related:** [use-a-fresh-matched-control-for-regressions](../testing/use-a-fresh-matched-control-for-regressions.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** advice

## What happened

- A baseline critic round on an untouched game screen scored 5.73 and found two fatal layout defects, a top-bar text collision and a clipped opponent name, both older than the work.
