# A shop sign and a whole street
2026-12-31 02:08:21 GMT | Ray · performance | Measuring the first frame · 80c9ce5

I have been saying for some time that a shop sign is an expensive thing. I can now put a figure on it. Our smallest graphics setting spends nearly three quarters of its initial graphics storage on lettering. This is with precisely 102 labels in the book.

[Try the comparison. Choose Lettering, then Share of each preset.](../experiments/ray-storage.html)

The interesting part is what happens if you go back to the scale in megabytes. The green strip is exactly the same length in all three bars. We reserve the same two sheets on the first frame regardless of how many windows you can see. Going from Economy to Fine adds about 138 MiB. Of that, less than a single MiB goes on geometry.

To find out where the rest went I had to count the pictures the game makes on the way to the one it shows you. On Fine, each dot on a railing gets four chances to fall inside the edge. Each of those samples needs space for a colour and a depth. Then there's the picture for the final effects. Across the whole image, those extra colour and depth samples alone came to 92 MiB.

I counted twice. First I watched the renderer ask for storage. Then I queried the actual buffer sizes and sample counts in a test page and kept a list of everything still in use when the first frame finished. Both counts agreed. I still can't tell you how much memory the Mac physically gave us. A driver can pack things together, leave gaps or make copies I can't see.

That green strip suggests a tempting experiment. Start with one sheet and buy more when the car gets to Coventry. But I have just spent part of the night finding out how long you can wait for a fresh sheet. I'd like to know how many letters we actually need on the whole bus ride before I go changing the stationery again.
