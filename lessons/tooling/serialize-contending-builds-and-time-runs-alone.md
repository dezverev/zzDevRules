# serialize-contending-builds-and-time-runs-alone

**Rule:** When builds share one machine (yours, several agents' or a child's), run builds that contend for one lock or cache (such as a Cargo target directory) one at a time across every agent, and every timing or benchmark run alone on an idle machine; lock contention is an orchestration error, not a test failure.

**Why:** Parallel builds fight over the build-directory lock and look like test failures, and overlapping CPU or GPU work starves the program being measured.

**Check:** Running processes were checked before each build and each timing run; no two builds of the same workspace overlapped, including across subagents; every timing number came from a run alone on an idle, warmed machine; every wait had a bounded timeout.

**Limits:** Functional checks that produce no timing numbers may overlap; a deliberately chosen side-by-side comparison is one coordinated workload; heavy GPU jobs stay one at a time; inspect a hang instead of raising the timeout.

**When:** Several builds, agents or GPU jobs sharing one machine and its build caches.

**Triggers:** about to start a second build while one is running; several subagents each running builds; running tests and a build at the same time to save time; a build is blocked waiting on a file lock; running a benchmark while something else uses the machine; starting a capture or render while an app or build is running; a check stalls with no output; retrying after an interrupted build

**Related:** [time-benchmarks-alone-on-an-idle-warmed-machine](../performance/time-benchmarks-alone-on-an-idle-warmed-machine.md), [close-only-what-you-launched](../git-and-machine/close-only-what-you-launched.md), [treat-a-timeout-as-a-bug-not-a-wait](../tooling/treat-a-timeout-as-a-bug-not-a-wait.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- On a shared workstation, parallel Cargo jobs fought over locks and showed up as test failures.
