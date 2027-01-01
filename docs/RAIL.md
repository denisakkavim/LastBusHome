# Last Bus Home · The local

Open the map and find **Royal Leamington Spa station**, **Kenilworth railway station** or **Coventry railway station**. Use E at the door. Walk straight ahead, up the stairs at Leamington or Coventry, and press F at the gold marker. A second booking point at each station offers the same destinations.

Choose the next local. **2** changes window seats. **1** skips straight to your selected stop. **Esc** cancels the trip and leaves you at the station you started from. All three have clickable controls. A full journey between Leamington and Coventry pauses at Kenilworth. To explore there, buy the shorter ticket. You can board from either end without progressing the story. A live timed delivery blocks train travel.

## Why October 2018 matters

* [West Midlands Rail Executive](https://www.wmre.org.uk/kenilworth-gets-its-first-train-service-in-more-than-half-a-century-as-new-station-opens/) records the opening of the new Kenilworth station and its hourly shuttle between Leamington and Coventry. [Warwickshire County Council](https://www.warwickshire.gov.uk/news/article/618/first-nuckle-phase-completed-as-trains-run-through-from-coventry-to-nuneaton) dates the change from a single-car Class 153 to the two-car Class 172 and the through Nuneaton service to the following year.
* A [passenger’s photograph from May 2018](https://www.flickr.com/photos/ell-r-brown/40970908685) places the departing local at platform 4 at Leamington. [The Inter City Railway Society magazine, p.35](https://intercityrailwaysociety.org/TRACKS_issues/TRACKS_2018/TRACKS1804.pdf#page=35) documents 153365 in period service. The model has a yellow nose, dark window band, green stripe and doors. Its colours, timings and dimensions are approximations. It can be photographed arriving or waiting in the platform scenes independently of boarding.
* The Leamington model draws on [Historic England’s listing](https://historicengland.org.uk/listing/the-list/list-entry/1390496) for the unequal station wings, entrance bay, cut stone, granite, tiles, curled balusters and paired canopy columns. [Warwickshire Railways](https://www.warwickshirerailways.com/gwr/gwrls884.htm) describes three booking windows, the clock and fare displays. The hall mixes the original design with imagined 2018 details. It compresses the subway and flights of steps into one climb to platform 4.
* Kenilworth’s single platform, footbridges and arched brick frontage are impressions of the rebuilt station. [Our Warwickshire](https://www.ourwarwickshire.org.uk/content/article/pieces-history-new-kenilworth-station) documents the rescue of the glass. The coloured fanlights interpret that story freely. [The Leamington Observer’s opening report](https://leamingtonobserver.co.uk/news/kenilworth-station-welcomes-first-passenger-train-in-more-than-50-years-6111/) gives an eight-minute journey to Coventry. Both legs use eight game minutes here for simplicity.

## How it works

The launcher loads game/railway.js after the Coventry rooms and before world compilation. It registers two interiors, decorates two lots and adds choices at Coventry’s bridge and ticket desk. The wallet hunt remains on its own marker. The game’s existing street trains continue on their own schedules.

A ride is a cancellable cutaway using the outdoor renderer and three connected atlas polylines. Only the camera travels until arrival. A moving window of short, deterministic scenery batches adds fields, houses, vegetation and station furniture for the side view. These details exist only for that shot. The shared town map, lengths, viaducts, Kenilworth station position and platform geometry are artistic approximations. The Kenilworth stop uses the branch crossing of the building’s northing. If the atlas changes, keep a continuous path from the Leamington line through the Leamington branch to the Coventry line.

Ordinary gameplay pauses during the ride. The service is available on demand, including at night, with no fare deduction, timetable simulation, or penalty for cancelling. Each leg plays over 23 seconds. The through journey adds a two-second halt. On a successful street arrival the game advances its clock, increments jobs.rail and saves. Loading a mid-trip save returns to the departure station. The bus passenger, car and timed-job state machines are independent.

## Regression checks

Run from the project root with the existing Node and Chrome tools.

```sh
node tools/check-rooms.js
node tools/check-atlas-world.js
tools/shoot rail rail 960,600
```

The rail test in tools/lens.js uses a controlled frame clock to exercise station approaches, walking to the markers, all six choices, delivery rejection, cancellation, both window views and skipped arrival. Check the result text in the DOM dump in addition to the normal hidden-fault and WebGL checks. To check the unskipped cinematic manually, board for Coventry at Leamington, change seats, let the train stop at Kenilworth, and verify that you arrive outside Coventry with the game clock 16 minutes later.

## Eight minutes

There is an optional errand in the fare case to the right of Leamington’s stairway. Pick up the handwritten slip, look for the old glass at Kenilworth and take the watch. Board the local **from Kenilworth to Coventry**. Finish on the bridge inside Coventry station. A later visit to the fare case reveals the result. The driver, family and dialogue are fictional. The bus race is a narrative choice.

For regression testing, check that a map jump to Coventry before boarding leaves the errand open. Cancelling the train should do the same. Returning to Kenilworth and riding to Coventry, including by skip, must unlock the bridge conversation. Save and reload before inspecting the bridge. Verify the choice persists at the fare case and that Mina’s wallet in Coventry remains a separate activity. The state lives in jobs.clive.
