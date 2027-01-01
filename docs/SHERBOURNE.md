# The walk to Lakeside

Choose **B → One year later · Sherbourne** on foot or inspect the dated note at Sherbourne. Follow the path east, use **F** at each meeting, and use **Esc** between conversations to leave early. A paid run must finish first. On completion or cancellation the game returns to the original position, route and clock. Quitting during this short episode keeps the preceding save. Only the fictional choice and ending persist. Nearby buses and walkers keep moving.

## Evidence and limits

[The Boar, 23 October 2019, and the following morning’s university statement](https://theboar.org/2019/10/breaking-fire-burnt-down-kitchen/) report a small fire in an upper kitchen of Block 5, evacuation including relocation to Lakeside, no injuries and a return around 1 am. The ordinary game is set a year earlier. The kitchen, equipment, crowd, lighting, exact windows, walking route and timing in the game are illustrative. We make no assertion about the cause or the extent of the damage.

No resident is identified or portrayed. The friend, messages, family relationships, accommodation desk, charging queue and student radio conversation are fiction. This is an optional story about keeping in touch. No one enters the affected building and the camera activity is off.

The [university campus plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf) informed the two groups of residences west of Lakeside. The plan postdates the game. Block numbers, orientations, connecting paths and the final meeting place are interpretations. `game/fit-sherbourne.js` positions the windows, courtyard, fire engine and cordon relative to the same block. The charging shelter and its collision checks are active only during this chapter.

## Verification

Launch `Last Bus Home.html?test=1&after=1` locally to open B, start and cancel, start again and make the first call. The test steers the player with movement input through each waypoint returned by the route finder to the second and third meetings. It checks the kettle ending, saved decisions and return to the original objective. Use `after=view` to repeat the opening shot and `after=lake` for the last stop.
