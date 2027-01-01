# Cannon Park · autumn 2018

[The revised site](CANNON-FIT.md) · [Shop frontage](RETAIL.md) · [The walk from Claycroft](CLAYCROFT.md) · [Campus comparison](../CAMPUS-PLAN.html#cannon)

## Getting there

On foot, take Claycroft Walk then Claycroft Way to the pedestrian refuge on Lynchgate Road. From the 11, follow the front windows north to the white steel canopy. On the map, choose **Cannon Park Shopping Centre** for the doors, or **Cannon Park** for the bus stop. Drivers can turn off Lynchgate Road into the marked bays. Press **E** at the glass doors. Turn right for Tesco and left for Wilko.

**B → The kitty → Read the list** starts a shopping round. Use **F** by the marked shelves. Check each pack feeds the whole flat and stay within the shared pot. Use the checkout to pay. The room plan marks the next stop in mint along the shopping circuit. Leave a side aisle by its open end to rejoin it. Look for cheaper packs later in the day. The campus recording is still in the entrance lobby.

## Evidence and limits

See [Steph’s survey](CANNON-RESEARCH.md) for the dated plans, period tenants, scale, walking times and the parking figures that disagree. The studio commissioned no external assets. All art, text on signs, geometry and stock were drawn in code.

- **Entrance**. The existing entrance in the [transport project sheet](https://static1.1.sqspcdn.com/static/f/504956/6354515/1270048140810/cannon-park.pdf) informed the brick, glazing and white canopy. The separate perspective of a grander scheme illustrates a proposal. The West Midlands planning records describe a flat car park on either side of De Montfort Way. The forecourt is on the Lynchgate Road side. The Spinney divides the two smaller surface lots east of De Montfort Way. The [memorial register](https://www.warmemorialsonline.org.uk/memorial/228705) supports the little field gun in our period. Its finish, carriage, tablet, base and exact position are interpretations. There are no names, story triggers or collectibles on it.
- **Map**. Door direction is inferred from those approaches, the [2018 mall pitch diagram](https://www.readkong.com/page/commercialisation-brochure-2018-8509001) and a [later access guide](https://www.accessable.co.uk/tesco/access-guides/tesco-cannon-park-centre-superstore). The 132 × 64 game-metre interior, signed arcade, bends, corners and all shopfront widths are authored. Exterior wings extend the model to the north and south. Shultern Lane runs between Aldi and the covered centre. De Montfort Way connects it to the southern roundabout. The game compresses the parking areas and the distance to Aldi. The 11’s itinerary and times belong to the game.
- **Shops**. Walk into Tesco, Wilko, Costa or Greggs. Another twelve arcade units have display windows. The 2018 brochure counts 34 retail units. We model a selection and compress the side branches into one covered walk. External fascias advertise tenants and need not coincide with their inside windows. The split-level gym is suggested by its upper windows. Aldi is a separate exterior only, using the scale, cycle stands and knee rail in the [2015 proposal](https://edemocracy.coventry.gov.uk/documents/g10642/Public%20reports%20pack%2005th-Feb-2015%2014.00%20Planning%20Committee.pdf?T=10#page=55).
- **Stories**. The school display, loose trolley, offers, food bank note, prices, messages, savings and shopping lists are fiction. [Wilko’s August 2018 student promotion](https://milled.com/wilko-com/turn-that-student-house-into-a-home-zvmrNsfbl7vOYCQs) informed the selection of practical household goods. No catalogue artwork or product photos are bundled.

## Working on the site

Load `game/approaches.js`, `game/cannon.js`, `game/claycroft.js` and `game/petrol.js` before venues, in that order. Local (0,0) is the threshold. Positive u points left as you enter. Positive v goes indoors. The wrapper shares the building and pin with the paths. `atlas.cannon.yard()` adds parking, foliage and collision to the compiled world. `atlas.cannon.draw(S)` adds shoppers during daytime. The room lives in `game/cannonrooms.js` after academic.js. It preserves the campus reel name and provides the aisle positions to `game/basket.js`. The latter stores choices and pence under `jobs.kitty`.

After changing the plan run these checks from the project root.

```
node tools/check-atlas.js
node tools/check-atlas-world.js
node tools/check-cannon.js
node tools/check-retail-fit.js
node tools/check-claycroft.js --walk
node tools/check-mall.js
node tools/check-rooms.js
node tools/check-basket.js
node tools/check-driving.js --bays
node tools/check-hire.js --commute
node tools/check-bus.js --commute
node tools/check-cannon-bus.js --trace
node tools/check-cannon-bus.js --express
```

For the browser persistence test use `node tools/check-basket.js --browser --route` with locally installed Chrome. Repeatable offline camera positions use the launcher’s test harness.

```
sh tools/shoot stop11 'view=-743.42,-4862.86,.18,-.047,15.18,.17,0,2&clean'
sh tools/shoot canopy 'view=-757.88,-5010.33,1.571,.072,16.48,.24,1,2&clean'
sh tools/shoot wetshops 'view=-757.88,-5010.33,1.571,.072,17.4,.86,0,2&clean'
```

The isolated bus commute checks and a full session after fast travel exercise different traffic. In the first pilot Morgan found the 11 held at Kirby Corner after fast travel even with the commute suite green. The dedicated bus check reproduces that sequence. It uses the normal controller to walk from the stop, enter the mall and reach fruit and veg. The express variant takes the **E** shortcut on board. With Hal’s revised give-way distances, the original staged ride took 5,876 simulation steps in both Node and Chrome. On the later northward trial with the new refuges, the Node ride took 5,796 steps. Traffic can change this count between builds.
