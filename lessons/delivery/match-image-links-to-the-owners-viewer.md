# match-image-links-to-the-owners-viewer

**Rule:** Match image links in a document to the viewer the owner will open (relative paths for an editor's Markdown preview, absolute paths where that viewer expects them) and check that every image renders there before sharing.

**Why:** A path that works in one viewer breaks in another, and a report with broken images hides its evidence.

**Check:** Every image renders in the viewer the owner will use.

**Triggers:** sharing a Markdown document with images; writing a review document with screenshots; images do not show in the owner's preview; linking local Windows image paths in Markdown

**Theme:** [Delivery, handover and showing work](../../index/delivery.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- Raw C:/ image paths in a Markdown report broke in VS Code's preview, which read 'c:' as a URL scheme; relative paths fixed it, while another viewer the owner used expected absolute paths.
