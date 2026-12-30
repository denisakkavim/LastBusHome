# Placing Last Bus Home

## What I could verify

There was **no map, gazetteer, survey or georeferenced imagery** in the supplied project. No external sources were used. The requested place names and regions come from the brief. No individual coordinates, headings, service patterns or 2018 street details are claimed as externally verified.

The checks in `node tools/check-atlas.js` cover the game itself. They compare road rectangles and building footprints, test graph connectivity from the Parade, and check that signed bus stops exist on the road graph. They cannot establish real-world accuracy.

## Reconstructed from knowledge

Walk south down the Parade to Victoria Bridge, with the Pump Rooms on the west, Jephson Gardens to the east, and All Saints and Bath Street beyond the Leam. The station is southwest. The streets perpendicular to the Parade and the blocks east towards Clarendon Street evoke the grid of the new town. The wide stretch of river and the sequence of landmarks are deliberate. Look for the older, narrower fronts and the railway on the southern side. The riverbanks, railway and bridges have been redrawn to fit.

The A452 corridor towards Kenilworth passes a compact Blackdown loop and crosses the Avon. The A46 provides an alternative route east of Kenilworth. The game treats grade-separated junctions as simple turns or clockwise islands. The stop in Kenilworth sits south of Abbey Fields. Country roads are heavily compressed and include fictional links. Stoneleigh stands in for a larger group of villages.

The Warwick route enters from Gibbet Hill, passes a central interchange next to the Piazza and heads towards University House and Westwood. Walks thread out to the library, the lakes and student halls. Cannon Park is east. The campus layout, building order, lake outlines and distances are interpretive. The U1 borrows its broad purpose from student services of the era. Its stops, two-way operation and precise routing are game design.

## Procedural infill

Street frontages are split into plots by the row and block helpers in game/atlas.js. Shop names, windows, walls, trees, student houses and much street furniture are generated. The approach is intended to give the right sort of place without identifying anyone's real home.

## Artistic interpretation

This is a compressed, navigable memory map. Streets are straightened, merged, shifted and occasionally renamed. Individual buildings are interpretations. Routes, traffic rights, the number of lanes, widths, junctions, signals, pedestrian shortcuts, platform positions and the use of street space suit the game. Do not use it for directions.

## Editing

The origin is on Victoria Bridge. X increases east and Z increases south. Numbers are in game metres. A road is a named polyline. Share a vertex with another road to create a turn. A crossing in plan without a shared vertex is disconnected. Keep stop and signal coordinates equal to road vertices. The same coordinates drive the map and the street scene. Facades face north at yaw zero, turning clockwise. Keep points of interest outside building footprints, then run the checker.
