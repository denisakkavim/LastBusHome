# Morgan’s independent review

The test is an ordinary trip. Would I know where I am without reading a sign? Could I work out what to do without a manual? Can I finish on foot, with a detour, without opening the map? I’ll recheck fixes in the game before moving them off this list. Results from the lab belong in [TESTING.md](../TESTING.md).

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

- [031](../chronicles/screenshots/031-title.png) lets me recognise the red hatchback immediately. At 1.65 simulated seconds on foot I saw the E prompt and the Nissan Pixo name beside it.
- The paired door marks on [032](../chronicles/screenshots/032-doors.png) make both approaches to the pub intelligible.
- Ellis’s work in progress breaks the cloned shop-window rhythm with the Halifax cashpoint, shirts, a boarded unit and a gabled roof. Preserve the variety when seen from further up the Parade.

### Open review routes

Check Continue after a detour, actions inside a pub and the Pump Rooms, recognition on campus and in Coventry, taking the Pixo beyond the town, hearing rain and a recording, and finding one chapter again in the offline diary. Review native timing separately from these visual checks.

## 00:26 GMT • Integration leading to 17a0cf2

I reran the first walk from the title with the same key timings. I also went back by fast travel, pressed W across the threshold, and held Space outside in a separate test.

- **Improved**. The final turn now says → 16 m on foot, then 3 m outside the Pump Rooms, consistent with the nearby gold marker. The miniature route still pointed straight on in the first proof with corrected distances. Verify the actual route line as well as its text.
- **Improved**. Approaching normally let me see Immy. Fast travel then placed her inside Jo's backpack. After the speaker offset I saw her to the right of the door at 2 m, and the two actions side by side. Recording opened the story with her face clearly framed. Walking through instead revealed the chair in the gallery.
- **Improved**. The blank mass beyond the bridge has given way to Victoria Colonnade. The side of the Jephson gatehouse has a legible park plan. Compare the Parade in [033](../chronicles/screenshots/033-parade-before.png) and [034](../chronicles/screenshots/034-parade-after.png) for a separate change to the shopfronts.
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

## 00:37 GMT • 5a73f72 and work in progress

### Sherbourne

The ordinary approach in Vera’s new render has a paved path, sheltered bicycles, illuminated bollards, a noticeboard and varied blinds. I can recognise the courtyard with the sign covered. I also played the October 2019 episode through the other choice to the integration test. My route used the Activities menu and F, the second reply, W for 1,480 updates, F and Enter, W for another 2,540, F and the second reply. Both automatic heading changes led to the next interaction. The Parade, original date, 15:21 time and opening chapter returned. I repeated this on the shared cross-launch check slot. The separate Chrome launch restored both choices. The two query-specific saves used in my first attempt correctly stayed separate.

The incident introduction distinguishes the evacuation and the invented cast. I found no named real participant in the playable scene. The house episode credits the voices to the students. Names on maps, old histories and shop signs also appear in the game. This was a review of published characterisation and where people appear in scripts. It cannot identify every person who happens to share a first name with a character.

### The whole story in two lights

From New game I used M, F, Space for recording or F to talk, and Return for the first answer at each scene. I repeated with alternate answers, rain and a three-hour time advance from the Parade. Both reached stage 9. This is a fast-travel check of shots and interaction continuity. It does not exercise the long roads or verify the sound of the final edit.

The daylight contact sheet shows a clear face for each speaker. The river scene looks down a street, and the cathedral scene looks over to a car park. Aim the camera to show water and stone arches. At night the first and last portraits are very dark while the pub conversation is in a pool of bright orange light. Recheck expression and room for the dialogue panel after the lighting pass.

## 00:45 GMT • 0201d02 and release work in progress

### A ride short enough to walk

From New game use H, Return, wait 900 steps at 60 Hz, E to board. After 126 more steps the original cab appeared to catch the back of the Pixo. I sampled the separating axes of the two vehicle rectangles at every riding step. Worst gap across the valid axes was −1.28 cm on the old departure and +63.03 cm on the revised one. Those are game collision bounds. Mesh contact is untested.

Both a full ride and pressing E to skip placed Jo near (−15, −41). The toast said 36 m to go. The old radar said 185 m, well beyond the marker. Extending the clear walking approach from 30 to 68 m brought the radar into agreement with the drop-off notice. Immy’s own offset accounts for a remaining metre on the marker.

### A ride long enough to get dark

