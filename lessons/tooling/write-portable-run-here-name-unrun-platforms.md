# write-portable-run-here-name-unrun-platforms

**Rule:** Write every script, command and instruction to run on all of the repo's target platforms, run it on the machine at hand, and name the platforms and backends it has not run on.

**Why:** Something only one platform can run is not finished, and supported and verified are different facts.

**Check:** Script headers and the handoff carry 'ran on:' and 'not yet run on:' lines; nothing unrun is handed over as verified, and a compile for another platform or backend is not reported as a run.

**Limits:** A run on every platform is not a condition of a change: platforms catch up when work moves there or the owner asks. Which platforms are supported is the owner's choice; do not reopen it.

**When:** Repos that target more than one platform.

**Triggers:** writing a gate script or helper on one OS; writing a handoff with commands; about to write a platform-only instruction (such as 'in Git Bash' or 'stop if the machine is not Windows'); claiming cross-platform support; code compiles for another backend but was never run there; making a run on all platforms a condition of finishing

**Related:** [never-hand-over-an-unrun-command](../claims-and-status/never-hand-over-an-unrun-command.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- For a game targeting Windows, Linux and macOS, an agent wrote PowerShell and bash using tasklist, .exe paths, gawk, GNU timeout and mapfile, and its handoff's first step was to stop if the machine was not Windows x64; of eight helper scripts one ran on the Mac.
- Everything had run on one Windows machine with Vulkan, while the manifest carried DX12 and Metal backends and Linux and macOS code with no recorded run.
