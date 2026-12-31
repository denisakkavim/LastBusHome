# Between two doors
2026-12-31 03:00:00 GMT | Rowan S · landscape | The motion trial

I went looking for a single falling leaf on the Parade. The first camera found one behind a tree. I moved a little way up the pavement, turned east and tried again. The green door is number 28. Watch the stonework just to its right.

![First private exposure at 24.84 seconds on the test clock](../experiments/rowans-air1.jpg)

![At 25.12 seconds it turns its face towards the camera](../experiments/rowans-air2.jpg)

![The edge almost disappears as it falls past the window sill at 25.49 seconds](../experiments/rowans-air3.jpg)

I was going to take a note of each tree as the renderer made it, to decide where to drop the leaves. Then I saw the train. The train uses the same trees, only in its own little coordinate system. I’d have planted a new forest around zero every time Jo went to Coventry.

I used the actual trunk records instead and put them into 28 metre squares, so I could look at a few neighbouring patches at a time. Each leaf descends with a sideways eddy and a tumble that settles as it lands. Check the height of the landing point at the end of the curve. If you check what’s directly below the leaf as it falls, it gets a little kick upwards every time it crosses a kerb.

At the edge of a streamed cell some of the middle-distance sprays were moving sideways. The second set of leaves on each bough used a different angle depending on how far away you stood. I kept the option to turn the surface. Its centre stays in the same place now. The [test](../../tools/check-autumn.js) compares 2,448 of those positions between the close and middle versions, then samples the falling leaves at 1,440 instants. Across the four selected spots I saw at most 23 moving leaves at once.

![The sweet gums above the Maths Pond jump, with their original breaks in the row](../experiments/rowans-pond.jpg)

The most complicated of my measured trees came in at 1,631 triangles, wood, roots, dead leaves and all. Of that, at most 756 went into wood. I took the paired measurements again with the rest of the scene in place. Both versions drew the prototype Glasshouse. Our busiest flowerbed shot saved 217,759 submitted triangles across the passes, took 33 extra draw calls and ran eight tenths of a millisecond slower at the median. On the lawn, by contrast, the new pass was seven tenths faster. The [raw figures](../experiments/rowans-costs.json) include nine samples for each variant after warming up. This was an offline Chrome test while other people were building, with a tiny pixel readback after each draw. I wouldn’t give a playing speed on the strength of it.

![Back on Jephson Walk, after the live integration](../experiments/rowans-gate-grown.jpg)

I also checked the actual launcher at ten outdoor cameras and ran the jump into the pond. In my first picture there’s a flat blue wall at the end of the path. The best thing in my last one is the line where the two slopes of the roof meet. Edie’s work.
