# run-multi-line-code-from-a-file

**Rule:** Put multi-line or quote-heavy code you run through a shell, and every patch script, in a scratch file and run that file; never pass it inline to an interpreter (-c, -e) with escaped quotes or embed a patch script in a heredoc, and keep single-quoted here-strings for short read-only snippets.

**Why:** Shell quoting garbles embedded code: inline python -c snippets with escaped quotes failed repeatedly in PowerShell, and heredocs mangled backslashes and quotes in patch scripts five times, so they failed or wrote the wrong text.

**Check:** Patch scripts ran from a file, snippets from a file or a single-quoted here-string, and git diff shows only the intended lines.

**Limits:** Making the edit directly with an editor tool is the other sound option; the rule is against code inside shell strings, not against scripted edits.

**When:** Running code or scripted edits from a shell (bash, Git Bash, PowerShell).

**Triggers:** patching source files with an inline script from a shell; a script contains \u escapes, quoted strings or Windows paths; running a long multi-line edit through a heredoc; an inline -c or -e command fails with quoting errors; a heredoc-driven edit failed to parse or wrote the wrong text; batch-editing a large file from the shell

**Related:** [run-other-repos-tools-without-writing-into-them](../git-and-machine/run-other-repos-tools-without-writing-into-them.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A long Python edit embedded in a bash heredoc broke on quoting.
- Shell heredocs mangled backslashes (\u{..} escapes, \") in patch scripts five times.
