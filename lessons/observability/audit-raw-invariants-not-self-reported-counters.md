# audit-raw-invariants-not-self-reported-counters

**Rule:** Do not trust summary counters written by the same author or code as the system they judge: compute invariants over every raw sample (net change versus accumulated total, distinct transitions, full min and max) and give reviewers the raw data.

**Why:** Summary counters written alongside the logic they check share its blind spots, so they report zero violations while the raw samples show them.

**Check:** Invariants are computed over all live samples, not a subset of states or ticks, and the raw arrays are handed to the reviewer.

**Triggers:** a telemetry or simulation summary reports zero violations; writing quality metrics for an algorithm, agent or simulation; a counter samples only some states or ticks; an accumulated total is used as evidence of progress; the same agent wrote the system and its success metric

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a VR squad-AI prototype, a floating-frames counter read 0 while raw ticks showed 6.5–9.7 cm vertical pops, a stuck-oscillation counter read 0 while a 17-reversal wall grind counted as 18.08 m of travel, and re-picking the same cover spot counted as a new take every tick.
