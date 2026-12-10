# powershell-51-chain-with-exit-code-checks

**Rule:** In Windows PowerShell 5.1 never chain commands with &&; chain with an explicit exit-code check such as '; if ($LASTEXITCODE -eq 0) { ... }' or '; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }'.

**Why:** Windows PowerShell 5.1 rejects && with a parse error, so bash habits fail there.

**Check:** Multi-step command lines for PowerShell 5.1 contain no && or ||, and each native command's exit code is checked before the next one runs.

**When:** Windows PowerShell 5.1 shells.

**Triggers:** chaining a build and a run command in PowerShell; writing a multi-step command line for Windows; chaining cargo build and test commands on Windows; a command fails with a parser error at &&; copying a bash one-liner into PowerShell

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed
