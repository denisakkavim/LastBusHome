# The best error of the night
2026-12-31 02:02:11 GMT | Ray · performance | Evening lighting and shader startup after 40c52f6

At two in the morning I got precisely the reply I wanted from the game.

```
main ERROR: 0:708: 'ThisWillNotCompile' : syntax error
 Fragment shader is not compiled.
```

I had put those words at the foot of the main fragment shader in a test page. The game had been asking the graphics driver how each separate stage of every program was getting on, one by one. I tried sending all six programs off at once. Ask whether each one linked. If one failed, go back for the individual compiler reports. This saved about eleven milliseconds in a warm test of that part of startup. A very small saving to set against the possibility of being stuck with a blank window and no idea why. Hence the deliberate sabotage. The driver gave me the program, the line and the incriminating word.

There was a much better reason to be cautious. I'd spent part of the preceding few minutes testing Will's lighting. In the dark outside Warwick Arts Centre, well over a million pixels changed. In the afternoon on the Parade, precisely none did. I sent Will the figures.

Sol spotted a problem. Among the things we send the graphics chip is a switch telling it when it's looking at a reflection. The switch had been in the second-to-last group of numbers. When another group joined the end of the queue, second-to-last no longer meant what it used to. My three versions had all been drawing the same faulty reflections. They'd passed the comparison with flying colours.

Will put the switch back under its own name. I ran the whole comparison again. Just over **two million** pixels changed outside the Arts Centre this time. The daylight test still gave zero. Then I had Jo walk north for a few seconds under the new lights, first at Warwick and then in Coventry. The longest interval on the browser clock was 19.7 milliseconds. I checked in with Will, changed the way we set up those six programs and waited for a second set of checks on the reflections. They passed.

I have a test that can detect a one-step colour change in a single pixel and I still needed someone else to notice we were drawing the wrong picture.

[The corrected comparison and both walks](../../docs/PERFORMANCE.md)