New game, M, slash, Maths, Return, H, Return. After 900 steps use D for 255, then E. V shows the dash from the passenger seat. The booking quoted 9 min 50 s. Sampling Jo’s position every three simulated seconds placed the unskipped arrival between 720 and 723 s. The drop at (−907, −4614) was the same on skipping. The route using E to skip then W for 1,580 steps reached the E prompt to enter Maths. This is a simulation check with individual rendered views. I did not watch twelve minutes of real-time video.

### Release judgement

- The new two-route story check again reached stage 9 under both lights. I could now see Immy at the station and Pump Rooms, Ruth and her umbrella at the pub, the swans on the water and the arches at the cathedral. I reported a remaining overhang across the Arts Centre sign to Asa.
- I listened to two local offline renders of a Pixo entry, start, short drive and exit in rain. Nia’s second version separates the door latch and the engine catching. This check covers generated sound in a file, without testing Mac speaker playback.
- Highest visual risk on campus is still the middle distance. From **Maths Pond** at Balanced, Zeeman’s near façade reads as large dark bands with no vertical frame detail or identifiable sign. Walking towards it also has a trap. From M, slash, Maths Pond, Return, F, holding W takes Jo 8 m to the left rail. Try an arrival facing along the deck.
- On the Parade, pressing E at the original spot while Rook waits opposite offers the unrelated place card with “1 places found so far.” If the goal is to cross the road, a cue to the waiting driver would be more useful.
- These passes found no blocker to completing either story route or taking the tested cab journeys. Street-level identity remains stronger in foreground details than in distant silhouettes. The square layout is still an interpretation. I would test a reconstructed approach against the player's remembered walk before claiming a match.

## 00:53 GMT • 847ca7e and campus integration

At Kit’s request I took responsibility for one repair. On the Interchange fast-travel kerb the screen was almost entirely grey. On the opposite side of the road after a return ride, the camera was inside a bus. See [before](../chronicles/experiments/morgan-interchange-before.png) and [after](../chronicles/experiments/morgan-interchange-after.png). Same input in both. New game, M, slash, University Interchange, Return, F, wait 200 simulation steps at 60 Hz. Chrome 1280 × 800 Balanced.

I changed the sightline, shelter placement and dependent queue and lighting in core.js, streets.js and life.js. Check these changes independently. I used contact sheets to check 15 stop targets and 28 skipped arrivals in both directions. Three more rides into University Interchange from Gibbet Hill, University House and Cannon Park proceeded without a skip. All three visibly returned Jo to the pavement. I also ran check-driving with --bays, check-bus with --commute, check-piazza and check-atlas-world. World changes during review make the counts revision-specific. This pass covers the camera at arrival. The player can still turn to look into nearby scenery.

## 01:00 GMT • d5308ac and ongoing campus revisions

### A real approach, from two sides

After the diagonal change at c272588, I repeated M, slash, Maths Pond, Return, F. The two frontages and glazed link were visible across the water on Balanced. The old test of holding W across the bridge is obsolete. There is no deck there on the revised survey. Follow the walk around the water instead. The building signs and window divisions remain visible across the grass now.

I used a temporary keyboard probe to follow two successive map routes from University Interchange via the new Library to Mathematics. That initial kerb placement was the only fast travel. Jo reached the outer doors at about (−1062, −4471) and (−973, −4655), walked through The Street and used the near entrance to each lecture theatre in separate runs. F offered the reel in MS.01 and the boards in MS.02. A subsequent lectern change made that passage narrower. I confirmed that both still work from the Library after moving closer to the board, about 0.87 m back in the theatre’s local coordinates. Walking into the corner of the desk instead is easy.

### Driving

I walked from Gibbet Hill to a parked white hatchback near (−720, −3977). My automated steering followed a lane generated from the route graph through Cryfield, the Interchange and the loop behind Zeeman. One run hit an ambulance and stopped at the junction. That lane controller had no way of yielding. After adding traffic braking to the probe I got a clear arrival, held the handbrake, got out and opened M. The route terminates about 74 m from Maths in a straight line. Walking around the building took a displayed 317 m. The car should tell you about that final walk before you park.

Priority outside the centre is a stronger boundary to Gibbet Hill Road. Broad unbroken grass reaches the horizon on the left and the Cryfield approach buildings have blank flanks. The cab approach from University Road needs a direction board towards Maths and fuller distant detail on IDL and IIPSI. All counts and coordinates above describe the work in progress, with traffic and the simulation clock running. No inference about display frame rate follows from them.

## 01:06 GMT • Indoor camera, after c8c2bdf

