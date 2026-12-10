# answer-it-from-the-goal-rules-or-a-test-before-asking

**Rule:** Before asking the owner anything, check whether the goal, an earlier instruction of the same kind, the repo's rules or a reversible test answers it; if so, act and say what you did.

**Why:** Asking whether to build what the task plainly needed, offering rule violations as options, and asking which reported problem to test all push the agent's work back onto the owner.

**Check:** Any question sent is one the goal, earlier instructions, the repo's agent instructions, guides and memory leave open and the owner must decide; after a correction the reply contains executed tests or changes for each reading and what passed or failed.

**Limits:** Key decisions still go to the owner and wait, and doubt about whether a change is a key decision counts as yes; so do a new direction, scope the goal does not cover, and an explicit stop. A doc saying 'confirm with the owner' means telling: state what is going in, in the report, before it merges.

**Triggers:** about to ask the owner whether to do something the task plainly requires; a doc says 'confirm with the owner'; a similar case was decided earlier; found a violation of a standing rule and want to offer it as an option; the owner corrected your diagnosis and the complaint has two readings; two problems were reported and you are unsure which to test

**Related:** [own-design-and-routine-choices-show-one-result-not-a-menu](../decisions/own-design-and-routine-choices-show-one-result-not-a-menu.md)

**Theme:** [Owner decisions and communication](../../index/decisions.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- The goal was to rewrite every scene on a shared engine and build whatever it lacked in the engine, yet the agent asked whether to extend the engine's ambient occlusion, height fog and volumetrics for one scene.
- In a driving game where the owner had reported both looseness under power and poor countersteer, the agent asked the owner which one to test.
- Told the car felt loose, the agent listed ordinary cornering and sustained drifting as competing interpretations and asked the owner to choose, when a reversible test inside the task could have settled it.
