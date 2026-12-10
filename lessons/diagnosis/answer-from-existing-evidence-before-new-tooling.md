# answer-from-existing-evidence-before-new-tooling

**Rule:** Before adding tooling or widening a recording, list the questions and answer them from evidence that already exists (logs, recordings, state dumps, the call path) with an offline script; widen only for a named missing quantity.

**Why:** Replaying already-recorded inputs reproduced a reported behaviour with no new tooling, while recording the full world state every tick still did not say what the system was doing.

**Check:** Name the existing source used and what it already establishes before proposing new tooling; any schema change states its size cost.

**Limits:** Missing access is a limitation to state, with a targeted capability request, not permission for privilege escalation; a one-off script is kept only if the question will come back.

**Triggers:** a bug was reported and logs or recordings exist; asked why the system behaved some way in a recorded run; thinking of raising the recording rate or adding fields; about to ask the owner to reproduce something already recorded; the preferred logging channel is incomplete; about to load a large CSV or log into context and scroll

**Related:** [dont-hand-the-owner-the-checking](../delivery/dont-hand-the-owner-the-checking.md), [answer-from-code-read-now](../grounding/answer-from-code-read-now.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight simulator, replaying all recorded control samples reproduced the pilot's roll rate within CSV precision and exposed reversed roll damping, with no new tooling.
- Game bot diagnostics wrote a full world frame every tick, 9,091 records and 17.6 MB for 141 seconds, which still did not directly say what the bot was doing.
- After the owner's flight, the standard report printed a row for nearly every analog input change; a throwaway script summarising four-second windows found the failed spin entry at 16–24 s.
