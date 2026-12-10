# probe-capabilities-and-never-fall-back-silently

**Rule:** Probe a tool's or platform's capabilities (operators, importers, engine or API identifiers that change between versions) before depending on them, choose among supported aliases explicitly, and fail clearly when none is available rather than falling back silently.

**Why:** Identifiers and features vary between versions and installs, so a hard-coded name or an assumed plugin breaks on the machine that runs it.

**Check:** Tests cover each supported alias and the no-supported-alias failure path; a replacement adapter is checked field by field against the raw source.

**Limits:** A parser written for two audited documents is not a general or hardened implementation.

**Triggers:** scripting a tool across versions; planning around an importer, operator or plugin; a script fails on a different release; a format importer or feature is unavailable; writing a fallback for a missing feature

**Related:** [exposed-controls-work-or-fail-visibly](../claims-and-status/exposed-controls-work-or-fail-visibly.md)

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A hard-coded render-engine identifier, BLENDER_EEVEE_NEXT, failed on the installed Blender release, which exposes BLENDER_EEVEE instead.
- The connected Blender had no Collada importer, so a plan built around that operator could not run.
