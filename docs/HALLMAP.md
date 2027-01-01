# The walk from the Union to the lake

[View the survey](../CAMPUS-PLAN.html) · [Inside the residences](HALLS.md) · [Warwick’s June 2024 plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf) · [Accommodation guide with hall names, pp. 4–5](https://warwick.ac.uk/services/accommodation/students/uow_accommodation_brochure_2023_digital.pdf#page=3)

The purple blocks on the plan establish the approximate axes and relative positions of the residences. The accommodation key and illustrated guide help identify the groups. The game places individual rectangular wings against those observations. One marked door per group leads to its own playable bedroom and kitchen. Use the map to distinguish Rootes accommodation from the separate Rootes Building at the Piazza.

| Area | What guides the route |
| --- | --- |
| Whitefields | A fan of short blocks between the Union and Health Centre Road. |
| Rootes | Parallel south-west runs and two further lines south of Whitefields, leaving a meadow on the Bluebell side. |
| Bluebell | Four groups of offset wings along the water’s edge. |
| Jack Martin and Arthur Vick | The zigzags east of Whitefields and the courts further north towards Tocil. |
| Tocil | Eight cross-shaped groups east of the old Sports Centre. |
| Claycroft | Long, angular courts on the way to Cannon Park, across the brook from the academic loop. |

The map is a reference for a game set six years earlier. Individual doors, heights, stair positions, foliage and clearances are interpreted. Some corners are square or have a small gap rather than a physical connection. Health Centre Road is walkable here. The circular woodland trail is shortened in places and the east bank is obscured by the printed key. Muir’s new bridge has rails with collision and the low islands remain out of reach.

[Bluebell’s architectural account](https://www.e-architect.com/england/university-warwick-building) and the [Baunetz case study](https://www.baunetzwissen.de/nachhaltig-bauen/objekte/bildung/studentenwohnheim--bluebell-views-in-warwick-3175677) informed the choice of brick and the generous areas of glass at Bluebell. The window divisions, woods, signs and number of bays are original approximations. Each of the other residences uses a separate combination of roof, brick, window spacing and trim.

## Development

The common frame in `game/fit.js` uses the plan viewed at 0.64 pixels per PDF point from (0, 60) downwards. `game/fit-halls.js` uses an enlarged inset at 1.92 starting at (1000, 960). Its point (u, v) becomes (640 + u/3, 576 + v/3) in the common frame. A wing is a centreline with two endpoints, a width across the line and a door side. Moving endpoints moves the building, painted footprint, collision and entrance together. Wing zero receives the sign and the playable portal.

Run `node tools/check-hallmap.js` to test the group positions, footpath approach from the Piazza, doorways and return. The group-centre checks detect later regressions against this interpretation. They do not measure survey accuracy.
