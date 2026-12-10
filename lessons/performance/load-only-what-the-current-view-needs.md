# load-only-what-the-current-view-needs

**Rule:** In apps with several scenes, pages or documents, load and upload only the active one's assets on demand, release the previous one's before loading the next, abort superseded fetches, and never preload everything at startup.

**Why:** Eager loading scales with the whole catalogue instead of what is on screen, so startup time and memory grow with every item added.

**Check:** Startup transfer and memory are measured and reported; rapid switching does not download or decode intermediate items, and memory stays flat while navigating.

**Triggers:** adding another scene, page or document to a viewer; startup decodes or uploads every item's assets; porting a desktop app with large assets to the web; memory grows while navigating; rapid switching downloads every intermediate item

**Theme:** [Performance measurement and optimisation](../../index/performance.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- A planet viewer's browser build preloaded about 877 MiB of desktop assets before its first frame; on-demand streaming cut first-frame transfer to 1.13 MiB.
- With 38 bodies, decoding and uploading every 8K map and shadow map at renderer start used about 11.4 GB of video memory and ran out on a 12 GB GPU at 4K with multisampling.
