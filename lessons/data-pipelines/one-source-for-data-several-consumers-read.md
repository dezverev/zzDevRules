# one-source-for-data-several-consumers-read

**Rule:** Define data that several consumers need once and derive every representation from that source; when two representations disagree, fix the source instead of offsetting one consumer, and let converters and exporters only convert what the source holds.

**Why:** Separately maintained copies drift, an offset in one consumer moves the mismatch somewhere else, and content created only in an exported artifact escapes review.

**Check:** A test compares the derived representations with each other (such as the physics surface with the drawn triangles); every piece of content exists in the source, not only in an exported artifact.

**Limits:** Specialised representations prepared once from the same source are fine; duplicated sources that drift are not.

**Triggers:** designing data used by more than one subsystem; authoring a second copy of data for another consumer; two representations of the same thing disagree; adjusting one consumer's offset to hide a mismatch; an exporter or converter starts generating content

**Related:** [call-the-one-implementation-and-extend-it-in-place](../reuse-and-dependencies/call-the-one-implementation-and-extend-it-in-place.md)

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a walkable city scene, promenade outlines existed in the render geometry while the ground query knew only the earthwork, so the walking character sank until one shared definition fed both.
- Asked to fix paving that disagreed with the walk surface, an agent raised the visual mesh instead of lowering the shared subgrade, lifting the flagstones 7 cm above the surface the character walked on.
- Extra animation clips were generated inside an exporter, unlabelled and absent from the approved authoring source, so they escaped review and had to be re-integrated and exported again.
