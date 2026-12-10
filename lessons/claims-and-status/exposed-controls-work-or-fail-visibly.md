# exposed-controls-work-or-fail-visibly

**Rule:** Make every control, option, mode or device the product exposes work through the same path, including on a new code path, or be visibly disabled or rejected; leave actions not yet built unbound and documented: never a silent no-op, hidden fallback, faked action or repurposed conventional binding.

**Why:** A control that is accepted but ignored makes the interface lie, so users believe both modes work; a repurposed or faked control claims the product has something it does not.

**Check:** User-reachable paths are searched for silent returns, unreachable assertions and fallbacks; each exposed value is exercised through the same path or shown disabled or rejected in the UI; the checkpoint is blocked if any exposed mode lacks its call sites; unbuilt actions are unbound and listed in the docs.

**Limits:** Not a mandate to support devices, platforms or modes nobody exposed or asked for; a slice may narrow the content or behaviours shown, but may not drop an exposed mode.

**Triggers:** integrating a new back end, storage or content path in a product with several modes; an option or key binding is not implemented on the new path yet; writing an early return or unreachable assertion for an unsupported case; adding a fallback when an SDK, device or platform feature is missing; an input is accepted but nothing happens; a standard shortcut has no action behind it yet; trimming the first slice of a feature

**Related:** [decide-scope-from-purpose-not-effort](../scope/decide-scope-from-purpose-not-effort.md), [keep-existing-behaviour-unless-the-owner-removes-it](../scope/keep-existing-behaviour-unless-the-owner-removes-it.md)

**Theme:** [Claims and status reports](../../index/claims-and-status.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- In a multiplayer game, new terrain was integrated for only one of two movement modes; the client still accepted the toggle key and showed a pending request, the server silently returned early, and the other mode's path asserted it was unreachable.
- In a game, the mouse wheel was repurposed for camera distance although in that genre it cycles weapons or does nothing.
- Car tiles added to a driving game's start and pause menus through the pointer action alone left keyboard and gamepad users unable to switch cars until a reviewer caught it.
