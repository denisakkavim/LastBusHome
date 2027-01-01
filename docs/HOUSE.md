# Lower Avenue and The Letting Game

## Finding home

Use **M**, search **Jo’s house**, then visit or fast travel. Press **E** at the green door. Indoors, **F** examines the nearest gold spot. The exit is through the front door. The upstairs landing and rear yard are scenery. The ground floor joins the pavement through a separate interior scene, as in the other houses.

- Read the six hall notes. The household has three tenants, each responsible for one third of the rent in the main story. The notes change as the story progresses.
- Check the ring binders on the editing desk. Read the fridge order, choose ingredients, decide how to cook them at the hob and serve at the table. The three requests cycle, even after a miss. Getting all three right unlocks a sound recording at the desk. Saving a portion earns a series of replies.
- The hob can make tea between meals. The sofa takes you to morning, dusk or the late bus. You can’t sleep through a delivery.
- **B → House hunt** opens *The Letting Game*. Start inside Jo’s house, or use the hall board. Find the windows at **Tara & Co StudentHomes** on Clemens Street and press **F** on foot. Find **Charlotte Street**, use **F** by the TO LET board, then return to the noticeboard inside Jo’s house. **B** can recover the route.
- At the agency, **E** enters the students’ radio set. Use **F** at the bell to continue the hunt from inside. Record the bell, photocopier and keys in any order, then play the three cues at the desk. The framed local plan is drawn from the game’s road segments.
- Four minutes of simulation time cover those three legs. Cards pause the game. Using **T** to change daylight leaves the timer alone. Fast travel remains available. If the deadline passes, open House hunt to hear the result. The piece can be replayed.

The housing subplot is an original student radio satire. Jo’s friends play the voices of two talking signs. The people, prices, properties, dilemma, clock and consequences in the play are fictional. No character represents a real staff member. Choosing an ending changes the domestic scene and the saved play. It never changes the ending of Jo’s main broadcast.

## Research and limits

- The [March 2018 Warwick SU housing list](https://www.warwicksu.com/pageassets/Housing-List-Mar-2018.pdf#page=2) places Tara & Co Student Homes at 21 Clemens Street. The game’s two talking windows, **Keyhole & Kettle** and **Six Weeks Up Front**, belong entirely to the fictional satire. The office set and all listings are inventions. The precise position on the street, frontage and sign colours are artistic approximations.
- [The Boar’s January 2019 report on its November 2018 housing survey](https://theboar.org/2019/01/boar-off-campus-accommodation/) informed the £105 weekly rent and pressure of choosing a place together. The amounts on the board are invented. [Earlier reporting on shared housing](https://theboar.org/2016/09/council-group-look-issues-houses-multiple-occupancy/) also describes student accommodation near the station.
- The period [Warwick District Council design guide, residential waste storage](https://www.warwickdc.gov.uk/download/downloads/id/4782/residential_design_guide.pdf#page=37) describes grey wheelies and red recycling boxes on alternating weeks for many households. It also describes exceptions in town centres. The rota in the hall belongs to these three friends. It does not establish that a given Lower Avenue address had those bins or that schedule.

The existing map has an unnamed five-unit terrace facing west near the station. The centre doorstep uses the same unit width and door offset as the exterior generator. An east-facing rear kitchen fits the main story’s description of morning sun. This house, neighbours, upper floors, dimensions and interiors are invented. The scene gives no real door number.

## Technical notes and repeatable checks

The room, props, interactions and radio game live in `game/house.js`. The map pin uses `rooms.add`. `game.jobs.house` stores the cooking stage, counters and binder. `game.jobs.letting` stores the scene, choices, absolute deadline in `game.time` and current ending. The normal save returns Jo to the pavement, retaining those states. `window.housing` supplies the activities menu, on-foot interaction and outdoor task text. The map and its building generator use the placement in `game/south.js`.

- Run `node tools/check-rooms.js` for an interior collision flood and approach checks, then `node tools/check-atlas-world.js` for world checks.
- Open `Last Bus Home.html?test=1&houseCheck` as a local file or run `sh tools/shoot house houseCheck`. The isolated browser regression in `tools/lens.js` uses movement and interaction controls across the rooms, fast travel between places, and a test save. It covers the delivery guard, recipe cycle, incorrect dish, tea, alarm, save and restore mid-meal and mid-hunt, all four selected endings, a simulated deadline and exit. Inspect the body’s **data-result** and **data-check**. The script invokes audio without certifying what is audible on a particular system.
- Reproduce the kitchen with `?test=1&room=Jo&at=-.19,5.968,-3.10,-.14&clean`, the desk with `?test=1&room=Jo&at=1.16,4.696,-.52,-.184&clean`, the shopfront with `?test=1&view=5.375,304,1.57,.184,15,.27,1,2&clean` and the set with `?test=1&room=Tara&at=.0,.766,3.14,-.151&clean`.

### Measured prop signal

A private headless Chrome check used an isolated 48 kHz mono OfflineAudioContext for the three-cue sequence at the default volume. RMS over 0–0.91 seconds for the bell was 0.006506, over 1.18–2.31 for the copier 0.004039, and over 2.36–3.41 for the keys 0.003363. The final 3.51–4.00 second interval measured zero. This checks the generated signal. Playback still depends on the game volume and the output device.

To reproduce in the console, open the local launcher with `?test=1` and run this before touching the controls. This is a test-only page. Close it after measuring, since its audio graph will point to the offline buffer.

```js
const ac = new OfflineAudioContext(1, 48000 * 4, 48000)
game.audio.unlock(ac)
game.jobs.foley = [0, 1, 2]
const bell = rooms.all.find(a => a.name === 'Tara & Co StudentHomes').spots[0]
bell.actions.find(a => a[0] === 'Play the three cues')[1]()
const data = (await ac.startRendering()).getChannelData(0)
const rms = (a, b) => Math.sqrt(data.slice(a*48000, b*48000).reduce((s, x) => s+x*x, 0) / (48000*(b-a)))
console.log(rms(0,.91), rms(1.18,2.31), rms(2.36,3.41), rms(3.51,4))
```
