# write-patch-scripts-to-files-not-heredocs

**Rule:** Write patch scripts to a file (with the editor tool or in a scratch directory) and run it; never embed them in a shell heredoc.

**Why:** Heredocs break on apostrophes and quoting and mangle backslashes, so patch scripts in them repeatedly fail or write the wrong text.

**Check:** The patch ran from a script file, and git diff shows only the intended lines.

**Limits:** Making the edit directly with the editor tool is the other sound option; the rule is against heredocs, not against scripted edits.

**When:** Applying scripted edits from a shell (bash, Git Bash or PowerShell).

**Triggers:** patching source files with an inline Python script from bash; a patch script contains \u escapes, quoted strings or Windows paths; running a long multi-line edit through a heredoc; a heredoc-driven edit failed to parse or wrote the wrong text; batch-editing a large script from the shell

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A long Python edit embedded in a bash heredoc broke on quoting.
- Shell heredocs mangled backslashes (\u{..} escapes, \") in patch scripts five times.
