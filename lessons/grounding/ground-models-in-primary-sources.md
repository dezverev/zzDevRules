# ground-models-in-primary-sources

**Rule:** Before implementing a physical, acoustic, optical, statistical or algorithmic model, look up real measurements, papers, specifications or reference implementations and cite their ranges and conditions; never type intuitive constants.

**Why:** Guessed constants produce output that sounds or behaves wrong, and videos and slogans leave out the conditions a result holds under.

**Check:** Each model constant has a comment citing its source and range; research notes record version, data, hardware, settings, timings and author-stated limits, and keep primary sources, author demonstrations and independently reproduced evidence apart.

**Triggers:** asked to synthesise audio, motion or other procedural output; about to type a frequency, decay, coefficient or threshold from intuition; implementing a physics, acoustics, rendering or statistical model; a technique is described only informally; researching a technique from a demo video or blog post; comparing published performance numbers

**Theme:** [Grounding: read the code and the brief before acting](../../index/grounding.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Asked for procedural tennis audio, the agent wrote every voice from guesses (the racquet hit as a 118-148 Hz sine, the bounce as a 276-312 Hz sine, the crowd as band-passed white noise), producing a synth drum, a marimba boop and static instead of tennis.
- A simulation was first compared with a published planing-hull method using the keel wetted length for its lambda, which the method defines as the mean of keel and chine wetted lengths.
