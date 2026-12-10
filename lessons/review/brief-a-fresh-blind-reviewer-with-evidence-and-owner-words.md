# brief-a-fresh-blind-reviewer-with-evidence-and-owner-words

**Rule:** When a reviewer judges output against the brief, spawn a fresh one each round and give it only the output, labelled references, the owner's words and the rubric; never your code, diffs, change notes, diagnosis, round numbers, or prior or desired scores.

**Why:** Author context anchors the reviewer on the author's conclusions, while a reviewer given only the evidence sees what the author has stopped seeing.

**Check:** The saved brief holds only the owner's ask and words, the outputs, labelled references, the rubric and neutral notes on known capture artefacts, and the reviewer is a new agent.

**Limits:** Neutral notes on artefacts of the capture setup and 'Settled by the owner, do not judge' lines are allowed. Inspect your own output first; the reviewer is the second look. Calibration stays blind too: never put the owner's scores, a control's label or a desired score in the brief.

**Triggers:** about to spawn a reviewer or write its prompt; tempted to tell the reviewer what changed or what you fixed; reusing the previous reviewer's conversation; including last round's score or a target score for context; iterating on output and a review round would be skipped to save time; you've looked at your own output too long to see problems

**Related:** [look-at-every-output-yourself-before-anyone-else](../delivery/look-at-every-output-yourself-before-anyone-else.md)

**Theme:** [Review and critique](../../index/review.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A visual critic was told to preserve an existing rifle's established shape and given an isolated sheet of the rifle and an unarmed robot; the fitted weapon passed review and the owner rejected it.
- A critic given only the renders and reference photos of an orbital scene found speckle, a magenta bias, brush-stroke glint and dark robots the author had stopped seeing.
