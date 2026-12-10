# calibrate-a-scoring-reviewer-against-the-owners-ratings

**Rule:** Before trusting a scoring reviewer, run its brief blind on outputs the owner already rated, from both ends, and require each score within 1 point of the owner's; afterwards log both scores side by side and treat a gap over 1.5 as a broken brief.

**Why:** An uncalibrated reviewer's best-scored output can be the owner's worst, and work shipped on its score is work the owner rejects.

**Check:** A calibration score per owner-rated output, each within 1 point and reported next to the owner's rating; the ledger shows the owner's number beside the reviewer's for every owner-rated output; any gap over 1.5 was followed by a brief fix before the next round.

**Limits:** The owner's score beats the reviewer's every time; never call anything approved that the owner did not approve. Calibration is blind: the reviewer scores the rated outputs without the owner's scores, a control's label or a desired score. One reversal on better evidence shows one missed criterion, not general calibration; once a harsh reviewer matches the owner, keep that calibration.

**When:** Reviewers that score output, such as rubric critics or model-based judges.

**Triggers:** writing a new reviewer brief or rubric; the owner has already rated earlier outputs; the reviewer passed something the owner rejected; the owner's rating differs from the reviewer's; about to start rounds with a rewritten brief; deciding which verdict to act on

**Related:** [only-the-owner-accepts-approves-or-decides](../claims-and-status/only-the-owner-accepts-approves-or-decides.md), [report-review-status-as-it-is](../claims-and-status/report-review-status-as-it-is.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A blind critic scored a game's training-screen builds 7.54-7.80 'USE IT' and the agent shipped; the owner said they should never have scored above 4, and twice in one day the critic's best-scored build was the owner's worst.
- A screen critic's brief was calibrated only on the dense build the owner had rejected, so it could not see emptiness; re-run on four owner-rated builds, it scored one 2.60 where the owner had given it at most 6, and a score cap was narrowed.
- A fighter cockpit scored 7.40 overall while the owner rated its stick and throttle 'about a 5'; a separate, harsher part critic scored them 4.5 and 4.0.
