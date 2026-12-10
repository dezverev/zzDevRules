# each-authorisation-covers-only-the-step-it-names

**Rule:** Apply each approval only to what it names: approving work, commit, push, pull request, merge, export, deploy and delete are separate steps, permission to inspect is not permission to modify, and approval of one addition, audit or rollout covers no other.

**Why:** Each step has different consequences and some cannot be undone; stretching an approval to the next step takes a decision the owner never made, such as deleting the data a rollback would need.

**Check:** The report says which steps were authorised and done (approved, committed locally, pushed, merged, deployed) and on whose request; every consequential action maps to a recorded approval for that action.

**Limits:** An earlier push in the same session is not permission for a new one, and an empty CI check list is not a green run. A standing authorisation the owner explicitly gave for a defined loop (for example, commit and merge each item once it passes the agreed gate) covers exactly that loop. Subagents do not commit, push, merge or deploy; those stay with the parent.

**Triggers:** the owner approved the work and you are about to commit or push; the owner asked for a commit or a pull request, not a merge; about to push, merge, deploy, export or delete; an earlier approval seems to cover a new action; allowed to read another repository and now need to change it; a subagent wants to commit its work; the owner approved one addition and you see related ones; a rollout would consume capacity or data that a rollback needs

**Related:** [only-an-explicit-yes-to-the-named-decision-is-approval](../decisions/only-an-explicit-yes-to-the-named-decision-is-approval.md), [commit-only-accepted-work-within-the-request](../git-and-machine/commit-only-accepted-work-within-the-request.md), [owner-touched-files-need-inspect-report-and-explicit-yes](../preserving-work/owner-touched-files-need-inspect-report-and-explicit-yes.md), [dependencies-are-read-only](../reuse-and-dependencies/dependencies-are-read-only.md), [deployment-capacity-includes-rollback](../delivery/deployment-capacity-includes-rollback.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- An owner asked for a commit and a pull request for a set of findings, not a merge: a commit-only approval is not permission to push, and a pull-request request is not a merge request.
- Deploying an approved image would have used the last of 16 profiling slots and removed rollback capacity; the agent paused for explicit approval to archive old profile data, because approving the image had not authorised deleting anything.
