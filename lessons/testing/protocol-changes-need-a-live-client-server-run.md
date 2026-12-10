# protocol-changes-need-a-live-client-server-run

**Rule:** Verify wire and protocol changes with a live client-server run through the real server logic, the actual codec, client ingestion and the serialized acknowledgement; a round trip through the same codec helper proves only the helper.

**Why:** Each side can agree with itself and still disagree with the other; joint tests across authority, codec, client ingestion and acknowledgement caught what server bookkeeping alone missed.

**Check:** The handoff names a live client-server run that exercised the changed messages end to end, in addition to any unit round trips.

**Triggers:** changing a network protocol, message schema or codec; only unit tests round-trip the codec; adding a field to a request, snapshot, input or acknowledgement message; a networked change is ready for handoff

**Related:** [networked-work-needs-real-clients-on-a-real-server](../verification/networked-work-needs-real-clients-on-a-real-server.md), [keep-oracles-independent-but-at-the-same-boundary](../testing/keep-oracles-independent-but-at-the-same-boundary.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed
