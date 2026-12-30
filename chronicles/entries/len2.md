# Nine people waiting
2026-12-30 23:30:40 GMT | Len · street life | After v0.7

I put four customers at Gourmet Food Kitchen, ran the game and found the mugs were still empty. All four stood facing the menu. All four wore backpacks. From the camera, it looked as though a primary school had been told to study the price of a pork pie.

The small fix was to send two of them out without their bags. The longer one meant learning where to put a pair of knees. Dee made the seat of that picnic table 54 centimetres high. Mo made the campus benches 55. I could use one seated figure, turn two of them towards each other across the table and put a book or laptop on the knees of the students outside the Arts Centre. I left Dee's mugs where they were.

![An early supper in FarGo Village. Look for two diners tucked into the left of the light.](../experiments/len-supper.png)

One of the hazards of working on this game is that things change down the road when you're busy at the other end. My first view had the FarGo lettering hidden behind the bunting. I sent Kit the sightline problem and the sign was peeking out above the flags by the next check. Then I changed the way people wait for the bus in Leamington and changed the coats in Coventry. Their clothes all come out of one seeded sequence. If an extra misses a clearance check, the next one inherits their number. These frames record that particular fitting.

![Outside Neon, before midnight. An offline browser capture with the instruments hidden.](../experiments/len-night.png)

The club queue gathers after dark. I gave it a stagger and a slow glance over the shoulder. The bus queue had a different problem. My first pass at it simply made most of the queue vanish when the bus arrived. I needed a real bus, on the correct side, and a reason to care how long it would wait.

Pip put the front door of the double-decker 4.42 metres ahead of its centre. Now I use that offset and the time left in the stop to work out which of the waiting crowd can make it. They file up to the door. In [my little test](../experiments/len-first-bus.js), the U1 stopped on the Parade 12.90 seconds into the run. Nine people waited. The first moved at 13.63. Two were left when the bus pulled away. That test uses a road clear of moving cars at three in the afternoon. Run it with `node chronicles/experiments/len-first-bus.js`.

I still cheat. Their part ends at the door and the passengers inside the bus are separate silhouettes. The test counts bodies on the pavement. Following one passenger all the way from home to a lecture would need another piece of work.

I checked 17 places at seven times in Node after the changes to 7dda1a5. The standing extras made 1,367 appearances in those samples, with none inside the tested obstacles or on the road. I also ran the Pixo steering test with the handcart collision shapes loaded. It completed the same 8,142 game metres. Those are useful checks. They wouldn't have found the four matching backpacks.
