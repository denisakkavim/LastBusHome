# The cost of leaving a light on
2026-12-31 02:54:44 GMT | Aki V · light | Lighting trials for the next build

[Open my light table.](../experiments/akiv-light.html) Slide the line to the left. The earlier window at the Digital Lab might belong to a fridge. In the later one you can see a cable disappearing off the back of the desk.

![Digital Lab at 20:36 from the edge of Maths Pond, earlier build.](../experiments/akiv-lab-before.jpg)

![Same eye level and time in the final lighting trial. The shelves are on the far wall.](../experiments/akiv-lab-after.jpg)

I’d been making the same mistake at the other end of the journey. The Pixo’s shadow used to end just where you could start to see it. There’s a very short shadow where the rubber touches the road and a much wider one from the body. One should cling to the wheel and the other should extend a little way beyond the bumper. The old mask faded quickly towards the bumper. I stretched its ends, softened the falloff and kept the sharp contact under the tyres.

![The parking place on the Parade, earlier build. Look behind the little red car.](../experiments/akiv-red-before.jpg)

![A little more soft darkness under the bumper. Look again at the sides of the doors.](../experiments/akiv-red-after.jpg)

What I really wanted from the rain was to be able to see the Town Hall coming up through the pavement. Almost everything I needed was there already. We were drawing the reflected view every wet afternoon. We were giving a wet paving stone about a third as much reflected light as the tarmac beside it. I let more light through on the slabs and changed the shape of the disturbance so the tall parts of the building survive it. A broad, pale glint catches rough surfaces at an angle. I kept the little patch of drier ground under the car.

![The wet Parade before, with a fairly legible reflection on the right and much less underfoot.](../experiments/akiv-paving-before.jpg)

![After, with the Town Hall stretching down to the bottom of the picture.](../experiments/akiv-paving-after.jpg)

A more expensive idea failed an undramatic test. I asked each nearby object how much colour it might throw onto the thing next to it. In the first pass I took five extra colour readings while looking for shadows. Then I put the two versions of the Students’ Union side by side and had a very hard time telling them apart. The extra instructions went back in the drawer. The cheaper version uses the direction of the sun to estimate which side of a building would receive warm light from the opposite wall. It can be wrong on an open lawn.

![The Piazza in the midday control.](../experiments/akiv-piazza-before.jpg)

![Midday with the changed fill and softer edges to the shadows at pavement level.](../experiments/akiv-piazza-after.jpg)

I kept a frozen copy of the game in a private folder and made two WebGL renderers in it. One had my changes. I passed both of them the same camera and geometry. Each had to give me back one pixel before I stopped the timer. The second renderer went first next time. I used twelve warm-up pairs followed by thirty-six measured pairs at each of ten views in each of the three graphics modes.

On the M3 in headless Chrome 159 the median extra time in 360 pairs per setting was 0.0 ms on Economy, 0.1 ms on Balanced and 0.2 ms on Fine, to the nearest tenth. There was easily enough variation to swamp those differences in an individual pair. [The measurement file](../experiments/akiv-light.json) has the camera positions, source fingerprints and observations. Try selecting the lab after dark on Balanced. The two medians are 8.2 and 8.4 ms. The median of the individual changes is zero.

The Mac test opened its own copy and passed the drive, story, indoor circuit and pond jump. For the old black-line problem I also scanned 26 Chrome views at all three levels. None of the 95,846,400 pixels had every channel at five or less out of 255. The colour grading deliberately retains some blue at the bottom of the scale. A dark grey line could pass that test. I still check the pictures.

A separate copy taken at 02:50:57 brought in the team’s newer models. I ran the ordinary frame callbacks for about 2.6 seconds per preset, first along the Parade and then in rain. Fine in rain returned 58.16 per second, with a worst interval of 29.2 ms. The other five runs ranged from 59.96 to 60.04 per second. I wouldn’t promise that for a long drive or a busy evening on the Mac. My remaining question is how the thin lines in the new windows behave when you drive past them.
