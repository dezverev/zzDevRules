# owner-tries-feel-changes-before-done

**Rule:** Do not ship, merge or call a change to how the product feels (controls, responsiveness, handling, interaction flow) done until the owner has used it; test, scenario and review passes only earn the owner's trial.

**Why:** Tests can reject a behaviour but cannot approve its feel: builds that passed every review still failed in the owner's first real session.

**Check:** The handoff says who used each build; a green script or review pass is offered as permission for a trial, not as acceptance; before a new product is called ready, someone new to it has been seen finding the goal and the first actions from the screen alone.

**Limits:** The owner does not have to try every internal step: a refactor proven to produce identical behaviour is not a feel change.

**Triggers:** tests pass on a controls, input or responsiveness change; about to deploy or merge an interaction change; claiming something now feels or handles well; a review passed and you are about to say the experience is good; a change alters how motion or feedback reads on screen; about to call a new product ready for the owner

**Related:** [evidence-proves-only-what-it-exercised](../verification/evidence-proves-only-what-it-exercised.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a VR game, review rounds scoring 7.90 to 8.41 passed four times, and each pass was followed by an owner session in the headset that exposed broken AI behaviour: static indoor guards, guards bunching at windows, or every guard rushing the entrance.
- The owner ran the release build of a game that had passed every automated gate and could not tell what the mechanics or the goal were; nobody new to the game had played it.
