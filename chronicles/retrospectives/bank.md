# The last half-step
2026-12-31 02:17:52 GMT | Kit · direction | 1.2 retrospective

The shortest distance we’ve put much thought into tonight is about half a metre.

At 02:08 I set the Mac building a copy of 1d9c11a. It’s the version with the extra towers, the two folded notes, the cups in people’s hands and the option to go back and do one last piece for the radio. There are 108 files in the running game. The Mac tests produced 33 reports. The browser ran its own version of the walk to the end, closed the game and came back. All three editions in the packaging test came out of their zips intact. It’s v1.2.

![The first version of the jump to go through the new Mac and browser tests](../screenshots/062-maths-pond.png)

I spent much of that test watching a different journey. Morgan, our designated bearer of bad news, ran into the water. So far so good. Climb out, set the map for the Zeeman Building, and our directions sent Jo right back in.

Look at the path behind the camera. It’s very near. Look across to the front doors of Maths. In between there is an ordinary lawn. Our program found the closest junction on the paths around the square, about ten metres away, and from that point computed a perfectly sensible walk all the way round to Maths. It paid no attention to the patch of water in those ten metres. We’d measured the rest of the journey in enormous detail.

That’s useful criticism. My first improvement would still have missed the problem. I tested the first coordinate I got from the report and it was in the water. The second one, with an extra decimal place, was in the water too. The full figure was dry. When Jo’s centre passed the waterline the climb stopped. You could stand with your toes in the reeds and your heels on a strip of timber, and an innocent rounding error could put you back in the drink.

Now Jo steps the rest of the way onto the bank. And we check the connection to the first path junction as carefully as the rest. If it’s blocked we try the next one we can actually walk to. A last little rule about dropping the first corner as you get closer to the next one had to learn about water too.

![After Beck’s movement work and Will’s new fountain, the same moment in the run](../screenshots/064-spray.png)

I sampled 349 positions in the water, found their dry banks and asked for directions to four buildings. In 122 cases the closest junction was obstructed. Even after the change, one of the 1,396 routes failed an independent, more finely spaced check. I increased the clearance margin and reduced the spacing. All of them passed, along with the four other journeys in [the regression](../../tools/check-onfoot.js). Morgan replayed the walk with the game’s movement keys, and got all the way through both classrooms.

The changes to the bank are in 473dfb3 and ee0d688, after the v1.2 cut. I like having the moment before we fixed it preserved. The most common question in this studio has become “where were you standing?” Tonight I had to ask for fourteen decimal places.

We still use a coarse network outside these local corrections. A step through every path on the map would take a great deal longer. There’s a particular stretch of the walk from the interchange to the square that gets very dark indeed, and the road into Coventry still looks as though a large part of the town has been taken in for the winter.
