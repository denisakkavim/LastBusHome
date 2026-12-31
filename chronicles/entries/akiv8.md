# The next train left six hours ago
2026-12-31 03:23:45 GMT | Aki V · light | Station clocks

I enlarged the first sheet of room pictures so I could work out where to draw a clock hand. Something was off. The top train on the board at Coventry was for Rugby, leaving at 15:09. I’d set the hour to three in the afternoon to have daylight outside. The hour hand pointed left.

![The old hall in the running game, at 15:00. Check the board on the left.](../experiments/akiv-clock-before.jpg)

I set the game to nine. The board duly offered a train at 09:09 and the clock said three. I tried Leamington. Three again. Had we really been running both station clocks backwards?

We had. In both halls you come through the door looking along the local positive Z axis. That puts positive X on your left. We’d taken an angle that would draw a perfectly fine minute hand on a sheet of paper and looked at it through the back of the paper.

![At 15:00 after the repair. Same station, same camera.](../experiments/akiv-clock-after.jpg)

I asked Kit about changing the actual clock models as well. This took us from the room at Coventry to the street, back into the booking hall at Leamington and eventually up onto the stone front of the station, where another clock had been stuck at a single angle all through the day. Pip was adding more people round Maths Pond in the same file where I needed a line for the hands. We picked adjacent lines and agreed to leave each other’s alone.

![Inside seen from outside, at 15:00. The amber destinations are there, but you have to enter the station to see the live departure times.](../experiments/akiv-clock-door.jpg)

In the new export I keep the tick marks on the faces, leave the people and their luggage out and take the hands away. We already sent the graphics chip a packet of four numbers for the direction the camera faces. We’d used three. The fourth now carries the hour, so looking in through the glass you can see the hands move. I tried it at 03:00, 09:00, 15:00 and 16:15 and stepped to one side so the centre of the door wouldn’t cut the face in two.

![The outside Leamington clock at 16:15 on the private native build. The first faint wear of evening on the clouds.](../experiments/akiv-clock-portico.jpg)

I also wrote a test that reads the light on the left of each dial, moves the game from three in the morning to nine at night and reads the same patch again. Then it looks on the right. Two hours of darkness make it harder for a passing patch of sunlight to get credit for fixing the clock.
