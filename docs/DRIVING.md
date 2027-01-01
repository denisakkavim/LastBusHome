# Driving and changing buses

Walk forwards from the starting pavement until the red Nissan Pixo prompt appears. **E** gets in and turns the key. If the starter clicks, wait for the retry prompt and press **I**. Holding **W** cannot restart a failed engine.

For a first trip to campus, press **M**, then **/** and type “Warwick”. Press **Return** to select the Piazza and **Return** again to set the route. The Pixo faces south. Use **W** to pull away. Slow to 10 mph for the U-turn on the Parade. At **Turn when clear**, wait for a gap and steer right with **D**.

At **Find parking**, pull in by the kerb, stop and press **E** to get out. Follow the walking route to the Piazza. Search “my car” to return, then “Coventry” for Broadgate.

**W** accelerates. **A** and **D** steer. **S** brakes, then selects reverse. **Space** is the handbrake. **L** cycles the lamps through automatic, on and off. **V** switches view. Driving and walking remember separate camera choices.

On the [touch preview](TOUCH.md), hold or slide between the steering arrows. The tall pedal accelerates. Hold the short pedal to brake, then lift and press again to reverse.

You control the brakes in both gears. You can run pedestrians over, including while turning or reversing. A collision knocks them down and the car keeps moving. People get back up once the car is clear. If you’ve parked over someone or blocked their way back to a meeting place, move the car to let them resume.

At a stop press **E**, pick a destination and use **V** for the upper deck. **F** starts a conversation. If you promise to wake someone, ring the bell with **G** in the final 100 metres. **E** skips both the favour and the rest of the ride. At University Interchange the U1 and 11 are available from either side. Saving on a bus returns you to a nearby kerb when you continue.

## Reproduce the checks

Run these from the repository root with an existing Node runtime. Playing the game requires none of these steps.

| Command | Coverage |
| --- | --- |
| `node tools/check-driving.js --bays` | Timing, two-ended wall impacts, van contact, a real map lamp, every parked car, ignition and saved controls, live U1, transfers, fast travel during boarding and saved kerbs |
| `node tools/check-walkers.js` | Compare impacts and near misses against an empty road, then check turning, recovery, parked cars and walking detours |
| `node tools/check-street-folk.js` | Scheduled and named pedestrian positions, club and bus queues, delivery customers and the Maths lawn |
| `tools/shoot impact-walker impactWalker` | Drive through a staged encounter on the Parade, stop using the handbrake and check recovery |
| `node tools/check-tour.js` | Pixo to campus and Coventry station on closed roads with parked cars |
| `node tools/check-commute.js` | Optional Pixo trip from the Parade to the Piazza with traffic and a final walk |
| `node tools/check-commute.js --coventry --browser` | Optional extended trip via campus and Canley to Broadgate in installed Chrome, with comparison frames |
| `node tools/check-cast.js --bus` | People, traffic, roundabouts, vehicle geometry and collisions with other vehicles present |
| `node tools/check-bus.js --commute` | 114 directed pairs and 16 uninterrupted journeys with traffic at four departure times |
| `node tools/check-atlas-world.js` | Road graph, static collisions and pedestrian approaches |

For a fixed camera on the Parade, run `tools/shoot contact 'impactWalker=fall&clean'`. Replace `fall` with `approach`, `down`, `rise` or `recovered` for the other frames.

The driving test loads the game scripts directly. It supplies disposable in-memory storage and a minimal list of card buttons so the game's ticket actions run without a browser. It calls the keyboard handler, releases each key through the held-key set and advances simulation time. Node-only checks omit rendering, operating-system key delivery, audio and persistent storage across app launches. The optional commute driver uses the road graph, nearby walkers and traffic data to choose its own inputs. The trip fails on any pedestrian hit. Even in Chrome it advances simulated time, so elapsed seconds do not measure frame rate. See [TESTING.md](../TESTING.md) for the wider suite.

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
- The parked-car check tries the first 1/30 second forwards and backwards with the actual static world and nearby vehicles. With `--bays`, every parked car must also manage at least 3.4 m from the starting point using straight or turned wheels in one of the two directions. This check holds other vehicles still. It does not test merging into moving traffic.
- The route test reached Coventry via campus after 8,142 game metres. The 16 traffic-enabled commutes ran separately. The new test rides an unskipped U1 from Parade to Upper Parade, then uses skips to exercise every directed adjacent arrival, menu and save point.
- Keep `bus.platforms` as one map entry per stop. `bus.nearest` includes each direction's actual kerb. Compare names when deciding whether a journey changes stops. Saving a stop goal needs coordinates too.
