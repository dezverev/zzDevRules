# networked-work-needs-real-clients-on-a-real-server

**Rule:** Call networked or multi-user work done only after one real authoritative server and at least two real clients have run the ordinary interaction on the exact recipe you hand over, on the live endpoint where one exists, over clean and actually impaired networks.

**Why:** Bots, one client, loopback and codec round trips do not exercise the interaction between real clients: a multiplayer slice passed unit tests, a headless network-simulation matrix and parked screenshots, then fell apart on the first movement with two real windows.

**Check:** Status names the two-client run, the network profiles used and evidence that impairment was actually applied (a profile's name is not evidence); a wire-format change had a live client-server run; on a live endpoint, report measured round-trip time, end-to-end lag, update cadence and worst smoothness error from the real clients, including one unfocused window. Feel acceptance is left to the owner.

**Limits:** A first local checkpoint does not need networking.

**When:** Networking or multi-user synchronisation is the changed or requested feature.

**Triggers:** finishing a multiplayer, realtime sync or protocol change; about to give the owner a two-client recipe; changing the wire protocol; networked code tested only with bots, one client, loopback or synthetic clocks; verifying sync with parked screenshots; calling a networking slice done

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- A multiplayer slice of a driving game passed every unit test, headless network-simulation run and parked screenshot against the cloud server; when the owner drove two real windows on the live server it was laggy, with heavy delay and catch-up, and the owner made this a rule.
