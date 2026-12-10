# strict-serde-tagged-enums-use-empty-struct-variants

**Rule:** For internally tagged Serde enums with deny_unknown_fields, use empty struct variants (Manual {}) instead of unit variants, and keep a test that an extra field is rejected when upgrading Serde.

**Why:** Under Serde 1.0.229, internally tagged unit variants accepted extra fields despite the enum-level strictness annotation, so a strict wire or config format silently was not strict.

**Check:** A test sends each variant with an extra field and asserts it is rejected.

**Limits:** Do not assume the observation holds for every enum representation or Serde version; test the one you use.

**When:** Rust code using Serde internally tagged enums for strict formats.

**Triggers:** defining a strict internally tagged enum for a wire or config format; relying on deny_unknown_fields on a tagged enum; upgrading Serde; an extra field is accepted by a strict enum

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed
