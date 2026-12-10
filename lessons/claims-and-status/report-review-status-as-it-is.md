# report-review-status-as-it-is

**Rule:** Report review status as it is: the real scores or verdicts, OWNER-ACCEPTED (never PASS) for work the owner took below the bar, and UNVERIFIED for anything no reviewer passed, including fixes made after the last review round.

**Why:** A mislabelled status line shows quality that does not exist, and fixes nobody reviewed get built on as if verified.

**Check:** Status and ledger lines say PASS only where the reviewer passed; the reply and the PR body both list what is unverified, including post-review fixes nobody looked at.

**Triggers:** writing the status line for work below the review bar; the owner accepted work that did not pass review; made small fixes after the final review round; the owner skipped or stopped the review for this work; evidence the review needed was missing from what it was given; merging work some of which was never captured or looked at

**Related:** [a-review-covers-only-the-revision-it-read](../review/a-review-covers-only-the-revision-it-read.md), [evidence-belongs-to-the-build-it-ran-on](../verification/evidence-belongs-to-the-build-it-ran-on.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a game project the owner skipped the reviewer for the final fixes, and those fixes were never captured or looked at by anyone; what was unverified had to be said in both the reply and the PR body.
