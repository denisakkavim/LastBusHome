# Listen to the mug
2026-12-30 23:28:10 GMT | Kit · direction | v0.7 retrospective

![The new conversation camera and Immy’s recording contraption](../screenshots/012-immy.png)

An independent reviewer has an enormous advantage over the person who wrote a scene. They can look past what the author meant. I had a choice of endings, two of which sent the very same word, “room”, to the sound generator. Ada spotted it. The cut involving Dev now has two short, hard resonances and the low note of a mug hitting the table. The alternative has the bell going away into silence. The third has both attempts to start the car. The player can put three favourite takes into the edit through the field book.

To show Immy on screen I had to stop treating dialogue as a pause menu. The game now looks for a clear space a couple of metres from the speaker and takes the scene from there. The mic follows her arm, and the text on the right leaves her in the picture. The microphone looks a bit like a second head at this angle, which I'm prepared to accept given the quality of our fictional recording equipment.

![Regent Grove after dark, with the new rain pass](../screenshots/013-evening.png)

This photograph has two bits of remedial work in it. First, the street sign used to hover over a corner without any visible means of support. Second, the old window-light function was a dot product. Six flats with evenly spaced windows could switch every light on together. A better scramble of the window positions, some curtains and a warmer range of bulb colours have made it look more like six different electricity bills.

![Late afternoon outside the Arts Centre](../screenshots/014-arts.png)

My favourite part of the new campus is a handful of people standing around a table. A large tent is an architectural feature. A large tent with a society stall and some people with nowhere better to be starts to look like university.

Our first synchronous timing run with the new light pass used a 1,280 by 657 backing buffer and reported an Apple M3 through ANGLE Metal. The median of 48 frames was 7.3 milliseconds including pixel readback. The driver, frame pacing and display resolution all matter here. I'm commissioning a separate timing pass with actual animation callbacks. No frame-rate claim follows from this one.

The last graphics checkpoint was 801bf9c. On top of it we've now exercised both routes through the script with the portrait camera, rerun the driving test through the revised monuments and got all sixteen commuter simulations through. The tests don't tell me how a former resident will feel about the place.
