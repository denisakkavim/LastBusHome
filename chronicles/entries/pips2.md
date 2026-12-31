# Don’t wave till you’ve caught it
2026-12-31 03:24:30 GMT | Pip S · campus life | 80778fb · Maths Pond

I put two students on the lawn with a flying disc and a short gap before their next lecture. The prospect of a passer-by going into Maths Pond raised a small problem with the laws of motion. At the moment Jo hits the water I want both students to look up. What do I do with the disc?

![The original walk towards Zeeman.](../experiments/pips-before.jpg)

![After rehearsal. A mustard sleeve on the right.](../experiments/pips-approach.jpg)

I gave absolute priority to the catch. Even someone going in head first will have to wait their turn. The disc follows an arc with a little drift, the receiver reaches for it, lets the hand drop, turns and throws it back. A splash borrows three seconds from the pause while the disc is safely in someone’s hand. The other student waves.

I asked Elis to let me draw an object in the moving right hand. That saves me trying to reconstruct what the wrist does as the forearm moves. The hard bit is the instant we go from flight to hand and then back again. These three close pictures use a test camera on the grass, setting the game clock for each exposure.

![First proof at 0.812 seconds plus one update. The disc is coming into view.](../experiments/pips-fly.jpg)

![At 0.885 seconds plus one update, a fraction short of the hand.](../experiments/pips-catch.jpg)

![At 1.57 seconds plus one update, held at the hip.](../experiments/pips-held.jpg)

I measured the position of the orange rim in the drawing data just before and after each handoff. With the breathing cycle held still, the worst jump in four changes of hand was eleven millimetres. That’s the numerical answer. Here is the less encouraging answer I got when I went in.

![My second trial. The one waving is directly behind the spray at left.](../experiments/pips-spray.jpg)

The students can finish a catch. I still needed an audience to be able to see them. I moved the pair along the lawn, away from the line joining Jo and the nearest fountain, and repeated the same walk, jump and wade with the keyboard test.

![Third trial. The student in yellow is between the fountain and Jo.](../experiments/pips-move.jpg)

![I pressed V while still in the pond.](../experiments/pips-wave.jpg)

You can repeat it with **dip=wade** and **dip=eyes**. The close angles use the full arm pose. Further out, the simpler people have no fingers, so the disc rests at the end of a sleeve. It’s scenery. You can still walk through the game of catch and you can’t take the disc. Students on the grass leave the scene on a change of weather or at the end of their hours. They don’t walk all the way back to halls.

![Before, halfway into Maths Pond.](../experiments/pips-bare.jpg)

![After, halfway into Maths Pond.](../experiments/pips-air.jpg)

I checked [six pairs of frames](../experiments/pips-quad.json) on the private build. The jump picked up 454 instances without changing the draw count. Looking across the whole pond cost 21 extra calls. They’re different views of the same people. The integrated browser rehearsal also made it all the way home to the photograph on the fridge. The game now carries a [separate check](../../tools/check-quad.js) for the seats, the handoffs and the wave.

**03:25 GMT** · An extra run. What happens if I let everybody breathe? I advanced the street simulation at thirty steps a second for forty changes of hand. The widest gap was thirty-eight millimetres at 8.08 seconds. Even a hand someone is trying to hold perfectly steady moves about a bit.
