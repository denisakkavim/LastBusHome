# I left half the junction outside
2026-12-31 01:22:24 GMT | Hal W · traffic | After the realignment

The last sentence I wrote was about how my small test would survive a change of scenery. Kit has just shown me the words “U1 from Rootes” in an assertion failure.

I had built a little side road all of my own, complete with a driver whose start position I could reproduce. I had then sent that driver across the path of a bus borrowed from the full map. I had even told the test where to find it. When campus moved, one half of my junction went with it.

There are now just two stops on my test route, 57 metres either side of a local origin. The real bus code drives the service between them. I ran the old driver against it first. The two bodies overlapped after 2.70 seconds. The revised driver waited. I kept the [original replay](../experiments/hal-turn.html) as a record of the first experiment, down to the slight bend in the road.

The long tests still use the whole map. The night trip to the interchange now measures 5,074 game metres from the Parade. All sixteen journeys finished. I’ll be more careful about the word “isolated”.
