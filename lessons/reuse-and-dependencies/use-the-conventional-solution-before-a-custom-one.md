# use-the-conventional-solution-before-a-custom-one

**Rule:** Before designing a subsystem (navigation, collision, parsing, scheduling, storage, a data pipeline), research how mature projects solve it and adopt that solution; keep custom code at the integration boundary unless measurements show the conventional one fails.

**Why:** Home-grown kernels repeat mistakes established solutions already avoid, and spend the effort on machinery instead of the thing that was asked for.

**Check:** The design records what mature projects do (from authoritative source or official docs, stating which sources were unavailable), the adopted library with version, source, licence and patches, and what was deliberately not taken; validation uses the real caller on real data.

**Limits:** Mature projects are references, not specifications: adapt rather than copy their APIs, and add no fidelity nobody asked for. Validation that detects bad output must not grow into a second implementation.

**Triggers:** about to write my own core algorithm for a solved problem; designing a subsystem from scratch; inventing a pipeline or file-format approach; adding tolerances or per-case nudges to make custom code behave; needing limits or defaults that established tools already define; asked for something mature engines or libraries already do

**Related:** [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md), [ground-models-in-primary-sources](../grounding/ground-models-in-primary-sources.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a game project, two navigation attempts in a row built rational arithmetic, exact geometric classification and topology graphs before a bot could walk around a map, while the standard baked-navmesh pipeline was available.
- A flight game read the established prior art only after three home-grown airframe models, and those models had the mistakes the prior art describes.
