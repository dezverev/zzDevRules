# chain-commands-for-the-shell-that-runs-them

**Rule:** Chain commands in the syntax of the shell that will actually run them, checking each command's exit status before the next (Windows PowerShell 5.1 rejects && and ||: chain there with '; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }').

**Why:** Shells differ in chaining syntax and failure behaviour: Windows PowerShell 5.1 rejects && with a parse error, so habits from bash fail there.

**Check:** Multi-step command lines use syntax the target shell accepts (no && or || for Windows PowerShell 5.1), and each native command's exit code is checked before the next one runs.

**Triggers:** writing a multi-step command line; chaining a build and a run command on Windows; a command fails with a parser error at &&; copying a one-liner from one shell into another; not sure which shell or version will run the command

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed
