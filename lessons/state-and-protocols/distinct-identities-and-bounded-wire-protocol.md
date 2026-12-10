# distinct-identities-and-bounded-wire-protocol

**Rule:** Model user or character, connection or session, entity, world or instance and epoch as distinct identities, and specify versioning, bounded decoding and queues, and sequence, duplicate and acknowledgement semantics; a client-supplied ID never proves ownership.

**Why:** A client preview mistaken for authority is a recorded failure pattern, and a reliable socket supplies neither idempotency nor ownership.

**Check:** The protocol spec lists each identity, the version field, decode and queue bounds and the duplicate and acknowledgement rules; the server checks ownership against session state, not a client-sent ID; an in-memory development session is never advertised as login, durable accounts or restart persistence.

**Triggers:** designing a wire protocol or session system; adding reconnect or guest resume; the server trusts an ID sent by the client; adding durable accounts or transactions; a decoder or inbound queue has no size bound; two kinds of identity share one field or type

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** advice
