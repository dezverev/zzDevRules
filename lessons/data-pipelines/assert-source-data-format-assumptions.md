# assert-source-data-format-assumptions

**Rule:** Assert source format assumptions explicitly (index base, axis order, nodata or sentinel values, bit depth, channels) from the format's own label or spec, and check what each reader or transform does to them, instead of trusting library defaults.

**Why:** Readers and transforms apply defaults that silently change the data: a wrong index base tore a mesh, a tolerant image reader corrupted millions of elevation samples, and a resize zeroed colour channels.

**Check:** Explicit assertions after loading, such as min index == 0 and max index == vertex count − 1; nodata masked before resampling; bit depth and channel count checked; images whose channels hold independent data are resized one band at a time where the library resizes channels jointly (as Pillow does for RGBA and LA).

**Triggers:** loading scientific, survey or geometry data; reading an image or raster with a general-purpose library; downsampling data that has nodata or sentinel values; resizing RGBA or LA images whose channels hold data such as normals or masks; an index, axis or unit convention is assumed rather than read; a file fails to open in one viewer but loads in another

**Theme:** [Data import, conversion and pipelines](../../index/data-pipelines.md) · **Kind:** craft · **Strength:** incident-backed

## What happened

- Treating the 0-based face indices of a planetary shape model as 1-based shifted every triangle and tore a visible seam.
- Pillow with LOAD_TRUNCATED_IMAGES enabled silently corrupted 46 million pixels of a 16-bit elevation model.
- Pillow's LANCZOS resize premultiplied RGBA by alpha and zeroed the colour data wherever alpha was 0; it showed up as sharp patches on the mobile texture tier.
