# write-requested-postmortems-at-once-in-the-erring-repo

**Rule:** When the owner asks for a rule or postmortem doc, write it immediately in the repository whose agent made the mistake, in that repo's format and naming, then finish the actual fix in the same task.

**Why:** A postmortem written into another repository never reaches the agent at fault, and a guide or diagnosis is not a substitute for the fix.

**Check:** The doc follows the repo's series format and naming, is linked from its index, and the correction itself is finished (and deployed where applicable).

**Limits:** Not a request to rename older guides, handoffs or provenance records.

**Triggers:** the owner asks for a how-not-to doc about a mistake; deciding where to save a postmortem; the doc is written and you are tempted to stop there; the mistake involved work in another repository; naming a new guide in an existing series

**Related:** [resume-the-requested-task-after-a-detour](../delivery/resume-the-requested-task-after-a-detour.md), [put-each-change-in-the-repo-it-belongs-to](../git-and-machine/put-each-change-in-the-repo-it-belongs-to.md)

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- An agent wrote its postmortem rules into a different repository, then into an instructions file in the parent folder; the owner: 'it's this repo's agent that's at fault, not that one'.
