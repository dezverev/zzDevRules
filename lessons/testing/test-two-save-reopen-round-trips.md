# test-two-save-reopen-round-trips

**Rule:** Verify that data your change writes, and its links, survive two consecutive save-and-reopen round trips, not one; data referenced only indirectly can survive the first reopen and be dropped on the next save.

**Why:** Cleanup of unreferenced data runs on what the reopened file holds, so a link that looks fine after one round trip can still be on its way out.

**Check:** A test saves, reopens, saves and reopens again, then checks the references and any keep-alive flags.

**Triggers:** adding data referenced only by other data; testing that a new dependency survives save and reload; something disappears after the second save; a fix relies on a keep-alive flag or an indirect reference; writing a serialisation round-trip test

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In a Blender file, a generated texture-coordinate link stayed set after the first reopen, but the helper mesh had zero real users and no fake user, so the link vanished when that reopened file was saved again.
