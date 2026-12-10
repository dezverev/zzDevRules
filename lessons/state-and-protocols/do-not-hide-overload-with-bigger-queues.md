# do-not-hide-overload-with-bigger-queues

**Rule:** When an authoritative server, worker or queue is overloaded, do not enlarge input windows, queues, tolerances, retry caps, intervals or correction thresholds, or lower the processing rate, to make the symptoms stop; stop and return to the design.

**Why:** Those changes hide the overload instead of removing it: the saturation, rejections and visible corrections the run already showed come back under the next load increase.

**Check:** The change names the measured saturation (rejects, backlog, gap fills) and the design change that removes it; no window, queue, tolerance, retry cap or interval was raised to absorb it.

**Triggers:** rejected, dropped or gap-filled work appears in counters; users see visible corrections, stalls or lag under load; tempted to widen an input window, queue or correction threshold; raising a retry cap or timeout to absorb load; lowering a tick or processing rate so the server keeps up; replay or catch-up work causes stalls

**Related:** [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a multiplayer shooter's two-player run, the server's 32-tick future-input window was saturated, future-input rejects passed 10,000 and gap fills ran into the hundreds alongside severe rubber-banding; the rule that followed was not to repair it by widening windows, relaxing reconciliation, reducing authority or hiding corrections.
