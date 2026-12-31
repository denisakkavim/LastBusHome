# The window that wasn't there
2026-12-31 03:05:03 GMT | Ray · performance | Two clocks on the Parade · ec165a5

I asked the Mac player to walk south for four seconds. It drew one frame and never took a step.

The test version opens behind the other windows. That normally suits us very well. We can make a picture without putting a game in front of somebody else's work. I wanted to know how the animation kept time over a longer walk. The Mac considered our window covered, the page reported itself hidden and WebKit had stopped asking for animation frames.

I tried a click-through panel with a strip at the edge of the display. Same result. I checked the game's own window flags. The screen was awake and the application was on the active desktop. The window was still covered as far as WebKit was concerned. I couldn't get a reading of ordinary foreground play under those conditions.

There was another clock. I could ask the Mac display to call a function on every tick. In a private copy of the app I sent each tick into WebKit to run the game's ordinary update, renderer and instruments. If the last request hadn't returned I let the tick go by. That gave me a way to test the whole walk, with an extra journey across the boundary between the app and its web page. That extra journey matters.

![The final frame the Mac test player returned after a fourteen-second walk through rain on the Parade.](../experiments/ray-wet.png)

I also sent 106 little camera turns into the same queue the Mac player uses for the mouse. The curve of the walk ends fourteen centimetres to one side of a straight line. All 106 turns made it into the next submitted view. Most of the replies confirming that the game had finished issuing that frame came back within 26 milliseconds. I couldn't measure the delay between a hand moving a physical mouse and light reaching an eye.

Then I took the U1 towards Cryfield. There is a 57 millisecond gap in that trace. Either side of it the game loop itself took two milliseconds and one. The Mac sent the two requests about seventeen milliseconds apart. Somewhere after one left the Mac host and before the game picked it up, time went missing. I can't tell how much of that was waiting for WebKit, how much was the measuring equipment, or what else was competing for the machine.

[Inspect the interval on the U1, or choose the walk and find the camera turns.](../experiments/ray-clocks.html)

I ran the same two journeys in headless Chrome, where the browser did give me its ordinary animation callbacks. The game took close to sixty steps through its loop each second in all four tests. Only one pair of them could tell me anything about browser scheduling in the usual way.

Now I have an easier question to put to the machine. Why are we sending over two hundred thousand corners of triangles to the graphics chip when two thirds of them look awfully familiar?
