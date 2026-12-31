# A shift and a supper

Choose **F** outside Vialli’s, Gourmet Food Kitchen or The Dirty Duck, then take the first option. Deliver to Victoria Park, Pool Meadow or Lakeside respectively within 210 seconds. On the first £9, open **B** and look for Home. The meal is optional.

A shift still pays automatically within 14 metres. On foot, walk up to the person waving to see the bag change hands. Payment and the customer's reply share the top right of the screen for five seconds. If you stop before reaching the customer, the handoff completes at 6.2 seconds. It is immediate in a vehicle. There is no physical simulation of passing food between hands or of getting out to meet a driver.

The existing `jobs.run`, `jobs.left` and `jobs.pay` fields travel with the save. `game/delivery.js` rebuilds a pending order from them. The reply, gesture and short walk away are transient. All three customers and the deliveries are fictional.

## Pool Meadow on Fairfax Street

- [Geograph, 2015](https://www.geograph.org.uk/photo/4451963) puts an entrance on the southeast corner facing Fairfax Street. The game keeps its established door on the southern elevation, closer to the middle. It is a single compressed frontage.
- [Coventry City Council, page 14](https://www.coventry.gov.uk/downloads/file/34387/public_realm_improvement_project_-_marc_daley_coventry_city_council.pdf#page=14) identifies a pale pediment, blue and orange badge, brickwork, orange-framed entrance and paved approach in the existing building. The adjacent illustration shows later proposals. We could read the indexed photograph description. Direct preview failed.
- [The 2009 caption](https://www.geograph.org.uk/photo/1227722) records the name across the portico. [AccessAble](https://www.accessable.co.uk/coventry-university/access-guides/route-from-coventry-bus-station-to-cu-coventry-mile-lane) describes tactile strips on the approach. The exact paving pattern in 2018 is uncertain.
- [PA’s World](https://pasworlduk.wixsite.com/pasworlduk) places the internet café at Kiosk 1 and dates the business to 2007. The sign and computers are an exterior interpretation. It has no separate interior.

Dimensions, roof, column spacing, simplified bus symbol, fonts, timetable graphics and kiosk position are our own. The station interior and bus routes retain their previous approximations.

## Replaying the routes

Run `node tools/check-dispatch.js` on a Mac with the same Chrome and Node as the rest of the studio tests. The test uses a disposable profile inside `.work/dispatch`. It opens the real launcher through a temporary page with test controls added, searches each restaurant, accepts work, saves mid-shift, restarts the browser, follows the plotted route with the walking controller, tests both cameras, exchanges food and verifies the wage after another load. It also checks a failed shift. Movement updates run at a fixed 1/30 second per step. These are game-clock measurements.

For a visual check, append `--1 --clip=ring` for the Pool Meadow approach, then `--1 --clip=gift` for the exchange. Outputs go to `.work/dispatch`. Select `--0` for Victoria Park or `--2` for Lakeside. Frame capture uses a single fresh walk.
