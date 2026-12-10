# commit-the-source-behind-every-committed-file

**Rule:** Write the scripts, exporters, generators and design notes behind any committed file inside the repo from the start, with a rebuild command; scratch folders such as .local/, target/ or local-data/ hold only output a repo command recreates.

**Why:** Generated files whose generators live in an ignored folder on one machine cannot be rebuilt or changed from a clone.

**Check:** Every shipped generated file has a rebuild command in the README or tool header, run once from its committed location; no committed path points into .local/, a home directory or another checkout.

**Limits:** Screenshots, proof images, logs and bulky intermediates stay out of Git, and scripts that served only a rejected approach stay local unless the current generator imports them. 'Cannot be rebuilt from a clone' is a defect to fix before the commit, not a disclosure.

**Triggers:** shipping a new generated file; wrote a converter or probe script during a task; an agent is given a scratch folder to work in; a committed file's provenance points into a scratch folder or home directory; copying generated output into the app; documenting how a file is rebuilt

**Theme:** [Git, repo hygiene and the owner's machine](../../index/git-and-machine.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A viewer app was merged with 24 exported 3D models while their build scripts, design notes, exporters and generators sat in an ignored .local/ folder; the PR mentioned it in one line and the owner found out by asking.
