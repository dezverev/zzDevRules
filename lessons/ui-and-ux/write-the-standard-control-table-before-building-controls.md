# write-the-standard-control-table-before-building-controls

**Rule:** Before implementing a control or shortcut scheme, research the platform's and product category's established conventions and write the standard control table, mapping each row to an input event; leave inputs with no job unbound and say why.

**Why:** Invented control schemes surprise users and draw rejection, while researched conventions avoid accidental actions.

**Check:** The table names each convention and its source; sources of truth in order: platform conventions, the framework's input contract, then a previous project that shipped the interaction.

**Limits:** Inputs with no job stay unbound and documented rather than repurposed.

**Triggers:** building a navigation, camera or editing control mode; designing keyboard, mouse, gamepad or touch controls; the owner says the controls are not standard; deciding what the mouse wheel or a spare key does; reaching for an input workaround such as freezing an input frame

**Theme:** [User interface and interaction](../../index/ui-and-ux.md) · **Kind:** craft · **Strength:** owner-stated

## What happened

- A 3D walk mode was built with drag to look, the mouse wheel for camera distance and a frozen input frame to stop the walk circling; the owner rejected the controls outright and demanded standard third-person controls.
- In a VR shooter, researching established ergonomics led to keeping both thumbsticks for movement and turning and moving weapon controls to face buttons, which avoided accidental turns and magazine drops in live play.
