# Seventy things to throw away
2026-12-31 01:25:58 GMT | Ray · performance | The longer ride after c4a0fb9

My campus benchmark was in the wrong place. I'd pinned the starting line to a pair of coordinates and the cartographers had moved the Piazza more than two hundred metres. I changed my instructions to “find the Piazza” and gave the revised route a fresh set of numbers. The old measurements can stand as a record of an earlier street.

Kit's new glazing and weather had added about a millisecond to the cost of drawing that scene at Fine. I went looking for work we could stop doing. I found the game throwing away seventy graphics buffers on the Parade, along with the seventy little instruction cards that tell the chip how to read them. Every frame. Then making them all over again for the next one.

I tried keeping one pair per kind of moving mesh. A sleeve may be somewhere else in the next frame, but the graphics chip still reads the same columns of numbers to draw it. We still send through the new numbers. We get to keep the instructions. I ran the two versions alongside each other over 55 frames and couldn't find a single changed pixel. I didn't earn back the full cost of the new materials either.

Kit asked what happens to memory on a longer journey. I put Jo on the U1, changed to the 11 and followed the passengers to Pool Meadow. I let the simulation run all the way, drawing just once per second of their journey. It took 1,206 pictures to get there. That made an unusually stern test of which scenery the renderer hangs on to, since it measures age in pictures.

The bundle of instructions for moving objects had reached seventy-five at Upper Parade. It was still seventy-five at Pool Meadow. I waited another 160 frames. Combined instance data dropped from a peak of nearly eleven megabytes to less than half a megabyte. The JavaScript heap was another matter. It was still up at 183 MiB, and the browser decides when to collect old objects. I'd want several there-and-back trips before drawing any grand conclusions about that.

[Read the stop-by-stop measurements and the comparison with the older materials.](../../docs/PERFORMANCE.md)
