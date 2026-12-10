# give-the-owner-the-ordinary-launch-not-your-harness

**Rule:** When the owner wants to try the product, start one ordinary instance with the documented command, a release build and normal startup in the requested place, without automation flags, forced states, skipped steps or multi-instance test rigs; those are your verification.

**Why:** The owner's session is not the agent's harness: test setups show the wrong thing, skip what the owner wanted to do, or misrepresent performance.

**Check:** Exactly one user-facing release instance at normal startup showing what was requested; the report separates scripted verification from the owner's use; a reply to a question or a docs-only request launches nothing.

**Limits:** If the normal flow is broken, fix or disclose that blocker instead of substituting a harness or another mode; give a multi-instance setup only if the owner asks for one. An earlier request to try something is not standing permission to launch today.

**Triggers:** the owner wants to try a feature or mode; about to launch a multi-instance verification setup for the owner; tempted to auto-login, skip the menu or start in a forced state; the launch command includes automation or test flags; choosing a debug, profiling or release build for the owner's session; the owner asked a question or for documentation only

**Related:** [never-offer-a-stand-in-for-the-requested-thing](../delivery/never-offer-a-stand-in-for-the-requested-thing.md), [verify-through-the-real-requested-path](../verification/verify-through-the-real-requested-path.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- The owner wanted to open a game and play a match against bots; the agent opened an empty two-client network test recipe, then another, then proposed starting directly in the match, until the owner stopped launches.
- Interactive performance was judged on a debug build at 136 FPS while the release build ran at 214 FPS.
