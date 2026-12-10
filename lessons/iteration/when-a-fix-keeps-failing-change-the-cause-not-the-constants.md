# when-a-fix-keeps-failing-change-the-cause-not-the-constants

**Rule:** When a fix or design fails twice for the same reason, or the direct fix breaks something, stop nudging numbers: name the cause and change the guessed input, model or construction instead.

**Why:** Rerunning a rejected method with new constants reproduces the same defect; a symptom that persists after a plausible fix means the model is wrong, not the constant.

**Check:** The next candidate names the cause it addresses, the evidence or reference for it, and what is structurally different from the rejected attempt.

**Limits:** Renaming a method, raising its resolution, smoothing it or rerunning it with new numbers is not a different approach, and a better tool does not fix a made-up input. The ban is on the rejected recipe, not on a tool elsewhere. Do not shrink a fix until it is harmless and then call the remaining problem a limitation.

**Triggers:** a second attempt at the same bug or look did not work; the last output was rejected and you are about to tweak its parameters; the obvious fix causes a new problem, so you are scaling it down; adding a guard or clamp to stop bad behaviour; the owner asks 'why are you guessing?' or says nothing improved since the last feedback; about to list a named problem as a limitation of the model

**Related:** [stop-and-establish-the-cause-before-the-next-action](../diagnosis/stop-and-establish-the-cause-before-the-next-action.md), [audit-the-base-system-before-tuning](../diagnosis/audit-the-base-system-before-tuning.md), [fix-the-cause-not-mask-the-symptom](../diagnosis/fix-the-cause-not-mask-the-symptom.md)

**Theme:** [Iteration after rejection](../../index/iteration.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- In a 3D walking scene, a fix for sinking through a deck made the ground query answer the deck while the feet still stood on the ground; the real model was support = max(ground query, colliders). Meanwhile the movement code went from a 45° slope guard to a step band to a guard plus post-condition to a three-band surf, four commits each undoing part of the last.
- Moving a modelled eye forward 8 mm made it bulge, so the agent cut the move to 2 mm and listed the remaining side-eye as still off; the owner said a design that cannot fix it is a bad design.
- In a 3D modelling task, each round changed guessed numbers or swapped the method (offset hulls, plane cuts, lofts, signed distance fields); twenty-plus rounds in a day, nothing accepted.
