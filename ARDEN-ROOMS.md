# Arden at Westwood

The playable room in `game/ardenrooms.js` begins at the main block in `game/remaining.js`. Load it after `game/academic.js`. The doorway follows the centre of the lot’s front edge, so rotating or moving the lot carries the interior and its pin along.

## What the photographs establish

- The [Arden delegate guide filed with Warwick’s 2014–15 mathematics events](https://warwick.ac.uk/fac/sci/maths/research/events/2014-15/nonsymposium/25bcc/arden.pdf#page=1) shows the reception desk, central sign, glazed openings, pale piers, split-height counter, dark carpet with green loops, white table, chairs and a bright stool. The game borrows those details. Its luggage area, printer and late porter are also informed by the guide. The receptionist hands over to the porter at 23.00, with day staff returning at 07.00. The guide lists bar service from 12.00 to 14.00 and from 17.30 until late. We chose midnight as the cut-off. The switch in staff is immediate. Both public lounges remain available at other times.
- An [earlier University delegate leaflet, page 2](https://warwick.ac.uk/fac/soc/economics/staff/mmiller/esrcproffellows/summer2007/arden1.pdf#page=2) shows red upholstered seats under blinds beside a drinks machine, light flooring and a timber lounge bar with darker chairs and a red carpet.
- The [conference guide, page 18](https://warwick.ac.uk/fac/arts/ccs/conference/information/wc_.2.pdf#page=18) shows the relationship of reception, business centre, meeting rooms and lounge bar. These are public reference links. All game geometry, lettering, patterns and figures are drawn locally.

## What the game changes

The delegate photographs pre-date October 2018. The exact furnishings on that date are unverified. The 18 × 15.4 game-metre interior compresses the walk from reception to the bar and turns the windows to the other side. Its exterior views are small stage sets. The bedroom, teaching and dining wings are closed. It is possible to reach reception, the business printer, the coffee lounge and the bar through a single door. The loading point on return from a save is outside.

The porter, father, daughter and change to the breakfast programme are fictional. In first or third person, press E at the main door and F at each gold spot. The two slips work in either order. Print a copy, take down the change from the studio and bring them to the desk. The printer, drinks machine and telephone have synthesised effects. The booked time appears at the desk and the player can test the double ring. This is a narrative booking with no timed call. State travels under `jobs.arden` in the journey file.

## Repeatable checks

- `node tools/check-arden.js` samples two connected routes through the room at intervals of at most 10 cm. It checks public access, both clue orders, correction of both wrong answers, the drink, saves midway and at completion, portable file round trips, return through the door and collision-free exit. It also checks ten sample times across the change of desk staff and bar service.
- `node tools/check-arden.js --browser` adds a local Chrome check using the game keyboard handlers, dialogue buttons, renderer and reload logic. After fast travel to the pin, this pass sends W key events and steers the camera towards each waypoint. Motion uses fixed 1/30-second simulation updates. The count of updates is independent of rendering speed. This check does not test mouse input.
- `node tools/check-rooms.js` checks all registered rooms and their interactions.

Early captures used a staged file launcher. The final lounge bar pair used the live launcher scripts, at 15.30 and 17.45. All were taken in installed Chrome at 1320 × 840, detail 2, rain 0.21, first person. Other views below use 15.30 game time. Poses are local to the doorway. Add the room yaw to the listed angle. Apply `rooms.worldPoint(room,x,z)` for world coordinates. In the last view use F and press the drinks button, then advance 60 steps of 16 ms.

| View | x | z | Yaw | Pitch |
| --- | ---: | ---: | ---: | ---: |
| Reception | 1.175 | 0.420 | 3.490 | −0.141 |
| Coffee lounge | 4.769 | 4.127 | 3.015 | −0.098 |
| Lounge bar | 2.360 | 12.750 | 4.736 | −0.079 |
| Drinks machine before and after | 4.481 | 7.618 | 4.191 | −0.241 |

Priya W, 31 December 2026
