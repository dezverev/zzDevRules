# look-for-a-missing-part-in-the-output-before-rebuilding

**Rule:** When something seems missing from the output, check whether it exists in the underlying data (export, DOM, response, file) and what hides it (occlusion, a view from the wrong side, edge-on or zero size, clipping) before building or redrawing it.

**Why:** Rebuilding a part that is present but hidden changes nothing and wastes review rounds.

**Check:** State whether the part is in the output data and what hides it from that view, from a projection or ray-cast from the viewpoint or an inspector query.

**Triggers:** a reviewer says a part is missing; a part you added does not appear; a fix made no visible difference; about to rebuild something that seems absent; setting up a capture view of an asymmetric subject

**Related:** [settle-facts-with-direct-probes](../grounding/settle-facts-with-direct-probes.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A crash pad stood 4 cm in front of a car's gauges, so every render showed a blank panel while the export held over 800 gauge vertices.
- A side camera hid a character's forearm and racquet behind the torso; the critic flagged an 'amputated arm' and pose edits were made before the camera was moved to the other side.
- A deck added to an aircraft lay along the line of sight from the pilot's eye and changed nothing in the view.
