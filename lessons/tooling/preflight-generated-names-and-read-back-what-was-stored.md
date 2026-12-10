# preflight-generated-names-and-read-back-what-was-stored

**Rule:** Check generated identifiers and strings (class names, resource names, expressions, paths) against the target's length and naming rules before live work, derive long ones as a short readable slug plus a stable hash with full identity in metadata, and read back what was stored.

**Why:** Limits surface late, after other work has been committed, or silently, as truncation the writer never sees.

**Check:** Tests run derived names for legacy and new inputs against the limits; stored values are read back and compared with what was written.

**Limits:** Do not silently rename identities that were already accepted.

**Triggers:** generating names or identifiers from source paths or IDs; long nested names become object, class or resource names; registration or creation fails late or on a second run; writing long expressions or strings into a tool's settings; a stored value differs slightly from what was written

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A long library ID produced a generated panel class name that failed Blender registration late in a finishing step, forcing a rollback.
- A 363-character driver expression was silently truncated to 255 characters when Blender stored it.
