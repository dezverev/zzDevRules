# sync-and-check-branch-before-auditing-a-repo

**Rule:** Before auditing, citing or filing issues against any repository, fetch and confirm you are reading its synced default branch, not a feature branch or a stale checkout.

**Why:** Auditing an unsynced checkout reports state that no longer exists, and the error travels into tools and issues.

**Check:** For each repository, record the current branch (git branch --show-current) and the ahead/behind count against the remote default branch (git rev-list --left-right --count HEAD...origin/main), and cite the commit SHA.

**Triggers:** reading another repository's code to report its state; filing issues against other repositories; a local checkout may be on a feature branch; comparing dependency pins across repositories

**Related:** [branch-before-the-first-edit](../git-and-machine/branch-before-the-first-edit.md)

**Theme:** [Grounding: read the code and the brief before acting](../../index/grounding.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- One local checkout was on a work-in-progress branch 32 commits behind its remote main and another was behind on an old dependency pin; auditing them unsynced put stale pins into a tool and into two issue bodies.
