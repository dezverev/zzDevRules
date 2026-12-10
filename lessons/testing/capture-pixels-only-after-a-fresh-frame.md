# capture-pixels-only-after-a-fresh-frame

**Rule:** Before a pixel capture after an action, let the product render at least once more and require a fresh presented frame; a passing state assertion, a queued draw, an advancing simulation or recorded data does not prove the change became visible.

**Why:** A capture can return the last frame shown rather than the new state, and a run that looks clean in an error-only log filter can still be failing with warnings.

**Check:** The script advances after the change and asserts increasing captured frame IDs (or another fresh-frame signal); logs are inspected at warning level, not only errors.

**Limits:** Suppressing a warning is not recovering from it.

**When:** Automation that captures rendered output after an action.

**Triggers:** writing a script that captures pixels after an action; a state assertion passes but the capture looks unchanged; capturing immediately after a state wait or while paused; the simulation advances so rendering seems fine; the log filter shows no errors for a graphics run; claiming visible motion from recorded data

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a city-building game, a powered relay was present in the simulation but the first capture was byte-identical to the dark frame, because the capture took the last presented frame.
- During optimisation work, warning-only GPU submission failures were missed because the logs were filtered for errors only.
