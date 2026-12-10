# branch-before-the-first-edit

**Rule:** Fetch and verify origin/main and create a feature branch named for the outcome before the first edit and the first subagent dispatch, not before the first commit; never develop on main, and leave unrelated work untouched.

**Why:** Work done on main has no unit to compare, review or partly roll back, while origin/main moves underneath it.

**Check:** git fetch origin; git branch --show-current shows a branch named for the outcome; git status shows only this outcome's files, untracked included. If it is already too late: branch at HEAD, commit in coherent pieces and reconcile with origin/main.

**Triggers:** starting any task that edits files; about to dispatch a subagent; the implementation doc names a branch; noticing you are on main with uncommitted feature work; thinking it's uncommitted, so it doesn't matter; just a quick change on main

**Related:** [sync-and-check-branch-before-auditing-a-repo](../grounding/sync-and-check-branch-before-auditing-a-repo.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A feature was built on main across thirteen files plus an untracked asset tree, with five subagent dispatches and forty verification runs, although the implementation doc named the feature branch; the owner asked why no branch had been created.
