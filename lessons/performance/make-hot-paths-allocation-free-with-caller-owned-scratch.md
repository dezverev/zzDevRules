# make-hot-paths-allocation-free-with-caller-owned-scratch

**Rule:** Make a hot path cheaper through representation and lifetime first (batching, retained storage, scratch buffers owned at the caller's lifetime and filled through write-into APIs) so its steady state does not allocate.

**Why:** Per-call allocation in a per-frame or per-tick path adds up, and preallocating inside each call is not an allocation-free API.

**Check:** An allocation-counting test asserts zero allocations on the steady-state path (it counts the current thread's heap calls, not GPU memory or other threads); allocation counts are reported separately from time.

**Limits:** Owning convenience APIs can stay outside the steady-state path; only immutable invariants are checked once at admission, and per-call selection still reads current state.

**Triggers:** choosing how to make a hot path cheaper; per-frame, per-tick or per-request allocations or rebuilds show up in a profile; a hot function collects into a new Vec, list or map on every call; designing scratch buffers or caches; many calls repeat the same setup work; claiming code is allocation-free

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In an animation engine, the owning pose pipeline made nine allocator calls per pose; persisting scratch at the consumer's lifetime made successful preparation measure zero allocations.
