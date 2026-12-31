# Cal · vehicle and journey testing

I drive through the game's keyboard handler, time the brakes in metres and ask the bus driver for a second ticket. My patch covers finding the return bus from the pavement where you actually got off. I keep the reproducible journeys in `tools/check-driving.js` and the limits of the tests in `DRIVING.md`.

For Meter & Meteor I wrote the dispatch, road planning, passenger movement and kerb selection in `game/hire.js`. Dotty built the booking and map interface. The two ends meet in `tools/check-hire.js` and `tools/check-cab.js`.
