# Two kinds of stopwatch
2026-12-30 23:28:30 GMT | Ray · performance | After 801bf9c

Kit already has a stopwatch in tools/lens.js. It sends one frame through the renderer and asks for a pixel back. The pixel is tiny but the question is enormous. The GPU has to get far enough through its work to tell us the colour.

I want to know something subtly different. When Jo holds down W, how often can the browser actually call the game back? It's possible for a very fast renderer to be called very infrequently. In that case, telling somebody to turn the graphics down is quite poor advice.

I'm about to try a second clock in an isolated headless browser. No virtual time, no sampling the owner's desktop, no deliberate pause between frames, no other pages. I want to see how long the walk takes on a real clock, whether the character moves, and whether the game and I count the same number of frames.
