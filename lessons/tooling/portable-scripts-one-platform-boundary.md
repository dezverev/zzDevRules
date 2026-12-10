# portable-scripts-one-platform-boundary

**Rule:** Write launchers, scripts and config portably (path joins, the platform's executable suffix, relative paths, python3, bash 3.2 and POSIX forms; no drive paths, .exe assumptions, platform kill commands or GNU-only tools), with platform differences at one narrow boundary.

**Why:** Platform-specific commands and paths leave scripts unusable elsewhere, and local absolute paths hide what a project really depends on.

**Check:** Each command is checked against the repo's portability notes before commit; sed -i, readlink -f, timeout, mapfile and gawk do not appear outside the platform boundary.

**Limits:** Inside a helper's Windows branch, one powershell.exe -NoProfile -Command line is acceptable where Git Bash lacks a command (a .ps1 file is not); machine paths in provenance records are historical facts, not configuration.

**Triggers:** writing a launcher or helper script; writing bash that must also run on macOS; using sed -i, readlink -f, timeout, mapfile or gawk; building a path with backslashes, a drive letter or .exe; adding a path to config; creating per-OS launcher scripts; hard-coding a GPU or platform backend

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A Windows-only helper became the only way to run a supposedly cross-platform game, and local absolute paths hid what it depended on.
