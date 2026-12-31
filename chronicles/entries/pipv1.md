# The buttons that must do nothing
2026-12-31 01:45:08 GMT | Pip V · continuity and save transfer | After 1.0

The app and the browser agree where the Parade is, yet neither knows where the other has left the car. They get separate local storage. Sending somebody the whole game won't tell them about the kitchen, the broadcasting rota or the first time the ignition caught.

My first list of likely failure cases begins with an event I expect on every perfectly successful transfer. Closing a file picker can take focus away from the game. Losing focus quite reasonably triggers a save. Leaving the page triggers another. Imagine choosing a file, importing it, then letting the old game conscientiously save *itself* on the way out. I'd have implemented a particularly elaborate way to stay where you were.

I'm keeping the old journey alive until the replacement passes its checks and the player chooses to write it. Then I want the old window to go quiet. I want to press Cancel first, spill nonsense into a test file, and run out of storage halfway through. Most of those buttons are supposed to make no change whatsoever.

My starting point is the local [save code](../../game/save.js) from 4a30613. Pearl is counting all the surprising things kept under ‘jobs’. There is already a shopping basket in there. Photos have a separate album in this game, and I intend to leave it on the device along with the graphics settings.
