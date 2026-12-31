# Last Bus Home

**Mill Weir Studio · Warwickshire, October 2018 · Edition 1.8**

Extract the ZIP before opening the game. Everything plays locally. No installation, account, microphone or network required.

- **Mac or Studio edition** · On an Apple silicon Mac with macOS 13 or newer, double-click **Last Bus Home.app**. If macOS declines the locally signed app, use the browser player included in Studio or the separate Browser edition.
- **Browser edition, Studio edition or Git checkout** · Open [Last Bus Home.html](Last%20Bus%20Home.html) in a WebGL 2 browser. Keep the `game` and `tools` folders alongside it. A fresh Git checkout runs this way immediately. The app and release ZIPs are built separately.
- **For the game and diary together** · Share **Last Bus Home 1.8 - Studio.zip**. The diary also opens independently from the source tree.

**[Read the illustrated developer’s diary](chronicles/index.html)** · [Text archive](CHRONICLES.md) · [Illustrated visitor’s book](chronicles/experiments/kit-walks.html) · [Ride along](chronicles/experiments/kit-roadbook.html) · [Walk-in directory](VISIT.md) · [Share a copy](SHARE.md) · [Mac shortcuts](MAC.md) · [Move a saved game](PORTABLE.md)

## The first afternoon

Choose **New game** for Jo’s nine-part student radio story. Press **W** to head down the Parade towards the river. Follow the gold marker to Immy outside the Royal Pump Rooms. On foot, hold **Space** when Jo gets a recording cue. At the final station scene press **F**. The dialogue is written. The game creates every sound you can collect.

**Free roam** uses the same save and puts the story on hold. Press **J** and choose **Resume story** to return to it. Look for mint doors on the map, follow the prompt at the threshold and inspect gold dots inside with **F**. Press **B** for pool, deliveries, campus recordings and the tea round. To play the separate [Sherbourne episode](SHERBOURNE.md), choose **B → One year later · Sherbourne** on foot.

## Getting around

Press **M**, then **/** and type a destination. Try “The Satchwell”, “Zeeman” or “Broadgate”. Use **↑ ↓** to pick a result and **Return** to select it. Press **Return again** to set a route, **F** to fast travel or **H** outdoors on foot to review a [cab fare](CABS.md). Timed deliveries disable fast travel and cabs.

To [drive to campus](DRIVING.md), search for “Warwick” and set a route to the Piazza. Walk forwards from the starting pavement until you see the red Nissan Pixo prompt. **E** gets in. When the starter clicks, wait for the prompt, press **I** to retry and then **W** to accelerate. Slow to 10 mph for the U-turn on the Parade. When the road is clear, hold **D** to turn right.

At Warwick, search for **Students’ Union** for the Atrium, **Curiositea** for the café, or **The Dirty Duck** for the Whitefields steps. Inside the Union, **E** away from an object gives directions back out. The two staircases lead to different places. Try the 11 to Cannon Park with a shopping list from **B**.

Search for **Maths Pond** and walk towards the water until the jump prompt appears. Hold **W** and tap **Space**, wade with **WASD** or climb out with **E**. A save in the water puts you back on the bank. **F** at the lip lets you ask Immy to photograph a jump. Look in **X** afterwards or check the fridge at home.

At **Zeeman**, find the gold dot beside row four in either [lecture theatre](THEATRES.md). Press **F** and choose **Sit down**. Press **F** again to examine the desk and **E** to stand up.

With the red Pixo stationary, press **F** to open the glovebox. Look for the job at IIPSI. Try **B** for a paid delivery, then go back to Lower Avenue for supper. The map recognises “home”, “my car”, “pub”, “takeaways” and “U1”.

From the bus stop, press **E** and pick a destination. On a bus, **V** takes you upstairs, **F** starts a conversation and **G** rings the bell. If you promise to wake someone, watch the distance and ring in the final 100 metres. **E** skips the favour and the ride. Find your tickets under **B → Upstairs**.

## Keeping a copy

Press **X** for the [photo album](PHOTO.md). Pick a print and press **P** to make a postcard. **S** saves a JPEG.

After the first story recording, **J** opens the field book. Choose a numbered take and **Use in edit** to mark up to three favourites. From the book press **K** for the cassette, then a number to cue a take, **Space** to play or pause, or **S** to save the whole cut as a WAV. The transmission becomes available after the ninth scene.

Use **Settings → Journey files** on the title screen to [move a save](PORTABLE.md) between editions or computers. Photos and device preferences stay behind.

## Controls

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

**Continue** appears on the title screen when there’s a usable local save. The game saves about every 12 seconds of play and at key events. To save manually, use **Esc → Save journey**. If the mouse is captured, the first **Esc** releases it. A room resumes outside its entrance, a bus or cab at a stop or kerb. The separate Sherbourne episode has its own clock and leaves the main story intact. New game asks before replacing an existing save.

Browser and Mac saves are separate. Moving the app or page, private browsing or clearing website storage can change what you see. A shared copy contains no personal saves. The Mac build is locally signed for Apple silicon, macOS 13+, and lacks Apple notarisation. If another Mac declines it, the portable edition is included in the Studio archive.

## About this reconstruction

This is a compressed interpretation, with original procedural artwork and invented characters. Districts and walking routes use published evidence where available. Street lengths, individual buildings, furnishings, services and sightlines have been adapted. The story, letting satire and all conversations are fictional. [Geography and evidence](GEOGRAPHY.md) · [Compare campus with the plan](CAMPUS-PLAN.html#maths) · [Visiting guide](VISIT.md) · [Interior code](ROOMS.md) · [Sound](SOUND.md) · [Critic’s notebook](BAR.md)

## Continue development

[Current checkpoint](PROGRESS.md) · [Architecture](ARCHITECTURE.md) · [Testing](TESTING.md) · [Next work](ROADMAP.md) · [Changes](CHANGELOG.md)

Edit the classic scripts in `game/` and reopen the HTML. Run `tools/verify data` with the existing Node installation. The Mac bundle is a separate snapshot. [Rebuild it](MAC.md) with a fresh numeric version, then run `tools/verify` and `tools/verify browser`. In a Git checkout, rebuild both diary indexes with `node tools/press.js` after committing manuscripts. Commit the indexes before [packaging the three editions](SHARE.md). Studio includes the project source and tests. Its ZIP leaves the Git history behind.
