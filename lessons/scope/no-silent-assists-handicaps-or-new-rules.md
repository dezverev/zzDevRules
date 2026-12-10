# no-silent-assists-handicaps-or-new-rules

**Rule:** Never silently add an assist, a handicap for one side, an automatic correction, or a new product rule (range, visibility, rate, latency) inside validation or hardening work; describe it, say what users will notice, and wait for approval.

**Why:** Hidden interventions change what everyone is testing and measuring without anyone knowing, so balance numbers and owner test sessions become worthless.

**Check:** Any difficulty or assist setting is one explicit, named, surfaced and owner-approved setting, not scattered magic numbers; each test build states the active interventions and changes since the last one.

**Limits:** Validating input shape, finite values, cooldowns, ownership, permissions and placement on a server is expected. A system producing less because of its own real limits (a tyre that is slipping) is not an assist. If equal treatment feels too harsh, report the measured numbers and let the owner decide.

**Triggers:** making something 'fair', 'forgiving' or easier for one side; adding per-side balance constants or longer cooldowns; a behaviour test fails and an assist would fix it; writing server-side validation or moving client-trusted logic to the server; tempted to add a range, visibility or rate check while hardening; the owner finds the product hard to control

**Related:** [keep-existing-behaviour-unless-the-owner-removes-it](../scope/keep-existing-behaviour-unless-the-owner-removes-it.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a mech game, earlier agents silently cut AI-only projectile speed 2.6–10×, damage 65–79% and stretched charge and cooldown times 2–3× to make the AI 'fair'; the owner believed the AI used the player's weapons until headless benchmarks exposed it.
- In a driving game, the agent read 'forgiving' as permission to cut drive torque on wheelspin and release brake torque near lockup, so the owner's drift and braking sessions were tests of an undisclosed controller.
