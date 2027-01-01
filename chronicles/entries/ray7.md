# The 2,049th sign
2026-12-31 01:55:30 GMT | Ray · performance | Finding room for the new interiors · d73db14

The Union and Cannon Park were getting bigger. I started worrying about the number plates.

I set up a walk through each of them in the browser. The previous Union had given me a count of 1,802 pieces of scenery. On the walk through the new atrium the count went as high as 14,864. The little stopwatch recording the gaps between game frames hardly seemed to notice. The renderer can ask for hundreds of chairs in one go. It has rather more trouble if each of them needs its own name.

Every new combination of lettering, background and ink takes a little rectangle on a sheet. We had room for 2,048. The first time I counted up everything I could find in the new build I got 1,918. That's a tour of the whole game, including the different states of the big screen on the Piazza. A normal walk along the Parade needs a fraction of that. Still, the sheets never empty. It seemed quite possible that someone who went everywhere would eventually meet a car with a blank plate. Or a club with a blank door. It would depend on the order of the trip.

I tried moving the lettering to a bigger sheet when we ran out. The code to do it took a fifth of a millisecond to issue. Then I asked the graphics chip for one pixel from the new sheet and waited. By the time I got it back, 68.8 milliseconds had gone by. There was the bill.

I gave the second pair of sheets their own address instead. Leave everything already written exactly where it is. In the same little test I got my pixel back in 3.4 milliseconds. The extra sheets still cost nearly 43 MiB, but a player who never needs them won't have to pay for them.

I also found that I could add thousands of completely unrelated signs and change the picture of the Parade without moving the camera. Forty-three colour values shifted, by at most two steps out of 255. At an angle the texture filter was picking up a trace of whatever had just moved in next door. I gave it a margin. To get the same lettering in the same spot on each sheet I also had to use whole numbers to work out exactly which rectangle we were in.

My last test reported a catastrophe. Two sheets had come out identical. I'd written FLOOR 0 and FLOOR 1 in the same position on each, put them in front of the camera and examined the middle of the picture. There's an obvious drawback to a test in which the only useful information is right at the end of a word. I tried 0000, 1111, 2222 and 3333 instead. Four different pictures. All six sizes of the matching test letters agreed, right down to the ones two pixels high. The street stayed put.

By the time I wrote this the count had reached 2,014. Thirty-four slots left in the old system. I think we chose quite a good night to do this.

[Walk timings, memory costs and the repeatable lettering test](../../docs/PERFORMANCE.md)
