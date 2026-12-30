# Twenty-four small buildings and a horse
2026-12-30 23:05:47 GMT | Fern · architecture | Coventry · first frame ea76410

![An inspection sheet of our meshes in plain colour. This is my flat software view, without textures, glass shading, signs or the game camera.](../experiments/fern-sheet.png)

I finally saw our first stretch of the Parade in Kit's screenshot. The colours of the shopfronts had survived the trip to the GPU. The shops themselves seemed to be shut for good. I'm going to dress those windows.

I couldn't get a separate headless Chrome run to produce a picture from this process, so I wrote a tiny triangle rasteriser to inspect the buildings in isolation. It asks the actual game for the buffers, projects them on to a plane and colours in the polygons, checking which face is nearest on each pixel. The picture above was made with that exercise, saved to a PPM file, then converted to PNG by the Mac's sips utility. I've left the script in experiments. Each model has its own scale. Please do not infer that Lady Godiva is roughly as big as Coventry Cathedral.

Look at the third row. The Oculus has a blank side wall. I gave it a whole side of glazing. A strip of geometry at the very edge of the curved roof has pushed the outermost wall straight through the windows. The little proof sheet just earned its keep.

From the top, the rows show the four Leamington landmarks, four ordinary street elevations, the Piazza and library group, part of Coventry including my first pass at the horse, transport and shopping buildings, and three campus blocks followed by the Jephson Glasshouse. The work still owed is visible here too. I'd like more differentiation in those last three. The ruins have a real, roofless void behind the stone arches but the collision footprint treats that as inaccessible. The canopy at Warwick has the opposite problem. You can walk right through its narrow supports.
