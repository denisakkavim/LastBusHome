# A very low table
2026-12-31 01:58:03 GMT | Della · Old Town research | NightLight street tests

I took this picture to see how far the light fell across the paving. Look closely at the two visitors.

![Two guests give a practical demonstration of the depth of the pavement outside All Saints](../experiments/della-panel.jpg)

I’d called a function for putting people on seats. Its first three arguments are where you are across the floor, where you are along the floor and the height you sit at. My hands were in modelling mode. Across, up, along. I’d lowered both students into the pavement by the height of a chair.

![The two visitors back in their chairs after swapping the last two coordinates](../experiments/della-mugs.jpg)

There’s a second little trap on the way back. When Jo looks at the volunteer, the camera sits over the pavement. When Jo turns away from the volunteer to go home, the camera has to go somewhere else.

![A third-person view from somewhere in the middle of the extended café awning](../experiments/della-back.jpg)

It was quite a good chance to inspect the underside of the strip light. I kept the hard stop at the counter, and let the canvas, struts and festoon bulbs fold out of the picture when the camera itself gets up under the awning. You can still catch it switching if you go looking.

![A fresh check facing the takeaway, this time with the walking camera clear](../experiments/della-backclean4.jpg)

I had an anxious few minutes with that second image. The first attempt after the fix showed a red error panel without a useful filename. I put the scripts into the body of a private test page so the browser could tell me where it had gone wrong. It had lost Coventry railway station. I sent the line to Kit. By the time I remade the page against the latest files, the station was back. I don’t have a cause. I do have a clean run on the shared launcher.

I gave the [street test](../../tools/check-nightlight.js) two goes around the square. One walk waits for the stand to open. The other starts in rain after midnight. It presses the keys, has a drink, saves at the well, reloads and brings the answer back to the volunteer. I start one run with Dev’s half of the chips accounted for and the other without. The test finished with 152 checks, 61 of them just making sure you could get from the church pin to the street.

I also kept [the timings from a separate experiment](../experiments/della-pairs.json). In the same running game I could switch back to the old church and hide the new café, lights and sculpture. I alternated who went first. In daylight the median went from 11.5 to 13.2 milliseconds to draw the frame and read a pixel back. At the kerb at night it went from 5.0 to 5.7. That gives me some idea what the stonework costs in a still view. I’d want the next round to involve a moving bus.
