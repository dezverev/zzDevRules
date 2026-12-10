# size-verification-to-what-the-diff-touches

**Rule:** Size verification to the diff: a docs-only change gets a read, link checks and a diff review; a narrow code change gets its package's focused tests and one real-path witness; full gates only for broad changes, releases or explicit requests.

**Why:** Whole-repository gates for narrow changes cost far more than they add, and the owner pays for the wait.

**Check:** List the checks run and why they cover the changed paths; if the full gate ran, say why the change was repository-wide (dependency bump, shared module, format change); name anything left out and why.

**Limits:** Never skip a test that exercises the changed path; mandatory safety, correctness and review gates, and a full gate once before the PR where the repo requires it, still run.

**Triggers:** about to run the whole workspace's tests or linter for a one-package change; deciding which checks to run before a commit; a documentation-only change and considering launching the app; a stage just ended and you want to rerun everything; about to turn one scenario into a device, site or user-count matrix; about to build again after a successful check; setting a long timeout on a verification command

**Related:** [write-the-finish-line-from-the-diff-before-verifying](../scope/write-the-finish-line-from-the-diff-before-verifying.md), [stop-at-the-agreed-result](../scope/stop-at-the-agreed-result.md), [treat-a-timeout-as-a-bug-not-a-wait](../tooling/treat-a-timeout-as-a-bug-not-a-wait.md), [scope-limits-never-skip-basic-correctness](../verification/scope-limits-never-skip-basic-correctness.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A change to one Rust crate was verified with cargo test and cargo clippy across the whole workspace in a cold dev profile, compiling ten apps twice; it took over 18 minutes under a 3000 s timeout and the owner objected.
