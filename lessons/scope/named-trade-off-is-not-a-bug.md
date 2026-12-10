# named-trade-off-is-not-a-bug

**Rule:** Do not 'fix' a named, accepted trade-off or quirk (latency compensation, a deliberate leniency, an approved inconsistency) because it looks wrong or inconsistent in code; change it only for a user-facing problem or an owner decision.

**Why:** An accepted trade-off removed as a 'bug' can pass every test and still take away behaviour users rely on.

**Check:** The code's design notes were read first; the change names the user complaint, reproducible bad outcome or owner decision behind it, and if still recommended, says what users will notice and waits for the owner.

**Limits:** Behaviour may still change for a real user problem or an owner decision; outcomes the owner rejected are not protected.

**Triggers:** an audit finds behaviour that is unrealistic or inconsistent but was accepted; an outcome depends on latency or timing; a cleanup finds an apparent bug in core behaviour; approved quirks look like inconsistencies in code; a protected value lies in the path of a fix

**Related:** [sort-design-accidents-and-quirks-when-porting](../reuse-and-dependencies/sort-design-accidents-and-quirks-when-porting.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- During a dead-code cleanup in a multiplayer game, the agent called the latency-dependent rocket-jump kick a bug and resolved it at the shooter's present position; it passed unit tests and a LAN check and was deployed, then reverted when the owner found rocket jumps delayed and untimeable.
- In a driving game, approved quirks (rear tyres with 10% more grip, speed-tapered steering lock, an 8% trigger deadzone, brake-to-reverse) look like inconsistencies in code but were driven and approved by the owner.
