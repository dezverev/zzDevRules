# build-scripts-fail-loudly

**Rule:** Make build and generation scripts fail loudly: no swallowed exceptions, assert that each step did something (non-zero counts, called helpers exist, limits hold on every variant), make sure the host tool exits non-zero when the script fails, and check the output file changed.

**Why:** Silent failures ship stale or broken output that only shows up rounds later, in review.

**Check:** The script logs per-step counts and asserts them; a deliberately failing script makes the command exit non-zero; after a run the output's timestamp and size changed and no stray files appeared in the repo.

**Limits:** Use only documented command-line flags; an invented flag may be read as an input.

**Triggers:** writing try/except around a generation step; running a tool's embedded script interpreter from the shell; a batch run succeeded but the output is wrong or unchanged; one script exports several sizes or variants; stray output files appear in the repo root; calling helpers from another module

**Related:** [assert-scripted-edit-targets-match-once](../tooling/assert-scripted-edit-targets-match-once.md), [count-only-checks-that-ran-and-passed](../verification/count-only-checks-that-ran-and-passed.md), [exit-code-parity-and-log-cleanliness-are-separate-checks](../testing/exit-code-parity-and-log-cleanliness-are-separate-checks.md), [settle-facts-with-direct-probes](../grounding/settle-facts-with-direct-probes.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Blender was invoked without its Python exit-code flag or an output path, so script errors exited 0 and stray files landed in the repo root while the build embedded stale assets.
- A mesh-bridging call raised a TypeError that a bare 'except: pass' swallowed, leaving gaps at knees, elbows and wrists that took several visual review rounds to find.
- An invented --quit flag was read by Blender as an input filename.
