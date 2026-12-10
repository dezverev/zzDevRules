# producer-completion-is-not-collector-receipt

**Rule:** In producer/collector pipelines, treat producer completion, collector receipt and writer acknowledgement as separate facts reconciled by identities or watermarks, and seal admission before draining to empty.

**Why:** A done message can overtake the data it describes, and a timeout racing a seal can leave an admitted record queued after the queue was already observed empty.

**Check:** Close and flush logic waits on per-producer identities or watermarks that the collector and writer acknowledge; admission is sealed before the final drain; the check that all records arrived compares identities, not a done flag.

**Triggers:** writing an async capture, profiling, logging or export pipeline; closing a writer on timeout; asserting that all records arrived; a terminal or done message arrives before the data; shutting down a queue while producers may still be running

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- In an engine's profiling pipeline, a CPU producer's terminal message arrived before its last batch of profiling records.
