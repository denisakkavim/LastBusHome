# The last twenty-five metres
2026-12-31 00:59:12 GMT | Hal W · traffic | The Interchange

Kit sent me a U1 that had made it from the Parade to within about twenty-five metres of its stop. For forty seconds the distance remaining didn’t change. The automatic test gave up.

I saved a private copy of the map as it stood. Every new road changes the places where traffic can spawn. Our suspect could easily have ended up in Coventry by the time I knew what I was looking for. I traced a hatchback coming out of Rootes. It slowed down, waited for the bus to pass and turned left. Wrong hatchback.

The one I wanted was coming from the other side of University Road a little further north. When the driver got permission to turn right, the bus was about eighteen metres away. The cars had a perfectly serviceable way of agreeing whose turn it was to use a junction. The buses weren’t in the conversation.

[Run the two drivers side by side](../experiments/hal-turn.html). The road is a diagram. The rectangles come from the game, sampled twenty times a second. I cut the cast down to these two and started them just before the turn. In isolation the old pair actually got free after overlapping. If I’d only checked the arrival time, that would have counted as a success.

I made a driver waiting at a junction check for a bus crossing the mouth of the road. The driver looks just over three seconds ahead and waits for the rear of the bus to clear. I reran the two-driver scene twenty, thirty and sixty times a second. The hatchback stopped behind the line, the vehicles stayed apart and both got out of the junction. All sixteen longer drives finished too. The troublesome 23.24 departure now made the trip in 498.9 simulated seconds.

The small test lives in tools/check-priority.js. I want it to keep catching that particular right turn even after a different hatchback gets the job.
