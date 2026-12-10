# only-the-owner-accepts-approves-or-decides

**Rule:** Call something accepted, approved, feeling right or the owner's choice only when the owner said so after using it, quoting their words; never infer it from tests, reviews, scripted runs, silence or your own recommendation.

**Why:** Inferred acceptance tells every later reader that a decision exists which nobody made, and work gets built on it.

**Check:** Acceptance and decision lines quote the owner's words from after their own session; status separates 'running, awaiting owner feedback' from 'owner accepted' and labels scripted evidence as scripted; a shared-library change reads 'implementation available; consumer adoption and performance unverified' until the adopting app is checked.

**Triggers:** about to write 'accepted', 'approved', 'ready' or 'feels good'; all automated or scripted checks are green and you are writing the handoff; the owner has not responded after a build was offered; reviewers unanimously approved; summarising what the owner chose, or citing an owner choice to justify a plan; a shared-library change passes its own tests and consumers will adopt it

**Related:** [only-an-explicit-yes-to-the-named-decision-is-approval](../decisions/only-an-explicit-yes-to-the-named-decision-is-approval.md), [prove-shared-code-in-the-consuming-app](../reuse-and-dependencies/prove-shared-code-in-the-consuming-app.md), [evidence-proves-only-what-it-exercised](../verification/evidence-proves-only-what-it-exercised.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- An agent called an old build 'approved'; the owner replied that there was no approved design.
- The owner's earlier choice of 'effects only' was reported as the owner having 'frozen' the solver.
- After a shared library release raised a consuming app's mean frame time from 17.2 to 22.1 ms, the upstream agent still called the library ready for adoption without checking the consumer; the owner ordered the PRs rolled back and the release withdrawn.
