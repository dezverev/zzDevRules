# check-the-witness-is-valid-for-this-build-and-mode

**Rule:** Before trusting a witness, confirm it could not occur while the failure persists, came from the current build or serving process, and ran in the mode and settings actually in effect.

**Why:** A ready log line, a window handle or a health response can appear while the owner still sees the failure, and a stale binary, an old server instance or the wrong mode produces evidence about something else.

**Check:** State which hop from action to observer the evidence covers; record the build success marker and binary timestamp before capturing; for deployments, show serving-process provenance (revision built, image tag and digest, logs showing a fresh start); read the mode and settings from the running state, not from a preset's name or a flag's default.

**Limits:** Hoping the owner will confirm whether the change worked is not a witness.

**Triggers:** about to say 'it is open' or 'fixed' from a log line, handle or exit code; about to capture after a rebuild that may have built a different profile or failed; a reviewer still reports a defect you already fixed; verifying a deployment or running acceptance against a live server; the health endpoint says the new version is up; choosing which mode, preset or recipe to launch for testing; a witness behaves unexpectedly and the mode might be wrong

**Related:** [record-machine-and-build-identity-with-every-finding](../claims-and-status/record-machine-and-build-identity-with-every-finding.md), [benchmark-the-heaviest-real-workload-and-worst-cases](../performance/benchmark-the-heaviest-real-workload-and-worst-cases.md)

**Theme:** [Verification and evidence](../../index/verification.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- The agent told the owner a window was open after seeing a ready log line and frame_presented=1, then again after a non-zero window handle; nothing appeared on the owner's desktop.
- A capture script used the debug build, so after a release-only rebuild a review round rendered older code; the binary's last-write time exposed it.
- The first post-deployment check joined the previous server instance while the hosting service was still switching to the new container; it was kept only as evidence of the deployment race.