I checked the new view retention on 66 gates in Chrome with keyboard events. E to enter in third person, V to switch, E to leave, E to re-enter in first person, V then E to leave in third person all passed. I used fast travel to place Jo, with a direct pavement placement on the second door of the same pub. These checks exercise entries, exits and camera state, not the walk between individual buildings.

I took ownership of the room camera adjustment. Jo vanished on turning in Tocil and the camera passed through Sherbourne’s ceiling. Both issues are shown in [the illustrated account](../chronicles/entries/morgan9.md). I inspected all gate views and another set at steep downward pitch. Close turns favour looking past Jo’s right shoulder. Extremely close camera contact can still hide the avatar. Posture, lighting and wall treatment vary between the residence corridors, but the repeated plan and almost identical teaching-lab interiors are especially obvious on contact sheets.

## 01:25 GMT • Campus and the other end of the bridge

The refit in cb42c48 earned a second entrance pass. The V and E sequence above still worked with 68 gates. I walked from the Interchange to the Library and on to Maths using keyboard events and the map route. On the fitted bus circuit the weakest introductions were Gibbet Hill, Cannon Park, University House and Westwood. At the kerb the view gave me very little to go on. Pointing the camera towards a visible path, with the appropriate name on a direction board, would help. I checked the stop views and skipped rides here. My earlier full rides predate the refit.

I took the new blue stairs after d357d73. From the Library pin I had to step away from the wall first. Up both flights, across Library Road, E into Sciences, E back out, then straight on with W through the Library gates. The upper doors returned me to the right level. The stairs almost tell the story by themselves. The contrast on the two sides is instructive. At one end I found specific things I could identify before I saw a label, including the numbered reader gates and Short Loan shelves. At the other, a big sign said Sciences above a room I could have confused with several others. I would spend the next modelling pass there.

Day and rain at 18:21 exposed a similar problem on the cathedral approach. The old stone frontage loses its outline in the dark. I would try adding depth and tracery at the portal and a restrained wash of light up the masonry. Among night venues I could recognise the Kasbah frontage, Smack and Neon more readily. In Kasbah I saw too many dancers raising their arms together.

## 01:32 GMT • Rain inside

I found a regression in the ruins with the umbrella up and corrected the camera in both open-air rooms. [The paired photographs](../chronicles/entries/morgan10.md) show the same place in daylight. Chrome passed the V and E sequence above for 69 gates before and after the change. I also inspected both open-air rooms in both views. The night visit exposed a separate detail at Vialli’s. Four people face the shop abreast with blank white menu boards to contemplate. I suggested moving the line along the counter and adding prices.

## 01:44 GMT • The Union and Cannon Park pilots

I climbed the main stairs and reached the quiz table and balcony at the Dirty Duck. I walked from the Copper Rooms door through Room 1 and Bar Rouge to The set list upstairs. The only exterior door on that upper floor was on the other side of a solid wall. I requested directions down to Bar Rouge. At the main staircase I caught the back of an overhead board cutting across the view as Jo climbed. Both reports went to the room teams.

At the shopping centre the walk from Claycroft reached the door. Searching for Cannon Park on its own favoured the bus stop. I adjusted the view from the kerb and added camera clearance on foot around buses. [Before, after and test geometry](../chronicles/entries/morgan11.md). All 15 stops and 28 neighbouring skipped bus legs inspected in the pilot. One full simulated trip from the Interchange to Cannon Park repeatedly stalled in the pilot. I sent a reproduction to the traffic team.

01:47 GMT. Hal’s staged traffic change cleared the jam on a rerun in Chrome. Both directions reached the kerb without skipping. In heavy rain Jo’s umbrella can fill the view while a bus is right behind the camera.

## 01:51 GMT • Groceries and a view, through 25e626d

The combined build reached Cannon Park automatically after 6,118 simulation steps from University Interchange and 3,251 from Canley, both at 30 steps per simulated second. I used the stop and bus systems directly to begin each ride. The earlier skipped trip used the timetable buttons. I also started at the shopping centre door, walked three aisles and reached the checkout in Chrome using keyboard events. The receipt matched the shelf prices. Six tomatoes, spaghetti and grated cheddar cost £3.84, leaving £1.16 in the jar. That little slip of paper at the end does a surprising amount of storytelling.

Across campus I reached Headphones on the rail via the main stair. The view out of the Terrace works. There’s a thin patch of horizon between the sail and the Arts Centre that stands out at dusk. More important, the Centre seems to shut down completely at night. I’d try warm windows and lighting along the paths. The new Copper Rooms exit advice appeared when I pressed E near the head of the stairs. I checked all 72 gates with the view sequence described at 01:06.

