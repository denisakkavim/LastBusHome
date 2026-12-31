# Last Bus Home

**Mill Weir Studio · Warwickshire, October 2018**

Double-click **Last Bus Home.app** on an Apple silicon Mac. For the portable edition open [Last Bus Home.html](Last%20Bus%20Home.html) in a WebGL 2 browser with the `game` and `tools` folders alongside. Everything plays locally. No installation, account, microphone or network required.

**[Read the illustrated developer’s diary](chronicles/index.html)** · [Text archive](CHRONICLES.md) · [Walk-in directory](VISIT.md) · [Share a copy](SHARE.md) · [Mac shortcuts](MAC.md) · [Move a saved game](PORTABLE.md)

## The first afternoon

Choose **New game** to play Jo’s nine-part student radio story. Head down the Parade towards the river. Gold guides the story. Stand near the subject and hold **Space** when Jo gets a recording cue. Mark favourite takes in the field book. The voices are written dialogue. All the sounds you can collect are made in the game.

**Free roam** leaves the story on hold. Look for the mint door symbol to find places you can enter. Walk up to the threshold and follow the prompt. Inside, look for gold dots. Open **B** for a game of pool, deliveries, campus recordings, a tea round and other diversions. You can switch back to the story through **J**.

Try **M**, then **/**, type a destination and press **Return**. Choose a route, hit **F** to fast travel or **H** to call a car. Try “The Satchwell”, “Zeeman” or “Broadgate”. For the slow route get on a U1 or try the little red Nissan parked near the start. If it clicks, give **I** another go.

At Warwick, search for **Students’ Union** for the Atrium, **Curiositea** for the café, or **The Dirty Duck** for the Whitefields steps. Inside the Union, **E** away from an object gives directions back out. The two staircases lead to different places. Try the 11 to Cannon Park with a shopping list from **B**.

Search for **Maths Pond** and walk towards the water until the jump prompt appears. Hold **W** and tap **Space**, wade with **WASD** or climb out with **E**. A save in the water puts you back on the bank. **F** at the lip lets you ask Immy to photograph a jump. Look in **X** afterwards or check the fridge at home. At **Zeeman** you can take a seat in either lecture theatre. Try the fourth row.

With the red Pixo stationary, press **F** to open the glovebox. Look for the job at IIPSI. Try **B** for a paid delivery, then go back to Lower Avenue for supper. The map recognises “home”, “my car”, “pub”, “takeaways” and “U1”.

From the bus stop, press **E** and pick a destination. On a bus, **V** takes you upstairs, **F** starts a conversation and **G** rings the bell. If you promise to wake someone, watch the distance and ring in the final 100 metres. **E** skips the favour and the ride. Find your tickets under **B → Upstairs**.

**X** opens the album. Select one and use **P** to make a postcard. **S** saves a JPEG. In the latest source build, use **J** then **K** after the first story recording to keep your own WAV. Select a take with a number, listen with **Space**, or save the whole cut with **S**. Mark up to three favourites in the field book. The transmission becomes available after the ninth scene.

**Journey files** in Settings lets you move a save from the browser to the app or to a different computer. Photos and device preferences stay behind.

| Keys | In the world |
| --- | --- |
| WASD · Shift · Z | Move, sprint, stroll |
| Mouse or trackpad · arrows | Look freely. Click in the game for relative mouse look where available. No dragging needed. |
| V · Q | Change perspective or bus deck, centre view |
| E | Enter or leave a vehicle or door, read timetable, board cab, skip ride |
| F · Space | Talk or inspect, jump or hold to record |
| WASD · Space | Drive, brake with S then reverse, handbrake |
| I · G · L | Retry ignition, horn, cycle lamps |
| M · H | Map and travel, cab desk |
| J · B | Field book and story mode, activities |
| C · X | Camera and album |
| P · R · T | Hide HUD, switch rain, advance one hour |
| Esc | Release mouse capture, dismiss an overlay or open settings |

Sound starts after a key or click and mutes when the window loses focus. Settings offer three graphics levels, adaptive resolution, an optional 30 fps cap, volume and look sensitivity. [Measured performance](PERFORMANCE.md) varies by view and load.

## Coming back

There is one local journey per player environment. **Continue** appears on the title screen with a usable save. The game saves about every 12 seconds of play and at key events. You can also save from settings. A room resumes outside its entrance, a bus or cab at a stop or kerb. The separate Sherbourne episode has its own clock and leaves the main story intact. New game asks before replacing an existing save.

Browser and Mac saves are separate. Moving the app or page, private browsing or clearing website storage can change what you see. A shared copy contains no personal saves. The Mac build is locally signed for Apple silicon, macOS 13+, and lacks Apple notarisation. If another Mac declines it, the portable edition is included in the Studio archive.

## About this reconstruction

This is a compressed interpretation, with original procedural artwork and invented characters. Districts and walking routes use published evidence where available. Street lengths, individual buildings, furnishings, services and sightlines have been adapted. The story, letting satire and all conversations are fictional. [Geography and evidence](GEOGRAPHY.md) · [Compare campus with the plan](CAMPUS-PLAN.html#maths) · [Visiting guide](VISIT.md) · [Interior code](ROOMS.md) · [Sound](SOUND.md) · [Critic’s notebook](BAR.md)

## Continue development

[Current checkpoint](PROGRESS.md) · [Architecture](ARCHITECTURE.md) · [Testing](TESTING.md) · [Next work](ROADMAP.md) · [Changes](CHANGELOG.md)

Edit the classic scripts in `game/` and reopen the HTML. Run `tools/verify data` with the existing Node installation. The Mac bundle is a separate snapshot. Rebuild it with `tools/build-app VERSION` using a numeric version, then run `tools/verify` and `tools/verify browser`. Rebuild both diary indexes with `node tools/press.js` after committing manuscripts. Run `tools/package` from a committed, tested revision to make the three offline archives. Only the build and test tools use developer software.
