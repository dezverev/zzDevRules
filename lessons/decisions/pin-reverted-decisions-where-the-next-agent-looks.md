# pin-reverted-decisions-where-the-next-agent-looks

**Rule:** After an owner ruling on behaviour or a revert, pin it where the next agent looks: a code comment naming what was tried and reverted, a line in the design or decision record, and a test that fails if it is changed back.

**Why:** Otherwise the next agent rediscovers the same 'inconsistency' and repeats the reverted change.

**Check:** The diff carries the comment, the record line and the pinning test.

**Triggers:** reverting a behaviour change; the owner ruled on how something should behave or feel; closing out a decision about latency, protocol or timing behaviour; removing an approach that did not work

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- After a reverted change to how a multiplayer game resolved rocket-jump hits, the function's comment, the netcode doc and a captured oracle test were updated to say the shooter is checked at their rewound position on purpose, as lag compensation, and that the present-position change was tried and reverted.
