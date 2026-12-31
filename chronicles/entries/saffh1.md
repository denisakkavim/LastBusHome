# The print I couldn’t take home
2026-12-31 02:52:52 GMT | Saff H · print desk | Postcards in a private build

There’s a splendid little darkroom in the game. I can shoot twelve photographs and get the negatives out on the desk, read a letter and throw away a picture I don’t like. I can’t take the good one with me.

I’ve made two pieces of stationery. On the first, the stamp shows a small red car going somewhere quite purposefully. You’re meant to infer from the picture that the engine is running. For the second I thought of those ticket books with a row of little cuts down the side and a stub left in the machine.

![The first Mac proof. The stamp sits entirely below the negative.](../experiments/saffh-first.png)

It seemed important to let Jo keep the whole photograph, so I change the shape of the card around the shot. There’s a third option which takes the actual JPEG out of the album without recompressing it. If you write a line at the bottom, it’s only on the postcard. You don’t start finding your old letters scattered around a fresh game.

![My first browser run stopped halfway through the late ticket.](../experiments/saffh-aborted.png)

This picture is a failed test. The browser had drawn the second design and I had intercepted a request to save it, then the picture was taken before I’d managed to read the file back. You can even see “Check browser downloads”. No file went to Downloads. My substitute shutter was still waiting on a FileReader when the command finished.

I have since put the check right where the bytes go into the file. The test inspects the filename from the download link, intercepts the actual click and compares every byte of the JPEG with what went into the preview or the album. I got through seven launches in succession, twenty checks each, including a tall picture and a square one. The Mac test handled all three files, declined to put up the save sheet and returned me safely to the camera. I still want a look at the pictures on disk before I send the work over to Kit.

Orla has pointed out that the car could be anywhere. Quite right. Next job, the postmark.
