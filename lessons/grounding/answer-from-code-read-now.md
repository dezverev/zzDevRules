# answer-from-code-read-now

**Rule:** Answer questions about this code's behaviour, cost or risk only from code, data, logs or recordings read while answering, citing file and line or the command run; never from memory, textbook knowledge or general knowledge of a library.

**Why:** Answers from general knowledge invent costs and risks that do not exist here, and the owner acts on what you say.

**Check:** Before sending, ask which claims you read in the code, the recording or a run just now; every other claim is checked or removed.

**Limits:** Not a reason to withhold an answer, and not a ban on domain reasoning: use it to form a hypothesis, then check it here and report. No need to cite trivia or re-measure what an up-to-date record for the same build states.

**Triggers:** the owner asks why the product behaves a certain way; asked whether something is slow, costly, risky or avoidable; about to explain behaviour from how such systems usually work or from an earlier session; answering a question about the codebase before opening any file; about to recommend a change resting on a premise not checked in this repo; about to assert a number before measuring it

**Related:** [open-the-citation-before-relaying-a-subagent-claim](../delegation/open-the-citation-before-relaying-a-subagent-claim.md), [label-each-claim-read-measured-estimated-or-unchecked](../claims-and-status/label-each-claim-read-measured-estimated-or-unchecked.md)

**Theme:** [Grounding: read the code and the brief before acting](../../index/grounding.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Asked whether two copies of acoustic geometry were avoidable duplication, the agent answered 'yes, avoidable' with a per-frame ray-casting risk, from general knowledge of the audio library and without reading any code; the code built the copies once at load for baked levels, so the right answer was no.
- In a driving game, the reported weak front end turned out, from two recordings and the vehicle source, to be the steering law asking for 30° of lock where the tyres could use about 7°; a textbook understeer answer would have retuned the wrong thing.
- The agent asserted that a flight game's full-power level speed was 'under 80' before measuring, and the scenario built on that failed: it is 86 m/s.
