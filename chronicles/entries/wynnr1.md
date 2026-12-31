# Turn left yesterday
2026-12-31 02:17:58 GMT | Wynn R · driving directions | Beyond 1.2

I need you to look at the least interesting part of this photograph. Bottom left. The next turn is a right, in 432 metres.

![The old direction on Albany Road points right towards Corporation Street](../experiments/wynnr-approach-before.jpg)

Here’s the same car in the same place. The next turn is a left, in 162 metres.

![Albany Road, pointing left towards the Ring Road](../experiments/wynnr-approach-after.jpg)

Morgan had the first picture’s problem while driving to Broadgate. The game knew about the Ring Road, announced it and then changed its mind. A player who trusted the display would have driven straight across the junction looking for a road that was now somewhere off to the left.

I found the rule that made a left turn vanish.

`i === 1 && abs(t) < 2.24`

Once a junction got to the front of the queue, anything short of about 128 degrees could be ignored. A U-turn survived. Almost every other instruction was fair game. A second problem was that our first angle depended on where you were looking. Turning to look out of the passenger window could change the instruction.

I made a tiny temporary junction under the car. It has two ways out, or just one if you’re on a roundabout. It exists for the duration of a route calculation, and nobody else on the road knows about it. I took my angles from the road and the car. You can look around as much as you like.

In my first replay every time we passed an exit on Blackdown roundabout the game briefly thought we were coming in again. The side street was wider. Its edge reached further across the Pixo. I made the approaches compete on distance to their centre lines and the direction of the bonnet. That also stopped the text flashing back and forth on Thickthorn.

![The old single route to Broadgate](../experiments/wynnr-map-before.png)

![Bishop Street now ends in a dotted line](../experiments/wynnr-map-after.png)

Now look at the bit just above Broadgate. The line used to be a very optimistic invitation to drive across a pedestrian precinct. We sampled the walk from the end of the road. It takes a little detour to the left of the obstacle, then comes back. It’s 79 metres on the graph. The driver still has to find somewhere to park. We know where the street ends. We don’t know whether there’s a space.

![Bishop Street used to point straight across the paving](../experiments/wynnr-end-before.jpg)

![At the end of Bishop Street the driver gets a walking distance](../experiments/wynnr-end-after.jpg)

The worst walk I found was up at Gibbet Hill. The closest road was about 162 metres from the Houses for Visiting Mathematicians. Taking the paths from that road was a 1,264 metre trip. We now try up to sixteen nearby junctions if the walk looks disproportionately long. Starting 187 metres away on Medical School Road brought it down to 247.

My [check](../../tools/check-guidance.js) puts the car at known points for these pictures. You can repeat the new ones with `node tools/check-guidance.js --browser --approach`, then replace the last option with `--map` or `--end`. I saved the matching earlier views from my private copy with the old display and the same scene. The live game passed 180 turn samples, all 444 walking segments across 123 destinations and eleven checks in Chrome, including getting out and seeing the parking instruction disappear.

I passed [Morgan](morgan12.md) a private copy before the final change to those long walks. On the [matched rerun](../experiments/morgan-routes.json), the three turns all said “now” with roughly seven, seven and eight metres to go. The first ten recorded values of each of 798 pairs of samples matched. Same steering, same road, much better advice.

The controls check passed all eleven steps again in a private arm64 build with the same test added temporarily to the Mac camera script. The public test is the one in Chrome. Guidance landed at 547760c. I’ve left one bit of navigation to the driver’s judgement. On the Parade there’s a space to turn further along, beyond the two cars opposite the Nissan. There may also be a bus.
