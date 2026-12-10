# make-each-tuning-change-a-predicted-measured-experiment

**Rule:** Change one tuning value or behaviour at a time, from measured current and target numbers and a written prediction of what moves and what must not; check it with matched inputs and start state before the next change.

**Why:** Two changes in one trial make the verdict unreadable, and an unpredicted change invites compensating with another knob; one located cause and one change turned a steering complaint into 'this feels much nicer'.

**Check:** The commit or ledger cites measured current and target values and the prediction ('changing only P should change Y in direction D; Z unchanged'); results with matched inputs, baseline restored, disposition recorded; the handover names the single change with before and after.

**Limits:** Do not alternate between changing the model and changing the tune to fit its output; when behaviour is unexplained the base-system audit comes first; crashes, non-finite state and broken resets are always in scope.

**Triggers:** about to tune a constant to fix a behaviour complaint; the owner says something feels or looks wrong; about to change several parameters at once; a knob seems to have no effect; choosing a limit or threshold; iterating on tuning parameters

**Related:** [ground-each-consequential-change-in-measured-evidence](../diagnosis/ground-each-consequential-change-in-measured-evidence.md), [integrate-and-measure-one-change-at-a-time-for-performance](../performance/integrate-and-measure-one-change-at-a-time-for-performance.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a driving game, two recordings showed the steering rack running to 30 degrees at speed where the front tyres could use about 7; one steering law changed and the owner said 'this feels much nicer'.
- In a flight simulator, shading a fin, raising roll inertia and easing a roll damper were each tried against a written prediction and removed or not installed when the results differed.
- A modelling probe cleared a head's inherited custom normals while changing many facial regions, so shading regressions could no longer be told apart from shape changes.
