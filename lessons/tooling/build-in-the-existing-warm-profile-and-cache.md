# build-in-the-existing-warm-profile-and-cache

**Rule:** Build, test and measure in the project's existing warm build profile and shared build directory (in Cargo, the one target directory and the committed lean profiles); do not drop to a cold debug build, add profiles or build directories per probe or branch, or turn heavy debug settings on globally.

**Why:** Each new profile or build directory is a cold rebuild of every dependency, and extra profiles and build directories helped compiler caches grow to about 60 GiB and 21 GiB; a debug result is also not the build the owner runs.

**Check:** Commands name the project's profile and shared build directory; any profile or debug-info change comes with a disk measurement; full symbols are scoped to one named package with its expected footprint and a cleanup plan.

**Limits:** Never disable debug assertions, overflow checks, validation or tests to save time or space. Code whose optimised build has behaved differently from the debug build (for example GPU shader code) is tested in both.

**When:** Projects with expensive builds and large build caches.

**Triggers:** running tests or lints without the project's usual build profile; creating a new build directory for an experiment; adding a build profile for a probe, pin or branch; a check triggers a cold full dependency rebuild; turning on full debug symbols or incremental compilation for an investigation; builds are filling the disk; editing build profiles

**Related:** [measure-in-an-optimised-build-and-show-which-binary-ran](../performance/measure-in-an-optimised-build-and-show-which-binary-ran.md), [run-correctness-tests-in-the-optimised-profile](../testing/run-correctness-tests-in-the-optimised-profile.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** owner-stated
