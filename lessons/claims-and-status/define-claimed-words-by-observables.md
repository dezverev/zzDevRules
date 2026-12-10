# define-claimed-words-by-observables

**Rule:** Before claiming a named behaviour (recovered, stable, sustained, complete), define it as observables that must hold together in the same interval of the same run, and report those numbers.

**Why:** A name without its observables lets a green test prove less than its name says, and the status repeats the name instead of the result.

**Check:** Status gives the measured value of each defining observable; test and scenario names describe what their assertions actually cover.

**Limits:** Do not answer doubt about what happened by building a new classifier or metric first; look at the captured output and the state dump for that moment.

**Triggers:** naming a behaviour in a status line or test name; about to call something recovered, stable, complete or sustained; a label or a video is the only evidence; writing a test, scenario or doc title; a test is green and you are about to quote its name as the result

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a flight game, a spin was recorded and tested as settling into a flat spin; an audit found it ran at 43-59 degrees angle of attack, steeper than the 65-90 degree flat band, and both green tests proved less than their names said.
