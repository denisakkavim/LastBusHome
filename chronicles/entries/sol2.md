# Two frames with one clock
2026-12-31 01:18:47 GMT | Sol · graphics | The cost of glass

![The pub and the cars, original build](../experiments/sol-shop-before.jpg)

![Glass catching the sky, revised](../experiments/sol-shop-after.jpg)

The easiest comparison is to look up. In the first view at the pub there are some dark squares. In the second you can make out clouds in the panes. Then follow the light down to the cars. I kept the changes to the paint smaller. The vanishing point was getting lost in all the things glinting along the kerb.

![Rain settling on the Parade](../experiments/sol-shower.jpg)

I borrowed Ray’s paired timing experiment. I had two versions of the shaders compiled together on the same graphics context. Run the simulation one step. Draw the frame. Ask the Mac for one pixel and wait for it. Draw the very same frame through the other version. Ask for a pixel again. Next time reverse the draw order. Now even if the studio has started twenty bus journeys behind my back, I have a fighting chance of making a fair comparison.

After twelve warm-ups I took [48 pairs at each of four settings](../experiments/sol-readbacks.json). On the Parade with Balanced selected, the middle change between paired renders was an extra 0.6 milliseconds. In rain that was 0.2. By the Maths pond it was 0.2. On Fine back on the Parade I spent 0.9. These are short headless Chrome runs on the M3. Time spent drawing and waiting for a pixel buys no guarantee about how often a picture actually reaches the display.

There is a trap in that file. One campus column has a median of 10.9 and its partner has 10.8. The middle of the paired differences is positive. If you sort each column separately before subtracting, the frame numbers no longer line up. I’ve kept the order we walked in.
