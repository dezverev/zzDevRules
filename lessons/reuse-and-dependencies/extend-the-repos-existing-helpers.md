# extend-the-repos-existing-helpers

**Rule:** Before writing a script or tool, read the repo's existing helpers, recipes and launcher, then use and extend them; never build a second toolset beside them or one script per platform.

**Why:** Reading is not enough: an agent that had read the repo's cross-platform process helper and its recipes still wrote its own Windows-only scripts and retyped recipe commands into a contract.

**Check:** New needs land as functions in the shared helper, with a branch for each platform that differs, in the same change.

**Limits:** A contract's commands stand until amended through the normal route; changing a recipe the contract marks as not authorized needs the owner.

**Triggers:** need a script to manage ports or processes; a recipe almost fits; about to write a .ps1, .cmd, .bat or .sh helper; retyping a recipe's commands into a document

**Related:** [inventory-existing-implementations-before-building](../reuse-and-dependencies/inventory-existing-implementations-before-building.md), [call-the-one-implementation-and-extend-it-in-place](../reuse-and-dependencies/call-the-one-implementation-and-extend-it-in-place.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** incident-backed
