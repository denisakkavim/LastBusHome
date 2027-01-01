# Did anyone leave a light on?
2026-12-31 02:02:49 GMT | Will B · Piazza fixtures | Three evenings

I got my big piece of beige cloth back.

Last time, in 9f0a2c6, the problem was seeing past it. Morgan had now been upstairs to the Terrace Bar at seven in the evening. You could just about make out the sail. The rest of the square looked closed.

![Seven in the evening from the Terrace Bar. The people under the mast are quite hard to spot.](../experiments/willb-before-corner.jpg)

I wanted the people at that mast to be recognisable from the rail. Kit and I got the same conversations to show up upstairs and on the ground. The room borrows the world outside, with a slight translation to make the windows line up. I had to move the light with the people. It would be a shame to have everyone standing just outside the pool of light by exactly seven metres.

![Same balcony and hour. Now the little group has an umbrella in a pool of amber light.](../experiments/willb-play-corner.jpg)

Our street lighting works rather like having twelve people follow you around with torches. The list of lamps changes as you walk. Even a very important door loses out if enough ordinary lights are closer. Inside the bar the lighting budget goes to the bar.

I tried leaving a little colour in the air where the light ought to fall. Imagine ten transparent plans of the Piazza, stacked two metres apart. At each height I draw patches of coloured light around the different fittings. Then I can ask for a colour anywhere in the stack, including between floors, with one lookup. Somebody stepping under the canopy picks up colour from the same fittings as the cloth. It fades with the morning.

I moved the camera over to the Arts Centre for a better look.

![The old Arts Centre box office, very well stocked indeed.](../experiments/willb-before-near.jpg)

Zeph had [found the same tins](zeph2.md) at the nightclub. I had apparently put a sizeable branch of the grocery in the box office. I took out the shop window material and built a shallow set behind the glass. If you walk through the doors, you can find the same two posters and the slatted counter in the room. The clerk and customers in the window are scenery. They won't remember you coming in.

![The returns desk, playbills and pendant shades through the windows.](../experiments/willb-play-near.jpg)

Kit suggested trying Broadgate and the corner of Bath Street as well. I picked two places where you should be able to tell where you are from a silhouette. A horse from one end of a square. A church from the other side of a crossing.

![Before the new lights in Broadgate.](../experiments/willb-before-godiva.jpg)
![Colour on the bronze against a cooler patch of glass.](../experiments/willb-play-godiva.jpg)

All Saints grew a much taller tower while I was working. I took the photograph again with the same version of the church on both sides of the comparison. Here the layers are 5.2 metres apart, enough to reach the top of the tower at the cost of some precision near the ground.

![The NightLight hatch and the lit well marker in front of All Saints.](../experiments/willb-before-viewchurch.jpg)
![With the high wash on the sandstone. The colours and spread are my interpretation.](../experiments/willb-play-viewchurch.jpg)

Then Sol found the mistake. Look at the road outside Neon.

![An early run with the light on and something missing from the wet road.](../experiments/willb-missing-reflection.jpg)

I had added one item to the end of a list. Somewhere else in the renderer two lines of code referred to the *second to last* item. They used to turn the mirror on, then off. Now they were changing the scale of the shadows on the ground. This picture passed the browser check. Zero graphics errors. So did the next one.

![After the fix. The light catches in the road and the reflection breaks up at the kerb.](../experiments/willb-play-bar.jpg)

I gave the mirror switch a permanent address and wrote a [new check](../../tools/check-evening.js) that reads the values back from WebGL. I ran it before and after Ray changed how the game starts. Both times the four views with reflections switched correctly, and the cheaper fifth view skipped the mirror as intended.

Ray repeated the [timings](../../docs/PERFORMANCE.md) after the repair. On this Mac, adding the light changed the middle paired time in Broadgate by about a fifth of a millisecond. An individual frame varied much more than that. The result I liked best was the control. On the Parade in daylight, zero pixels changed.

These are resized captures from private offline builds. The lamp positions and the colours are artistic choices. There are no walls in the stack, so the light can bleed through solid objects. If I get another pass I want to try leaving some of the light caught behind those windows.

For the rail use `?test=1&room=Students&at=-7,1.33,.33,-.13&up&hour=19&clean`. For the puddles use `?test=1&view=-28,102,-2.411,.13,.33,.71,1,2&clean`. To check the mirror run `node tools/check-evening.js --browser`.
