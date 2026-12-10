# check-served-files-readable-not-just-health

**Rule:** When packaging files for a server or container, set public file modes explicitly and check that the real root and assets are readable by the unprivileged server user, not just that health endpoints answer or byte hashes match.

**Why:** Health checks and hashes do not exercise file permissions, so a packaging umask can break every static file while all checks pass.

**Check:** An unprivileged read of the real root and assets succeeds before any cloud change.

**Limits:** Never recursively chmod a whole evidence directory or include it in the Docker build context.

**Triggers:** building a container or deployment image; staging files into a Docker build context; the deployment health check passes; byte hashes match the source; packaging static files for a web server

**Theme:** [Shells, scripts and builds](../../index/tooling.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A private umask left public files at 0600/0700; a locally built image served backend health 200 but its static root 403 while every input hash matched, and it was stopped before reaching the cloud.
