# measure-in-an-optimised-build-and-show-which-binary-ran

**Rule:** Take performance numbers only from an optimised build (release, production or profiling, never debug or development mode), and make the program show which build actually ran (optimisation level, assertion state) at startup and in its diagnostics.

**Why:** A launcher or default command can silently run an unoptimised build, and its numbers then disagree with the official measurements for reasons that have nothing to do with the code.

**Check:** Startup output and any diagnostics display show optimisation level and assertion state; every reported number names its build profile.

**Limits:** Do not infer optimisation from assertion state (a profiling build can keep assertions with release optimisation); a release build of a launcher does not choose its child process's build profile.

**Triggers:** the owner reports a number that disagrees with profiling; launching through a launcher, script or alias; about to take performance numbers; running the default build or run command without a profile; handing the owner a debug build to judge speed or responsiveness

**Related:** [check-the-witness-is-valid-for-this-build-and-mode](../verification/check-the-witness-is-valid-for-this-build-and-mode.md), [build-in-the-existing-warm-profile-and-cache](../tooling/build-in-the-existing-warm-profile-and-cache.md), [measure-performance-on-the-exact-build-before-showing](../performance/measure-performance-on-the-exact-build-before-showing.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A demo's recommended interactive command launched an unoptimised build; the owner's on-screen overlay showed about 9.4 ms of CPU encoding while the official profiling runs were already optimised.
