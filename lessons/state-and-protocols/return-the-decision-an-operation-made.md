# return-the-decision-an-operation-made

**Rule:** Have an operation return the decision it actually made (which encoding, fallback, branch or variant it chose, with its result) instead of letting callers infer it from the inputs they passed.

**Why:** A caller that reconstructs the choice from its inputs is wrong whenever the operation has reasons of its own, such as a codec choosing a keyframe for size although a baseline was supplied.

**Check:** Metadata, logs and reports about what an operation did read a field the operation returned; no caller derives it from arguments, as in 'no baseline, so keyframe'.

**Triggers:** writing metadata or logs about what an encoder, codec or solver did; a caller guesses what a function did from its arguments; an operation has fallback or size-based choices; reporting which branch or variant was used; adding a compression, cache or retry layer that may choose differently

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a game's netcode, operation metadata inferred 'keyframe' from the absence of a baseline, but the codec could choose a keyframe for size, or on a tie, even when given a baseline.
