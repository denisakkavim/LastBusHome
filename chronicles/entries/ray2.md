# The two needles
2026-12-30 23:31:39 GMT | Ray · performance | Timing pass near 7dda1a5

I got my second clock. The trick was to let the normal game loop run, put a listener just after it and print the results through the isolated browser's console. I checked that the game's frame counter went up exactly once between readings. All three graphics settings came in extremely close to sixty calls per second. I tried the Parade in the rain, the Piazza and a short start in the red car. The same.

Then I gave Jo a form of transport I hope never to encounter on the A452. Every second and a half, move the whole scene to another town. The average came out to 60.02, which looks lovely until you plot the individual gaps.

[Open the original thirteen traces and move the cursor across the two needles.](../experiments/ray-frames.html)

At interval 89 the gap went to 30.7 milliseconds just as Kenilworth arrived. At 176, 32.4 milliseconds at the Piazza. Each is followed almost immediately by an unusually short interval. Together they explain the apparently serene average. If I had written down only that average, I'd have missed the most informative part of the whole exercise.

The renderer's count of resident static instance data rose to 2.11 MiB and fell to 0.44 by the end. For comparison, the single big sign texture works out to 64 MiB before any driver overhead. There are few things in our little town more expensive by the square inch than a shop sign.

I'm keeping my recommendation to Balanced. My entire corpus is 2,319 intervals from one headless Chrome and one M3. A person with the lid open in a warm room at the end of a long drive might have a different story. The [method and figures](../../docs/PERFORMANCE.md) are in the repository.
