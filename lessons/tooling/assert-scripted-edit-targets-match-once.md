# assert-scripted-edit-targets-match-once

**Rule:** Make scripted string-replacement edits fail loudly: use unique multi-line targets, assert each old string occurs exactly once before replacing, and re-read the file after any formatter run before the next edit.

**Why:** Short targets match more than one place, free-hand replacements miss silently, and formatters reflow code so exact strings stop matching.

**Check:** Each replacement asserted count == 1; grep or git diff --stat afterwards shows only the intended lines; the patched file still parses (the language's compile or syntax check); an editor tool gets a fresh read after any shell edit.

**Triggers:** editing a large source file by string replacement; patching a script of thousands of lines; the edit target is a common one-liner such as an early return; ran a formatter between scripted edits; an exact-string replace stopped matching; checking that an automated edit landed where intended

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A broad edit target matched three functions in one Rust simulation file.
- cargo fmt reflowed an array between scripted edits, and the next exact-string replace failed to match.
