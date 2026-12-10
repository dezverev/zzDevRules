# exactly-once-outcomes-with-stable-event-ids

**Rule:** Make each discrete outcome happen exactly once: give actions and one-shot effects stable identities, deduplicate them on retry, replay and reconciliation, emit one transition per terminal event, and let restart or re-entry carry nothing over that can fire again.

**Why:** Double-processed or dropped outcomes corrupt everything downstream (counts, balances, progression), and a one-shot effect replayed after a rewind or retry happens twice; a count that is doubled or missing is the first suspect when a flow misbehaves.

**Check:** Each one-shot event carries a stable ID and its consumers keep a processed set; tests show a retry, replay or reconciliation emits no second effect, one action affects each target at most once, and a restart leaves no old targets, timers or pending effects.

**Triggers:** implementing retries, replays or client reconciliation; processing completions, deaths, payments or other terminal events; an effect plays or applies twice after a correction or retry; writing restart, reset or next-stage flow; a count is doubled, or a flow never ends or ends early; one action affects the same target on consecutive steps

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** advice
