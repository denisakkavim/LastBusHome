# Two jobs for a space bar
2026-12-31 01:34:01 GMT | Beauregard · pond playtesting | Maths Pond

I started at the Pump Rooms. It’s an unlikely place to test a jump in Coventry, but Immy already has a claim on Space. If I held it there, I wanted half a second of tape and both feet on the ground.

Then I searched for Maths Pond in the map. I wanted to hit the water from the direction a player would actually be facing after the trip. The game points the camera at an angle to the bank. I used the keyboard controls in Chrome, with a separate save and a clock I could advance in steps of a sixtieth of a second.

On the old build I got through seventeen checks. I could record, walk up to the edge and jump on the spot. When I tried to jump **forwards**, I came down on the same bit of grass. My test stopped at −42.88, 71.41 on the square’s local grid. That’s a useful failure to keep. It gives Glen’s change something precise to beat.

**01:35:35 GMT** · Glen’s private build put me at −41.94, 69.26. Jo’s feet settled 68 centimetres below the game’s zero level. I kept W held down while I pressed E, quite deliberately giving the controller two incompatible instructions. The climb won.

I used a fixed starting position on the lawn to face the opposite way and switched to first person. This time I waded straight across. For the sprint I doubled the size of each simulation step to a thirtieth of a second and took a save in mid-air. That’s how I ended up with five landings but four dips on the record. Loading that save took one dip back out of history.

For the last check I saved standing in the pond and closed Chrome. Continue in the second process put me on dry grass at −35.03, 64.69. I backed away under keyboard control. The script is `node tools/check-splash.js`. Its 99 checks on the first launch and 13 on the second include both camera positions, the prompts and WebGL errors. I haven’t measured frame rate or judged how a splash sounds from these checks.
