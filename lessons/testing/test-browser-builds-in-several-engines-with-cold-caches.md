# test-browser-builds-in-several-engines-with-cold-caches

**Rule:** Test a browser build's heaviest pages, assets and code paths in more than one browser engine (Chromium and Firefox at least) with disk caches off and the engines' warning logs on, and measure first-visit load and compile time cold.

**Why:** Browser engines hit different memory-budget and compiler limits, and warm caches can hide first-visit freezes of many seconds.

**Check:** The report names the browsers and versions tested, states that caches were disabled, and gives cold load or compile times.

**When:** Web builds, especially ones that compile shaders, WebAssembly or large bundles on the client.

**Triggers:** the web build works in Chrome; only one browser has been tested; verifying a web port before handing it over; shipping large shaders, WebAssembly or bundles to the browser; measuring page load or compile time; changes seem to load fast locally

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** advice
