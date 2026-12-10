# guard-recursive-deletes-of-computed-paths

**Rule:** Never run a recursive delete on a path built from a variable that may be empty or unset; make an empty value abort the command (in POSIX shells, rm -rf "${var:?}"; elsewhere, assert the path is non-empty first).

**Why:** An empty or unset variable silently changes which path a recursive delete removes.

**Check:** Every recursive delete over a computed path aborts on an empty value (the ${var:?} form in shell scripts).

**Triggers:** deleting a directory whose path is held in a variable; writing a cleanup step in a script; removing generated output from a script; scripting a recursive delete over a computed path

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
