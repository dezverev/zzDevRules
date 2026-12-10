# keep-captures-and-logs-private-and-minimal

**Rule:** Collect the minimum evidence: never put credentials, tokens, unneeded network addresses, other users' data or whole static datasets in logs, recordings or attachments, and keep camera imagery and raw logs uncommitted and unpublished by default.

**Why:** Convenience logging exposes secrets and other people's data, and camera imagery, device identifiers, host configuration and receipts can be sensitive.

**Check:** Each logged or recorded field has a stated reason; no credential or token appears in logs, recordings or attachments; raw logs and camera captures sit outside tracked and published paths.

**Triggers:** adding fields to a network or session log; recording sessions or dumping world or database state; capturing camera or headset imagery; attaching runtime state to a test report; extracting reusable code from a private deployment; about to commit evidence files

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** advice
