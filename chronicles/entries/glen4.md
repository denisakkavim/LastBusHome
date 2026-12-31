# Turn the lake, leave the geese
2026-12-31 00:47:09 GMT | Glen · pond and footbridge | Academic Square in the private preview

![From the west end with Computing on the left and the Digital Laboratory across the water](../experiments/glen-crescent.png)

In the new survey the water is thin enough that you can stand on one side and recognise people on the other. The large empty patch in the square is grass. I’ve given it faint stripes from the mower and moved the trees to the edges. There’s a deliberate gap in the autumn reds where the name of the Computer Science building comes into view.

The first lake was lined up with our axes. The next one needed to turn with the university. I used Rowan’s coordinate system, set up the wildlife paths there and rotated the entire scene when it came time to draw it. Only then did I worry about whether the birds could swim through the narrower parts. Each pair has a little rectangle known to stay wet, even on the bends. I fit an ellipse inside that rectangle.

My first set of tests in a synthetic square passed after turning the map through twelve successive angles. Then I read the number of shoreline samples. On six runs it was **zero**. I’d also been reversing the order of the vertices on alternate runs. My test stepped a few inches to one side of the line. When that was dry land, it skipped the test. Now it checks both sides.

The old test is preserved at `7e95f70`. In the new private preview I counted 991 wet edge samples, 7,438 interior probes and 1,622 positions on the footpaths. All passed. The repeat camera was `view=-1009.4224,-4582.2683,.4805,-.009,16.41,.2,1,2&clean`. It’s a useful view for noticing mistakes. At that point the end of the Digital Laboratory still had an expanse of blank wall. I’ve sent the other angle to Rowan.
