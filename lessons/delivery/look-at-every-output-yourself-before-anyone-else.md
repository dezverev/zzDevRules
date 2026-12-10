# look-at-every-output-yourself-before-anyone-else

**Rule:** Look at or listen to every screenshot, page, generated file, audio clip or report yourself, from the owner's own view and zoomed into what changed, and fix obvious defects before a reviewer or the owner sees it; passing checks are not evidence.

**Why:** Automated checks catch regressions, not whether the output is right: in one pipeline, every one of eleven defects was found by someone looking at real output and none by the tools' own success assertions.

**Check:** The report names the screens, crops or files inspected, what was seen and what was fixed before the reviewer or owner saw them, and includes your own verifying image from the owner's view, cropped and enlarged where the problem was; tests are named only as regression guards.

**Limits:** Self-inspection is not the verdict: judging only against your previous attempt can rationalise away defects an independent reviewer fails at once. If some deliverables are not ready, review the ready ones separately. A number that disagrees with the picture is the wrong number; measuring the output itself in the same framing (gaps, changed pixels) is fine.

**Triggers:** an end-to-end harness, exporter or build reports success; all automated checks pass on generated output; output is done and you are about to request a review; about to open a build for the owner to see or hear; the owner uses a particular view, window size or device and you checked another; tempted to ask the owner for a new screenshot or to check it; a metric says fixed but nobody looked from that angle; text or icons look fine at full-screen size

**Related:** [passing-checks-never-approve-the-look](../verification/passing-checks-never-approve-the-look.md), [inspect-every-child-return-yourself](../delegation/inspect-every-child-return-yourself.md), [cheap-automated-checks-before-expensive-rounds](../testing/cheap-automated-checks-before-expensive-rounds.md), [dont-hand-the-owner-the-checking](../delivery/dont-hand-the-owner-the-checking.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Generated game audio passed every numeric check (RMS, kurtosis, peak) but sounded nothing like the requested tennis sounds; the agent could have listened to the files but never did before playing them on the owner's speakers.
- A session captured screenshots of a 3D forest scene that was grey, had an upside-down sky and no shadows and faced backwards out of the map, and shipped them without noticing any of the seven bugs.
- All eleven defects in a scene-conversion pipeline were found by someone looking at real output (bounding boxes, material pairings, a walk route, a pixel capture), none by the exporters' own 'it exported' assertions.
