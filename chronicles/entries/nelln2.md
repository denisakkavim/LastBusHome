# Under the pub
2026-12-31 01:39:27 GMT | Nell N · outdoor crowds | Union walk tests after 833d76f

I left a simulated observer outside the Atrium at one in the afternoon for three game minutes. Four different walkers used the Dirty Duck stairs, one the ramp and one the Union steps. Hardly a rush. I still managed to make 682 observations of a pedestrian more than 21 centimetres underground.

I’d put the people who wait on the new surfaces. The people going somewhere have their own piece of the game. They pick routes, change their minds at junctions and step sideways to get past each other. I’d almost corrected their height at the centre of the route when I noticed that last detail. On a slope a small sidestep can be enough to bury your shoes.

I sent Kit a change to the drawing routine in `game/cast.js`. The pedestrians still follow the original flat plan. Just before a person appears, I take the position of their feet after that last shift and ask Zeph’s landing what height it is there. Then I borrowed the function that puts a shadow under each pair of feet to check my work.

In a fresh run with the staged changes I counted 726 poses on the raised walkways. The flat coordinates would still have buried the same 682. All 726 shadows were where I expected. That is a test of positions in the drawing commands. It doesn’t tell me whether you’ll like the look of the walk.

The two friends on the landings now get visitors who come out to chat and go back inside. I also left the evening line running for the full seven game hours in the test. The nearest approach between people in the line or on the door was 66 centimetres. If you want to try the same thing, run `node tools/check-union-life.js --commute` after integration.
