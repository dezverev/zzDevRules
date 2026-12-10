# trust-code-and-manifests-over-docs-and-comments

**Rule:** Take versions, capabilities and what data exists from manifests, type definitions, source and recorded data at a verified commit, never from a README, comment, doc line, test name or preview image; use data the system already holds, and flag the drift you find.

**Why:** Docs, comments and previews drift from the code and data; a fix built on a false comment is wrong from the start.

**Check:** Each version, capability or 'not available' claim cites the manifest, type or API definition read, not the comment or doc; where a preview or doc disagrees with the recorded data, the data is kept and the discrepancy documented; drift is flagged, or filed when authorised.

**Limits:** Docs are still read for intent and history.

**Triggers:** a comment or doc says the data you need is not available; about to recompute or approximate a value the system may already hold; deciding a fix can't be done because data is missing; citing a version or dependency pin; a README says a feature isn't there, or describes how something works; trusting a test name or verification doc to say what the code does; a preview image or screenshot disagrees with the source data

**Related:** [reference-repo-evidence-is-not-verification-here](../verification/reference-repo-evidence-is-not-verification-here.md), [read-authoritative-metadata-not-guess](../data-pipelines/read-authoritative-metadata-not-guess.md)

**Theme:** [Grounding: read the code and the brief before acting](../../index/grounding.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A code comment claimed a struct carried no endpoint for a predicted shot; it did, and had for months, and the tracer fix built on the comment from partial data was wrong from the start.
- Surveying other repositories, the agent took a project's engine version as 'pre-1.0' from its README instead of reading the manifest, which pinned an exact version.
- Converting a third-party scene, a daytime preview image showed finishes that disagreed with the scene's recorded material lists; the recorded data was kept and the discrepancy documented.
