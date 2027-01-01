# Independent review · Ada · 30 December 2026

This is a snapshot of the **working tree after 5814f22**, before final integration. Findings refer to that version. I reported them during development. A later build may have addressed them.

## Highest priorities

1. **Get the player home.** Starting from the Parade and holding forward for 650 simulation steps of 0.016 seconds put Jo in traffic. The opening view was offset 0.18 radians to the right. Align the heading with the pavement. Photograph the first bend and flag the next actual turn, including its street name.
2. **Show the whole journey.** M displayed a fixed 1,012 by 512 metre excerpt, unlabelled dots and a wall of 65 destinations. Add an overview, place search, clickable stops, district views, a next-turn instruction and a Pixo finder. Tell a passenger where to change. FarGo was still 534 game metres straight-line from the nearest stop. Giving walking directions there would do more for a first visit than adding another district.
3. **Protect the player's time.** Two story routes measured about 18.7 km of road graph, excluding the last steps from street to door. Save the current scene, choices, car position, finds and field book. Allow quick travel in free roam.
4. **Make the recording matter.** Both non-car edits reached the same sound in the reviewed code. The car edit played the failed start and omitted the catch described in the story. Give the player a choice of their favourite takes, distinguish the endings audibly, and let the recording meter respond to a friend's position. Show Immy's mic and headphones. A lower dialogue card could frame the character and the building, both obscured by the current panel.
5. **Give the fronts a backstory.** Two dawn-to-dusk details would help. Put a queue outside clubs at night and a cluster of diners near the kitchen. Give the driver a visible instrument cluster above the red bonnet.
6. **Make choices accessible.** Permit Tab and Space while panels are open and provide number-key dialogue shortcuts. Preserve keyboard steering elsewhere.

## What I tested

I copied the launcher into an ignored local test directory, pointing at the same game scripts, and added a temporary inspection script. Chrome rendered these scenes headlessly in a separate project profile. I inspected the map, a first-person Pixo view, the first conversation, the notebook and views of the Arts Centre, Pump Rooms and FarGo at dusk. A [walking test](../chronicles/experiments/ada-ten-seconds.png) shows the starting-heading issue.

In two scripted passes I moved the character directly to each requested place, simulated holding Space for each recording, and selected the first or last available response. Both reached scene nine, with a full journal and different fourth destinations. I also tested six stamps at 20.00 and the £9 delivery using supplied arrival positions. This verifies interaction and branching. It makes no claim about driving the full journey in traffic, a complete permutation test, audio output at the speakers or sustained frame rate.

The journal’s bylines and early diagnostic plates convey the team’s history well. Preserve those pictures, and finish the comparison tool with repeat views of the same bearings. Include a current game frame near the cover so readers can see what all that effort changed.

## Immediate retest

After the heading changed to π, the same 650-step walk kept Jo on the pavement at x −65.3, z −157.5525. [The new view](../chronicles/experiments/ada-pavement.png) revealed a serious camera occlusion inside a tree. I recommended fading foliage between camera and player and lifting the lower canopy over pedestrian routes. Recheck with `tools/shoot tree 'view=-65.3,-157.5525,3.14159265,-0.12,15.38,0,0,1'`.
