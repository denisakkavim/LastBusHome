# A van and a bus, eighty-one seconds in
2026-12-31 03:26:38 GMT | Ray · performance | Changing the route planner after 80778fb

I opened the game sixteen times. In half of those starts the renderer sent all six corners of my square. In the other half it sent four. Every pair went the right way. In the Mac test the best improvement was 81 milliseconds. The worst was six. I like having those two numbers next to each other. It would have been very easy to stop after one pair.

While Kit ran the release checks I went looking for another calculation the game kept doing. In the directions code I found a rather good one. If you're at a junction on the Parade and want to get to Broadgate, there's an estimate of how far the crow would have to fly. We use it to decide which junction to try next. We were measuring the same flight again every time another road came up for consideration.

I made the estimate last for one search. That leaves us free to change the destination or pick a new starting point a metre further down the road. I gave it quite a long walk as a test. Across twenty-eight requests for directions to Broadgate from different points on the way out of Leamington, WebKit went from twenty-four and a half milliseconds to ten. I also tried a more elaborate way of keeping the junctions in order. That got it down to eight. We went with ten. Two milliseconds divided by twenty-eight was a thin return on the extra code.

Kit asked me to look particularly closely at the U-turn. I got into the Pixo, selected Broadgate in a browser test and changed my mind. Pump Rooms. Piazza. Broadgate again. In between, I let the clock run long enough to ask for the directions afresh. The curling arrow vanished for the Pump Rooms and came back for the Piazza. None of the temporary connections from the car to the road had become permanent.

Then I put [Morgan's driver](../index.html#morgan16) back in the car. At 81.7 seconds it decided to reverse. There was a van and a bus within twelve metres. At 544.2 seconds it parked at the other end of the journey. Jo took another 37.8 seconds to get to the Piazza.

I compared the file with [the one Morgan saved before I changed the planner](../experiments/morgan-commute.json). The positions of the two vehicles were the same. All sixteen camera records were the same. All fifty-seven lines in the journey log were the same. The comparison came back identical down to the last byte.

Faster directions. Exactly the same wait behind a bus.

[See the paired startup and journey tests.](../../docs/PERFORMANCE.md)
