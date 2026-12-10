# design-for-known-growth-not-a-singleton

**Rule:** For growth the owner has asked for or the reference already handles, ask what happens at 1 + N; simplify content and fidelity, but never hard-code a single instance that the next known instance will have to tear out.

**Why:** A system made smaller than the problem fails at the next known instance: in the cases below a multi-instance design was about to become one rectangle, and a control law was tuned around a single starting condition.

**Check:** The plan states the supported instance count, what the next known instance changes and what would be thrown away; a second instance is exercised through the same input path with a small focused test.

**Limits:** Not a licence for frameworks, plugin layers or universal abstractions: growth you imagine is not known growth. With one instance and no second requested, its constants stay where they are. 'Generalize later' must name the rewrite it defers.

**Triggers:** the first demo has only one instance of something (one site, room, tenant, device, emitter); proposing 'just hard-code it, there's only one'; saying 'we can generalize later'; the owner has said more instances are coming; replacing a reference's multi-instance system with a simpler one; tuning a control or default around the one starting condition

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- For a rain demo whose first bay had one canopy, with more canopies already confirmed by the owner, the plan replaced the reference's scene-derived cover system, which handled many roofs, with one shared roof rectangle.
- In a flight game, the auto-trim was a schedule extrapolated from the single launch equilibrium with a hard-coded zero-lift angle.
