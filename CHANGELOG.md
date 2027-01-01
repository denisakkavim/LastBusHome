# Editions
- Survey — offline tool audit, place and model contracts, CGL probe.
- v0.1 — First playable. Three districts, generated streets, crowds, driving, bus rides, basic map and weather.
- v0.4 — Revised central Leamington and campus, eight named venues, nine story scenes with choices, a field recorder, work and nightlife activities, Web Audio, saved progress and bus traffic improvements.
- v0.7 — Searchable regional map, bus overlays and route guidance, free-roam visits, conversation camera, selectable field edit, public monuments, civic clock, new foliage and crowds, weather, shading and post-processing.
- v0.8 — Sculpted red Nissan Pixo, unreliable ignition, working cabin and a second copy of the original street views in the visual archive.
- v0.9 — Double-click Apple silicon app with an original icon, free mouse look, fast travel, offline integration journeys, updated street and rain materials.
- v0.93 — Dated side episode at Sherbourne, photographic roll, station and civic interiors, bus and rail travel.
- v0.95 — Sherbourne courts, transfers, daily life, more travel tests and an app builder that checks the next version before replacing the old one.
- v0.96 — Minicabs, delivery work, lettings and south Leamington. Saves can recover positions whose pavements have moved.
- v0.97 — Shared cab test on Mac and browser, improved indoor focus and short-range interactions.
- v0.99 — Campus rebuilt against a common plan. New MS.01 and MS.02 interiors, hall courts, Library crossing, Kasbah, lake walk, cast, materials and indexed rendering.
- 1.0 — Maths Pond jumping, wading and dry-bank recovery, junction and cab fixes, clearer WMG, improved wet-weather camera, adaptive resolution and tighter control over shared runtime files.
- v1.1 — Connected SU South, SUHQ, Rootes Grocery and the Learning Grid. The Copper Rooms, Curiositea, Terrace Bar and Dirty Duck share playable floor plans. Cannon Park gained four shops and three shared meals. Six academic practicals, a seamless Vialli’s, new stairs and camera work, more sign capacity and roundabout fixes.
- v1.2 — Portable saves, the RaW postscript, Cathedral gallery, late-night tea walk, two aisle seats, four WMG visits, new story compositions, woodland and evening lighting. The Mac and browser checks now both play the jump into Maths Pond.
- v1.3 — Westwood's EMB and Arden, the distant skyline, revised foot and car routes, a full step out of Maths Pond, wet clothes, lit paths by Zeeman, steering and camera recovery, the final radio edit, ground materials and lower first-frame lettering storage.
- v1.4 — Walk back to Lower Avenue with your wages, buy supper, follow the new fingerposts to Zeeman, follow street labels on the map and see past the bus from the Pixo. Working wiper arcs, busier afternoons, All Saints and Bishop Street.
- v1.5 — Realigned Cannon Park, Claycroft, Clarendon Square, Regent Street, East Parade, Earlsdon, Albany Road and the Albany Theatre. Added the Pixo trip counter and repair, delivery customers, time-dependent clubs, a group photograph, the completed night card, improved car recovery across map changes and the walk home.
- v1.6 — Both decks of the U1 and 11, four conversations and a working stop bell. Added the Aardvark, Royal Priors, Jephson Glasshouse, Coventry platforms, pond photos, local postcard export, revised civic architecture and compressed vertex storage.
- v1.7 — Students on Academic Square react to the pond, the bus ticket wallet remembers each journey, and wet shoes sound different. Added steering guidance, barrier collision with save recovery, kitchen print recovery and closer conversations.
- v1.8 — Copy the radio edit to a WAV. Hear the Pixo hesitate and try again. Explore Canley and Spon Street, look up from the bus along the Parade, see through three more entrances and follow revised street directions into South Leamington. Restored driving camera and traffic clearance, improved the field book at small sizes and added an illustrated directory and a single 68-frame journey to the diary.

## Repository handoff · 1 January 2027

The game files and the v1.8 tag are unchanged. The default branch adds a [player’s guide](docs/PLAY.md), a [directory of specialist notes](docs/README.md) and [instructions for contributors](CONTRIBUTING.md). `node tools/check-docs.js` checks the local references. The diary generator protects the published edition when history is missing. `tools/package --check` verifies all three ZIPs without replacing existing archives.

## v1.8.1 · Non-commercial distribution

The Mac, Browser and Studio editions now carry the licence guide and both full licence texts. Packaging checks the signed app and browser copy against the committed terms. Gameplay is unchanged from v1.8.

## v1.9.0 · Touchscreen controls and pedestrian impacts

Walk, look, drive, take a bus, record Jo’s story, pinch the map and take photographs by touch. The [local playtest launcher](docs/TOUCH.md) gives phones and tablets a temporary link and separate preview saves. Changing perspective to frame a photo also leaves walking and driving preferences intact.

The tablet controls sit higher and further in. Adjust their size and reach under **Menu → Controls**. Driving has two steering arrows, separate pedals and a handbrake. Holding the brake keeps the car stopped. Rapid taps on the controls no longer trigger page zoom in the iPad mini playtest.

Driving into a pedestrian knocks them down. You keep control of the accelerator, brakes and steering in both gears. Nearby bystanders react and the person gets up once the car is clear.
