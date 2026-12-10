# watch-long-enough-for-the-failure

**Rule:** State how long each check or reproduction watches and why that covers the failure's time scale; judge a change for a sustained symptom (drift, leak, queue growth, clock skew) only on sustained same-scenario A/B runs through the changed path.

**Why:** Short windows pass slow failures: a 20-second check passed a runaway that took minutes, and a 0.8-second window was named 'persists' when the effect stopped by itself within 4 seconds.

**Check:** The report states each check's watch window and why it is long enough; timing changes are backed by A/B runs with identical scenario and duration on the deployed changed path.

**Limits:** A window that only covers what momentum, buffering or a warm cache carries is not 'sustained'.

**Triggers:** writing a scenario for a slow drift, leak, divergence or long-session symptom; testing that a behaviour persists, holds or sustains itself; a short test window passed; users report problems only in long sessions; evaluating a timing, clock, scheduling or sync fix; naming a test 'sustained', 'stable' or 'holds'

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight simulator, a check watched 20 s after full power; the trim runaway it guarded against took minutes, ending 6.4 km lower after four.
- A test named 'persists on release' covered 0.8 s; a 20 s run showed the rotation stopping by itself in about 4 s, so coasting had been named persistence.
- In a networked game, five-minute soaks on a cloud server reproduced warps that a local run passed, isolating a scheduler that discarded overdue ticks; a bounded catch-up was accepted on an identical A/B soak.
