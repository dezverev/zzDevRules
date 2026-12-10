# cargo-one-warm-target-and-lean-profiles

**Rule:** In Cargo workspaces, build, test and measure in the existing warm profile and the one shared target directory with the committed lean profiles; don't drop to a cold dev build, add profiles or target directories per probe or branch, or turn full debug info or incremental on globally.

**Why:** Each new profile or target directory is a cold rebuild of every dependency, and extra profiles and targets helped compiler caches grow to about 60 GiB and 21 GiB; a dev result is also not the build the owner runs.

**Check:** Commands name the workspace's profile and shared target directory; any profile or debug-info change comes with a disk measurement; full symbols are scoped to one named package with its expected footprint and a cleanup plan.

**Limits:** Never disable debug assertions, overflow checks, validation or tests to save time or space. Code whose optimised build has behaved differently from dev (for example GPU shader code) is tested in both profiles.

**When:** Rust/Cargo workspaces.

**Triggers:** running cargo test or clippy without the workspace's profile; creating a new target directory for an experiment; adding a Cargo profile for a probe, pin or branch; a check triggers a cold full dependency rebuild; turning on full debug symbols or incremental compilation for an investigation; builds are filling the disk; editing Cargo profiles

**Related:** [measure-in-an-optimised-build-and-show-which-binary-ran](../performance/measure-in-an-optimised-build-and-show-which-binary-ran.md), [run-correctness-tests-in-the-optimised-profile](../testing/run-correctness-tests-in-the-optimised-profile.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** owner-stated
