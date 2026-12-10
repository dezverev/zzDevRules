# keep-fixed-rate-schedules-phase-locked

**Rule:** Schedule fixed-rate work on a phase-locked deadline (next += interval, with a small early margin), never as now − last ≥ interval or a deadline reset to now; where every period counts, run a bounded number of overdue periods; measure the achieved rate.

**Why:** A loop that checks elapsed time at its own cadence misses the threshold by a fraction and silently runs slower, and resetting the deadline on overrun permanently drops the missed periods; both show up downstream as apparent loss or rejected work.

**Check:** The scheduler advances its deadline by the interval rather than from now; the measured rate matches the configured one at each real host loop rate and through induced stalls.

**Triggers:** implementing a fixed send, tick or sampling rate inside a loop; the measured rate is lower than configured; periodic gaps appear in an arrival or event trace; writing a server tick or job scheduler; the host stalls and scheduled work falls behind; rate-limiting updates from a render or event loop

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A 60 Hz game client gated its 30 Hz network sends on now − last ≥ 33.08 ms, missed the threshold every other frame and fell to 20 Hz, which an adaptive delay then misread as 50% packet loss.
- A game server stepped once when overdue and then reset its deadline to now plus one tick; under cloud host stalls its authoritative rate fell as low as 54.8 Hz against an advertised 64 Hz, while keeping at most eight overdue steps held about 64 Hz through 30–96 ms stalls.
