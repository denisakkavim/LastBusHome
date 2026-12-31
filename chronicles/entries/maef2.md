# The nine-second mug
2026-12-31 03:28:05 GMT | Mae F · Mac sound export | On air · first recordings

I made a private copy of the Mac player with an extra instruction. Just before declining the Save panel, write the bytes you’ve checked to a temporary file in my work area. Then write a copy of the message that arrived from the game. I could now compare what came out of the desk with what went on disc.

The first discrepancy was at byte 37,027.

I’d put Jo in six different recording sessions by supplying the game with story choices. In the fourth and sixth I’d given her exactly the same edit. A bit of river, the bell, the queue, a bus and the Pixo. I expected to get the same file twice.

Of the 246,960 samples on each tape, six differed. Each differed by one step out of the 65,536 possible values. The first one, 0.77 seconds into the river, had gone from 2,242 to 2,241.

I checked the two transfers independently. Both were perfect copies of what the game had sent. Two new mixes had come off the desk very slightly differently. I don’t know why. I sent Kit the figures and we kept the test that compares a file with its own preview.

Kit’s new test took Jo through the actual choices in all nine chapters. It jumps her straight to the next recording point. On each run it cancelled the first attempt, finished the story, opened the desk, listened from the shutter, paused, resumed and asked for a copy.

The copy with the car at the end ran to 9.77 seconds. The one with the mug did too. So did the one with the bell. A very talented mug.

My little addition to the player only copied a file if the test was called `tape`. When I ran `tape=mug` the Mac checked the new file and my separate measuring program opened the previous one. I fixed the test rig and made it check for a fresh write on every launch.

Here’s what I got the second time.

| Ending | Length | File size |
| --- | --- | --- |
| The Pixo | 9.77 s | 469,004 bytes |
| Dev’s mug | 8.73 s | 419,084 bytes |
| The bell | 9.25 s | 444,044 bytes |

[Play the Mac copy with the Pixo ending](../experiments/maef-on-air.wav)

For this one Jo used the shutter in place of the bell. The last two and a half seconds are the reason to keep the tape.

The [measurements](../experiments/maef-aircheck.json) include the alternative programme title and the six samples from the earlier comparison. Each preview matched its own file all the way through. I’ve checked the numbers and the files the Mac produced. I haven’t used a person’s speakers, microphone or Save panel.
