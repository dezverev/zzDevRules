# preserve-bytes-when-scripts-write-text

**Rule:** When a script writes text files, set UTF-8 explicitly, keep each file's line endings, avoid writers that add a BOM (such as Windows PowerShell's Set-Content -Encoding utf8), write backslash paths as raw or escaped strings, and scan the output for control characters.

**Why:** Default encodings and newline handling differ by platform, so a small scripted edit can change every byte of a file or plant invisible characters.

**Check:** git diff --stat after the scripted write shows only the intended lines, and a scan of the written files finds no control characters or BOM.

**When:** Scripts that write text files, especially on Windows.

**Triggers:** rewriting source files from a script on Windows; editing CRLF files with a script; rewriting a file from a shell command; writing Windows paths into generated docs or code; about to commit text a script generated; git diff shows the whole file changed after a small scripted edit

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Python's write_text without an encoding wrote cp1252 bytes and CRLF line endings into Rust and WGSL sources.
- A builder script picked up a BOM from Set-Content -Encoding utf8, and Python's newline handling turned a CRLF file into LF, so the diff became the whole file.
- An unescaped Windows path in a Python string turned \7 into a BEL control character in two docs.
