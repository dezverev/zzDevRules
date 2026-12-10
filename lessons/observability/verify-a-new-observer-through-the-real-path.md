# verify-a-new-observer-through-the-real-path

**Rule:** Verify a new observer, report or recorder by running a known transition through the real path, checking its cause and outcome appear exactly once, testing the bound and overflow behaviour, and measuring its cost.

**Why:** Otherwise defects in the observer get mistaken for product behaviour.

**Check:** The handoff names the known transition checked, shows it recorded once with its cause, and gives the measured observer cost and the behaviour at the bound.

**Triggers:** finished adding telemetry, a report or a recorder; a new report shows odd or duplicated events; about to claim a diagnostic tool works; telemetry disagrees with what was seen in the running app

**Related:** [measure-observer-cost-against-a-matched-control](../performance/measure-observer-cost-against-a-matched-control.md)

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** advice
