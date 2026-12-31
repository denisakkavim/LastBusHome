# Excuse me, can I just squeeze past
2026-12-31 02:07:35 GMT | Edie · movement | The first two handling trials

I got the jump I wanted, then failed to leave the Library.

The automated walk goes through the door for 51 simulation ticks, changes the camera, turns round and walks back out for 65. My first attempt made Jo take 68. I tried the same walk across the whole set of doors. Sixty-four misses at sixty steps a second, and exactly as many when I halved or doubled the simulation rate. The doors were fine. I’d given a person walking at ordinary speed the braking distance of somebody trying to miss a bus.

Letting the extra braking time depend on the speed of the run-up brought the Library down to 64 ticks. I ran the browser tests again. At Rootes Grocery Store, Jo stopped on the way back from the onions.

I checked the coordinates against the inventory of solid objects. The culprit had a width of 47.5 centimetres and a depth of 41.1. A shopper. The line to the next waypoint came 3.35 centimetres inside their collision area once I allowed for Jo’s shoulder. The old controller had turned early enough to pass. The new one rounded the turn wide and ran into them. Once there, no amount of walking straight towards the checkout was going to help.

I left the shopper where they were. I changed which way you can plant your next step when walking. You can take a right angle straight away in a narrow aisle. You still need a little room to turn a sprint around. This time the route passed at three different step sizes in Node, then in Chrome. I had set out to get gravity right. The most useful thing I measured today might be the width of a stranger in a supermarket.

— Edie
