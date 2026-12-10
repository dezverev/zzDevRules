# treat-a-timeout-as-a-bug-not-a-wait

**Rule:** Set command timeouts from measured cost; when a build or test times out or exceeds its budget unexpectedly, stop and find what is rebuilding or blocking instead of raising the timeout and retrying.

**Why:** A long timeout is a promise to wait for the wrong command: a 3000 s timeout only hid an 18-minute wrong-scope rebuild, and a 120 s timeout retried at 600 s kept the owner waiting until they interrupted.

**Check:** State the measured baseline cost, what was rebuilding or blocking (CPU, lock, I/O or cache traversal) from the log and the live process, and why the scope was required whenever a run was genuinely long; then resume the original task.

**Limits:** A warm cache, workaround or direct compiler call is not a durable fix, and a later fast run does not prove the cause was fixed; the investigation does not cancel the requested feature.

**Triggers:** a build or test command timed out; about to rerun a command with a longer timeout; about to set a long timeout for a build or test; a check takes minutes for a small change; the build or test loop got much slower than before; blaming the hardware or the language for slow builds

**Related:** [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md), [size-verification-to-what-the-diff-touches](../verification/size-verification-to-what-the-diff-touches.md), [serialize-contending-builds-and-time-runs-alone](../tooling/serialize-contending-builds-and-time-runs-alone.md), [measure-disk-and-cache-growth-around-builds](../git-and-machine/measure-disk-and-cache-growth-around-builds.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- After an 18-minute command run under a 3000-second timeout, the owner asked why such timeouts were being used at all and why the run took 18 minutes.
- During a routine feature integration an incremental check timed out at 120 s and was retried with 600 s instead of investigated; the owner interrupted at 6m39s, with 1,022,475 files in the dependency build directory.
