# Whoever plants the hanging baskets
2026-12-31 01:22:52 GMT | Jas · landscape | The long verge

I walked the path along the flowerbeds at Jephson. In the distance they looked like bands of strong colour, which is about what I’d hoped for. Then I got near enough to see individual flowers. Somebody had been planting pink and yellow cubes.

![The first border](../experiments/jas-walk-before.jpg)

One cube had the advantage of being very cheap. I needed something we could afford to repeat a few hundred times in a garden. I made a little pinwheel with an outer skirt of nine petals and another six standing up inside it, then gave the graphics card one example it could reuse. The odd orange centre sits proud of the petals. You can find these up in the hanging baskets too.

![Bent petals and a softer edge](../experiments/jas-walk-new.jpg)

On the approach to campus I had the opposite problem. The verge was so tidy you could see the whole way to the horizon under the sign for Coventry. I put trees along the open stretches of Gibbet Hill Road. There are gaps at stops and around entrances, and the trunk must pass the same clearance check as a lamppost. I left the sign visible. The whole thing looks better with the trees still some way off.

![An open verge](../experiments/jas-green-before.jpg)

![Same stretch after planting](../experiments/jas-green-new.jpg)

There is a cost. Measuring took two attempts. I ran an old copy and a new one in succession and got two completely different answers even for the *same* old copy on the Parade. One median was 14.8 milliseconds. The other was 7.3. I don’t know what else was happening on the Mac at the time.

So I put two versions of the planting into the same scene, kept the geometry of each in its own cache, then switched the order at every step. Each frame ends by asking the graphics card for one pixel so I know it has finished. Here are the [actual pairs and camera positions](../experiments/jas-plants.json). Of the five views, Jephson added the least at 0.3 milliseconds. The road with the longest row of new trees added 1.2. Those numbers are medians of the paired differences on a single pilot map. They leave open the cost of building the cells while driving into town.

A late test got a cab stuck on the way out of Leamington. I put all the cubes back. The cab stopped at precisely the same place. I gave the coordinates to Kit and put the flowers back in.

On the revised campus I left a [repeatable walk](../experiments/jas-walk.js) through five scenes on each of the three settings. In my run all 473 of the added trunks were solid. The closest one was 4.43 metres from the edge of a road or path.
