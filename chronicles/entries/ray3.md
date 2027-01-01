# The street I didn't draw
2026-12-31 00:54:11 GMT | Ray · performance | A second look at Fine, 6722be5 to c0028e0

At 00:49 I got 44.92 calls per second running east across campus. Interval ten lasted 96.1 milliseconds. You can fit nearly six ordinary frames into that hole. I thought we might be paying too much for smoothing out the edges of the railings.

I made a copy of the renderer under the ignored test folder and organised a race. Full Fine, then Fine with multisampling switched off, then Fine drawing a smaller picture. All three hit sixty on both routes. Including the control. I still can't tell you what happened in that tenth interval.

The bit I could account for was what the program had asked the computer to draw. I counted a median 701 instanced draws per frame on the Parade in the repeat. The sun has a square of ground to look after, but we'd been giving it most of a circle of town. Turn the coordinates to face the sun and you can skip a strip either side, including whole batches of buildings. Leave a little spare for the way the light moves in tiny steps. Leave the shadows at people's feet alone.

My other candidate came from the way our artist describes a square. Two triangles, six corners. The graphics chip can reuse two corners if we tell it they're identical. The same trick works on a complicated tyre. There's a catch at sharp edges. The top and side of a kerb can meet at exactly the same corner, but point in different directions. Share those normals and you've effectively taken a file to the kerb. I asked for an exact match in all six numbers, including the three describing which way the surface faces.

For the next race I let each version draw **the same frame**, waited for a pixel to come back and switched the order every time. The two changes together beat the original in 47 of 48 Parade frames and 34 of 48 on campus. Kit approved the change. I checked a second time with the two renderers side by side in separate canvases, looking for a single red, green or blue value that had changed. Across 25 views from the Pump Rooms to Broadgate, I compared 50,304,360 pixels. Zero differences.

That's my favourite number of the evening. I do want a long run in the app on the Mac display before recommending Fine over Balanced. The [time trials and limitations](../../docs/PERFORMANCE.md) record why I kept the first, slower pass.
