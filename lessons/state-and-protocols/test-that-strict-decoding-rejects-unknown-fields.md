# test-that-strict-decoding-rejects-unknown-fields

**Rule:** For a strict wire or config format, keep a test that sends each message variant with an extra field and asserts it is rejected, and rerun it when upgrading the serialization library; a strictness setting may not apply to every variant shape.

**Why:** Under one library version (Rust's Serde 1.0.229), internally tagged unit variants accepted extra fields despite the enum-level deny_unknown_fields annotation, so a strict format silently was not strict; empty struct variants (Manual {}) restored the check.

**Check:** A test sends each variant with an extra field and asserts it is rejected.

**Limits:** Do not assume the observation holds for every representation or library version; test the one you use.

**When:** Strict wire or config formats decoded by a serialization library.

**Triggers:** defining a strict tagged union for a wire or config format; relying on a deny-unknown-fields option; upgrading the serialization library; an extra field is accepted by a strict format

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed
