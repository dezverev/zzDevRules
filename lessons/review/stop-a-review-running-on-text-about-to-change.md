# stop-a-review-running-on-text-about-to-change

**Rule:** When a change to the artifact is decided while a review is running, stop the review and its helper agents, make the change, then start the review on the new text.

**Why:** Findings on a stale version describe something that no longer exists, and a stopped reviewer's helper agents can keep running on their own.

**Check:** List the running agents and confirm the stopped reviewer's helpers were stopped too.

**Triggers:** the owner changed a decision while reviewers are running; a review is in progress and you are about to edit the document; reviewers still running on an old draft; stopping one reviewer that has spawned helper agents

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** advice
