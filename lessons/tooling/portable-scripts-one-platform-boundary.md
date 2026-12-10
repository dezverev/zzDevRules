# portable-scripts-one-platform-boundary

**Rule:** Write launchers, scripts and config portably, with platform differences at one narrow boundary: join paths, use the platform's executable suffix and relative paths, and avoid drive paths, platform kill commands and tools or flags only one platform has (in shell scripts, POSIX forms that bash 3.2 accepts and no GNU-only flags).

**Why:** Platform-specific commands and paths leave scripts unusable elsewhere, and local absolute paths hide what a project really depends on.

**Check:** Each command is checked against the repo's portability notes before commit; commands only one platform has (in shell scripts: sed -i, readlink -f, timeout, mapfile, gawk) appear only inside the platform boundary.

**Limits:** Inside the platform boundary a platform-specific command is fine; machine paths in provenance records are historical facts, not configuration.

**Triggers:** writing a launcher or helper script; writing a shell script that must also run on macOS; using a command or flag only one platform's tools accept (such as sed -i or readlink -f); building a path with backslashes, a drive letter or .exe; adding a path to config; creating per-OS launcher scripts; hard-coding a GPU or platform backend

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A Windows-only helper became the only way to run a supposedly cross-platform game, and local absolute paths hid what it depended on.
