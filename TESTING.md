# Testing Last Bus Home

## GitHub Actions

[Last Bus Home](.github/workflows/game.yml) runs the following jobs in order.

- `tools/ci-check` runs the local reference and guide checks, Node simulation suite, then Chrome startup, story, save, pond, pedestrian impact, touch and preview tests. The Ubuntu job uses the runner’s installed Chrome with SwiftShader. These are functional checks.
- `tools/ci-build` builds on the [Apple silicon macOS 15 runner](https://docs.github.com/en/actions/reference/runners/github-hosted-runners). It checks arm64, the macOS 13 minimum in the plist and executable, the signature and all ZIP contents. A fresh GitHub-hosted Mac with the specific WebGL 2 unavailable error emits a warning and continues with package checks after Chrome passes. Other launch errors fail the build. Local builds always require native smoke. Inspect the job summary before tagging.
- The `browser` job extracts the Mac-built Browser ZIP on Ubuntu and runs `node tools/ci-browser.js '.work/Linux player'` in Chrome with SwiftShader. It drives the Pixo, checks campus and Coventry, takes a bus, opens the map and verifies that Continue restores a Sherbourne save across two browser launches. Publication uses that same ZIP. Windows and hardware graphics performance remain untested.
- Only a new release tag triggers [publication](docs/SHARE.md). CI uses the runners’ preinstalled software. It requires no dependency install in the game.

These jobs cover a subset of the full release tests. Use the longer suites below on a real Mac for gameplay and rendering changes.

## Start here

From the project root, run the checks relevant to your change. The test environment used Node 24.8. No dependency install is needed.

| Command | What it checks | Requirements |
| --- | --- | --- |
| `node tools/check-docs.js` | Relative links in guides and the illustrated diary, the guide directory and launcher files | Node, including in an extracted source ZIP |
| `node tools/visits.js --check` | Entrance pins, rooms, stops and the [visitor directory](docs/VISIT.md) | Node |
| `tools/verify data` | World geometry, driving, collisions, story, audio calculations and save logic | Node and a POSIX shell |
| `node tools/check-touch.js --frames` | Emulated touches in the offline launcher, with captures in `.work/touch-qa/` | Node and Chrome |
| `node tools/check-touch.js --preview` | Loopback-only playtest server, asset URLs, preview storage, Continue and hybrid input | Node and Chrome |
| `tools/build-app 1.8` then `tools/verify` | Data suite, signature, source match and WebKit sessions | Apple silicon Mac, macOS 13+, Apple command line tools and Node |
| `tools/verify browser` | Data suite, Chrome scenarios and a separate native WebKit contact sheet comparison | Same Mac build environment and Chrome in `/Applications` |

Use a new numeric version for a changed release. Run the full suites one at a time, from a writable checkout. They stop on failure. Logs and temporary profiles go under `.work/`. See [Contributing](CONTRIBUTING.md) for the source layout and [Performance](docs/PERFORMANCE.md) for timing limitations.

## Touchscreen preview

The [layout checks](tools/touch-layout.js) exercise walking and driving at 1133 × 744, 744 × 1133 and 1024 × 650. They measure visible targets, check clearance from edges and hold one pedal while sliding between steering arrows. Three compact phone sizes check prompt clearance. The preview test changes all three thumb adjustments, then checks Continue and Reset. See the [driving tests](docs/DRIVING.md) for automated pedestrian encounters.

At 1133 × 744 the [touch runner](tools/check-touch.js) double-taps Drive and a steering arrow, checks that both presses register and checks that the browser’s default tap action is cancelled. It then forces 1.8× page zoom with Drive held and pinches the scenery back to normal. Chrome did not spontaneously magnify the page before the change.

**Device check · 1 January 2027** The iPad mini playtester who reported accidental zoom while driving confirmed the fix in `de5231e`. The browser and iPadOS versions were not recorded.

The touch runner uses Chrome’s debugging pipe with a fresh profile. The offline test steps the simulation between gestures at 844 × 390, 390 × 844 and 1024 × 768 CSS pixels. It exercises simultaneous movement and look, cancellation, pause, both pedal release orders, ignition, driving, photo framing and saved views, pinch zoom, recording, dialogue and boarding. The loopback test uses the live game clock without the test harness. It checks the transition to mouse controls with a stub for pointer lock.

For a [physical playtest](docs/TOUCH.md), check Safari and Chrome on real phones and tablets. Check safe areas, the on-screen keyboard, changes of orientation, sound after returning from another app, downloads, Continue and sustained play. Chrome emulation cannot establish these results or Wi-Fi reachability. Report hardware and browser alongside the preview details.

### Pedestrian impacts · 1 January 2027

The [Parade encounter](docs/DRIVING.md) registered one hit at 4.36 m/s in Chrome and the local arm64 1.8.2 WebKit build. The car continued under power, stopped on the handbrake 6.12 m beyond the starting mark and the walker got up. The emulated touch run held Drive and steered through contact. The iPad mini confirmation above covered page zoom only.

The test driver reached Broadgate via the Piazza with zero pedestrian hits and vehicle bumps in Node and Chrome. The native impact, orders, story, journey, save and offline audio checks passed. Chrome’s one-shot screenshot command returned before the audio result appeared. Waiting for the result through Chrome’s debugging pipe produced 144,000 samples. A separate isolated check recorded two sound pulses from one hit. These checks did not measure speaker output.

## Verification history

Local probe in chronicles/experiments/context.m returned Metal null, Apple Software Renderer 4.1 via CGL. Headless Chrome exited 134 here. That was the first probe, before the local browser and Mac harness became available.

A subsequent permission change enabled Chrome 159 headless with its own profile. Run `tools/shoot smoke smoke` to assemble the launcher offline and exercise movement, ignition, braking, getting out, campus and city rendering, bus boarding, arrival and map opening. Tests passed at v0.1. See tools/lens.js. Use `tools/shoot parade` for the opening composition or `tools/shoot view 'view=6.7,-132,3.32159,-0.12,15.35,0.17,0,1&clean'` for x,z,yaw,pitch,hour,rain,first-person,detail. Output appears in .work. No FPS result from these single-frame captures.

v0.4 passed the merged atlas checks, 134,882 static path samples, the closed-road Pixo drive (~8,142 game metres), 16 simulated bus trips with other traffic and 114 directed U1/11 stop pairs. Chrome headless passed `tools/shoot save save` (clock, Pixo, chapter, pay and choice recovered from localStorage), smoke, and both nine-scene story extremes with direct placement and actual dialogue buttons. `tools/shoot latest audio` rendered 144,000 samples in OfflineAudioContext with peak 0.13049. No speaker listening test. Browser storage reliability across moved files and private browsing varies.

## Integrated Mac and browser runner

Node tests read script order from the real launcher via tools/test-world.js. The Mac runner checks the code signature, compares every packaged game source to its working copy and uses non-persistent WebKit test storage.

- `tools/lens.js` journey uses keyboard, unbuttoned pointer and DOM events. Passes in Chrome and WebKit at v0.9, 27 rendered frames. It walks to the car, starts twice, drives and brakes, records a scene and replies, walks into Wetherspoons, takes a U1 with ride skip, visits the Union, changes weather and time, saves inside, travels to Coventry, loads the save outside the Union and returns to the moved car. Save/load is in one session. The test selects the bus stop explicitly.
- `tools/check-rooms.js` floods a 25 cm navigation lattice with a player-sized collider and tests the nearest inspectable object rule. `interiors` in tools/lens.js crosses every threshold both ways with W input and checks rain and GL. Test places the player at each approach. Neither verifies an entire unaided walk from town.
- v0.9 data run passed the merged map, 134,882 path samples, 847 building models, 15 interaction points, vehicle and bus tests, and the 8,142 m Pixo trip. First headless Chrome audio re-run gave an empty result before asynchronous rendering finished. Native WebKit test waits for a sample result.

## 1.0 · 31 December

The local arm64 build passed signature checks and its staging drive, then the integrated runner completed all 21 Mac launches. The zero-query load rendered in WebGL 2. The controller tests include a new start and Continue across separate launches, free look, a Pixo → pub → U1 → Union → Coventry session, both nine-scene choice extremes, 69 door passages, deliveries, pool, the cab, lectures, Library bridge, western lake walk, the dated episode, rail and photo storage. The native audio check rendered 144,000 samples with peak 0.0810 and RMS 0.00699. This checks digital audio, without measuring speakers.

Data checks on that build covered 158,220 route samples, 295,888 interior floor samples, 16 moving-traffic bus runs, a 9,176.4 m game-world drive to Coventry, 460 cab routes and 2,339 candidate saves in Maths Pond. The test of all levels of detail and lettered surfaces used 1,625 of 2,048 available labels. Logs in .work/qa are local and can be regenerated. See [Performance](docs/PERFORMANCE.md) for the hardware and measurement limits. The short simulated timesteps in the journey tests do not measure display cadence.

The separate offline Chrome journey passed 29 startup assertions and 799 after restart with `node tools/check-experience.js --all --south --story`. The footprint check passed 52. The original cab harness could inherit its own timed delivery in a second run. A fresh test key now isolates the two trips, and two consecutive checks passed. `node tools/check-splash.js` checks the pond in two browser launches with an independent polygon test.

The new splash script initially read the shared browser runner’s first flag as a file name. I moved it to its own invocation. All preceding cases completed, then I reran the corrected tail through the footprint check. The results above come from these two segments.

## 1.1 · 6d48bb2

`tools/checkpoint 1.1` completed on an isolated export of this commit. Both editions passed. The Mac runner completed 27 launches, including six dedicated Union and Rootes checks. The browser runner exercised the same 72 door passages, then specialist scenarios. The restart journey reported 29 and 823 checks in two processes with 71 named map entrances and 15 bus stops. The Satchwell has two doors. The integrated university trip included a 47,732-position two-floor flood, 16,473 exterior probes, 27 routes across the Piazza, a 475-check lab tour, the complete 11 from campus and a six-node walk into Tesco. Both original cross-storey visual failures and tested camera fixes are in [the journal](chronicles/index.html).

Newer source has additional checks. Run `node tools/check-vault.js --browser` for malformed journey files, recovery and restarts. The browser simulates a chosen file in memory. The native self-test suppresses the open and save panels. A human accepting a real OS picker has not been tested. Run `node tools/check-cathedral.js` for the viewing gallery and `node tools/check-vialli.js` for two linked late-night locations.

## 1.2 · 1d9c11a

The frozen export passed the data suite, 33 Mac reports including the build gate, and the full browser suite. Chrome's linked journey reported 29 opening checks plus 823 after restart. The independent map test passed 52 checks. There were 159,813 static route samples and 372,876 reachable indoor positions across 68 room plans and 72 doors. The three radio postscript paths ran to the end in each player. Chrome additionally checked separate-process Continue for each one. Native self-tests use a temporary store. All 108 runtime files matched the promoted Mac bundle. The three v1.2 archives were unzipped, compared and signature-checked where applicable. This is a local signature, with no notarisation or test on someone else's Mac.

After that cut, `node tools/check-onfoot.js` tested 1,400 routes from Academic Square at approximately 10 cm intervals. `node tools/check-splash.js` now includes a detour during a wade as well as fast travel and a cold restart. The browser passed 108 and 14 assertions on successive launches. `tools/shoot wet dip` checks the automatic climb puts both feet on dry ground. These tests do not certify every possible start or collision.

## 1.3 · 31e4d11

Frozen native and Chrome suites passed on 31 December. The 33 Mac reports include the initial build gate. The linked browser journey passed 29 and 839 checks over two launches. Interior traversal reached 376,387 samples on 70 room plans with 74 gates. Two Satchwell doors share one pin, giving 73 enterable markers. `tools/campus-plan.js --browser` exercised 91 named subjects. Eighty-eight have a corresponding game feature, with three plan-only references. A pairing is evidence of a comparison, not a scale or survey guarantee.

### 31 December, Cannon Park rebuild

A comparison with the 1.4 export using (type, seed, original x and z to three decimal places) matched 164 of 1,330 vehicle keys before the correction in dcb3dcc and 1,251 afterwards. I tried each of the other 79 as the active car in a synthetic portable save carrying it to the clear bay on Bishop Street. All 79 loaded and exported under the same key. At the original locations 66 could resume in the vehicle and 13 resumed on foot. Only the play space was simulated. No player profile was opened.

Repeat the permanent cases with `node tools/check-retired.js` and `node tools/check-retail-history.js`. The first one restores cars across a map change, tests an occupied bay and repeats a transfer. The second checks three historic pedestrian starts. The separate `node tools/check-logbook.js` decodes the physical dashboard at the mesh level.

## Release records from the frozen exports

Each row completed the data, Mac and browser runners. The journey column gives checks on launch one and on Continue in the same isolated Chrome profile. It covers the story, housing, bus stops and every marked entrance. The two Satchwell doorways share a destination.

| Tag | Tested source | Journey | Entrance pins | Bus stops |
| --- | --- | --- | --- | --- |
| v1.4 | d6f46c9 | 29 + 839 | 73 | 15 |
| v1.5 | 79d64e6 | 29 + 847 | 74 | 15 |
| v1.6 | 499ee8f | 29 + 863 | 76 | 15 |
| v1.7 | 80778fb | 29 + 863 | 76 | 15 |
| v1.8 | c6c69f1 | 29 + 863 | 76 | 15 |

The rejected 1.6 run lost Railway Station behind a search filter. The second candidate fixed that and Train Station. The 1.6 tag also includes the reader at 99c9362. All runtime files and the native source match the test. The share tool re-extracted all three 1.6 ZIPs and compared their contents with that release.

The 1.7 run included 38 self-test reports in the native runner. The earlier fridge test caught an image on the first visit while missing a transparent print after a WebKit reload. The dedicated four-load check is now available as `node tools/check-contact.js --webkit`. The first run of that check on the old code failed, the fixed version passed 242 assertions. Chrome uses four launches. WebKit shares one temporary store across four page loads. These runs never use a player save.

### Longer optional routes

Run `node tools/check-commute.js --browser --coventry` to operate the red car from the Parade, park on campus, walk to the Piazza, return and continue to Broadgate. Its scripted driver uses the road graph and simulated traffic state. Inspect the sixteen frames and trace under `.work/commute`. This is a reproducible trip, with no implication that traffic can never block a drive. Run `node tools/check-railspan.js --traffic` for extra barrier clearance checks. Use `node tools/visits.js --check` from a full checkout to compare the printed list of entrances with the world.

### 1.8 handoff · 31 December 2026

`tools/checkpoint 1.8` first stopped at the stale campus sheet on 061a36d. That export’s comparison drawing omitted the new lots at the Canley boundary. Regenerating the sheet changed one line. A fresh source export at c6c69f1 passed the complete run, including both data passes and 41 named Mac reports in addition to the builder’s launch gate. Browser checks include the full story journey, 15 stops, 76 mapped entrances, cab, delivery, shift, contact strip, kitchen print after reload, water, starter and the WAV desk. Use `node tools/campus-plan.js --check` before a long run. The accepted bundle passed strict code signature verification before replacing the local player.

The first 1.8 packaging pass was unpacked again under a new path containing spaces. The copied app and browser both ran the `strip` scenario, including cancellation while facing away, retrying, the jump, one print in the album, dry bank, walk home and opening the fridge. This is an isolated game session. It does not test consent panels, actual file picker use, compatibility with a different Mac or physical audio output.

- `node tools/check-roadbook.js` passed 223 browser checks of 68 pictures, scrubber, stop links, map marker, enlargement, playback and controls. The journey used 39,002 updates, two reversals, no registered impacts and no sampled excursion of the car centre off the road. The script controls the car by reading its route.
- `node tools/walks.js --check` recomputes 76 routes and 123 service choices. The generator made 667,604 position probes across candidate walks including parked vehicles. `node tools/check-walks.js 29` and `node tools/check-walks.js 54` each passed 318 checks in Chrome. A separate native WebKit view selected Mathematics via U1 and Kasbah via search. The same viewer followed the road book from Chesford to an enlarged Broadgate frame.
- The diary preview gained a check on the last comparison’s address after rapid turns. It passed 472 checks at 1280 pixels in both Chrome and WebKit on the 487-chapter proof. No test result here implies a sustained foreground frame rate. [Performance evidence](docs/PERFORMANCE.md) describes the sampling conditions.

With the final 492 chapters and 172 comparison pairs, the 1280-pixel proof passed 474 checks in each of Chrome and WebKit. The offline reader audit found 1,042 image records, 22 reading routes and 155 contributor profiles. It found no missing local destinations or manuscripts and no pending entries. The last three numbered frames came from the unpacked Mac application with `--self-test title`, `--self-test 'dip=air&clean'` and `--self-test clean`.

## Source handoff · 1 January 2027

An export of 40b2d89 into a separate directory with a space in its name passed the 86 data groups, visitor directory, campus comparison, walking guide and local reference checks. Offline Chrome passed the smoke journey. The Mac app built from that directory and passed its WebKit smoke gate. The directory had no Git history. A publication attempt stopped and the existing reader and index kept their checksums. The Git checkout’s 493-chapter preview passed 474 Chrome checks.

The package rehearsal compared the restructured snapshot and tag v1.8 against the installed app, matching all 154 runtime files in both layouts. All three editions from each layout passed ZIP extraction and file comparisons. The original three distribution ZIPs still matched their checksum list. These local tests do not cover GitHub’s hosted UI or another computer’s launch permissions.
