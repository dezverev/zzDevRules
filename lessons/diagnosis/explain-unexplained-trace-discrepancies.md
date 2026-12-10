# explain-unexplained-trace-discrepancies

**Rule:** Never ignore an unexplained discrepancy in a live trace; when a measured value differs from what its parts should sum to, find out why before accepting it, even when it looks better than expected.

**Why:** A number that beats the model of the system is as much a bug signal as one that misses it: investigating a latency 16 ms tighter than its parts exposed a clock bias bug.

**Check:** Every accepted measurement that disagrees with the sum of its parts has a written explanation, or is reported as unexplained.

**Triggers:** a measured latency is better or worse than expected without explanation; trace numbers do not add up; tempted to accept a good-looking number without understanding it; a live trace disagrees with the model of the system

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a networked game, the live lag measurement sat 16 ms tighter than network transit plus the target delay; investigating it exposed a one-timestep forward bias in the presentation clock.
