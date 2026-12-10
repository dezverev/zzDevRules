# no-unapproved-design-in-assertions

**Rule:** Do not encode unapproved subjective design choices (proportions, layout, wording, styling) as test assertions; tests guard preserved behaviour and owner-approved rules, not the candidate's own new taste.

**Why:** An assertion of the candidate's own choice lets a rejected design pass its own test and gives false confidence.

**Check:** Each new assertion guards a preserved or approved property or an owner-stated ban, not a choice the owner has not approved.

**Limits:** Owner-approved features and bans should be asserted; the limit is on unapproved choices.

**Triggers:** writing tests or validators for a new design; adding assertions about a candidate's proportions, dimensions or layout; about to make a test pass by asserting the current design; freezing a look into a validator before the owner has approved it

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A test was written requiring a character head's newly chosen tall crown, so the rejected design passed its own assertion.
