# keep-session-state-outside-disposable-resources

**Rule:** Keep session, user and scene state outside disposable runtime resources (device contexts, connections, worker processes, render targets), so losing or recreating a resource never resets the session or leaves stale output on screen.

**Why:** Device loss, OS suspension, reconnects and resource recreation destroy whatever the resource owns; state kept there resets the user's session, or a stale image survives a failed load.

**Check:** A test recreates each disposable resource and shows session state intact, and a failed load shows no stale output.

**Triggers:** deciding where session or selection state lives; handling suspend and resume, device loss or reconnect; recreating a connection, context or worker; a reload after a failed load; storing application state inside a resource object

**Theme:** [State ownership, concurrency and protocols](../../index/state-and-protocols.md) · **Kind:** craft · **Strength:** advice
