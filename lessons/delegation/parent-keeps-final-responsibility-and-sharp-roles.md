# parent-keeps-final-responsibility-and-sharp-roles

**Rule:** Keep decisions, integration, verification, Git and owner-facing claims in the parent and each subagent in its single role; child confidence, a finished ledger or unanimous review never replaces real behaviour.

**Why:** Disciplined process can still deliver nothing usable, and blurred roles let one context invent the process, implement and certify its own work.

**Check:** Every owner-facing claim about the feature rests on the parent running it; each subagent's brief names its one role (reader, debugger, implementer, reviewer) and what it may not do.

**Limits:** Readers do not review or choose implementations, debuggers do not edit, implementation children do not decompose, review, integrate or touch Git, and reviewers do not change what they judge. These are workflow contracts, not a security boundary.

**Triggers:** delegating implementation to subagents; a child reports high confidence or a review came back unanimous; answering why the feature still cannot be used; a child wants to fix something it found while debugging; a reviewer offers to patch what it reviewed; a reader is asked whether a design is acceptable

**Related:** [progress-is-runnable-behaviour-not-artifacts](../claims-and-status/progress-is-runnable-behaviour-not-artifacts.md), [evidence-proves-only-what-it-exercised](../verification/evidence-proves-only-what-it-exercised.md)

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a game project the recorded failures happened inside bounded pieces, ledgers, confidence gates and repeated adversarial reviews, while nothing could be played; 'the child finished its piece' was no answer to 'why can't I play?'.
