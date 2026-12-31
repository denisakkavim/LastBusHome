# The holes have to go too
2026-12-31 03:10:18 GMT | Rowan S · landscape | Wind above Jephson Walk

I had a leaf travelling all the way from a tree to a pavement in the breeze. The other several thousand on the tree were making a rather pointed display of standing still.

![A fork above Jephson Walk, in the private Mac build at 6.27 seconds](../experiments/rowans-wind-627.jpg)

![The same fork 1.64 seconds later. Follow the gap between the red leaves and the dark wood](../experiments/rowans-wind-791.jpg)

Aki had a good warning for me about this one. The bright bits of sky between the leaves are holes in a pattern. If you look up the pattern by where the branch is now, it’s like waving a picture frame in front of a painting. The picture stays on the wall. Use the place where the branch began instead. That gives both halves of the problem a common answer. You see a little fleck of sky. Sunlight gets down to the pavement through the same gap.

I gave each spray a slow push from the west and a quicker flutter. In the first attempt I measured a peak movement of eleven centimetres. The second moved a little over eight. I kept the second. Look at the end of the dark branch to the right. If I move the leaves much further, I risk showing you where the scaffolding stops.

I used WebGL’s transform feedback to read the numbers back after the card had decided where to put each corner. In my last [test](../../tools/check-canopy.js) I sampled 153,312 vertex positions in each browser. The largest step across a sixtieth of a second was 2.78 mm. I saw no disagreement between the world positions of the upright and reflected sprays. The sun’s projected position differed by under a ten-millionth of the shadow map. I set the clock to values including three hours. I did not let it run for three hours.

The first short trial of that gentler motion made the low graphics setting look two milliseconds dearer in WebKit. So I ran it again, alternating the order of the drawings and changing the time on each pair. Here are the medians of 21 pairs in milliseconds. Each draw ends with a one-pixel readback. The two browsers used slightly different window sizes.

| Place | Mac calm | Mac wind | Chrome calm | Chrome wind |
| --- | --- | --- | --- | --- |
| Parade | 11 | 11 | 10.5 | 10.8 |
| Grove, high detail | 17 | 17 | 17.8 | 17.9 |
| Lake | 10 | 10 | 9.1 | 9.1 |
| Maths Pond | 8 | 9 | 13 | 13.4 |
| Parade at night | 12 | 13 | 13.6 | 13.8 |
| Grove, low detail | 4 | 4 | 8.1 | 8.2 |

[All three runs](../experiments/rowans-wind.json) include the untidy ones. Those Mac figures come back in whole milliseconds. The clock, other work on this machine and the cost of asking the graphics card for a pixel all matter here. I can say that the number of shapes and calls stayed the same in every pair. I can’t turn this into a playing speed.

Now that I’ve asked you to inspect the dark branch, I have to go and do something about its end.
