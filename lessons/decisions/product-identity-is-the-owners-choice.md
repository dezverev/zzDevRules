# product-identity-is-the-owners-choice

**Rule:** Never let convenience, a reference's defaults, an inherited scaffold or another project's milestone choose the product's kind, platform, interaction model, architecture or fidelity; declare every difference from the request before the owner finds it, and if the result is already a different product, say so before polishing.

**Why:** Reused code and inherited guidance otherwise pull in controls, servers, milestones, a 3D remake or mechanics the requested product never had, and polishing the wrong result on sunk cost pushes the owner to accept it.

**Check:** The handoff names the selected experience and its first ordinary user action before any code, and declares every difference from the original or the request; only what serves the requested product is carried forward.

**Limits:** When a branch turns out to be a different product, preserve its code and evidence and say plainly what was wrong; tests, reviews, a PR stack or time spent do not make it acceptable.

**Triggers:** starting a new project from a scaffold or template; a behaviour is the way it is 'for now' because the existing code made it easy; about to reuse another product's controls, navigation or mechanics in a different one; adding a server or service to a single-user task because inherited guidance mentions one; the result looks or behaves like a different kind of product than requested; tempted to defend a design because it has tests; the owner found a difference you did not declare

**Related:** [sort-design-accidents-and-quirks-when-porting](../reuse-and-dependencies/sort-design-accidents-and-quirks-when-porting.md), [reuse-mechanisms-not-domain-rules-or-constants](../reuse-and-dependencies/reuse-mechanisms-not-domain-rules-or-constants.md), [do-the-task-as-asked-without-reframing](../scope/do-the-task-as-asked-without-reframing.md), [describe-results-plainly-never-relabel-a-miss](../claims-and-status/describe-results-plainly-never-relabel-a-miss.md)

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** owner-stated
