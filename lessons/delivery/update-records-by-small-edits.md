# update-records-by-small-edits

**Rule:** Keep contracts to the fields, gates and differences that matter, put history in a ledger, and update records by small edits for what changed rather than rewriting them each round.

**Why:** Each full rewrite of a long record reintroduces stale names, counts and hashes.

**Check:** The diff of the record touches only what changed, and the record says which figures were not re-measured on the current build.

**Triggers:** updating a verification record after a new build; re-freezing a contract for a small change; about to rewrite a long record; a record keeps growing correction sections

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A pinned contract grew to nineteen sections of corrections; every small change became a re-freeze with a hash and history section, and full rewrites kept introducing stale build names, counts and hashes.
