# exit-code-parity-and-log-cleanliness-are-separate-checks

**Rule:** Treat exit code, output completeness, output parity and log cleanliness as separate checks; scan the complete process output, since native libraries can log around the app's logger, and assert known warnings exactly so a new one stands out.

**Why:** Each can pass while another fails, and an unasserted known warning makes a new real warning look like the usual noise.

**Check:** The report gives each of the four results separately; the log scan covers the whole stdout and stderr of every process; each known warning is asserted by exact text and count.

**Limits:** Matching outputs from two paths can mean both share the same defect.

**Triggers:** a run exited 0; comparing outputs between two implementations or paths; checking a run for validation errors; a known warning appears on every run; triaging log output after a change

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A rendering run exited zero and its images matched while the Vulkan validation layer logged errors.
- In a boat game, a lighting module emitted exactly one known out-of-range warning per process and nothing asserted it, so a new real warning would read the same as the noise.
