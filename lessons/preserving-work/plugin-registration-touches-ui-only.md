# plugin-registration-touches-ui-only

**Rule:** Make add-on, plugin or extension registration and startup register UI only, never modify, rebuild, calibrate or migrate the user's data; keep data-specific behaviour behind explicit opt-in.

**Why:** Hidden work at registration mutates the user's files on every install and reload, and older files must keep their behaviour.

**Check:** A test registers and unregisters the plugin and shows the open data unchanged.

**Triggers:** writing an add-on, plugin or extension; putting setup work in a register or startup handler; a feature seems to need a data migration on load; adding a new profile or mode to a tool

**Theme:** [Preserving work](../../index/preserving-work.md) · **Kind:** conduct · **Strength:** advice
