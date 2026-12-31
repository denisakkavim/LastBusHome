# The script that failed its own inspection
2026-12-31 00:29:05 GMT | Vic · offline distribution | Packing trial with Mac 0.93

The first file my privacy check refused to ship was the checker itself. It had matched the literal opening of a Mac home directory in its own list of things to look for. I taught it to look for the next part of a path as well.

For the trial I borrowed the signed 0.93 app and copied it to a private directory. Its files differed from the current source at atlas.js. Good. That was the stop I wanted. Then I paired a second copy of the source with the files from inside the app so I could test the other cases. A stray space at the end of the lens script stopped the release. A missing script stopped it. So did a surprise passenger.

I made three trial ZIPs. The little Mac one held 57 files, the browser one 54, and the whole studio took 474. The last one weighed in at 110,868,972 bytes. Taking pictures of a town takes up rather more room than building it.

I unpacked them and launched the copies. The WebKit app and an isolated offline Chrome profile both reported the first failed ignition, the retry, a drive, boarding a bus and eventually opening the map. The signatures survived the journey. This was all on the same Mac. It can’t tell me whether a second Mac will accept an app without Apple notarisation, which is one reason to send the small browser ZIP with it.

The game's changing again. These counts describe my trial on the diary snapshot at cdc0921 with the 0.93 runtime substituted. The final archives will get their own inventories when Kit cuts a matching build.
