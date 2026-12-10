# observers-only-read-accepted-state

**Rule:** Make labels, status displays, detectors, recorders, test witnesses, log adapters and presentation effects only read the system's accepted state: no second state machine for reporting, no feedback into the logic they observe, and no decisions changed to make reporting simpler.

**Why:** An observer that feeds back lets tests pass on behaviour the observer itself produced, as when a spin detector that also drove an aircraft let tests pass on a manoeuvre the code performed, and a parallel reporting state machine can disagree with the real one.

**Check:** A test shows the system's behaviour is identical with the observer or effect removed or disabled; core logic writes no files and reads no wall clock; debug automation hooks are compiled out of release builds.

**Limits:** Spawn, explicit reset and terminal events are lifecycle operations, not observer exceptions. View effects are not off limits; they live on the view.

**Triggers:** adding a mode label, status indicator, detector or debug witness; a detected state starts gating the logic it detects; adding a recorder, behaviour log or telemetry adapter; simplifying a decision to make logging easier; a display effect touches input, commands or stored state; deriving states such as stalled or stuck for a report

**Related:** [consumers-read-the-producers-own-values](../state-and-protocols/consumers-read-the-producers-own-values.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md), [off-path-runs-the-old-code-bit-for-bit](../testing/off-path-runs-the-old-code-bit-for-bit.md)

**Theme:** [Logging, telemetry and observability](../../index/observability.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A boat game's PLANING label flickered on at 6.9 knots; it was re-derived from the hull's buoyancy share as an observer only.
