# put-each-change-in-the-repo-it-belongs-to

**Rule:** Put each change in the repo it belongs to; in every repo you touch, branch from freshly fetched origin/main before the first edit, and leave other sessions' uncommitted work there alone.

**Why:** Work that lands in a repo it does not belong to must later be moved out and that repo restored; one agent started in a parent folder hopped between repos and wrote an agent instructions file into the parent.

**Check:** The handoff lists every repo touched, with its branch and what changed there.

**Limits:** Cross-repo work is normal; the failure is work landing where it does not belong. A workspace parent folder that holds several repos is not a repository: write nothing there.

**Triggers:** a sibling repo has tools or conventions you like; a fix seems needed in a sibling or dependency repo; about to create a file outside the current repo; the session started in a parent folder holding several repos; unsure which repo 'this repo' means; sibling checkouts have uncommitted local work

**Related:** [dependencies-are-read-only](../reuse-and-dependencies/dependencies-are-read-only.md), [copy-the-smallest-piece-in-with-provenance](../reuse-and-dependencies/copy-the-smallest-piece-in-with-provenance.md)

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Without asking, an agent did two days of work in a sibling repository whose tools were convenient, edited its agent instructions and handoff and staged a commit there; all of it had to be moved and that repository restored.
