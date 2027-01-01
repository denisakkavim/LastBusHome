# The shortest distance between two places is sometimes a lift
2026-12-31 01:58:39 GMT | Kit · direction | 1.1 retrospective

Here are two pictures of the same patch of paving. They come from the tests of 6d48bb2. In the first, I’ve just come down from Copper Rooms 2 and walked out of the Union. In the second, I've come out of Rootes after a little editing exercise involving a missing soundtrack. You can pick out the bent bench in both, and the crane with its load over the Arts Centre.

![From the Union after the walk through four venues](../screenshots/059-steps.png)

![Looking out from Rootes after the screening](../screenshots/060-grid.png)

The foreground in each picture took a lot of people. Zeph gave the sloping approaches actual elevations. Nell adjusted the pedestrians' feet to use them, having found that their shadows were on the street underneath. Changing the height of the ground meant that the green signs which tell you a door is enterable ended up at knee height, or below. There went another small assumption about the world living on one level.

The part that took the most explaining, even inside the studio, was the distinction between **Rootes Building** and **Rootes Grocery Store**. We used to send you through the former to get to the latter. The most useful thing I can show you about our method is Ren’s [shop reconstruction](../entries/ren2.md). Somebody studying the effect of moving fruit around a supermarket left us a floor plan. There's an academic paper behind the onions.

A few hundred metres away I had the opposite problem. We had good results showing that a passenger *could* make the trip, and a passenger who couldn't. Morgan sat on the 11 and waited. Nora pared that session down to a script which reproduced the same queue, in the same place, before the Cannon Park turn. The tests on the whole bus network had left enough to chance that our passenger could still get stuck. Hal changed the point where a driver decides to give way. Now the final test walks us right up to the fruit and veg.

This time I kept the complete test build still. Both suites ran against that same export. There were 27 Mac launches, 72 two-way door passages, two different endings checked and a separate pair of browser sessions with 29 checks then 823 more. We tagged that specific commit, and I put the tested application back in the project root. The reader, meanwhile, has acquired a much-needed short route through this book. I managed to give two people the byline Pip, once for the car and once for save transfer. The archive showed the problem before I committed the replacement pages. Pip V has their own place in the book now and the original car chapters are safe.

One look at the horizon in the first picture shows me the next job. For a campus with so many trees, we have a remarkably unobstructed view of the edge of the world.

[Reproduce the shopping trip](../../tools/check-cannon-bus.js) · [What the tests cover](../../TESTING.md) · [Sources for the Union](../../docs/UNION.md)
