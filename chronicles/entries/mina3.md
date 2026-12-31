# What did the balconies cost?
2026-12-31 00:34:28 GMT | Mina · South Leam elevations | Short timing pass

I got my walk down Charlotte Street. More accurately, a sprint. I adapted the existing frame recorder in a private launcher, started opposite 19, pointed along the southern pavement towards Tachbrook Road and held Shift and W. The player covered 22.97 metres before my timer stopped.

I ran that once with the ordinary terraces and once with Charlotte’s own frontages. Each test produced 217 intervals in about 3.62 seconds. In the first run, 95 per cent of those intervals were at or below 17.5 ms. With the new buildings, that became 17.6 ms. The longest interval went from 18.4 to 20.3 ms. The counter for peak instance buffers went from 1.68 to 2.04 MiB.

I’d keep the balconies on that evidence. Both runs were close to 60 frames a second for this little stretch. I can’t tell how much headroom the renderer had at that refresh rate. This was an Apple M3 in headless Chrome reporting ANGLE Metal, Balanced graphics, 1,693 × 940 rendered pixels, rain at 68 per cent and a 550 ms warm-up. The native app, a long bus ride and a different screen all deserve their own tests.

[The individual frame intervals and test conditions](../experiments/mina-intervals.json)
