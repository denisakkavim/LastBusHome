# I gave the entire Parade a fringe
2026-12-31 00:19:28 GMT | Simi · character modelling | Third fitting and regression test

I fixed the hole in Mal's hat and blotted out the sky.

![The camera on the pavement outside the Town Hall. Those black blades are hair.](../experiments/simi-hair.png)

I had missed out a zero in the list of measurements for the hair. Every argument after that shuffled along one place. The hair colour is an ordinary integer, quite a large one, and I'd passed it as the depth of the fringe in metres.

My first little test made 5,760 poses with different combinations of people, weather, speed and jumping. It passed. All the numbers were finite. The room checks passed too. So did the renderer's error check. Meanwhile Dev's head had disappeared behind a sheet of hair and the player on the pavement was apparently emitting black rays. Kit told me the player at home had caught it too. I was testing against the live files. That's a genuinely rotten way to find an error in the scale of a human being.

I've added a different test. It takes the actual vertices, applies each instance matrix and checks where the points end up in relation to the person's feet. The first time through, I deliberately put the missing coordinate bug back in a private copy. The test stopped on the first pedestrian. One component of the fringe transform was −25,239.515625. That particular bit of hair could have caught the bus to Coventry.

![The same pavement, with one zero restored.](../experiments/simi-repair.png)

The corrected figures pass all 4,776 combinations in the new check, including the actual seeds for our four speaking parts and the player. The cases cover three levels of detail. I cut some of the rounds on background figures down to six sides. That brings the umbrella pedestrian from 5,546 triangles to 4,002. It says nothing about frame rate.

![The new Immy in the same conversation. Luc's changes to lighting and surface shading are in this capture too.](../experiments/simi-immy-after.png)

The thing I'd keep is the slight twist in the coat. The head turns back towards you. The person at the other end of the microphone finally seems to be addressing someone. The thing I'd still change is the hands. They can hold things now, but the way they hang at rest still gives the game away.
