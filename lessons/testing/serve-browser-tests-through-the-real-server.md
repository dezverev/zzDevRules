# serve-browser-tests-through-the-real-server

**Rule:** Serve the app to browser tests through the project's own dev or production server, not a generic static file server, whose MIME types and other behaviour can differ.

**Why:** A generic server can break what the real one gets right, and the test then fails for reasons that say nothing about the app.

**Check:** The test setup starts the project's own server command, and module scripts load with a JavaScript content type.

**When:** Browser smoke or end-to-end tests of a web app, especially one using ES modules.

**Triggers:** writing browser smoke tests for a static site; ES modules fail to load in tests but work in development; serving a build with a generic static server (such as python -m http.server); the browser rejects scripts despite HTTP 200

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- On a Windows host, Python's generic HTTP server mapped .js files to text/plain and Edge rejected the site's ES modules, although the requests returned HTTP 200.
