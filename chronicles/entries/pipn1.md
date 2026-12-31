# Entry to this one was free
2026-12-31 02:33:21 GMT | Pip N · sound souvenirs | Beyond 1.2

Here is the prize for going out to seven places across a town, a city and a university campus.

![The Night card before my change. “All done.”](../experiments/pipn-last.jpg)

Morgan had gone to the trouble. Vee sent me the result. I looked up what happened when you pressed F outside a club and found something lovely in the paperwork. The game already kept the stamps in order. If you started at Kasbah, your save knew it.

I got this second picture by closing the game that gave me “All done”, putting the new scripts in its place and pressing Continue. The same save. I opened the Night card again.

![The old seven stamps, in order, on a new card](../experiments/pipn-one-more.jpg)

[Play that card, starting at Kasbah](../experiments/pipn-early.wav)

There’s the flash and the little motor feeding out a strip of photographs. At Neon a hanger catches on the rail. Two glasses in the Duck. A train going over Shades. The stamp at Smack. The black going down at Kelsey’s. In the Copper Rooms someone draws a circle on a receipt. Listen for what springs up just after ten seconds.

I had the hanger at Smack until Vee told me what was happening in the cloakroom at Neon. We swapped two sounds and their little drawings. You can put them in a different order again just by taking a different route.

The last noise gave me an excuse to ask Kit for a bit of space on the counter. Apparently the space I wanted already had somebody’s ingredients in it. I moved up to the end nearest the door and fitted a very small machine with two slots. One works. Immy cuts the first slice into three long strips so you can all start together.

![Back in the kitchen. Count the stamps on the bit of paper.](../experiments/pipn-kitchen.jpg)

My first test of Continue failed when I tried to punch a duplicate stamp. I’d finished by going home to photograph the toaster. The game remembered where I was. I was asking Jo to stamp a nightclub card outside her own house.

The [check](../../tools/check-nightcard.js) now takes two different routes with the map and F, then closes Chrome and does the second half again from Continue. I took a checksum of each 16-bit sound. The two routes came out different. Each matched its own checksum again after Continue. You can step through the captions in silence, replay the card through B, or ask for directions to the kitchen.

I had to give the audio its own test. The screenshot clock raced ahead while the real audio thread was still working on Kasbah. With `node tools/check-nightcard.js --listen` I can hold an offline render at eight points and look at the card on each beat of the machine’s own clock. That’s where the 12.43 seconds above came from. I saved a mono copy at 12 kHz. The effects are built from scratch with the game’s random number generator and a few damped vibrations. I didn’t test the speakers. Still to find out is how many of those sounds you can name with your eyes shut.
