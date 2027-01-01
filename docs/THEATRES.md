# Two theatres on The Street

Search the map for **Mathematics**, **Zeeman**, **MS01** or **MS02**. Both rooms are inside the Zeeman Building. Go in through the sliding doors, walk down The Street, then turn right beyond the lift for MS.01 or carry on past the striped wall to MS.02. Either theatre has two ground-floor doors and stepped aisles. Approach the middle of the stage and press **F** to slide the boards. The Mathematics campus recording is in MS.01.

## What is grounded in evidence

- Warwick's [ground floor plan](https://warwick.ac.uk/fac/sci/maths/currentstudents/induction/ground_floor.pdf) and the [Mathematics handbook, p. 23](https://warwick.ac.uk/fac/sci/maths/currentstudents/teaching/handbook.pdf#page=23) put the theatres on the same side of the atrium. MS.01 fans out at an angle. MS.02 is further along, with its board wall roughly parallel to The Street. The game follows this arrangement.
- Warwick's AV records for [MS.01](https://warwick.ac.uk/services/idg/services-support/av/lecturerooms/roominformation/ms01/) and [MS.02](https://warwick.ac.uk/services/idg/services-support/av/lecturerooms/roominformation/ms02/) give capacities of 270 and 370. The [May 2018 Physics minutes](https://warwick.ac.uk/fac/sci/physics/current/teach/studentvoice/sslcacpts/sslc_acpoints_18_05_10.pdf) independently support 270 for MS.01. Both theatres have a lectern, projector, computer, chalkboard and whiteboard provision. Current AV lists include later technology, so the game uses selected period-plausible equipment.
- [Warwick Wiki on MS.02](https://warwick-wiki.containers.uwcs.co.uk/wiki/MS.02) describes three pairs of green boards with a wider middle pair, white panels behind, a wall whiteboard, two document cameras and two ground-floor entrances. The [2019 student account](https://thetab.com/2019/10/18/i-swapped-lectures-with-a-stem-student-and-wow-you-guys-have-it-rough-warwick-35279) informed the high rake, hand-written notes and scattered electronic devices.
- [The foyer in 2011](https://commons.wikimedia.org/wiki/File:Maths_foyer,_Warwick_University.jpg) and the [gallery record](https://www.waddingtoncustot.com/artists/ian-davenport/works/warwick/) informed the skylights, galleries and scale of the wall of stripes. The stripe pattern in the game is newly generated.

## What is interpreted

The interiors use a separate local plan. Their dimensions are independent of the outdoor footprint. The models contain 270 and 370 seats in 12 and 14 rows. The totals match the listings. Row distribution, seat fabric, colours, stage details, panel sizes, aisle widths, lighting, notices and the number of boards in MS.01 are interpretations. The specific white square with blue lettering follows the player's memory. The upper galleries, lift and upper-level entrances are scenery. The accessible routes are the ground-floor doors and the aisles inside the two theatres.

## For the next developer

`game/theatres.js` extends the original Mathematics room in `game/academic.js`. Its entrance, map destination and campus recording stay intact. Both theatres share one room transition, walkable floor and save system. Each theatre uses a polar grid centred 15 game metres behind its chalkboards. Two half-height treads separate adjacent rows. Every writing shelf and seat bank follows the same curve. The renderer batches each arc finish per theatre.

`maths.theatres` supplies both sets of seats. Every seat in `maths.theatreSeating` is in the Mathematics room's local frame, with floor height `y`, facing angle `yaw`, and zero-based row and column. Use `rooms.worldPoint` only when crossing from this room to the wider world. The room code and entry points should move together when the campus changes.

Run the checks from the repository root.

```sh
node tools/check-theatres.js
node tools/check-rooms.js
sh tools/shoot zeeman-walk theatres
sh tools/shoot zeeman-street 'room=Mathematics&at=1,8.1,3.68,0.08&clean'
sh tools/shoot zeeman-one 'room=Mathematics&at=-20.70,10.71,2.06,-0.23&clean'
sh tools/shoot zeeman-two 'room=Mathematics&at=-20.96,34.44,1.874,-0.205&clean'
sh tools/shoot zeeman-bank 'room=Mathematics&at=-8.46,39,4.712,0.205&clean'
```

The first check flood-fills the actual collision plan on a quarter-metre grid. The browser test fast travels to the pin, walks through the main door, records in MS.01, checks persistence across a save and load at MS.02, moves the boards, climbs an inner aisle and walks out. It uses an isolated test save. The camera checks reproduce fixed views independently of the campus's global coordinates.

## Row four

Follow the nearer central aisle from the board. A gold marker appears on the plan within twelve metres and the seat responds to **F** within 1.54 m. Choose **Sit down**, use **V** for the other view, **Q** to face the chalkboard, and **F** to look at the desk. Get up with **E** or move. Each reply is remembered, even if you visit in the opposite order. The pair of notes, the class register and the row number are fiction.

Run `tools/shoot row aisle` to approach both chairs on foot, swap cameras, turn, read, stand up, save and reload. The same `aisle` argument works in the Mac self-test. Frame recipes for chrome include `aisle=third&clean`, `aisle=first&clean` and `aisle=together`.
