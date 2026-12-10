# exclusive-time-from-interval-union-and-missing-is-not-zero

**Rule:** Compute a profiler scope's exclusive time from the union of its direct children's intervals, not their sum, and record missing, skipped or unsupported measurements distinctly from a measured 0 (a missing-data flag or a mask of which slots were written).

**Why:** Summing overlapping children over-attributes time, and missing data that reads as zero (for example skipped timer slots returning stale timestamps) looks like a real measurement.

**Check:** Profiler output marks each value as measured or missing; a test with overlapping children and a skipped scope gives the union-based exclusive time and a missing marker, not 0.

**Triggers:** computing exclusive or self time from profiler scopes; child scopes overlap or run concurrently; writing profiler, timer or metrics output; a stage can be skipped in some frames or requests; some lanes, counters or optional metrics are missing

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** advice
