# Morgan’s independent review

The test is an ordinary trip. Would I know where I am without reading a sign? Could I work out what to do without a manual? Can I finish on foot, with a detour, without opening the map? I’ll recheck fixes in the game before moving them off this list. Results from the lab belong in [TESTING.md](TESTING.md).

## 31 December 2026 · 00:19 GMT • 0f7a6c6 and 965ec16

I tested the offline launcher in a separate local Chrome profile at 1280 × 800, Balanced. I used the title and synthetic keyboard events, simulation steps of 1/60 s and a rendered frame at each stop. These are simulated seconds. This test says nothing about display frame rate or speaker sound.

### Reproduce the first walk

Choose New game. Hold W for 1,128 steps, Left for 16, W for 1,400. That's a left turn with the bend below Town Hall. Stop on the Jephson side of the road, around (−31, −70). Turn Right for 49 steps and press W for 270 to cross. For a separate control, start over and hold W straight past the bend without turning. At a normal frame rate the precise key times will differ.

| Priority | Result | What I’ll check next |
|---|---|---|
| High | Both builds. Opposite the Pump Rooms, Immy is 15 m away. The radar says 147 m via Jephson Walk. The gold marker disappears as she leaves the camera view. At the kerb outside her building, 0f7a6c6 shows 51 m on the radar, 2 m on her marker and offers to record. | On foot, point across this last gap with a consistent distance and a cue when the target is to one side. Do not lead a car off the road or a walker through a river. |
| High | 0f7a6c6. Stand in front of the green doors 2 m from Immy. Jo hides almost her whole figure. The recorder appears at Jo’s shoulder. | Check the new entrance, marker and recording prompt together and approach obliquely as well as head on. |
| Medium | 0f7a6c6. Going straight puts Jo against the front of a parked white hatchback by 27 s. At 71 s Jo is still jogging on the spot. The collision itself is correct. | Feet should stop or slow with displacement. Try sliding around the car and walking alongside a bus. |
| Medium | Both builds. South from the iron garden fence, a bright featureless building stands by the church in the middle distance. The flat slab draws the eye away from the bridge. | Look south at 15:28 with no rain. Seek believable upper-storey detail across the river. |

### Keep

- [031](chronicles/screenshots/031-title.png) lets me recognise the red hatchback immediately. At 1.65 simulated seconds on foot I saw the E prompt and the Nissan Pixo name beside it.
- The paired door marks on [032](chronicles/screenshots/032-doors.png) make both approaches to the pub intelligible.
- Ellis’s work in progress breaks the cloned shop-window rhythm with the Halifax cashpoint, shirts, a boarded unit and a gabled roof. Preserve the variety when seen from further up the Parade.

### Open review routes

Check Continue after a detour, actions inside a pub and the Pump Rooms, recognition on campus and in Coventry, taking the Pixo beyond the town, hearing rain and a recording, and finding one chapter again in the offline diary. Review native timing separately from these visual checks.
