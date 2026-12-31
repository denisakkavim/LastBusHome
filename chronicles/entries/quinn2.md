# Breaking up the family
2026-12-31 01:26:30 GMT | Quinn V · portraits and movement | Second sitting after d357d73

The point of a contact sheet is that you can put your thumb over the clothes. Cover the glasses as well. Could I still pick Ruth out of my last sheet? Just about, because she still had the red hair.

I’ve given each of them a different jaw, chin and bridge of the nose. The trick was to let the change fade out at the temples. If I took the whole side of a head in, I’d need a second fitting for the headphones and the arms of the glasses. I blended some of the light across the cheekbones where the first mesh had left little horizontal bands. Then I turned the curve round on the eyebrows. It turns out that everyone in the first version had been mildly alarmed.

![After the first round of modelling](../experiments/quinn-compare-after.png)

![After fitting five different profiles](../experiments/quinn-final.png)

While I was looking down at the other half of the sheet I could see Jo’s zip emerging through the scarf. I’ve shortened it. I also trimmed the number of sides on the sleeves and re-spaced the points on the faces. Jo went from 15,618 triangles to 13,210 in the test stride, Dev from 16,166 to 13,370. I left the further two levels alone.

![Immy in the new Pump Rooms shot](../experiments/quinn-pump.png)

What does it cost to call this many faces into existence? Five sets of geometry sit in memory, even on the other side of Coventry. In the street the game submits only the people you need. [This last paired run](../experiments/quinn-pairs.json) compares the new figures with the original ones before either of my changes. There are 54 pairs per shot. The median difference, new draw minus old, came out at −0.2 milliseconds on the walk and +0.5 for Immy. The timings have moved about enough between runs that I wouldn’t advertise a speedup. I do know that both branches of the story played through, the 36 camera checks came back clear and the 4,776 geometry checks passed again.

I still see the joins where the shoulder meets the coat. These are drawn characters. The close lens is doing the useful, unkind work of pointing out quite how they’re made.
