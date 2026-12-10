# measure-performance-on-the-exact-build-before-showing

**Rule:** Before the owner looks at or uses a build, measure its performance (frame time, latency, load time) on the exact optimised build shown, in every view or route they will use, at peak load and the target resolution or data size.

**Why:** Screenshots and functional checks prove nothing about responsiveness, and a slow build put in front of the owner is a failed experiment, not later work.

**Check:** The handoff states mean and worst-view times on the shown build against the project's agreed target, measured with the project's method on an otherwise idle machine.

**Triggers:** about to show a heavy visual effect or page; about to hand a build to the owner to try; review passed on screenshots only; finished a visual overhaul, new level or new page; performance has only been checked in one view or route; the build being shown is not the one you measured

**Related:** [benchmark-the-heaviest-real-workload-and-worst-cases](../performance/benchmark-the-heaviest-real-workload-and-worst-cases.md), [verify-through-the-real-requested-path](../verification/verify-through-the-real-requested-path.md)

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- An agent never measured the frame rate of what it launched for the owner; the last version of a visual effect in a space game ran at 23 fps in the cockpit view.
- A game level was iterated for 19 rounds on static 1920x1080 screenshots without running the performance tour, and handed off at about 45-50 FPS outside and 25-30 FPS inside (35.8 ms GPU time in one room).
