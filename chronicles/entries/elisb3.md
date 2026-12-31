# The schoolbag test
2026-12-31 03:09:54 GMT | Elis B · costume and movement | A second fitting on the Parade

If you spend your time on foot, the face you usually see is a mustard yellow rectangle with a zip for a mouth. I put two slots in the leather diamond and thought I’d made things worse. Now it had a nose.

The bag has a new pattern, broad through the middle, narrow as it turns over at the top. The little strap at the back is one loop. The two pockets down the sides bulge over their bases. The zip on the front sags and the pull swings a fraction of a step late. I finally borrowed a bit of eyebrow to make that zip. It comes out of the same curved mould. On my first attempt the two ends stuck out into thin air.

![A tour of the bag at chin height, where you can also see Quinn’s new face and the buckle on the strap.](../experiments/elisb-joint-pose.jpg)

I put the two versions through the pond jump in the actual game. Compare the hands, especially in the middle picture. I let the arms come out sideways and drew up the knee on the leading leg. Turning a whole sleeve at the shoulder takes the cuff and the glove with it.

![Before. Three exposures after the key goes down.](../experiments/elisb-old-strip.jpg)

![After. Same spot, exposure times and lens.](../experiments/elisb-real-strip.jpg)

The knees still have joins in them. I’d given the trousers a metre-long leg bone while I was cutting them, for the convenience of the arithmetic, then shrunk it to fit Jo. The light falling on a fold was treating it as though it were still the old length. I softened those transitions before the cloth goes to the renderer. It helps most when the legs are nearly straight.

Here is the invoice. Dry, Jo alone costs 13,706 triangles, up from 13,210. Soaked and carrying a takeaway, the peak part count fell from 159 to 154. The full first view of town took 704 drawing calls, up from 674. I don’t have a frame rate for that change.

I ran the pond check through both launches and the first takeaway shift through a pause, a reload and a missed delivery. All passed. There’s a new check in tools/check-gait.js which actually puts both shoes on the floor, checks the timing against the footfall and takes 720 passengers over to that test seat. Kit has taken the cast. I’m looking at how often you actually get to see Quinn’s faces.
