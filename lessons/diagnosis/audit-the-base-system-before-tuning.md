# audit-the-base-system-before-tuning

**Rule:** When behaviour is unexplained or the owner has rejected several tunes, freeze the tuning and show the responsible subsystem works, its neighbours use its output correctly, and the knob actually controls the behaviour before calibrating.

**Why:** Tuning on a broken model can make one case look better while the defect stays; an owner rejecting several tunes is a reason to reopen the model, not to try a larger adjustment.

**Check:** One short table beside the work: revision / failing action / boundary or parameter / prediction and tolerance / matched observations / pass, fail or unknown / next action.

**Limits:** Even a pass does not establish that the result is what the owner wants; a written audit plan is not a passed audit; do not erase a failing check to make a choice look validated.

**Triggers:** asked to improve how something behaves or responds; a tuning change did not fix the complaint; the owner rejected several tunes; about to add a helper system or another knob to mask a symptom; behaviour feels off and changing parameters is the first idea

**Related:** [when-a-fix-keeps-failing-change-the-cause-not-the-constants](../iteration/when-a-fix-keeps-failing-change-the-cause-not-the-constants.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a driving game, the car's engine calculated torque from chassis speed even when a driven wheel spun much faster; raising rear grip could make one corner look better without fixing the excess power at the shaft.
- In a mech game, a full balance-tuning round (damage falloff, laser damage, tactics) was benchmarked while the AI mechs lacked the player's fire control; adding it moved accuracy 23–36 points and undid the balance.
