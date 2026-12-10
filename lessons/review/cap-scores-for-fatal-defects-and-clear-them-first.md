# cap-scores-for-fatal-defects-and-clear-them-first

**Rule:** Put hard score caps for fatal defect classes in a scoring reviewer's brief and fail any listed red flag whatever the mean; then clear every fatal defect it names before polishing anything else.

**Why:** Without caps, feature coverage and finish average a fatal flaw away, and polish around open fatal defects barely moves the result.

**Check:** The brief quotes the caps and red flags; the report says which triggered and the per-item scores respect them; the fatal count is zero before any finish work is logged.

**Limits:** Feature coverage is not quality: checklist features and unmodified third-party kits earn no credit on their own.

**When:** Reviewers that score output; cap values and red-flag lists are specific to the domain and project.

**Triggers:** writing or editing a reviewer brief; the reviewer described fatal-sounding defects and still scored 6 or more; the reviewer praises feature coverage on poor work; choosing what to fix first after a verdict; the score is stalling with fatal defects still open; about to pass work on its mean score

**Related:** [stop-patching-a-dead-end-and-restart](../iteration/stop-patching-a-dead-end-and-restart.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A soft critic scored a boxy mech whose rifle collided with its thrusters 6.00, praising 'complete functional brief coverage'; the owner judged it 3 at best.
- A critic named a floating jar, overhanging books, a porch light leak and toy cars in a game level, then scored those frames 7.2-8.0 and passed the level at 7.3.
- A cockpit round with four fatal defects scored 6.17, and rounds that patched around them had gained about 0.2 each; removing all four lifted the next round to 7.03.
