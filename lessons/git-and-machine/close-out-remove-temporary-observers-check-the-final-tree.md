# close-out-remove-temporary-observers-check-the-final-tree

**Rule:** At close-out keep useful product tests, remove temporary observers and probes (tracing, collectors, debug hooks), inspect the final diff including untracked files, and run checks scoped to that final tree.

**Why:** Temporary instrumentation left in place becomes unreviewed product code, and checks run on an earlier tree do not cover the delivered one.

**Check:** The final diff, untracked files included, was reviewed; temporary code is gone; the checks ran on the final tree.

**Limits:** Keep the observers' evidence; only their code goes. Do not rerun historical campaigns to bind every old claim to a new hash: confirm relevant code is unchanged or run the focused regression.

**Triggers:** finishing a debugging or measurement session; preparing a PR for merge; temporary tracing or collectors were added; about to report the work finished

**Related:** [evidence-belongs-to-the-build-it-ran-on](../verification/evidence-belongs-to-the-build-it-ran-on.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** advice
