# count-only-checks-that-ran-and-passed

**Rule:** Count a check as passed only if it executed and passed: ignored, skipped, zero-case, timed-out, missing or inconclusive results are not passes, and gates must exit nonzero on them while keeping their evidence.

**Why:** Tests that never run still let a gate print PASS, and a script that prints FAIL but exits zero turns a failure into a green run.

**Check:** Report executed counts for the changed path, each skipped test with its reason, blocked checks as unverified, and the outer gate's exit status rather than a nested summary file or a stitched-together continuation; the runner summary shows no ignored or skipped tests on the changed path.

**Limits:** Platform gates are for real OS or API impossibility, not inconvenience; when the hardware truly cannot run a required check, report it blocked, not passed, and do not substitute a mock for the unavailable device.

**Triggers:** a test needs a GPU, service, env var, directory or data and might skip; about to add an ignore attribute, early return or platform gate to a test; the test filter or gate summary shows zero run, ignored or skipped; a check timed out, was interrupted or returned non-numeric data; writing a verification, benchmark or gate script; a script prints FAIL but the run is green; combining results of an interrupted gate

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A workspace had 34 ignored tests, including GPU lighting, material, reflection and skinning readbacks; the gate printed PASS with 483 passed and 32 ignored, and the agent reported a pass, mentioning only the ignored count.
- A calibration command printed a failed 5% result but returned exit code zero.
- An audio test had timed out without a result and other timing-dependent tests had not run, yet the build was presented as a useful checkpoint.
