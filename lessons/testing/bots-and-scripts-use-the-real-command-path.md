# bots-and-scripts-use-the-real-command-path

**Rule:** Make bots, scripted clients and simulated users command sources on the same path as human input, acting only through the ordinary systems with the same code and constants; no bot-only shortcuts that write state directly and no simplified bot copy of a system people use.

**Why:** Otherwise the bot exercises a second implementation, and its results (balance, load, behaviour) describe a product nobody uses.

**Check:** Bot commands enter the same command path as human input; no bot code writes state such as position, balance or health directly; a test shows human-side and bot-side calls reach the same function; any branch on who is acting touches only presentation.

**Limits:** The bot may still act like a user (turn, stop, retry, replan); the rule forbids shortcuts, not ordinary control. Branches on who is acting are fine when they decide only presentation.

**Triggers:** adding a bot, AI opponent or simulated user; writing a load-test or scripted client; about to give bots their own mover, controller or damage code; a bot gets stuck and a teleport or direct write would be easier; giving the bot a simplified version of a user-facing system 'for now'; code branches on whether a person or a bot is acting

**Related:** [drive-automation-through-the-canonical-input-path](../testing/drive-automation-through-the-canonical-input-path.md), [audit-the-base-system-before-tuning](../diagnosis/audit-the-base-system-before-tuning.md), [call-the-one-implementation-and-extend-it-in-place](../reuse-and-dependencies/call-the-one-implementation-and-extend-it-in-place.md), [one-authoritative-owner-per-piece-of-state](../state-and-protocols/one-authoritative-owner-per-piece-of-state.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- In a mech game, each new system grew an AI-only version (a single fast arm slew, no fire-control assist, lock warnings estimated from aim angle); adding the real fire control to the AI moved its accuracy by 23–36 points and undid a completed balance round.
- The AI mechs in the same game also ran a different gravity constant (20.5 against the player's 15.5) and skipped ballistic gravity compensation.
