# change-a-shared-library-in-its-repo-and-pin-the-release

**Rule:** Once the owner authorizes a shared-library change, make it in the library's repo on a branch under its rules and CI, with the requesting app as witness; commit the app only against a released, pinned version, never calling work done on a promised release.

**Why:** A library change made inside the app teaches the library nothing, and a local-path override noticed only at commit time made the commit wait for a release while weeks of work in two repositories sat uncommitted on one disk.

**Check:** At the start of the work you told the owner whether committing will need a library release and repin, and asked whether to checkpoint the library branch; the library's PR names the witness app, what it needs, the evidence and the library/app line; the committed manifest and lockfile pin a released version, with no path or git override; the app's stand-in is deleted once the release lands; nothing in the report says 'done, after the release'.

**Limits:** Not a licence to start library work unasked: what goes in (capability, boundary, place, first slice) is confirmed with the owner first, and a proposal on disk is not that confirmation. Not a mandate to consolidate unrelated repos during a consumer task.

**When:** After the owner has authorized the change, in repos that consume pinned releases of the library.

**Triggers:** the owner approved a shared-library feature; the feature works only with the local-path override; about to say 'done, after the library release'; about to commit with a path or git dependency override active; starting app work that needs library changes; upgrading the pin after a library release

**Related:** [commit-pinned-releases-not-sibling-checkouts](../reuse-and-dependencies/commit-pinned-releases-not-sibling-checkouts.md), [prove-shared-code-in-the-consuming-app](../reuse-and-dependencies/prove-shared-code-in-the-consuming-app.md), [one-outcome-per-branch-or-pr](../git-and-machine/one-outcome-per-branch-or-pr.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked to commit, an agent had to answer 'not yet': the app's code depended on uncommitted work in the sibling engine checkout, which the owner learned only at commit time instead of at the start of the slice.
