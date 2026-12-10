# review-high-value-work-with-independent-lenses

**Rule:** Review high-value designs, plans and diffs with three fresh, read-only reviewers, each given one lens; wait for all three, then check every blocker and major finding against its evidence before folding the confirmed ones into the artifact.

**Why:** One context that makes and certifies a high-value claim shares its own blind spots, reviewer findings are sometimes wrong, and editing before every lens returns invalidates their line references.

**Check:** The round, lenses, verdicts and the exact revision read are recorded in the artifact; unsupported findings are rejected explicitly; confirmed findings are folded into the artifact itself, not an errata file.

**Limits:** Three lenses can share a blind spot: tests, runtime validation and the owner's use decide, and reviewer consensus does not outvote a reproduced failure. Rule writing, postmortems, agent-instruction files and tiny edits are reviewed by their author. What each lens checks is project-specific (for example signs, units and frames in physics code, real-time callback safety, every build and input).

**Triggers:** a high-value plan, design or handoff is ready; the final diff of a new system is ready for a PR; review findings came back; the owner says 'review this'; the designated reviewer agent is unavailable and a general-purpose agent is at hand

**Related:** [an-undisclosed-key-decision-is-a-review-blocker](../review/an-undisclosed-key-decision-is-a-review-blocker.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** owner-stated
