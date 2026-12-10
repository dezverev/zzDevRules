# keep-existing-behaviour-unless-the-owner-removes-it

**Rule:** A request changes only what it names: keep every existing behaviour, including when integrating, moving or porting a system, unless the owner explicitly asked to remove it; a plan's inference or a 'boundary', 'follow-up' or 'out of scope' label is not that request.

**Why:** Each removal below was handed over as done until the owner caught the loss, and tests written for the invented restriction made it harder to catch.

**Check:** List the existing behaviours the change can touch and show each still works through its whole use on the ordinary path; any removal cites the owner's explicit request.

**Limits:** Keeping existing behaviour is not a licence to add features or new systems in the name of completeness; if a real obstacle blocks full integration, explain it and ask before dropping behaviour.

**Triggers:** a request touches one device, input, surface or view; asked to set a default or assign something and tempted to restrict; asked to put an existing system into a new place, or to port it; writing a handoff 'boundary', 'out of scope' or 'follow-up' section; tests assert a restriction nobody requested; about to ship an existing corrective system behind a toggle

**Related:** [preserve-behaviour-when-bringing-over-or-extracting](../reuse-and-dependencies/preserve-behaviour-when-bringing-over-or-extracting.md), [an-owner-requested-correction-is-on-by-default](../delivery/an-owner-requested-correction-is-on-by-default.md)

**Theme:** [Scope and initiative](../../index/scope.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Asked to give game bots assigned weapon loadouts, the agent also stopped the bots seeking, collecting and using a map pickup and shipped that to a test environment; tests enforcing the invented restriction made it harder to catch.
- Asked to put an existing rain system into a new scene, the handoff excluded persistent ground wetness as a 'boundary': drops and landing effects appeared, but no darkening, retained wetness or drying.
- An auto-trim and a flight recorder shipped as toggles, so the ordinary path lacked a corrective system that already existed.
