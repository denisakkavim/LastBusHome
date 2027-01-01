# A journey through two launches

Run from the repository root with the existing Node and Google Chrome on this Mac.

```sh
node tools/check-experience.js
node tools/check-experience.js --all --south --story
```

The first command starts a new game in a private profile and then runs Continue in a second browser process. The second command adds three optional checks. You can combine the flags in any order.

- `--all` selects every mapped entrance and departure menu. It walks through each front door and out with W and S, repeats with E, then saves inside and checks which entrance the player returns to after loading.
- `--south` starts the housing quest at Jo’s noticeboard. It sprints the three legs via Clemens Street and Charlotte Street, saves and reloads after the first stop and finishes back inside. It then starts the separate Sherbourne episode, backs out and checks that the same front door, time and quest result are restored. For this run the player follows the game's road graph, turning around obstacles with synthetic pointer movement. The test holds Shift for the entire route and occasionally runs in the road. It does not model a cautious pedestrian.
- `--story` uses the route book and recording prompts through all nine chapters. It takes the second answer when available and checks the dialogue and answers against the restored field book. It also checks that the final edit can be selected.

Run one command at a time. The checks use the launcher's own script order, CSS and models, loaded from disk. A copy of the launcher with an instrumented test entry point, a Chrome profile and two end-of-launch screenshots stay under `.work/etta/`. Each run resets only its own journey keys there. No server or external downloads are needed.

The test sends keyboard events to the focused element and clicks game buttons. It advances the normal simulation in 1/60-second steps (1/30 on the housing sprint), renders selected checkpoints and checks for page and WebGL errors. Some save round trips within a session call the game's save and load functions directly. The cross-process test selects Continue on the actual title screen. The harness never places Jo with a warp or writes a fabricated journey.

## What to look for

- At the Pump Rooms, a short clear walk to Immy should show a camera-relative arrow and direct metres. Cross a barrier and the route book should use the path network. Record the first exchange, choose a reply and put the story on hold.
- Walk into the Benjamin Satchwell, then leave and find the Pixo. Its first failed start must survive loading. Retry, move, brake and park. Choose the Gibbet Hill **bus stop**, save, quit and continue. The car, answer, sound setting and correct kerb should survive.
- Set a road route to Old Milverton Lane. Reload, then clear it and reload again. Both decisions should stick. A fruitless map search followed by Return and F should leave Jo where she was.
- Choose Find bus to Gourmet Food Kitchen, then set a different route before boarding. On arrival, that later choice wins. Repeat without changing your mind. Take the U1 to University Interchange. Save there. On return the next instruction should be to board the 11 to Pool Meadow, then walk to FarGo.
- Look up the Dirty Duck, the Copper Rooms and the SU separately. Each should select its own door. A paid delivery hides fast travel. If you clear its route, use **Delivery** in the route book to recover it.
- Try **cs**, **dcs** and **comp sci** for Computer Science. **Maths** and **Zeeman** should lead to Mathematics. **Maths Pond**, **Zeeman Pond** and **Academic Square Pond** should put you on the path at the southern edge of the water.

## Evidence and limits

On 31 December 2026 at 00:37 GMT the expanded run passed 29 checks on launch one and 735 on launch two, including 60 distinct map entries with doors and 15 stop menus. Counts change with the map. Several doors can lead to the same room. The timed housing run used 136 simulated seconds of the available 240. This gives a benchmark for the route under automated steering. It says little about how long it takes a newcomer to find the signs.

The browser test runs the buses for part of each leg before E skips to the selected stop. A separate run of `node tools/check-bus.js --commute` on the South Leamington layout checked 114 valid stop pairs and 16 fully simulated traffic-enabled journeys.

The script checks logic in Chrome. It cannot judge visual quality at every doorway, sound heard through speakers, sustained frame rate, pointer lock, or the packaged Mac application's WebKit behaviour. Keep using the app and visual checks in [TESTING.md](../TESTING.md). The earlier sweep caught no fault outside Gourmet Food Kitchen, but a frame from the same run revealed a table too close to Jo. Inspect the screenshots.
