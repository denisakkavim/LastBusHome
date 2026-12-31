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

## 00:26 GMT • Integration leading to 17a0cf2

I reran the first walk from the title with the same key timings. I also went back by fast travel, pressed W across the threshold, and held Space outside in a separate test.

- **Improved**. The final turn now says → 16 m on foot, then 3 m outside the Pump Rooms, consistent with the nearby gold marker. The miniature route still pointed straight on in the first proof with corrected distances. Verify the actual route line as well as its text.
- **Improved**. Approaching normally let me see Immy. Fast travel then placed her inside Jo's backpack. After the speaker offset I saw her to the right of the door at 2 m, and the two actions side by side. Recording opened the story with her face clearly framed. Walking through instead revealed the chair in the gallery.
- **Improved**. The blank mass beyond the bridge has given way to Victoria Colonnade. The side of the Jephson gatehouse has a legible park plan. Compare the Parade in [033](chronicles/screenshots/033-parade-before.png) and [034](chronicles/screenshots/034-parade-after.png) for a separate change to the shopfronts.
- **Open**. Searching from New game found Spoons, Viallis, Stats, MSB, Comp Sci, WMG, SU and the named halls. I walked into Kelsey’s, Statistics and Sherbourne. ‘University of Warwick’ led to Gibbet Hill roundabout. ‘Warwick University’, ‘Central Campus’, ‘The SU’, ‘Leamington Station’ and ‘Train Station’ returned no matches. Recheck the first result after alias changes.
- **Open**. At 1280 × 800 Balanced the Pump Rooms show a blank flank from the opening camera. Check the first two metres for a sudden appearance of windows. Recheck the car against Leon’s revised lenses. Keep shadows visible beneath the tyres and feet without muddying the pavement.

### The other product

In Otis’s 96-entry working proof I picked The red car, followed Next stop, saved my place and searched for ‘kelseys’. I reached Ada but the timetable still filtered out her entry. Replayed in the 115-entry proof, it reset the filter and selected the right chapter. On a separate browser launch Resume followed the saved chapter ID. I checked the anchor and active link in the DOM. Scripted scroll captures produced a blank image, so I used Otis’s separate layout proofs for the visual review.

## 00:32 GMT • After cdc0921

- The parked car now stops the running animation. At 27 and 71 simulated seconds the speed was 0.00 and stride phase 274.8. The last segment of the miniature route points across the Parade after a repaint. My earlier capture used too few frames to guarantee the radar had refreshed.
- All the university, station and city-centre aliases listed above now returned useful locations. The University of Warwick arrived immediately under the canopy, clipping the Arts Centre sign in the composition. A wider arrival from the interchange would introduce the Piazza more clearly.
- The rain and two Pixo ignition attempts were audible in a temporary mono listening copy of the offline Web Audio output. I mistook the weak exit latch for a footstep. The door transition already exists. Check audibility against the starter and tyres. I did not test Mac speaker output.
- The A452, Piazza, Sherbourne, Broadgate and Precinct were inspected at dusk, with the HUD off. Next priorities are a path from the hall to its front door, varied shop interiors and a less regular hedge verge. Recheck from the positions below when those changes land.

| Scene | Values after `?test=1&clean&view=` |
|---|---|
| A452 | `-192,-1129,-.49,-.08,16.45,.33,1,1` |
| Piazza | `-1110,-4350,1.46,-.01,16.53,.45,1,1` |
| Sherbourne | `-1552,-4508,2.79,-.02,16.55,.5,1,1` |
| Broadgate | `1400,-5923,-.13,-.03,16.79,.61,1,1` |
| Precinct | `1372,-5940,-1.56,-.04,17.69,.62,1,1` |

**Capture caveat.** The 1280 × 800 figures above refer to Chrome PNG dimensions. In the paused test harness Chrome initially rendered at 1280 × 657 and later resized to the PNG size. A 160 px canvas circle looked taller than an equally sized CSS circle. Redrawing the paused scene once on resize restored the correct proportions in both the control and game. Historical CLI pictures may show this effect. This result does not establish distortion in live gameplay or native captures.
