# always-on-logs-record-transitions-not-every-tick

**Rule:** Make always-on logs record a component's real state transitions as spans with bounded entry and exit reason codes plus session summaries; keep per-tick or per-request measures in memory, and put full-state capture in a separate recording with explicit activation, schema, budget and stop policy.

**Why:** A full-state dump every tick costs megabytes per minute and still does not say what the component was doing, while a ban on wasteful logging misapplied to a deliberate recorder removes data a replay needs.

**Check:** The timeline reads without reconstructing state; no event family is emitted once per tick; every transition carries a bounded reason code; the handoff says whether new output is always-on or a recording, how it is activated, its budget and its stop behaviour.

**Limits:** Per-tick observation into fixed-size in-memory accumulators is fine, and a low-rate checkpoint (seconds, not ticks) is allowed for long spans and crash recovery. Per-tick capture is right for a deliberate recording, but a recorder's fidelity does not make its cost acceptable for always-on output.

**Triggers:** adding logging to understand an agent, worker or state machine's behaviour; about to write full state or snapshots every tick or request; an analysis log grows by megabytes per minute; someone cites a logging-size rule against a deliberate recorder; building replay, training or deep-reconstruction capture; deciding whether new output is always-on or opt-in

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A game's bot-observability attempt wrote a complete world frame every 64 Hz server tick: 9,072 records and 17.6 MB for a 141.7-second session that still did not say what the bot was doing; it was reverted before acceptance.
- A ban on wasteful always-on logging was wrongly applied to an intentional replay recorder.
- A multiplayer game retired its always-on per-tick bot log in favour of an opt-in recording that stores full world state every tick for replay and bot training, with behaviour summaries derived offline.
