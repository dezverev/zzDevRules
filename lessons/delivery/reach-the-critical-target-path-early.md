# reach-the-critical-target-path-early

**Rule:** Reach the critical target path early (the real deployment, transport and platform, and the owner's ordinary launch) rather than polishing the convenient local path or a secondary platform.

**Why:** Work proved only on the convenient path can consume the task while the target that was actually asked for stays untouched.

**Check:** The first working slice runs on the target path the owner named; secondary platforms are adapted from it afterwards without compromising it.

**Limits:** Reaching the deployment path early does not authorise deploying: that is a separate approval.

**Triggers:** the goal is a deployed or networked service but all work is local; validating only through automation runs or on a secondary platform; choosing where a feature is proved first; a browser or other secondary build is pulling ahead of the primary target; asked for a shareable web demo of a native app

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A game lobby's goal was operation over WebSocket on a cloud host; extensive local UDP validation consumed the work while the browser transport and the cloud deployment stayed unfinished.
- A demo handoff prioritised the browser build and a floating browser-only selector; the owner superseded that ordering: build and prove the native experience first.
