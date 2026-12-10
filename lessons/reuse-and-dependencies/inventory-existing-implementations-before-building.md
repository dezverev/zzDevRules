# inventory-existing-implementations-before-building

**Rule:** Before building, porting or rebuilding a system, find every existing implementation (in this repo, its libraries, other repos you can reach and any the owner names), record what each uniquely has, and build on or consolidate them; never add another.

**Why:** Unnoticed implementations multiply: a plan proposed a sixth version of a system that already existed five times in drifted forks, and a port that stopped at the first convenient adapter missed the capabilities the owner actually wanted and was rejected as useless.

**Check:** The handoff lists the existing implementations (every platform variant of each named reference) with paths and revision, what each has, which one the work builds on or consolidates, and which donor assumptions do not fit; a feature only one fork had is carried over, not silently dropped.

**Limits:** Per-app content (layouts, tuning values, data, assets) is data, not a system. A library not exporting something does not mean nobody has built it. Reuse does not waive boundaries: no edits in other repos, SDK installs or mutable path dependencies without authority.

**Triggers:** planning a new app that needs a system other apps already have; the owner says this already works in another repo; about to write a clean-room version of a system; the library doesn't export it, so I'll write a minimal version; starting networking, buffering or synchronization work; a handoff touches a system that may exist elsewhere

**Related:** [capability-claims-from-pinned-source](../grounding/capability-claims-from-pinned-source.md), [extend-the-repos-existing-helpers](../reuse-and-dependencies/extend-the-repos-existing-helpers.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- When a combined-scene game app was planned, player movement already existed five times across apps in drifted forks; the plan proposed a sixth clean-room movement package without noticing the five.
- For a VR pistol's audio, an agent inspected only a shooter's flat local-player sound and its audio-library adapter, built another flat one-shot player and offered stereo panning as the next step, missing an HRTF path in one sibling repo and a Steam Audio lab in another.
- A sibling repo had already solved RFC 3550 inter-arrival jitter and extrapolation-seam convergence before another repo's first netcode version was rejected and rewritten.
