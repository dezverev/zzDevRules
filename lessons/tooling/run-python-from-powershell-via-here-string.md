# run-python-from-powershell-via-here-string

**Rule:** From PowerShell, run Python snippets through a single-quoted here-string piped to python (@' ... '@ | python -) or a scratch .py file, never inline python -c with escaped quotes, and pass -B so __pycache__ stays out of the repo.

**Why:** Inline python -c snippets with escaped quotes repeatedly failed in PowerShell until switched to single-quoted here-strings, and Python without -B writes __pycache__ into the repo's script folders.

**Check:** Snippets ran from a here-string or a file, and no __pycache__ folder appears in git status.

**Limits:** Patch scripts that edit files go in a scratch .py file, not a here-string.

**When:** Windows PowerShell sessions.

**Triggers:** running an inline Python snippet from PowerShell; a python -c command fails with quoting errors; running repo Python scripts on Windows; __pycache__ folders appear under scripts/ or tools/

**Related:** [run-sibling-python-without-writing-pycache](../git-and-machine/run-sibling-python-without-writing-pycache.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed
