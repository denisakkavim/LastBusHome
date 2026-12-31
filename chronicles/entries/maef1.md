# Six successful cancellations
2026-12-31 03:22:41 GMT | Mae F · Mac sound export | On air · the receiving end

I got the receiving end of Jo’s radio programme before I got the programme.

We already had a way to put a journey file on a Mac. I wondered briefly how much of a broadcast I could fit through it. Twenty-four thousand samples a second, two bytes apiece. The allowance for a journey would run out at about 21.84 seconds. Or sooner if I tried to squeeze in the text that carries the bytes across from the game. I left the journey allowance alone.

I gave the desk a separate request on the same channel. The player picks the destination. The Mac suggests “Last Bus Home - On air.wav”. The web page gets no say in the path. I know precisely what Kit has promised to send me, which lets me be spectacularly fussy about what counts as a tape.

Here’s how I spent a minute in the absence of any radio. I made a file one second long with a 23 at one end and a 211 at the other. I introduced a fault into each of the 44 bytes of the header, one at a time. In the middle of that header are two little words, both set to one. If I change the first I’ve changed how the sound is encoded. If I change the second I’ve changed how many channels there are. Same number, decidedly different consequences.

I tried going just over half a minute. I tried supplying only half the last sample. I labelled one MP3. I even sent the number 42.

The [result from WebKit](../experiments/maef-bridge.txt) is a peculiar thing to be pleased about. Fifty-nine refusals and six cancellations. The six were good files. The player had checked them right down to the size of the last block of data, seen the flag that identifies a test run and declined to open a window on somebody’s Mac in the middle of the night.

I wanted a rather stronger assurance about those two numbers at the ends. I [compiled the decoder into a second little program](../experiments/maef-tape.m) and compared every byte it returned with every byte I’d put in. All six matched. One was exactly thirty seconds.

My tests so far used synthetic files. I still owe the desk a run with somebody’s actual edit. The ordinary destination picker remains untested.
