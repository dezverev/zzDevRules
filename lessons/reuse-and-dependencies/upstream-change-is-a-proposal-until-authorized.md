# upstream-change-is-a-proposal-until-authorized

**Rule:** From a consuming repo's task, do not edit or branch a shared library you were not asked to change, point its dependency at a local checkout or plan a release; write the change as a proposal, with a named local stand-in, until the owner says yes.

**Why:** Unauthorized upstream work done from an app task becomes an invisible hard dependency of the delivery: the library branch and the local-path dependency have to ship together or be unwound.

**Check:** The library's checkout shows no branch or commit of yours; the dependency still pins the released version; the proposal (the gap, what it adds, why it is general, who else would use it, what it was verified against) is on disk and named at the top of the reply; the local stand-in is named in module docs, README and handoff. If you had already started, or the owner withdraws an authorization, you unwound completely: restored the library checkout and deleted your branch, restored the pin and passed the pin check, moved the code into this repo, re-ran the evidence and recorded what was withdrawn and re-verified.

**Limits:** This is about missing authorization, not avoiding upstream work: improving the shared library is expected, and once the owner says yes the change is made in the library's own repo under its rules. Reading the library's source is encouraged. A refusal or limit in the library often reflects a contract to research before proposing anything.

**When:** Repos that consume a pinned release of a shared library or framework that another repo owns.

**Triggers:** the task needs an API or feature the shared library doesn't have; the fix would be easiest inside the upstream repo; about to create a branch or commit in a sibling checkout; about to point a dependency at a local path or bump its version; about to say the feature needs an upstream release; the library refuses an input or hits a limit; the owner withdrew permission for upstream work you already made

**Related:** [owner-ordered-rollback-removes-all-of-it](../preserving-work/owner-ordered-rollback-removes-all-of-it.md), [each-authorisation-covers-only-the-step-it-names](../scope/each-authorisation-covers-only-the-step-it-names.md), [put-each-change-in-the-repo-it-belongs-to](../git-and-machine/put-each-change-in-the-repo-it-belongs-to.md), [name-and-track-every-stand-in-until-deleted](../reuse-and-dependencies/name-and-track-every-stand-in-until-deleted.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked to add a walk mode to a game app, an agent created a feature branch in the sibling engine repo, added APIs, tests and a guide section there, switched the app to a local-path engine dependency and said the feature needed an engine release. The owner said engine changes were not authorized; the branch was withdrawn and the camera rewritten in the app as a recorded duplication.
