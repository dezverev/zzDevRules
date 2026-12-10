# build-infrastructure-only-when-the-running-thing-needs-it

**Rule:** Treat end-state requirements (offline precomputation, all combinations, loaders, formats, frameworks, networking, telemetry, parity harnesses) as where the work ends up: get one real behaviour running first, then build each piece of infrastructure only when the running thing needs it.

**Why:** Infrastructure built first delays the owner's first look and is often the wrong infrastructure; in the cases below it consumed the work before anything ran.

**Check:** The plan lists deferred infrastructure as after the first showing; anything built before it says why the running thing could not run without it, and each added diagnostic names the question it answers.

**Limits:** Unless the thing truly cannot run without it. For ports, parity with the original is not a gate unless the owner makes it one; the owner judging the real build decides whether it feels right. When a real need appears later, it is a new, separately scoped problem: reach for an established library or a small explicit solution before a custom platform.

**Triggers:** the owner's request mentions offline precomputation, all combinations or a pipeline; writing a format, loader, registry or framework 'so it can be used later'; building a universal engine, editor, streaming, rendering or qualification framework before the first real behaviour exists; adding servers or a network protocol to work that is still local or single-user; wanting a telemetry pipeline or diagnostics before the first behaviour works; planning a source-versus-port parity corpus or matching harness; importing a whole donor catalogue before anything runs

**Related:** [no-measurement-or-qualification-platform-instead-of-the-fix](../diagnosis/no-measurement-or-qualification-platform-instead-of-the-fix.md), [collect-only-evidence-that-answers-a-named-question](../diagnosis/collect-only-evidence-that-answers-a-named-question.md), [no-generic-infrastructure-before-a-second-consumer](../reuse-and-dependencies/no-generic-infrastructure-before-a-second-consumer.md)

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- The owner's 'bake it offline' and 'do all the combinations' requirements for a sound demo became an offline baker, an eight-combination reverb bake, an identity-hashed bake file and a loader before any window existed.
- Two consecutive bot-navigation attempts in a shooter built rational arithmetic, exact separating-axis classification, topology graphs and clearance proofs before a bot could walk around either map; the work was archived as a dead end.
- Asked for space games, agents treated seamless astronomical scale as an inherent requirement and built a general universe simulator instead of the requested game.
