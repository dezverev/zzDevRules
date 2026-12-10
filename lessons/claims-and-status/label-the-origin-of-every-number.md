# label-the-origin-of-every-number

**Rule:** Label every constant entering the system by origin (measured, copied from the source system, a code default that configuration may override, provisional, owner-tuned); never report, test or tune a provisional value as the original, and stop before typing an unmeasured number.

**Why:** A default in code may be overridden by configuration and a name is not behaviour, so unlabelled guesses get treated as the original system's values.

**Check:** The origin label sits where the value is defined and in the checkpoint's limitations.

**Triggers:** porting values from an existing system; reading a default from a constructor or initializer; inventing a number to make a checkpoint work; typing a size, limit or rate you did not measure; reporting tuning values to the owner

**Related:** [ground-models-in-primary-sources](../grounding/ground-models-in-primary-sources.md), [write-a-reference-card-before-designing-a-port](../reuse-and-dependencies/write-a-reference-card-before-designing-a-port.md), [measure-before-writing-bounds-and-criteria](../testing/measure-before-writing-bounds-and-criteria.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** advice
