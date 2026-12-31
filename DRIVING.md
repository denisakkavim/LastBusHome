# Driving and changing buses

Walk forwards from the starting pavement until the Pixo prompt appears. **E** gets in. If the first turn of the key fails, press **I** or keep **W** down. **A** and **D** steer. **S** brakes, then selects reverse. **Space** is the handbrake. **L** cycles the lamps through automatic, on and off. **V** switches view. Stop before pressing **E** to get out.

At a stop press **E**, pick a destination and use **V** for the upper deck. **E** during the ride skips to your chosen stop. Both kerbs now serve the named stop. At University Interchange the U1 and 11 are available from either side. Saving on a bus returns you to a nearby kerb when you continue.

## Reproduce the checks

Run these from the repository root with an existing Node runtime. Playing the game requires none of these steps.

| Command | Coverage |
| --- | --- |
| `node tools/check-driving.js --bays` | Timing, two-ended wall impacts, van contact, a real map lamp, every parked car, ignition and saved controls, live U1, transfers, fast travel during boarding and saved kerbs |
| `node tools/check-tour.js` | Pixo to campus and Coventry station on closed roads with parked cars |
| `node tools/check-cast.js --bus` | People, traffic, roundabouts, vehicle geometry and collisions with other vehicles present |
| `node tools/check-bus.js --commute` | 114 directed pairs and 16 uninterrupted journeys with traffic at four departure times |
| `node tools/check-atlas-world.js` | Road graph, static collisions and pedestrian approaches |

The driving test loads the game scripts directly. It supplies disposable in-memory storage and a minimal list of card buttons so the game's ticket actions run without a browser. It calls the keyboard handler, releases each key through the held-key set and advances simulation time. These tests omit rendering, operating-system key delivery, audio and persistent storage across app launches. See [TESTING.md](TESTING.md) for the wider suite.

## Handling recorded on 31 December 2026

Times are simulated seconds from rest on level tarmac with the engine running. Braking distances are game metres from 30 mph to the first simulation step at or below zero speed, without reaction distance. These are model measurements at 60 simulation updates per second. They describe neither real vehicle specifications nor rendering performance.

| Vehicle | To 30 mph | To 60 mph | Dry stop | Wet stop |
| --- | ---: | ---: | ---: | ---: |
| Pixo | 5.10 | 15.05 | 10.07 | 13.13 |
| Hatchback | 3.50 | 8.47 | 8.85 | 11.56 |
| Estate | 3.18 | 7.23 | 9.13 | 11.92 |
| Taxi | 3.97 | 9.48 | 9.63 | 12.56 |
| Van | 4.82 | 13.57 | 10.56 | 13.75 |

The same measurements at 30 and 120 updates per second differed by less than 0.1 in their respective units. The Pixo stays noticeably slower than the ordinary hatchback. Keep that distinction when tuning `cast.drive`.

## Collision and travel boundaries

- In 210 approaches at seven angles, two directions and three update rates across five vehicles, the furthest nominal bumper corner beyond the plane was 0.083 m. Circular probes retain a little rounding. This sweep checks endpoint geometry against a wall. Narrow posts and high-speed glancing blows merit separate checks.
- The parked-car check tries the first 1/30 second forwards and backwards with the actual static world and nearby vehicles. With `--bays`, all 1,329 vehicles also managed at least 3.4 m from the starting point using straight or turned wheels in one of the two directions. This check holds other vehicles still. It does not test merging into moving traffic.
- The route test reached Coventry via campus after 8,142 game metres. The 16 traffic-enabled commutes ran separately. The new test rides an unskipped U1 from Parade to Upper Parade, then uses skips to exercise every directed adjacent arrival, menu and save point.
- Keep `bus.platforms` as one map entry per stop. `bus.nearest` includes each direction's actual kerb. Compare names when deciding whether a journey changes stops. Saving a stop goal needs coordinates too.
