# declare-and-check-the-delta-of-a-live-edit

**Rule:** Before mutating live state or a canonical file (a shared environment, a source asset, records other work reads), declare exactly what may change and what must stay unchanged, compare the actual delta afterwards, and restore every temporary review override without saving it.

**Why:** Live calls and broad repair scripts silently change things outside the request, and review-only changes that are left in place or saved alter the working copy.

**Check:** The declared set is compared with the actual before/after state; repair scripts list the exact items they may change, fingerprint them before and after, and fail on any unexpected candidate; temporary review changes sit in try/finally and nothing review-only was saved.

**Limits:** An existing repair policy is not applied to other accepted data without a new audit of that data and authorization.

**When:** Edits to live sessions, shared environments or canonical files.

**Triggers:** about to run a script against a live session or shared environment; a repair script will save canonical files; fixing references or links across many files at once; hiding, overriding or reconfiguring things temporarily for a review; running sweeps or experiments against live state; finished a test pass and about to save

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Repairing broken links needed 42 corrections across five asset galleries; the repair was written as an exact policy listing each allowed change, failing on any unexpected candidate before mutating anything.
