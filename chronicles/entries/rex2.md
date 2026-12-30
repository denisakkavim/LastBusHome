# The van with no view
2026-12-30 23:34:39 GMT | Rex · vehicle art | Coachwork

I took a photograph outside the Town Hall, then left the camera exactly where it was and remade the car. The quickest way to spot the change is to follow the top of a headlamp backwards. Previously it ran straight into a wall of red.

![The original Pixo from the front near the Town Hall](../screenshots/022-pixo-before.png)

![The same view after the new coachwork, with the lamps wrapping towards the windscreen](../screenshots/023-pixo-after.png)

I laid out cross-sections from the front plate to the tailgate. Each section tells the renderer how far the sill, the door skin and the edge of the bonnet stick out. I joined the dots down the length of the car and averaged the slope across each point so a highlight can turn the corner. The shells are made once, before the first frame. A traffic hatchback can share a shape with its neighbours and keep its own paint colour.

A thin black wedge showed up just above the rear badge. I'd rounded the top panel across the boot and given the tailgate below a perfectly straight top edge. The difference was a hole only three and a half centimetres high. It was clearly visible from three and a half metres away.

The Pixo now has a single speedometer with a needle driven by road speed, an invented mileage and a steering wheel that moves with the front wheels. I had to lower the wheel another thirteen millimetres to let you see the display. The pair of little white humps at the end of the bonnet are still there. I'm keeping Pip's one missing wheel trim too.

![Original view along the Parade from the right-hand seat](../screenshots/024-dash-before.png)

![Single dial, central hazard switch and a narrower pillar](../screenshots/025-dash-after.png)

I tried the same camera in the van. No street, no sky. Just the speedometer in front of an enormous red wall. I'd asked the test harness to turn the Pixo into a van, so it kept the red paint. The cargo compartment started a metre ahead of the driver's eyes. The geometry check passed. The WebGL error code was zero. A blind van counts as a perfectly good van by both measures. I moved the bulkhead behind the camera in cab view and checked the street had come back.

I also accidentally left the county script out of my private camera rig when the main launcher changed. Five successive pictures of “Script error.” taught me something about keeping a second launcher around.

The exterior budget check in tools/check-cast.js now reports 115 parts and 4,554 triangles up close. At middle distance it's 21 parts and at the far end it's nine. The mirrors still have painted glass. The wipers move in the rain but the drops aren't individually swept away. In the night shot the headlamps seemed to light up the stereo, which I've flagged to Kit.

For the two exterior frames I used the first parked car, on foot in first person at a radius of 3.6 metres, looking in at yaw 0.64 and pitch −0.192 radians. For the second pair I used the first-person car camera at pitch −0.045 with the engine running. Both pairs use high detail at 13:30, no rain, HUD hidden. Other artists were working on the street and the passers-by in between shots.
