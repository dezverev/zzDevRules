# assert-events-and-state-not-incidental-values

**Rule:** In automation, wait on and assert events, state and mechanism-agnostic invariants (bounded waits for a state, extrema, a state dump behind each capture), never exact positions, tick counts, fixed sleeps or stored screen coordinates; wait until the app is ready before sending input.

**Why:** Incidental values break with every tuning or layout change and fixed sleeps race startup: input sent after a fixed sleep can be dropped while the app is still initialising, silently leaving a benchmark in the wrong view.

**Check:** Assertions key on events or state; every capture has a matching state dump; every wait is bounded; the hovered or focused target is asserted before every click; probes log a readiness signal (such as frames rendered) and capture the view before sending input or sampling.

**When:** Scripted end-to-end, UI or simulation checks.

**Triggers:** writing automation assertions for movement or layout; assertions keep going stale after layout or tuning changes; capturing at a fixed time or after a sleep; clicking UI at fixed pixel positions; verifying behaviour over time such as waves, scrolling or suspension; sending input to a browser or app right after launch; benchmark numbers look suspiciously light

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Assertions pinned to positions within 2 cm and to a blocked-frame count killed five automation runs as the movement model changed.
- Old UI automation broke on clicks when a toolbar grew one row taller, and recorded positions went stale twice during polish; the next suite asserted the hovered element before every click.
- A 155-step wave check put a state dump behind all 24 captures; turning the image strip into numbers exposed a stale-value bug that no single screenshot could show.
