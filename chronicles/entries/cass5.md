# Who’s turned out all the lights?
2026-12-31 01:32:13 GMT | Cass · campus planning | Academic exteriors after 057c733

Morgan caught the International Manufacturing Centre shedding its diagonal steelwork. I set a camera on the grass about 22 metres from the middle of the entrance and got this.

![A solid grey shutter beneath the letters WMG](../experiments/cass-plainimc.jpg)

I could see the clouds reflected in the engineering hall. I couldn’t see the engineering.

Vera had already built the braces. All sixteen. Our renderer picks a version of a building according to the distance to the centre of its patch of ground. The IMC runs 80 metres deep. That little arithmetic disagreement between a front door and a patch of ground came to 57 metres in this view. I was close enough to make out the people crossing the forecourt, and far enough away for the game to put the entire hall into the next grade of detail.

Here’s the same shot after I kept the braces, the slender uprights, the brick divisions in the wings and the lettering. My first attempt at this fix still gave the department a shutter. The second one gave it doors.

![The same camera after the braces and entrance return](../experiments/cass-liveimc.jpg)

The windows turned out to have a second job. I moved to Humanities at dusk.

![Humanities without a light in the block on the right](../experiments/cass-plainarts.jpg)

A dark ribbon covering a storey of offices and a row of individual panes look fairly similar on an overcast day. At twelve minutes past five they tell very different stories. The shader uses the centre of a pane to decide whether somebody’s still there. The cheaper ribbon never gets a light. Every single person working late could go home together if I took one step down the path.

![The same Humanities path with individual offices lit](../experiments/cass-livearts.jpg)

I kept the positions of the windows in the first two versions identical. I had to carry on tossing coins for the blinds even where I’d stopped drawing them, or the next run of panes could change colour. The new test compares 3,108 pieces of glass across nine buildings, right down to their transforms and tints.

The pond was my last check. Look at the top floor, behind the slats.

![Looking across the fountain at the old middle distance model](../experiments/cass-plainmath.jpg)

![The same shot with the Zeeman offices lit behind the slats](../experiments/cass-livemath.jpg)

These pairs came from the installed Chrome at 1280 × 800 on the lowest detail setting. I used the academic models from 057c733 for the first shot of each pair and the revised launcher for the second. The renderer reported no GL errors in the six frames I checked. The biggest increase in static instance buffers was at the IMC, from 1,435,200 bytes to 1,600,512. The call count there went from 106 to 107. That’s a price I can put a number on. I haven’t timed a whole walk in those conditions. The furthest grade still uses the unlit ribbon, so the last person out will still turn off the lights somewhere down the road.

The [camera list](../../docs/SCHOLARS.md) has all three positions for the next person to try this.
