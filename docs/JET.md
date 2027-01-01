# The Jet, 67 Brunswick Street

From the map search for **The Jet** or **Jet and Whittle**. Walk in from Brunswick Street, go to the bar and press F. Pat’s quiz has three clues. Make a note at the window, the trophy and the receipt, then return to the bar. The winning entry changes the board and Pat’s dialogue on later visits. It is playable in either story or free roam.

## What the evidence supports

- [The local CAMRA listing](https://camra.org.uk/pubs/jet-leamington-spa-122241) gives 67 Brunswick Street, the former Brunswick Arms on the car park site, the replacement building’s late 1950s or early 1960s style and the changes from Jet & Whittle through Brunswick in May 1998 to The Jet in October 2003. [The Food Standards Agency](https://ratings.food.gov.uk/business/242117) retains the old name in its address.
- [Mapcarta](https://mapcarta.com/W680200882) places a gabled two-storey building at about 52.27931, −1.52954. [Stephen Craven’s sign record](https://www.geograph.org.uk/photo/6160814) from 18 May 2019 places the roadside sign near 52.27915, −1.52974. I used the relative positions to put the board by the southern end of the west-facing frontage. These are approximate point locations, not measured corners.
- Image search descriptions of that sign and [a local listing](https://pubscore.co.uk/pubs-in-royal-leamington-spa) suggested a dark, wood-framed board with white lettering and a blue and white aircraft, and light painted brick with dark window frames. The listing does not date those colours to 2018. The model interprets the descriptions. No photographs were imported.

## Where I filled the gaps

The footprint, glazing pattern, colours, doors, garden planters, sign artwork and car park are estimates. The bar, clues, people, dialogue and quiz are original fiction. Only the public bar is playable. I have no documentation of the real interior or a quiz taking place there. The single open threshold shares the street’s coordinate system.

Fran supplies the street anchor as `atlas.jet` in `game/south.js`. The solid pub sign and planters are separate footprints. The side exit is scenery. The carpet, booths, tables, one-handled trophy and bar are modelled in `game/jet.js`. Quiz choices are kept in `jobs.jet` by the regular save system.

## Checks

`node tools/check-jet.js` starts at the map pin and walks three complete routes through the front door, reaches each clue and returns to the bar. It drives the existing simulation and button callbacks in Node with substitute card and storage objects, then reloads each ending. For the live visuals, the two outside captures use `view=79.90675,610.85806,.454225,.118,16.28,.358,1,2&clean`. The interior uses `room=The%20Jet&at=1.782,5.18,3.443,-.043&clean`. The snapshots were taken in separate Chromium preview runs as the wider world was also changing.