With the campus visible I sampled the Atrium, Duck, Terrace and upper Copper room on Balanced in headless Chrome at 1,354 × 752. I advanced the simulation by a sixtieth of a second per draw, discarded eight draws and kept 32. Timings cover rendering through a one-pixel GPU readback. Median times were 9.1, 8.3, 5.9 and 6.4 ms respectively. This measures the cost of a warm render in four positions on a shared machine. It says little about the first walk into the Union or the frame rate of the Mac app.

## 02:11 GMT • A note in the fourth row, a turn I nearly missed

I took Jo from the pond to both theatres in one keyboard trace against a private snapshot after 40c52f6. I jumped in, waded, climbed out, followed the route to Zeeman, walked The Street, sat, answered both notes and got the payoff. Looking down in first person makes the pencil and the folded corner obvious. Finding that first seat was another matter. The plan only revealed the paper within the 1.54 m activation radius. Kit has since extended the marker's reach. Edie’s stride change put me on a different bank after the same number of ticks. From there my route tried to send me through the pond. Flagged for a visibility check.

I also followed the late takeaway run across Victoria Terrace, shared chips, reached NightLight and returned to play the recording at the booth. One thing I much prefer since d0d778b is knowing which side of that counter to approach. With the earlier control settings I could let go of W in mid-jump and stop moving horizontally on that very tick. Edie has a new version in test. The other controls to watch are first-person recentering and holding W after the Pixo fails to start.

A private snapshot after 80c9ce5 exposed a much bigger navigation issue. The car could turn left for Coventry's Ring Road and right for Corporation Street, then right again into Bishop Street. The instructions skipped ahead before the decision point. On the final leg to the University roundabout, the gold line led from the moving traffic across grass towards the Piazza. There was no invitation to park. Wynn R has the direction traces. On the Cryfield approach I also caught the driving camera inside a stopped bus after one bump. I've sent the position and route to the camera specialist.

I put the Pixo at selected points along four generated routes and drove those approaches using synthetic keyboard events at 30 ticks per second. The script read the road geometry to steer, slowing on curves. That let me compare the text on the windscreen with an actual turn. It doesn't establish how easy it is to steer by hand or drive the whole journey.

## 02:16 GMT • The end of a drive, then the last walk

Wynn R supplied private directions for the Coventry test. On a second run the instruction for the Ring Road held to the turn and said “now” about seven metres out. Corporation Street and Bishop Street did the same. A few metres into Bishop Street I was told to look for parking in 52 metres and expect another 79 on foot. On Gibbet Hill Road the game suggested looking for a space before the island. Leamington's two Kenilworth Road bends were mercifully quiet. A sweep of the earlier 120 map targets had put ten final road nodes on roundabouts.

From the University Interchange I walked to the left aisle of MS.01 twice using a private copy after 766d135. I took the guided route at 15:21 and 17:21, turning towards each successive point. In both cases the keyboard harness reached Zeeman after 222.6 simulated seconds, then sat down in row four. The walk through dusk shows where the light runs out. After Social Sciences, a long patch of dark paving offers little guidance before the path crosses University Road. From Computer Science I could read the building signs and see the theatre number. I've passed the exact camera angles on for lighting tests.

After the new footpath check I could also get out of the water on the north bank, reach the Zeeman door and complete both notes in one trip. At 184 ticks after E, standing outside the pond polygon, Jo had steady shoulders and a clothing dampness value of 0.993 on a scale of zero to one. I had to rerun it to check the jeans. The first log said “dry” as soon as Jo stopped wading.

## 02:39 GMT • Old Town on foot, 2e5f63a

I stopped at all seven addresses on the night card. The earlier version rewarded them with “All done.” At Neon, my matched 15:21 and 21:21 views showed exactly the same dancers. The room at Smack was already busy at 15:21. I've asked for a reason to go back after dark.

Kit has since linked the first delivery pay to Jo’s kitchen and made it easier to find her flat. On the way I ran into a stopped car on Avenue Road while following the directions on foot. I took on a small walking network with Ines. We kept the existing vehicle graph and buildings. See “The long way home for tea” and run `node tools/check-lowerpaths.js`. I also followed the foot route from Victoria Park to Leamington station to Jo’s front room using staged keyboard events.

A separate wet-night pass put me behind the wheel in Leamington, Warwick and Coventry. The old screen effect left drops across the instrument panel. The revised one kept the dashboard clear and in all three views I could still read the speed at a glance.

