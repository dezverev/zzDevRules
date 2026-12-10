# dont-hand-the-owner-the-checking

**Rule:** Do not ask the owner to reproduce, retest or confirm anything you can reproduce or check yourself; exercise it with your own tools and keep the owner's time for judging what only they can judge.

**Why:** You can usually see more by running it than the owner can report, and each check handed back costs them a session. The owner: 'why are you asking me to do it when automation exists, you can see better what happens by doing it yourself'.

**Check:** The handover states how you exercised the action yourself, and with what setup, before asking for the owner's judgement.

**Limits:** When no recording or measurement reproduces a complaint, ask for that specific input (a recording, a log, exact steps) rather than retuning blind.

**Triggers:** about to ask the owner to try it and report back; want the owner to confirm a failure you could reproduce; telling the owner to refresh or rerun to see if it is fixed; need to check a result from the owner's view; asking for a retest of each internal piece; about to ask the owner for another screenshot

**Related:** [answer-it-from-the-goal-rules-or-a-test-before-asking](../decisions/answer-it-from-the-goal-rules-or-a-test-before-asking.md), [look-at-every-output-yourself-before-anyone-else](../delivery/look-at-every-output-yourself-before-anyone-else.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- The owner was asked to confirm a spin entry on a gamepad and could not get it; the agent had tested only the ideal input sequence from an ideal starting state.
- In a game rewrite, the owner had to correct per-move feedback stops, where they were asked to check each internal piece, as too granular.
