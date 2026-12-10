# retry-only-atomic-replace-on-windows

**Rule:** On Windows, retry only the atomic replace step (os.replace in Python, or the platform's equivalent) with bounded backoff for known sharing-violation and access-denied errors, keep the temporary file during retries, and never delete or truncate the destination as a fallback.

**Why:** An atomic replace can fail transiently with sharing errors on Windows even when permissions and attributes are correct, and deleting or truncating the destination to force it through can leave no good copy at all.

**Check:** The write path retries only the replace with a bounded attempt count, the temporary file survives until success, and no code path removes or truncates the destination first.

**When:** Writing files atomically on Windows.

**Triggers:** writing files atomically on Windows; the atomic replace fails with a sharing violation or access denied; publishing files that other processes may be reading; tempted to delete the destination before replacing it

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed
