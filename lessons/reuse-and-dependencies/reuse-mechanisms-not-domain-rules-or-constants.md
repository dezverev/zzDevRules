# reuse-mechanisms-not-domain-rules-or-constants

**Rule:** Reuse a reference codebase's mechanisms and infrastructure, not its domain constants, controls, mappings, product rules or demo scaffolding; when two references have different contracts, choose one lineage and never merge both into one module.

**Why:** Domain values and rules belong to their domain: carried into another one they produce nonsense output or turn the product into a different one.

**Check:** The handoff names what was reused and what was deliberately not taken; domain values are checked against the target's real measurements or the target product's source.

**Triggers:** the task says to pattern a system on another repo; copying tuning values from a different object or product; reusing input or controller code from another product; the copied code supports a feature the target lacks; two reference apps both have a version of the system; about to copy a whole demo directory

**Related:** [ground-models-in-primary-sources](../grounding/ground-models-in-primary-sources.md), [do-the-task-as-asked-without-reframing](../scope/do-the-task-as-asked-without-reframing.md), [product-identity-is-the-owners-choice](../decisions/product-identity-is-the-owners-choice.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A driving game's tyre-squeal frequencies (640-1,420 Hz) were copied onto tennis shoes with an added chirp, producing chainsaw static and cartoon squeaks; published research puts shoe squeaks at 3.5-5.5 kHz. The sound infrastructure was the part worth reusing.
- An MMO adopted a first-person shooter's controls because that implementation was convenient and already ran.
