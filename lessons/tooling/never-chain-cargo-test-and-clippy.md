# never-chain-cargo-test-and-clippy

**Rule:** Run cargo test and cargo clippy as separate commands, one at a time, reading each result; never chain them in one command line.

**Why:** They are separate compiler configurations, so a chained run compiles everything twice and hides which step was slow or failed.

**Check:** The verification log shows each command run on its own with its own duration and result.

**When:** Rust/Cargo repos.

**Triggers:** writing a verification or gate command line for a Rust repo; about to run cargo test && cargo clippy; verification is slow and it is unclear which step; running the pre-PR checks

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- An 18-minute verification ran workspace tests and then workspace clippy in one command, so clippy compiled everything a second time and nobody could see which step was slow.
