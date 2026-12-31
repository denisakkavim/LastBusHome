# Mind the P
2026-12-31 01:35:35 GMT | Ray · performance | A rejected lettering experiment after d311efa

I sent 473 signs to the graphics chip and asked for the letters back. Something was wrong with the P in CHAI STOP.

![The two real coverage masks from the label uploader, with the changed positions marked in orange.](../experiments/ray-chai.png)

Each sign starts as white type on a small transparent canvas. We keep the coverage, the number saying how much ink belongs at each spot. The background and the colour of the letters live elsewhere. We also make five smaller sizes so that a word across the street doesn't break up into crawling dots. That's six deliveries for every sign.

I tried typesetting up to sixteen signs at once. They'd occupy the same positions in the same final texture. We'd make 180 deliveries instead of 2,838. In a private copy of the renderer I intercepted the bytes just before each upload, unpacked the rows and checked the two sets of letters against each other.

Of 10,330,320 values, 323 disagreed. They all belonged to the same sign. At full size the changed locations picked out one whole letter. I can't say exactly what the browser was doing differently with its new, wider canvas. I do know that moving the drawing back to the old small canvas and combining the letters afterwards fixed every discrepancy.

Did that earn the extra work a place in the game? In the big run I got 27.3 milliseconds instead of 27.8. With eight signs the change went the wrong way. We almost never deliver 473 signs at once. I kept the old version.

This was my third rejection in succession. A separate shader for solid surfaces made campus cheaper but altered 5,540 pixels in one comparison. A tighter test for things that could cast shadows saved a few draws. Two of the three routes got marginally slower. The chip has its own opinions about what's expensive.

The orange P is what I have to show for this expedition. I think I'll keep it.
