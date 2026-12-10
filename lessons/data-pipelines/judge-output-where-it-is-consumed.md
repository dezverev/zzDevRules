# judge-output-where-it-is-consumed

**Rule:** Judge an exported or generated artifact through the application that consumes it, at its real settings and pipeline, inspecting every output yourself; the authoring tool's preview, intermediate references and passing checks do not show how it behaves where it is used.

**Why:** Previews run at different settings from the consumer: a model framed in a 52-degree preview sat wrong in the game's 75-degree view, and rotation and placement errors passed numeric checks but showed at once in the consumer's own output.

**Check:** The handoff names the consumer outputs inspected (view, settings, pipeline), what was seen in each problem area with enlarged crops, and whether an export round trip was actually run.

**Limits:** Fast previews in the authoring tool remain the loop for iterating on the artifact itself; they just do not settle how it looks or behaves in the consumer.

**When:** An artifact authored or generated in one tool (a modelling or design tool, a report or document generator, an offline audio or data processor) is consumed by another application.

**Triggers:** exporting or generating a file another application will load; the authoring tool's preview looks good; automated checks report zero mismatches against an intermediate reference; a capture or end-to-end run produced many images to review; about to say an exported artifact works in the product; about to send the owner an offline render or preview of a new artifact

**Related:** [look-at-every-output-yourself-before-anyone-else](../delivery/look-at-every-output-yourself-before-anyone-else.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- A rifle model was judged through the authoring tool's 52-degree preview; in the game's 75-degree view it sat too close and too far right.
- Math checks reported 0 mismatches against an intermediate reference, but the 15 images rendered by the consuming app showed a 90-degree mesh rotation, solid foliage cards and an inverted camera yaw.
- Inspecting every image captured from the consuming app caught, in one pass, a sign hanging at a character's forehead, an over-bright night preset, a ceiling blowout, a wrong badge threshold and a wall clip.
