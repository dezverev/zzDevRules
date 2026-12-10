# only-an-explicit-yes-to-the-named-decision-is-approval

**Rule:** Count a decision approved only when the owner explicitly said yes to that named decision; silence, your announcement, an approved handoff or PR, a review verdict, feedback on how something feels, or approval of other parts is not.

**Why:** A comment that a comparison option 'feels fine' was treated as approval to switch to it, and a restriction sitting in an agent's handoff was repeated by review and shipped as if approved.

**Check:** For each consequential decision, expansion or reduction, cite the owner message that explicitly approves that specific decision.

**Limits:** Approval of the existing result does not approve an announced extra; one confirmation covers one action on one named file; authorising an experiment authorises trying it, not its technical assumptions.

**Triggers:** the owner approved the handoff, so everything in it seems approved; the owner did not object after you announced extra work; the owner said a comparison option 'feels fine'; review agreed with your interpretation; the owner approved one file or action and you are doing the same to others; the owner authorised an experiment, so its assumptions seem settled; a plan was mentioned in one line of a long message

**Related:** [only-the-owner-accepts-approves-or-decides](../claims-and-status/only-the-owner-accepts-approves-or-decides.md), [each-authorisation-covers-only-the-step-it-names](../scope/each-authorisation-covers-only-the-step-it-names.md)

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a game prototype, the owner's only comment on a comparison build was that the other movement controller 'feels fine', not 'use it'; the switch to it was later made as if decided.
- An agent's restriction on picking up one weapon sat in a design handoff, was repeated by review and shipped to a pre-production environment as if approved; the owner caught it while the merge was being prepared.
- A progress message said the agent would add extra reload variants; it built them, and the owner replied 'we didn't ask for additional reload clips'.
