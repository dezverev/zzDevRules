# guard-rm-rf-variables

**Rule:** Never run rm -rf on a bare variable; write "${var:?}" so an empty or unset variable aborts the command.

**Why:** An empty or unset variable silently changes which path rm -rf deletes.

**Check:** Every rm -rf over a computed path in the script uses the ${var:?} form.

**When:** Bash and other POSIX shell scripts, including Git Bash.

**Triggers:** deleting a directory whose path is held in a shell variable; writing a cleanup step in a shell script; removing generated output from a script; scripting rm -rf over a computed path

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
