# Meter & Meteor

A fictional private hire firm on the student radio station’s account. The game works out a fare for the simulated road journey. The station pays it in full. Jo keeps every pound of her shift money. There is no external booking or payment system.

## Call for a car

1. Stand outside on foot. Press **M** and **/**. Type a destination such as *The Piazza* and press **Enter** to leave the search field.
2. Press **H** or select **Book cab**. The slip gives the driver's callsign, car colour, registration, pickup street, both walking distances, estimated drive and fare. Check the drop as well as the destination. A car cannot get to every door.
3. Choose **Book cab** to confirm. Follow the gold route to the pickup. **H** reviews the booking and lets you cancel until you board. Walking well away can release the car.
4. Match the plate. Once the car stops, stand beside it and press **E**. Press **V** for a passenger view. **M** shows the road journey. Stay in the car for the drive or press **E** again to skip to the far kerb.
5. Walk the final stretch. Continuing a mid-ride save puts you back on foot at a nearby kerb. A live cab is never stored inside a save.

**H** in the street quotes your pinned destination directly. Without a suitable route it offers nearby choices, the last named booking and the map. **B** opens the same service from After hours. Calls are unavailable during timed deliveries. A very short trip, a blocked dispatch lane or a place without an accessible kerb can prevent a booking. The normal map, fast travel and buses remain available.

## Under the bonnet

- [Dispatch slip](../game/cab.js) and [styling](../game/cab.css) use the same menu input and colours as the rest of the game. The strip uses the route’s current distance and phase. Its clock estimates real play time. Traffic and lights can delay the car. The quoted walks measure distance from point to kerb and can underestimate detours around obstacles.
- [Route book](../game/atlas-ui.js) offers **H** for the current selection, marks an approaching car on the street map and draws the actual remaining road path when you select the booked destination in transit.
- [Car service](../game/hire.js) selects the two kerbs and drives the car. [Core](../game/core.js) directs controls, camera and simulation to the passenger or the pedestrian. [Saves](../game/save.js) record the position and route.
- The game’s compressed distances, time estimates and prices are inventions for play. Callsigns, plates and dialogue are fictional.

Run `node tools/check-cab.js` for the keyboard, mouse, walk, arrival, passenger view, booking desk, cancel, skip, last-stop save, empty search and delivery guards. It uses the installed Chrome with a separate offline profile under `.work/dispatch`. Add one of `--quote`, `--pickup`, `--ride`, `--inside` to capture that stage. The test controls the camera heading for the crossing and advances the simulation in fixed steps. It does not measure performance or test the entire unskipped drive. See `tools/check-hire.js` for the road simulation.
