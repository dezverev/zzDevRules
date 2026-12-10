# save-every-review-round-in-full

**Rule:** Save each review round's brief as sent, full verdict, short report and the outputs it judged, logging the round before regenerating anything; never delete a round the owner may still look at.

**Why:** Without the full verdict later rounds cannot tell a repeated ask from a new one, and outputs overwritten or deleted before logging can never be shown again.

**Check:** Brief, full verdict, short report, snapshotted outputs and a ledger line exist for every round; where a progress page runs, the round shows its outputs there before the owner is told anything.

**Limits:** Superseded rounds are pruned only after a pass, never one still on the recent list during an active loop. Link or copy outputs into the round folder rather than moving files from under a running reviewer.

**Triggers:** a review verdict just came back; about to regenerate output after a round; the verdict exists only in the chat; cleaning up old round folders; about to tell the owner a review score

**Related:** [per-invocation-outputs-and-preserved-failures](../preserving-work/per-invocation-outputs-and-preserved-failures.md), [keep-saved-work-by-default-park-dont-purge](../preserving-work/keep-saved-work-by-default-park-dont-purge.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Review verdicts lived only in chat and round images stayed under the capture script's names, so the owner asked why the tracking site showed no photos, the third time the same miss had happened; a fix pass then deleted round 1's images, which can never be shown now.
- One round's renders were overwritten by the next round's before they were logged.
