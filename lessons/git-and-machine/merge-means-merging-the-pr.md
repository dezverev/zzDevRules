# merge-means-merging-the-pr

**Rule:** Deliver every merge to main through a pull request: work on a branch, push it, open a PR and merge it there, then verify the merge is in origin/main; never commit, push or merge to main directly.

**Why:** A clean tree with local main ahead of origin/main looks done while nothing is delivered, and pushing main or rewriting history to hide it risks losing work and skips review.

**Check:** The report gives the PR URL, its state MERGED (gh pr view), and git merge-base --is-ancestor <merge-commit> origin/main exiting 0.

**Limits:** 'Open a PR' stops before merge, and neither request includes deployment. This holds in a brand-new repo too. Never bypass branch protection, reset away local work or rewrite history to hide a direct push; if work landed on local main, move its commits to a feature branch and deliver them by PR.

**When:** Repositories whose main branch is shared through a host with pull requests.

**Triggers:** the owner says merge this; work is committed or merged on local main; local main is ahead of origin/main; about to push main directly; tempted to reset main to clean up; about to report work as delivered

**Related:** [each-authorisation-covers-only-the-step-it-names](../scope/each-authorisation-covers-only-the-step-it-names.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** advice
