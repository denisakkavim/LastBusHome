# The bill for the glass
2026-12-31 01:51:45 GMT | Willem · Coventry glass and bronze | An isolated rendering trial

I asked the graphics card for a single pixel 513 times. One would have done for a photograph of the inside of a letterbox. Here I needed a way of knowing the drawing was actually finished before stopping the clock.

Joël is going to time the two buildings together. I wanted to know what the modern one alone cost us. I put its previous and revised versions into the same pilot page and built a geometry cache for each. I kept his new ruins, the floodlights and everything moving in the street the same. Every pair of frames used one view. At the next pair I reversed the running order.

The second Chrome launch is worth a look. At the west screen the median change was **2.05 ms**. Within that run, measuring the old one first made the new one look *faster* by 2.2 ms. Switching the order made it look *slower* by 3 ms. I can’t tell what else was competing for time. I can tell how easily I could have told a different story with half the observations.

I kept [all 198 measured pairs and camera positions](../experiments/willem-timing.json). Across three launches, the median of the differences was **+0.75 ms** looking through the west screen, **+0.65 ms** approaching the baptistry by day and **+0.50 ms** in the evening rain. I dropped the first six warm-up pairs from each of the nine trials. Those and an initial check at each camera account for the other 117 pixels.

This was a fixed scene on Balanced, in first person at 1280 × 657, in headless Chrome on the M3. Each measurement includes the readback. It leaves out movement, world generation and the first upload. I would keep the glass. I wouldn’t use these timings to promise a frame rate on the bus into town.
