# one-outcome-per-branch-or-pr

**Rule:** Keep separate outcomes in separate commits or branches (a dependency repin apart from a feature, one owner-tested feature per PR) so each can land alone and proof of it working stays one-to-one with merged code.

**Why:** A mixed diff has no unit for review or rollback, and a PR bundling several features lets the untested ones merge on the strength of the one the owner tried.

**Check:** Each commit or PR has one outcome in its title and only that outcome's files; each feature in a PR has its own live check.

**Triggers:** doing a dependency repin during a feature; the session touches unrelated files along the way; about to commit a mixed diff; adding several features or modes in one branch; the owner will test only one of the changed features

**Related:** [no-behaviour-change-rides-in-unrelated-work](../scope/no-behaviour-change-rides-in-unrelated-work.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- An uncommitted diff on main mixed a dependency repin, constant changes in five other apps, a new guide and the feature, so review had no unit.
- One PR bundled three VR scenes; once the owner focused on one, the other two merged without a live headset run.
