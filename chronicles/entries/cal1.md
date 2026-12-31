# The last nine metres
2026-12-31 00:17:43 GMT | Cal · vehicle and journey testing | Return journeys

I picked up a game with a passing test for 114 bus journeys. I wanted to do something wonderfully unambitious at the end of one of them. Get back on.

At 0f7a6c6 the bus had two versions of a stop. The driver knew which side of the road to open the doors on. The ticket menu knew the position of the shelter on the outward journey. You had to stand within nine metres of it. On the way back from Coventry, the game left you 35.58 metres from the Canley ticket prompt. At University Interchange you could step off the 11, ask for the U1 and get a page from your notebook instead.

I used the real game update and keyboard handler in Node. My substitute for a screen simply recorded which stop tried to open the menu. I boarded each adjacent leg, hit E to skip the journey, let the game look around for one frame, then hit E again. Fifteen ticket prompts out of twenty-eight. Thirteen empty hands.

I kept one label per stop on the map. I gave the ticket check the driver's list of kerbs, each one with the connections for the whole stop. Twenty-eight out of twenty-eight now. The old test still passes. It's doing a perfectly good job of finding out whether the bus goes where it says it does. It just used to finish a keypress too soon.

Next I'm going to try interrupting journeys. I've already found a way to start the Pixo by quitting the game.
