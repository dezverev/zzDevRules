# capability-claims-from-pinned-source

**Rule:** Before saying a dependency, framework or reference app has or lacks something, read its source at the pinned version and cite the version and file, or say it is unchecked; a demo proves only the path it exercises.

**Why:** Claims from memory, from what this repo happens to import, or from demos produce false gaps and hidden features alike, and both mislead the owner's plans.

**Check:** Every capability claim cites the version and file read, with accepted inputs and gaps, or is marked unchecked; a proposal to add a capability to a shared library also cites the newest release read, and any workaround registers the gap in the same change.

**Limits:** Reading a dependency's source is encouraged; it is not permission to edit it. Reuse is the point; the trap is treating a narrow demo as a general system.

**Triggers:** about to tell the owner a dependency doesn't support something; writing a dependency gap or limitation into a README or proposal; inferring a library's capability from what this repo imports or calls; planning on a feature a reference app, demo or README seems to have; hand-rolling something the framework might already provide; quoting a demo's performance as what to expect here; about to claim 'no new dependency gaps' in a summary

**Related:** [inventory-existing-implementations-before-building](../reuse-and-dependencies/inventory-existing-implementations-before-building.md), [flag-a-dependency-gap-at-once](../reuse-and-dependencies/flag-a-dependency-gap-at-once.md), [read-setting-docs-before-calling-a-library-defect](../reuse-and-dependencies/read-setting-docs-before-calling-a-library-defect.md)

**Theme:** [Grounding: read the code and the brief before acting](../../index/grounding.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- The agent told the owner the in-house engine had no tone mapping at all, having looked only at this repository's import lines.
- A project playbook listed shadows for props as an engine gap while the engine had shipped directional shadows several releases earlier.
- A proposal asked the shared engine for a two-bone IK solver that its newest release already shipped, and another claimed the engine had no billboard or ribbon helper when it shipped three.
