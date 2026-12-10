# first-checkpoint-is-the-requested-thing-running

**Rule:** Make the first owner checkpoint the requested thing running in the real product with every named part present; thin, stubbed or hard-coded is fine, a missing or known-failing named part is not.

**Why:** Otherwise days of layers, pipelines, reviews and tests produce careful work nobody can open, or a build that starts but cannot do the promised thing.

**Check:** The plan's first owner checkpoint is a running build of the real product containing every named part, with what is deliberately deferred written down; the handoff's first line names any requested action known to fail.

**Limits:** Showing early is not careless engineering: it must not crash or hang, existing features keep passing their own tests, nothing may damage the owner's machine or data, and claims describe what really ran. A labelled stand-in does not replace a requested real asset later. An unrelated demo, a static screenshot or a disconnected control is not a thin version.

**Triggers:** starting any requested feature, page, service, demo or experiment; writing a plan whose first phases are formats, loaders, precomputation or refactors; the request names several parts; one requested action still fails but the rest works; using a stand-in for a requested asset or component; many commits in and the requested thing still cannot be opened

**Related:** [only-launch-blockers-delay-the-first-owner-checkpoint](../delivery/only-launch-blockers-delay-the-first-owner-checkpoint.md), [progress-is-runnable-behaviour-not-artifacts](../claims-and-status/progress-is-runnable-behaviour-not-artifacts.md), [show-one-finished-candidate-not-a-partial-with-a-question](../delivery/show-one-finished-candidate-not-a-partial-with-a-question.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Asked for one hall with three music rooms and doors, the agent produced 20+ commits (layout-as-value, an eight-combination reverb bake, an offline baker, frozen references, multi-reviewer reviews) and no window; nothing played from more than one speaker.
- A headless game simulation grew into many pieces with tests, digests, benchmarks, reviews and stacked PRs, and a milestone was announced complete; asked whether anything was playable, the answer was no.
- A window was shown that connected to the server but could not perform the promised action.
