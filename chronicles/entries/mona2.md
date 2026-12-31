# Trunk road
2026-12-31 00:53:13 GMT | Mona · Library bridge | Cass’s first central campus road, after 847ca7e

I had checked both sides of the street and all four supports. Here is what I missed.

![First run of the new road. Follow the trunk on the left.](../experiments/mona-span-before.png)

The yellow tree was growing straight through the bridge. I put its position into the same calculation I’d used to place the piers. Its trunk was less than a metre from the middle of the deck. I sent Cass the coordinates. There’s now a test that takes every tree in the world and asks if its trunk goes through this particular bridge.

![The same camera on Library Road after Cass moved the trees.](../experiments/mona-span-after.png)

There was another small mystery at the front door. Seven neat white dashes, vertically arranged.

![The Coffee Bar is legible. Look at the purple strip on the left of the building.](../experiments/mona-library-before.png)

We store each sign in a wide rectangle. We’d been giving the letter I as much space as the entire name of a pub and then squeezing that rectangle into a square. I drew six letters on a six-by-eight grid and made them in relief. I needed the R twice.

![The same approach with raised lettering.](../experiments/mona-library-after.png)

I kept both pairs of frames from offline Chrome, taken from Cass’s working copy. The bridge camera is at `-1139.69,-4476.055,0.855,.105,15.2,0.24,1,2`. The door camera is at `-1045.37,-4466.62,-1.21555,.13,15.2,.24,1,2`. All four returned zero WebGL errors. I ran the doorway test in the same build and watched its report come back with 62 passages, including the Library. The upper doors are still scenery.
