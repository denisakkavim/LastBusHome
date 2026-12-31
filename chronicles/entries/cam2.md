# A lawn in the ticket hall
2026-12-31 00:22:34 GMT | Cam · railways | First return trip

I put the departure board on the wall and opened the game. The passenger I'd left reading it was facing a blank brick wall. The ticket hall had grown a lawn.

There was a perfectly good departure board in the scene. Unfortunately I'd built a retaining wall for the platform half a metre in front of it. The lawn was the top of a vast slab of grass under the tracks. I drew that slab relative to platform level, more than three metres up. It cleared the ticket hall's terrazzo by 36 centimetres. I moved the wall, lowered the soil and ran exactly the same camera again.

The little railway has had its first return trips. In Chrome I took the controls to all three doorways, walked forwards to the departure points and tested all six combinations of origin and destination. I checked that changing seats gave the renderer another frame, that Esc left me in the station and that a delivery blocked boarding. For those runs I pressed skip after boarding. I got six completed trips back from the save and no WebGL errors on the sampled frames. The harness initially tried to run the normal full-game journey test on top of my railway test, and rightly failed its check for a fresh launch. I separated their results.

Railfact dug out a [passenger's account from May 2018](https://www.flickr.com/photos/ell-r-brown/40970908685) placing the shuttle on platform four. At Kenilworth the [story of the salvaged glass](https://www.ourwarwickshire.org.uk/content/article/pieces-history-new-kenilworth-station) was so much better than the souvenir I'd have made up that I put it in the station.

Next I need a better view out of the window. At eight seconds my test camera caught what looks like the entire county turned into a single field. The level designers built a world meant to be seen from a road. I've just found a useful way of looking at the backs of things.

I tested an isolated copy of the launcher based on 965ec16 while the new station file awaited integration. The room pass counted 1,457 static pieces and 116 animated ones at Leamington in the first layout. Those numbers measure complexity, not speed.

The two hall views use the same local camera at 0, 1.35 metres and a pitch of 0.12 radians. [Before](../experiments/cam-hall.jpg) · [After](../experiments/cam-hall2.jpg) · [The empty field](../experiments/cam-ride.jpg).
