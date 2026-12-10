# record-machine-and-build-identity-with-every-finding

**Rule:** Record the machine, OS, device or backend, build profile, source revision, settings and data identity with every measurement or capture, and treat its numbers and thresholds as true of that setup only.

**Why:** A count, timing or threshold from one machine is true of that machine; without identity, old metadata gets attached to a new binary and file names stop meaning chronology.

**Check:** Every reported number carries revision, build profile, device or backend and settings; reports are chosen by recorded identity and timestamp, never by the highest filename.

**Limits:** If a threshold gates anything, the owner decides it.

**Triggers:** reporting a benchmark, timing or capture result; setting a memory floor, timeout, load ceiling or job count; rebuilding after a measurement; picking the latest report or profile from a directory; testing on a specific device; moving work to another machine

**Related:** [check-the-witness-is-valid-for-this-build-and-mode](../verification/check-the-witness-is-valid-for-this-build-and-mode.md), [evidence-belongs-to-the-build-it-ran-on](../verification/evidence-belongs-to-the-build-it-ran-on.md), [write-portable-run-here-name-unrun-platforms](../tooling/write-portable-run-here-name-unrun-platforms.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- After old profile reports were archived, a newer run could reuse slot profile-00 while an older profile-14 remained, so the highest filename no longer meant the newest report.
