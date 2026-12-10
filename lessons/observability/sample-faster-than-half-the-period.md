# sample-faster-than-half-the-period

**Rule:** Sample a probe, metric or trace faster than half the period of the behaviour it measures; slower sampling aliases a fast oscillation into a fake slow trend.

**Why:** An undersampled signal looks like a different, slower behaviour, and the false trend then gets diagnosed as real.

**Check:** The sampling interval is stated beside the shortest period of interest and is less than half of it.

**Triggers:** writing a probe or periodic sampler; choosing a telemetry or metrics scrape interval; a trace shows an unexpected slow drift; a probe shows motion that looks overdamped or creeping; downsampling a recorded signal

**Related:** [watch-long-enough-for-the-failure](../diagnosis/watch-long-enough-for-the-failure.md)

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A probe sampling a boat's heave every 2.0 seconds against a 1.84-second period aliased into a fake 'overdamped creep'.
