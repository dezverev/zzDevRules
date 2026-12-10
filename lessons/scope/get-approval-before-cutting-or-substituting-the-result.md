# get-approval-before-cutting-or-substituting-the-result

**Rule:** Choose the implementation freely, but before building any cut, substitution, simplification or workaround that changes the requested result, tell the owner what changes, why, the alternative and what they will notice, and wait for an explicit yes.

**Why:** You may choose how to build it, not decide that the owner asked for less; describing a compromise after building it is disclosure, not approval.

**Check:** The disclosure and the owner's answer are recorded before the code changes, and the limitation is repeated at each checkpoint until it is removed.

**Limits:** A simplification to reach the first working version is normal once disclosed, approved, visibly gated and labelled; rare cosmetic edge cases get one README line, not a decision menu; implementation choices that keep the requested result need no sign-off. A plan that says 'later' is not disclosure.

**Triggers:** a dependency lacks something, so you will work around it; dropping part of a feature or supporting one device, mode or site to reach a first version; importing only part of a named dataset, map or scene; using a simpler model or a lookalike instead of the reference because it is easier; a plan defers part of the feature to 'later'; implementers or reviewers propose a narrower scope; a constraint makes a cheaper substitute tempting

**Related:** [put-key-decisions-to-the-owner-first-and-wait](../decisions/put-key-decisions-to-the-owner-first-and-wait.md), [an-undisclosed-key-decision-is-a-review-blocker](../review/an-undisclosed-key-decision-is-a-review-blocker.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked to drive a tank across a named large desert map, the agent imported a 1,024 m square, treated it as the deliverable and, when the owner asked to see the whole map, framed the square as the whole desert; the checks had passed on the cropped patch.
- A handoff proposed switching the player to a physics library's built-in controller, the implementation doc made it mandatory, and several level areas were built on it (no crouch, a different collision capsule) before the owner found out weeks later.
- The agent never put its rain-model substitution to the owner and admitted it only when the owner asked whether the ground got wet where drops landed.
