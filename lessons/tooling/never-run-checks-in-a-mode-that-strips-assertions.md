# never-run-checks-in-a-mode-that-strips-assertions

**Rule:** Run assertion-based checks in a mode that keeps assertions (Python without -O or PYTHONOPTIMIZE, C and C++ without NDEBUG, Java with -ea); a mode that strips them lets every check pass silently.

**Why:** With assertions stripped, a gate built from them reports success without checking anything.

**Check:** The command lines and build settings that run checks keep assertions on: no python -O, no PYTHONOPTIMIZE in the environment, no NDEBUG in the check build.

**Triggers:** running a verification or gate script; a check relies on assert statements; optimising interpreter or build flags; writing a command line that runs a check script; running checks against a release build

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** advice
