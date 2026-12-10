# put-key-decisions-to-the-owner-first-and-wait

**Rule:** Put each key decision (system or library switch, reversed owner decision, changed accepted behaviour, dropped or substituted behaviour, new target, cost, distribution, ownership, destructive or outward step) to the owner first with alternatives, consequences and a recommendation; build nothing on it until answered.

**Why:** A switch of the player movement controller, written into a handoff as a 'proposed implementation choice', had five more demos built on it; the owner found out weeks later and those demos were broken.

**Check:** The handoff or reply opens with each key decision (what changes, why, alternatives, what the owner will notice, a recommendation) and the owner's answer; dependent work started only after that answer.

**Limits:** Routine mechanics inside an approved design (names, file layout, test structure, tuning within the chosen design) are not key decisions and are not sent to the owner. Decide by category, not confidence: doubt applies only to whether a change is on the list; anything off it is settled from the goal, the rules or a reversible test and reported. Work that does not depend on the answer continues while waiting.

**Triggers:** a missing capability tempts you to move a feature onto another system or library; a plan proposes a 'recommended approach' that replaces something the owner approved; a change would alter how something the owner accepted behaves, looks or is operated; writing a handoff or plan that contains a scope, platform or implementation choice; choosing a target platform, public release, cost or ownership of code; several materially different designs exist for a product behaviour; a significant choice is sitting inside a long handoff

**Related:** [get-approval-before-cutting-or-substituting-the-result](../scope/get-approval-before-cutting-or-substituting-the-result.md), [ask-before-any-material-scope-expansion](../scope/ask-before-any-material-scope-expansion.md), [keep-existing-behaviour-unless-the-owner-removes-it](../scope/keep-existing-behaviour-unless-the-owner-removes-it.md), [own-design-and-routine-choices-show-one-result-not-a-menu](../decisions/own-design-and-routine-choices-show-one-result-not-a-menu.md)

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a game prototype, a handoff switched the player to a third-party physics library's movement controller under the heading 'proposed implementation choice, not an owner quotation', after the agent had itself recommended keeping the in-house one. Five more demos were built on it, losing crouch, and the owner found out weeks later that they were broken.
- In a flight game, one work panel moved the aircraft's centre of gravity 0.20 m aft with no recorded owner decision; the README then claimed a flat spin that rested on it, and the next panel found the aircraft unstable and moved it back.
