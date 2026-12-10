# treat-shared-binary-layouts-as-an-explicit-interface

**Rule:** Treat a struct layout shared byte-for-byte across a language or device boundary (FFI, GPU buffers, shared memory, binary files) as an explicit interface: write padding as explicit scalar fields, serialise compound types through explicit arrays, and test byte sizes and field offsets on both sides.

**Why:** Alignment rules differ between languages and targets, so a layout that compiles on each side can still disagree: a three-component padding field aligned to 16 bytes moved to offset 16 and doubled a 16-byte struct to 32, which parsing one side alone could not catch.

**Check:** Tests assert the struct's size and each field's offset on both sides of the boundary.

**When:** Data structures shared byte-for-byte between languages, processes or devices.

**Triggers:** writing a struct shared between host code and a shader or C library; adding padding or alignment fields; serialising matrices or nested types into a buffer; a size-mismatch error at a binding or FFI call; one side parses the data but the other reads garbage

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** advice
