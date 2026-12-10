# find-the-first-diverging-boundary-before-correcting

**Rule:** Before designing a correction or workaround, capture one discriminating trace on the real target across the system's boundaries (process, IPC, network, queue, storage), find the first boundary where the data diverges, and state one falsifiable root-cause claim.

**Why:** Moving from a correlation straight to a corrective design produced a premature architecture, while one discriminating trace per misbehaviour showed that four of seven reported failures were wrong test premises.

**Check:** Name the exact state transition or equation that goes wrong and the mutation or controlled experiment that reproduces the symptom when that mechanism is broken.

**Limits:** Instrumentation should expose the missing variable, not create a new behaviour path; do not blame a mechanism the evidence does not implicate. Read source after the trace locates the boundary, not instead of it.

**Triggers:** a duration-dependent or intermittent bug with many possible causes; unsure which component or layer is wrong; data seems to stop somewhere between components; the owner reports the deployed service is broken; tempted to add a reconnect, retry or other workaround for an unexplained failure; about to change a constant to fix a symptom; about to diagnose by reading code alone

**Related:** [fix-data-at-the-first-wrong-stage](../data-pipelines/fix-data-at-the-first-wrong-stage.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a networked game, after a five-second server pause the server received no input for 129 ticks and removed the player; the evidence could not say whether the silence began at the client's IPC, the UDP socket, the network simulator or the server's receive, so the finding was left open instead of being answered with reconnect logic.
- Told the build was broken on the live server, the agent started reading code and guessing; the owner pointed out that the server had been provided precisely so it could test real scenarios.
