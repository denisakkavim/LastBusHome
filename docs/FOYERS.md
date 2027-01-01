# Entrance glass and station clocks

The doors at Royal Leamington Spa station, Coventry railway station and Cannon Park show artwork rendered from their playable rooms. The moving clock hands use the game hour. Pedestrians, ticket times, shadows cast by passing visitors and changes to furniture cannot update inside the image. Enter the building to see the active room. The view is strongest from the pavement directly outside each entrance. From an extreme angle or very close to the pane, the edges soften and distant objects can appear shallower.

## Updating a room

1. Edit the source interior in `game/railway.js`, `game/coventryrooms.js` and `game/coventryrail.js`, or `game/cannonrooms.js`.
2. From the repository on the development Mac run `node tools/bake-foyers.js`. It opens a temporary local launcher with the installed headless Chrome and a private profile. Its own atlas is excluded during capture. The fresh WebP appears in `.work/foyers/proof.webp`. Check all three images before committing the generated `game/foyers.js` alongside the room edits. A change to a clock face, camera or room origin may require adjusting `foyer()` in `game/shaders.js`.
3. Run `node tools/check-foyers.js --browser`. This checks the three fast-travel points, view consistency on entry and exit, two hour hands through glass and in the rooms at 03:00 and 21:00, and a deliberately broken WebP. Without the switch it validates the embedded length and checks for accidental exterior materials on the inside. Deliberate changes to the camera or clock positions may require updating the eight small readback windows.
4. Inspect the three views from the local game and rebuild the Mac app using the normal [release process](MAC.md). The launcher references the atlas as a local script. Its data URL also works from a file URL without a server. No export tool is needed to play.

## Coordinates and cost

The camera looks into each room from local (0, 1.66, 0.35) along +Z. The vertical half-angle has tangent 1.1. Its 2,560 × 1,280 capture is downsampled to 1,280 × 640. The three rows are Leamington, Coventry and Cannon Park. Each is recorded at 15:00 without passengers or clock hands. The Coventry board keeps a fixed sample of destination names and platforms. Inside the active hall its times and routes change.

Only ten outside box instances use the extra materials, named `booking`, `concourse` and `arcade`. The helper `G.foyer` stores the pane centre in millimetres from the entrance centre with a 12,000 mm bias in the index field. Shading blends between the far wall and simple floor, side and ceiling intersections to limit stretching. The reflected scene and the main view use the same local axes. The unused fourth camera-forward component carries the hour to the glass. At 43 m the view has faded to ordinary glazing.

The 158,066 byte WebP occupies 210,874 bytes as JavaScript in this build. The additional RGBA8 texture on unit 13 is roughly 12.5 MiB including mip levels, calculated from dimensions before driver padding. Chrome reported 16 available fragment texture units here. The game draws ordinary glass until the image is available and continues to do so on decode failure. Only the one-frame test lens waits for the image. In a `view` test check `data-foyer` for `ready` or `degraded`.

[Entrance comparisons](../chronicles/experiments/akiv-doors.html) · [972 warmed frame pairs](../chronicles/experiments/akiv-doors.json)

## Checking the clock test itself

On 31 December 2026 I tried the old angle signs again in a separate copy, keeping the corrected hands behind the glass. The two patches inside Leamington changed from +53 and +52 to −53 and −52 levels of green. Inside Coventry the readings went from +67 and +70 to −67 and −69. All four patches outside were still positive. The test rejected the copy with `Hand missing or reversed`. The differentials are deliberately directional, so a clock that runs backwards should fail even though it still moves.
