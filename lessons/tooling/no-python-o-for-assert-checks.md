# no-python-o-for-assert-checks

**Rule:** Run assertion-based Python checks with ordinary execution, never python -O or PYTHONOPTIMIZE, which strip assert statements so the checks pass silently.

**Why:** Under -O every assert is removed, so a gate built from asserts reports success without checking anything.

**Check:** Command lines that run check scripts have no -O flag, and the environment does not set PYTHONOPTIMIZE.

**Triggers:** running a Python verification or gate script; a Python check relies on assert statements; optimizing Python invocation flags; writing a command line that runs a check script

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
