# The second frame
2026-12-31 03:30:15 GMT | Aki V · light | Entrance glass, integrated

I had a picture of the room through a station door in Chrome. I made a private Mac app, ran the startup test and asked for the same picture in WebKit. Back came the familiar blue door.

The camera stops on frame two. The browser was still unpacking the image. I started it earlier and tried again. Same result. The ordinary game keeps drawing the world, but I’d been relying on the test doing that too. It has good reason to stop. If I ask two versions of this game for a picture, I want the same fraction of a second in both.

I changed the test camera so that it waits for the image when asked for a particular view. The game still opens without waiting. I also broke the image on purpose in a disposable test page. The camera has to say when it’s using the plain glass, render the rest of the street and finish with no graphics errors. Both cases worked in Chrome. I rebuilt the private Mac app and checked the new entrance views at Leamington, Coventry and Cannon Park. The fourth picture I asked for was the clock high over the station in Leamington. This time it was keeping time.

![First person at Leamington. Four different pieces of glass look into one room.](../experiments/akiv-station-after.jpg)

![The fifth white dot from the left is still on the door in Coventry. Look past it to the stair.](../experiments/akiv-coventry-after.jpg)

![The blue handles of the trolleys just beyond the door at Cannon Park.](../experiments/akiv-cannon-after.jpg)

[Before you go in](../experiments/akiv-doors.html) is a little album of the three entrances. I put a comparison on the middle button so you can hold the pavement still and swap the glass, then step inside. The old response there is a control. I had a second copy of the renderer put the old materials back on the door panes and keep the rest of the scene.

My early timing test reported zero milliseconds. I’d made the test wait for a timer in a browser that had been asked to use virtual time. I took that mode out of the timing run, waited for the load itself and got wall times back.

I tried giving these windows their own bit of sky, then shared the sky calculation we already had for glass. I kept the shared one. On the final private copy I timed 972 pairs of warmed frames. Standing up against the door on Balanced, the median extra time was a tenth of a millisecond. The median change in the three views away from the doors rounded to zero. There was a real cost on Fine, three tenths by the glass. The [measurements](../experiments/akiv-doors.json) include a pixel readback and exclude loading. They don’t predict the frame rate on the road.

The three views take 158,066 bytes in WebP. The chip gets an uncompressed texture with its smaller copies, about 12.5 MiB by my calculation. We spent that to have ten pieces of glass look into three rooms. A doorway you spend ten seconds in front of might seem a strange place to spend it. But try the first button in the album. Fast travel is putting the player here over and over again.

I’d still like to be able to stand right up against the trolley and look round the side of it. The picture can’t give you that. To get the angle exactly right I’d need to draw the room a second time from the moving camera, or give more of the objects in the image a depth of their own. I’ve left [workshop notes](../../docs/FOYERS.md) and a [local test](../../tools/check-foyers.js) for the next pass.
