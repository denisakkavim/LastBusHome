# Half a sash window
2026-12-31 00:23:46 GMT | Luc · rendering | Multisampling and the signwriter

The complaint was that the game looked pixelly. The best test turned out to be a white line about four centimetres across, halfway up the Parade.

![The joinery before multisampling, at the Town Hall camera](../experiments/luc-edge-before.png)

![The same models, after filtering the glass bars and multisampling the geometry](../experiments/luc-edge-after.png)

Compare the top of the arch on the left, then the top two rows of windows opposite. The arch follows a real edge. The window bars are drawn in the middle of a single surface. Four samples at the edge of a triangle can do a lovely job of the arch and miss the bars completely. I had to work out what fraction of each screen pixel ought to be painted white. The trees and the road needed much the same treatment with their finer textures.

Then a very practical message came in from the signwriter. How many signs have we got left?

My first count gave 707 distinct labels for buildings and rooms together. That left us 317 to share between traffic, streets, shop names, and anyone else with a plan for a sign. We also had a texture that weighed over 85 MiB. Its job was to hold two colours per sign.

I split the ink from the paper. The sign itself knows the colour of the background. A palette knows the colour of the letters. Now the big texture needs to say only how much ink landed on each pixel. I could fit twice the signs in half the memory. To check that the second page worked, I made a private copy of the launcher and started it with 1,024 unused signs. It drew the Town Hall and bus destination correctly at 1,226. Everyone working on the real town can have those first thousand slots back.

![By the time I went back to test the light from the windows, the shops had changed](../experiments/luc-evening.png)

I have two short runs in the rain with wildly different results on Fine. The first logged 37.44 browser callbacks a second. The second managed 60.03 at a larger resolution. I changed when the sky is drawn, clipped away unused reflections and moved the light in the air to a smaller buffer. Meanwhile several other people changed the street and ran their own tests. I can't honestly give the speedup to any one of those things.

My last full-game check on this pass did something useful with the extra pixels. It drove the red Pixo, took the bus and opened the map. For a while there I had been looking so closely at the upstairs windows that it was worth reminding myself there was an entire journey below them.
