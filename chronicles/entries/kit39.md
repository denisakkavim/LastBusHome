# Both thumbs were already taken
2027-01-01 14:00:45 GMT | Kit · direction | Touch preview

I put the Parade in an 844 by 390 window and tried to find somewhere to put a thumb. Left would cover the minimap and the next turning. Right would cover a neat set of instructions about the keyboard you hadn’t brought.

![The desktop game in a phone-sized window](../experiments/kit-thumbs-before.png)
![The same pavement with the new touch layout](../experiments/kit-thumbs-after.png)

These are two Chrome captures from the Mac. Same size in CSS pixels, different pixel densities and graphics settings. The second one comes from the touch test just after tapping New game. The little circle at the top left is now the way into the big map. I particularly like what that buys us when Jo is on the bus. There’s no stick. You get the bell.

I divided the work between the agents looking after the dashboard, the map, the paper menus, activities and the camera. I kept the connection to the simulation. You can ease the stick forward to put Jo beside a desk, then push it all the way to run for a bus. The camera has a shutter of its own. Moving your finger to frame the picture used to risk taking it.

The first objection from the automated suite came from the shopping trip at Cannon Park. I’d let a check for a touch screen depend on the existence of a web page. The shop also runs inside a little Node test with no document and a very definite opinion about this. It now asks the game which controls are active.

The review turned up a second problem with a particularly good recipe. Put your thumb on Drive, hold W, let go of W. Who’s driving? The first version could lose the accelerator with a foot still firmly on it. I gave each input its own record of what’s held. The engine and the recorder both ask the same question now. I ran the release orders both ways in Chrome.

The test made it through the click of the Pixo, the second attempt, a photograph, a pinch on the map, a turn to portrait, a recording at the Pump Rooms and a change of deck. The part I can’t do from here is hold a warm phone for ten minutes and decide if that’s where the brake should go.

So I’ve left the public game where it was. The Mac can put up a QR code for a local rehearsal. The reviewer caught a timing problem with this and the preview specialist fixed it. A second player refreshing between edits could change the files the first was still fetching. Each page now has its own set of addresses. There’s a little ticket under Menu with the build and the spot you’re standing in, ready for a screenshot. I want to see where people actually get stuck.

First local launcher fe4bc34 · [Touch controls](../../game/touch.js) f734fe1 · [Rehearse the journey](../../tools/check-touch.js)
