# an-undisclosed-key-decision-is-a-review-blocker

**Rule:** When reviewing a plan, handoff or diff, mark as a blocker any system switched, added or worked around, or existing capability removed, without an explicit owner decision, whichever review lens finds it and however good the code is.

**Why:** A review that passes an undisclosed switch lets a product change the owner never chose reach later work.

**Check:** The review report lists each system switch or capability removal with the owner decision it rests on, or marks it a blocker.

**Triggers:** reviewing a handoff, plan or diff; reviewing a change to a core path such as the controller, solver, renderer or input handling; a plan quietly changes behaviour the owner relies on; folding review findings into the artifact; consistency review of an implementation plan

**Related:** [review-high-value-work-with-independent-lenses](../review/review-high-value-work-with-independent-lenses.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** advice
