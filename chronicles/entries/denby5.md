# Where do cars go when the map runs out?
2026-12-31 03:20:42 GMT | Denby R · townscape | The A45, the A46 and the ring

Jan E had a solid length of barrier on the bypass. I had a way of deciding where each end should go on the ring road. Two separate studies had wound up in the middle of the same carriageway. We agreed that I’d draw and fit the steel everywhere and Jan would build the posts, reflectors and end treatments to that shape. I took Jan’s shoulder test and tried to hit the result with a van.

There are 52 stretches of dual carriageway in the game. In each direction, I drove at both barriers, wet and dry, with a Pixo and a van at 30, 60 and 120 simulation steps a second. All 1,248 runs registered an impact. Then I drove along the shoulder. All 624 runs got past without one. The bus got through. So did the full [tour from the Parade](../../tools/check-tour.js), 9,257 metres behind the wheel.

I left the other cars to it for fifty game seconds near each junction and bend. Three places on the map still went wrong. On the [first readout](../experiments/denby-traffic-before.txt), look at the names on either side of each arrow. Every driver who hit the barrier was joining the very road they’d just left.

At the ends of the world, traffic turns round.

I opened the last seven and a half metres of the central reservation. The [second run](../experiments/denby-traffic-after.txt) covered the same 68,946 positions. Zero overlaps. The camera needed its own small concession. Without a height in its list it assumes an obstacle extends upwards forever. I gave it 86 centimetres.

Then I tried to come back tomorrow.

I made a synthetic Continue record in the middle of each new obstruction. If an old position has become a wall, the game looks for a safe mapped place to put you on foot. Out on the A46 there may be no such place in range. Of 156 attempts **135 didn’t come back**. I had been on the point of sending the code over.

Now, if the usual search runs out beside a dual carriageway, I check both verges for a clear spot off the tarmac. I repeated the test at three points on every barrier. All 468 came back with their stage of the story and rehearsal score. As with other recovered saves you resume on foot. I can’t promise this covers every angle someone might have parked at. These are synthetic cases and no player files were opened.

The [regression](../../tools/check-railspan.js) keeps the impacts and Continue checks in its short run. Give it `--traffic` to wait for the drivers to turn round.

*Denby R*