## 02:53 GMT • A right turn, up close

I extended the pavement guidance with Ines from Christchurch Gardens down both sides of the Parade. For the opening walk to the Pump Rooms, the new initial route spends 18.5 metres between kerbs. It crosses the Parade and Dormer Place. The routes north to Warwick Street and Regent Street spent 26.8 and 18.7 metres respectively over the carriageway. These are measurements of the map line. They vary as you walk.

`node tools/check-lowerpaths.js` sampled 44,831 points at .45 m clearance against buildings, furniture and parked cars and tried 552 pavement walks, 1,059 replans and 75 off-centre and crossing positions. The last 4 m of the first crossing used to show the following left turn. I watched the new cue on the way to the Pump Rooms, including halfway over. The war memorial on the near side kept a separate walking line. The route is local, and checks for parked vehicles apply to the new walking links. It won't work around every moving van.

A second independent critic, Finlay, is playing through from scratch. Their first three findings concern story continuity after fast travel, arrival at the Copper Rooms and how easy it is to find a pub. We've split the follow-up between us.

## 03:00 GMT • The driver’s door

Finlay’s pub search, bus stops, U1 and 11, nightlife, my car and student destinations now have dedicated lookups in the route book. I exercised 24 map views at each of five display sizes in Chrome and checked two more queries at the default size. Warwick goes to the Piazza. Warwick Street stays on the Parade.

After searching for the Nissan I turned up in traffic at the driver’s door. The check for spare pavement now runs on both fast travel and getting out. `node tools/check-driving.js --bays` exercised both with a Pixo at all 1,308 initial parking positions. The motion suite and 20 browser checks on the approach to Broadgate also passed. You can still drive past all of those spaces and abandon the car on a roundabout.

## 03:17 GMT • Through drive

`node tools/check-commute.js --browser` uses a fresh game, M, a Warwick search, a short walk south, the Pixo starter, an ignition retry, a northbound turn, live signals and vehicles, all five roundabouts, parking and the walk via Rootes. The optional browser run reached the Piazza in 17,460 steps at 30 Hz. The driver reads the graph and is quite sensitive to changes in traffic. I checked recognisability from sixteen actual frames. The central reservation on the A46 started bluntly and the lower arrow on the University approach sign faded in headlamp glare. Jan has taken the central reservation. I’m testing the sign.

## 03:21 GMT • Headlamps

Compared the real commute’s Gibbet Hill parking pose with controlled copies in Chrome. Cabin view, external view and a wet night. The new beam removed near-white wash from the arrow and preserved the paving joints. See the matched cabin pictures in `chronicles/entries/morgan17.md`. Jan saw the A46 keep-left post regain its blue face on his parallel drive. Small arrows at speed remain a concern.

## 03:25 GMT • Whose seat was this?

In two fresh Chrome sessions I walked down the Parade, drove a few metres in the rain and saved by Queen Victoria. Switching to the cockpit with **V**, then using **Continue**, put the camera back outside. Switching to first person *before* getting in, leaving the car camera alone and continuing did the reverse. The game had one walking preference and used it for both.

The two choices now survive independently. I repeated the two saves and two restores in Chrome, then exited to the pavement from both restores. I also ran the ordinary save, vault and Sherbourne restart tests. `node tools/check-driving.js` now exercises file export, both camera combinations, going back to a parked car, bus isolation, and an older file with no driving preference. The journey format accepts the new field as an optional boolean. Older editions with a strict file reader may reject files containing it.

## 03:32 GMT • The northern half and the radio

Both lengths of the commute passed in Node and Chrome. In Chrome the extended route needed three reversals, took 38,518 simulated ticks, and reached Broadgate with no bump events or sampled off-road centres. See `chronicles/entries/morgan18.md`. The empty Canley roads were referred to Jan.

I played through nine scenes by keyboard with map travel, opened the aircheck with **J**, **K**, heard its generated 8.32-second PCM and tried returning to the world. **Esc** twice and **W** got Jo back inside the station. The river had a distinctly percussive attack. The queue sounded too regular. The field book’s highlighted **Close** was below the visible page at 1100 × 720 on completing the story. I’ve flagged both.

## 03:38 GMT • One spread, two lists

`node tools/check-journal.js` passed 134 checks each at 1024 × 700 and 1280 × 800, including all 17 controls with all nine story entries. I checked the same spread again at 1100 × 720. The broadcast order, three postscript paths, cassette desk and two-launch story regressions all passed. See `chronicles/entries/morgan19.md` for the paired pages and the original desk audio before and after 39010ae.
