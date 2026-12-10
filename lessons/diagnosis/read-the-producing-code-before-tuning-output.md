# read-the-producing-code-before-tuning-output

**Rule:** When output or its cost looks wrong, read the code and data layouts that actually produce it end to end, inspect intermediate outputs and per-stage timings, and check the library's built-in options before tweaking a parameter.

**Why:** A guessed parameter tweak wasted a full build-and-capture cycle on an artifact a built-in library option fixed, while reading the producing code end to end found seven serious bugs in minutes.

**Check:** State the evidence (source read, intermediate output, stage timing, count) that identified the cause before the fix.

**Triggers:** an output artifact with an unclear cause; the output looks washed out, misaligned or otherwise wrong; about to adjust a brightness, weight, threshold or similar parameter to fix how something looks; a latency regression appeared after a change; about to try a parameter tweak to see if it helps; inherited a broken session from another agent

**Related:** [answer-from-code-read-now](../grounding/answer-from-code-read-now.md), [capability-claims-from-pinned-source](../grounding/capability-claims-from-pinned-source.md)

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a 3D scene, the agent guessed the cause of a dot-grid bloom artifact and tweaked material roughness, wasting a full build and capture cycle; the fix was a peak-limit option the engine's bloom already had.
- Reading a scene shader and its vertex layout end to end found seven bugs, including a missing sun term on diffuse lighting, an upside-down sky and a vertex layout reading normal.xy where uv was meant.
