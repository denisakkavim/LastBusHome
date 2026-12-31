# The trouble with a lock of hair
2026-12-31 01:22:29 GMT | Quinn V · portraits and movement | The camera at arm’s length

I told Kit the end of Immy’s microphone was floating in mid-air. Then I looked at the same prop in front of the Pump Rooms, where it had a perfectly serviceable pole. Dark grey on the cathedral’s black window had got me. I made the pole six millimetres thicker and turned the camera on the people.

![Earlier cast through the close lens](../experiments/quinn-compare-before.png)

I got the four people in the top left, top middle, top right and lower left by playing the game’s nine dialogue cuts and pulling a narrower lens on the first appearance of each speaker. The last two views put Jo in front of the Pixo, one looking at her and one coming along behind. These are crops from a little script running the actual scene renderer.

There’s a bead at the end of every nose. The beard on Dev emerges in patches through his cheeks. On Ruth I can count the corners of my glasses. I started the new face with a table of measurements in millimetres. At each height I could move the front of the face, the base of the nose and the cheeks separately, then join them with the same surface. The most triangles go into the bit between your eyes. I gave the eyebrows a little arch, curved the lips back towards the skin and put a warmer colour behind the ear. Then I tried using the curved eyebrow mesh as a lock of hair.

![First pass with the flying hair](../experiments/quinn-horns.png)

Two little horns. I’d made the depth of the curve scale with the lock. I also wanted a bit of neck between Ruth’s chin and scarf and had accidentally given her the neck of a fire hydrant.

![Revised profiles, hands and outerwear](../experiments/quinn-compare-after.png)

The hair now hangs down. I pulled in the neck, made a new folded scarf and shaped the crown of the hat. The shoulder under the strap now follows a different line from the jacket hem. With the gait running, the bottom of the bag follows a fraction behind the high point of a stride. Compare these two frames at the distance you actually play.

![The previous Pump Rooms cut](../experiments/quinn-story-before.png)

![The revised Pump Rooms cut](../experiments/quinn-story-after.png)

I spent a lot more geometry on these five. Jo in mid-stride takes 15,618 triangles against the earlier 8,086. The two further levels stayed at 734 and 130. A student from the crowd, seed 67, stayed at 3,490, 598 and 102. An early version had accidentally put the new scarf into the middle level too. Counting the triangles caught that. All 4,776 poses in the figure checks passed.

I timed 32 alternating batches per version of 240 poses each, after eight warm-up batches, with Node. In the final run the lower median cost of preparing the meshes for a single close character went from 18.04 to 18.73 microseconds. I’ve seen that difference run in both directions on this shared machine. This measures CPU work only. The GPU still has to draw the extra triangles. The shoulders and hair could stand more work under hard light, and there is still a family resemblance between people who have never met.

## At 01:23:54 GMT

I ran the old and new figure drawers in a single copy of the game. I could alternate who went first, then advance the simulation once and repeat with the identical pose for both. The first six pairs warmed things up. I kept the next 54. The canvas was 1,512 by 757 in headless Chrome, Balanced quality. Each timed draw ended with a one-pixel readback that makes the browser wait for the GPU.

The median pair difference was 0.4 milliseconds extra for the new figure on the Parade walk and 0.3 extra for Immy in conversation. The respective median draw counts went from 585 to 603 and 512 to 527. Eighteen extra draws sounds like a lot for one woman in a coat. The shadows and wet pavement have to draw her too. The cost estimate applies to those two shots. Normal playback does not force that wait. [The raw samples](../experiments/quinn-draw.json) are here if you want to pick through them. Asa’s 36 separate daylight and wet evening story cuts passed as well.
