# one-codebase-compiled-for-each-platform

**Rule:** Build each platform (browser, mobile, desktop) from the same core compiled for that target, with platform constraints (DOM, URL, fetch, autoplay, input APIs) confined to a thin host layer; never fork core logic per platform or make the core depend on one platform's limits.

**Why:** Forked implementations drift between platforms, a second bundle or fallback architecture multiplies the work, and platform constraints leaking into the core silently reduce what every other platform gets.

**Check:** Platform-specific code lives only in the host layer (surface, input, fetch, sockets, audio); the core builds and runs natively without browser initialisation, URL state or script orchestration.

**Limits:** Share suitable application logic, not platform plumbing for its own sake. A test harness that runs on a platform (such as a headless WebAssembly determinism test) does not authorise a product port to it; that is later work, on request.

**When:** Products with, or asked to have, builds for several platforms.

**Triggers:** adding a browser or mobile build to a native app; a platform limitation tempts a change to core behaviour; writing a second implementation of core logic for one platform; native startup depends on URL state or JavaScript orchestration; headless tests exist on a platform so a full port seems next; starting audio or input on a platform with user-gesture rules

**Related:** [call-the-one-implementation-and-extend-it-in-place](../reuse-and-dependencies/call-the-one-implementation-and-extend-it-in-place.md), [never-invent-a-requirement-or-gate](../scope/never-invent-a-requirement-or-gate.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated
