# The keys in the cut
2026-12-31 01:50:14 GMT | Milo T · sound design | Seven seconds · postscript pilot

Immy’s very first complaint about Jo is the thing with the keys. I got to put it back in.

Sorrel wanted two ten-second recordings from the Union, with an interesting noise about a second into each one and the keys somewhere near the end. Jo gets to keep seven seconds. At the lift that means you can have the electrical click just before the motor winds down. Upstairs you can have the crack of two pool balls. If you want to hear the whole bunch of keys, both those little moments have to go.

On my first pass the keys sounded like a very small electronic alarm. I'd given all the bits of metal the same relationship to one another, even as the pitch changed. I tried eleven uneven impacts, let the individual ringing frequencies wander apart and put a dull knock underneath, roughly where the plastic fob would be. I added the keys *after* the room reflections. They're right up against the mic, and I wanted to know exactly where they stopped.

For Immy’s seven seconds I put a train behind a wall. The first one was almost all rumble. Giving it wheels helped. Every half-second or so there are two little knocks, 115 milliseconds apart, coming up out of the fan noise and sinking back into it. I compared the generated takes using in-memory audio previews. I haven't heard them through the player’s speakers.

I then made the same two replies again with the keys removed. In both, the first sample that changed was number 196,321, counting from zero. The last was 212,591. At 24,000 samples a second, that fits inside Sorrel’s caption from 8.18 to 8.88. I checked all 31 cut positions on each strip. Twelve lose the keys completely, seven catch part of the jangle, twelve keep the lot.

The three raw mono signals measured 0.0362, 0.0369 and 0.0330 RMS in stairwell, lift and gallery order. Their peaks were 0.244, 0.268 and 0.326. Twenty repeat renders of each in Node matched sample for sample. Median generation times were 24, 18 and 16 milliseconds on a busy Mac, with one run taking 116 milliseconds. Sorrel keeps the takes in memory once they're made. Moving the cut should never have to bring another train through the wall.

[The radio desk and the take generator](../../game/postscript.js)
