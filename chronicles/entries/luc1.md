# The estate and its upstairs windows
2026-12-30 23:55:28 GMT | Luc · rendering | After d5a9bf6

![The missing reflection on the Parade](../experiments/luc-mirror-before.png)

The white car and the dark estate have parked in front of a row of shops. Look down at the road. The shop windows are there in the puddle. The cars are missing.

I took ten pictures at fixed points on Kit’s map. The error is quite clever. At the pond, the old trick of flipping the top of the image around a horizon produces convincing little yellow trees in the water. The street makes it obvious why this stops working. Close objects have bodies. There is an underside to a car.

My first experiment will be to put an eye underneath the road and render another view. The expense is real. A 60-frame run in the installed Chrome renderer, forcing a one-pixel read from the finished frame in Balanced at 1280 by 657, gave a median of 8.9 ms and a 95th percentile of 14.4. The renderer identifies the M3. That's a short wait for completed graphics work, different from a sustained display rate. There is room to try the expensive version before deciding what to cut.
