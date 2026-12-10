# make-state-transitions-transactions

**Rule:** Make each switch between major states (a level, document, workspace, tenant or configuration) one transaction: validate the target, retire the old scope's state, keep what persists across it, then rebuild and rebind, so a failure leaves a recoverable state, never a half-replaced one.

**Why:** A transition that fails midway otherwise leaves a half-replaced system, with old scoped state still bound and new state partly loaded.

**Check:** The transition code validates before it mutates and lists what is retired and what is carried over; a test of a failed transition shows the app still usable.

**Limits:** Carrying state across a transition is not a save system; never serialize live device or OS handles.

**Triggers:** implementing level, document, project or tenant switching; replacing global singletons that survive scene or page changes; porting an engine's scene loading; handling a failed load or switch; deciding what state survives a reload

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** advice
