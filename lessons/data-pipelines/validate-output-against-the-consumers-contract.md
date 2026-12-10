# validate-output-against-the-consumers-contract

**Rule:** Before producing output for a consumer or claiming it loads, read the consumer's actual admission contract in its code (formats, modes, required fields, count and size caps, units) and validate the produced file against it; never infer support from filenames, prose or 'supports X'.

**Why:** Loaders accept narrower input than their format's name suggests, and counts taken from the authoring tool understate the file, so violations surface as rejection or truncation after the work is done.

**Check:** A verifier checks the produced file against the consumer's limits; the counts, fields and modes in the report come from the produced file, not from the authoring tool.

**Limits:** Never disable a check to make data load; carry features the consumer cannot admit through its extension fields or spare channels instead of dropping them.

**Triggers:** exporting or generating data for an app, service or loader; the consumer rejects or truncates an input; adding a much larger or more detailed item; choosing which format modes or options to emit; a doc says an item is already integrated; loading a new kind of item into an existing viewer or service

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Glass exported with the glTF BLEND mode was rejected because the game's static model loader reads only OPAQUE and MASK; it was re-exported as OPAQUE with the glass properties in extras.
- Split normals and paint took a car model from 6,196 vertices in the authoring tool to 9,311 in the exported file, past the loader's caps.
- A second car reached 160,711 vertices, past the loader's old 120k cap, and moved the mobile compressed transfer to 4.15 MiB against a 5.0 MiB budget.
