# flag-a-dependency-gap-at-once

**Rule:** Flag each gap you find in a shared library or dependency near the top of that same reply and record it in the project's gap register; before calling the work complete, review everything you built around the library and propose what would serve other consumers.

**Why:** Gaps 'logged' and filled locally in the same breath surface only in final reports, or many pieces of work later, so the owner never decides on them; once local code is filed under the shared layer, nothing looks missing from the library.

**Check:** The reply that found the gap carries it near the top, in a form such as 'GAP: <general capability>, needed for <what>; closest in the library: <feature, path>, which lacks <what exactly>'; the register was updated the same turn; any approved workaround is listed as a substitution; the final report says, before any screenshot, what the library was used for, what it lacked, what was flagged and proposed, and what was built locally, including items judged app-specific and why.

**Limits:** Flagging is not proposing and proposing is not building: the owner decides whether a gap becomes a library feature, waits or is dropped. Quick local work is allowed but does not close the gap, and moving it into a repo-local 'shared' or 'common' module is not reuse.

**When:** Work that consumes a library, framework or dependency you do not own in that task.

**Triggers:** found a missing capability in a library mid-task; about to write 'I'll log it as a gap' and build it anyway; writing 'app-owned' or 'approximated' in a report; putting a library limitation at the end of a report; about to move local workarounds into a repo-local shared module; about to call work complete that worked around a library; about to lead a report with screenshots

**Related:** [put-key-decisions-to-the-owner-first-and-wait](../decisions/put-key-decisions-to-the-owner-first-and-wait.md), [known-defects-and-approved-changes-lead-the-report](../claims-and-status/known-defects-and-approved-changes-lead-the-report.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a series of game-engine demo scenes, the first list of engine gaps (terrain, camera, sky, open water, instancing, world-scale shadows) came out ten scenes late; each scene had filled them with its own code and the owner never decided on any.
- A session wrote that it had built 'an app-owned wave ocean ... which I'll log as a gap'; it surfaced only in the final report as a separate engine task, and the owner was never asked.
- Two scenes skipped the end-of-work review for two days and put about 8,000 lines of base rendering code (pass helpers, render targets, a camera) into a repo-local crate shared by two apps, with nothing proposed to the engine.
