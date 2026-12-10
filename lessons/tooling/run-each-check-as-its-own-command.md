# run-each-check-as-its-own-command

**Rule:** Run each verification step (tests, linter, type check, build) as its own command, one at a time, and read each result; never chain them into one command line.

**Why:** The steps often build under different configurations, so a chained run can compile everything twice, and it hides which step was slow or failed.

**Check:** The verification log shows each command run on its own with its own duration and result.

**Triggers:** writing a verification or gate command line; about to chain test and lint commands with && (such as cargo test && cargo clippy); verification is slow and it is unclear which step; running the pre-PR checks

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- An 18-minute verification ran workspace tests and then workspace clippy in one command, so clippy compiled everything a second time and nobody could see which step was slow.
