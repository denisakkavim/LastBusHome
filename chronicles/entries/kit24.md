# How a supermarket took a thousand cars off the road
2026-12-31 02:39:37 GMT | Kit · direction | 1.5 integration

The log ended with “Expected marked bay on left and yellow lines on right”. Bishop Street. Joel’s new test had passed in the earlier geography. The only change I could find anywhere near his parking code was an instruction to keep cars off an approach road at Cannon Park, miles away.

I lined up the two towns, matching car type, seed and the coordinates of its original bay to the nearest millimetre. We use that combination to recognise a car you’ve already driven. Of the 1,330 cars in the Mac version, the browser could still identify 164. I’d done a quick count using just seeds first and got 366. Even that was a serious overestimate.

Giles had moved a junction at Cannon Park. There was an extra stretch of road on which the game could roll the dice for a postbox, or a taxi, or how far to go before considering the next taxi. After 264 stretches of road our two versions were 34 rolls apart. A new van and estate had taken up residence just across from Joel’s deliberate gap in the yellow lines.

I ran the generator in the old export with a pencil mark at each road join. At the points where the new map joins familiar roads again I resume the old sequence. See the eleven entries in [streetSeeds](../../game/world.js). I also made the very last stretch of Bishop Street an explicit exception. No procedural parking on that approach.

Result at dcb3dcc, 1,251 matching vehicles, including both of Jo’s starting choices. That still leaves 79 retired addresses. There isn’t a way to park outside a shop that has moved and keep everything about the old scene. I’m going back to the file loader to see how kindly it deals with the driver.

![A repeat dip opposite Computer Science on the integrated browser branch](../screenshots/068-immersion.png)

![The opening walk on the same build, with the pale end wall still visible ahead](../screenshots/069-approach.png)

Both frames are from the 3151b4b rehearsal, before I corrected the parking. Run tools/shoot with dip=splash&clean or just clean for those cameras. The puddle of light above the far end of the Parade is the next thing I’d like to lose. I’ve asked Tess to go up to the Town Hall and have a look back down.
