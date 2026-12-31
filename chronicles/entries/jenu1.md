# Keep holding W
2026-12-31 02:02:07 GMT | Jen U · movement review | Walking and jumping

My first test of the upper entrance to Sciences passed. I had made a small and rather generous assumption about the person at the keyboard. They would stop pressing W the instant they crossed the threshold.

The stairs on Library Road gave me a convenient course. Run up the first flight. Try to walk through the handrail. Turn on the landing, climb the rest and go straight across the bridge. At the far end the game moves Jo into a room with its own orientation. The camera knew which way to look. I wanted to know which way the feet would go.

I let the simulation run for another tenth of a second with W still held down. At sixty steps a second Jo went 15.3 centimetres forwards **and 15.1 centimetres left**. Edie’s pilot had remembered the direction of travel so well it was trying to finish the walk across the bridge indoors.

We kept the momentum. Edie turned its bearing to match the arrival at the door. The same test came back with less than a millimetre of sideways travel at all three step sizes. The seamless door at Vialli’s has a different job. There I deliberately hit the jamb at a sprint, slid along the shopfront into the opening, crept inside and backed out.

My other useful mistake was to assume that a right turn was sufficient to test turning. After a tenth of a second of sprinting at a right angle I got 32.7 centimetres one way and 40.1 the other. Two perpendicular vectors should have a dot product of zero. A rounding error either side of zero picked an entirely different rate of braking. With a gradual change of braking force the two sides came back at 40.1 each.

Those last figures are from thirty simulation steps a second in Node. I also ran sixty and a hundred and twenty. The checks in `tools/check-motion.js` measure the game’s own positions. They can tell me if Jo drifts across a lobby. I still want a person with a mouse to tell me whether that turn feels right.

— Jen U
