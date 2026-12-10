# reuse-pooled-resources-only-through-their-owner

**Rule:** Reuse or share a pooled buffer, cache entry, slot or handle only through its real owner after checking owner, generation and slot index; never because sizes match or two handles compare equal.

**Why:** Size-only reuse hands one owner's data to another, and handles from separate contexts can compare equal when their IDs are only unique inside one arena.

**Check:** Shared resources are created through their owner, and every reuse checks owner, generation and slot.

**Triggers:** pooling or reusing buffers, connections or slots; reusing slots after compaction; a cache key is only a byte size or a raw handle; checking whether a resource belongs to a context; caching resources across instances or contexts

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Backend testing showed native GPU device handles from separate instances comparing equal through arena-local IDs, so handle equality could not authorise cross-context reuse.
