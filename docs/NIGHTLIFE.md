# The night shift

Five interiors in `game/nightlife.js` attach to the façades documented in [VENUES.md](VENUES.md). Entrances use each actual game lot and the offset of the door from its centre. Approach from outside and walk forward, or use E. Vialli’s shares its floor with the street. The four clubs and pubs load separately, so their interior layouts can run deeper than the lots. Green exit marks on the room plan lead outside. Press F near the gold dots.

## Where the details came from

* **Vialli’s** on Victoria Terrace. A [2016 student poll](https://thetab.com/2016/11/28/viallis-takes-crown-best-place-eat-night-warwick-warwick-18353) singles out the cheesy chips. [The Boar in 2017](https://theboar.org/2017/08/nightclub-venues-guide/) puts it around the corner from Neon, by the church stop. Choose a topping at the till, watch for 38 on the display, collect the chips and take them back to the curved window. See the reconstruction notes below.
* **Kelsey’s** on High Street. [An interview with the new owner in 2016](https://theboar.org/2016/10/exclusive-details-kelseys-refurbishment-revealed/) describes free pool, a football table and performance stage on the ground floor, and the name Cheap Mondays. I built that floor. The planned rooftop terrace, upper room and basement aren't accessible. The pool prompt runs a single shot, with no free aim.
* **Neon** on Spencer Street. [A student guide](https://www.hercampus.com/school/warwick/guide-warwick-night-life/) describes a front room, main room and upstairs. [The Boar's 2017 account](https://theboar.org/2017/08/nightclub-venues-guide/) describes the change of music between floors. Look for the short entrance area under a beam, the downstairs floor, then the stairs at the back. The glowing arches and curtain are invented echoes of the [Bath Cinema](https://manchesterhistory.net/architecture/1920/bathcinema.html) façade. The interior lettering, lights, dance floor and booths are interpretations.
* **Smack** on Tavistock Street. The [2011 Bar magazine report](https://barmagazine.wordpress.com/2011/07/08/smack-bites-the-restaurant-bar-design-awards/) describes instant photos, black and white and LED lighting. [The 2016 refurb previews](https://theboar.org/2016/09/leamington-nightclub-smack-refurbished/) describe crossed lines and wireframes. These may not all have coexisted. The accounts of which floor had LEDs disagree. I followed [The Boar in 2013](https://theboar.org/2013/10/its-our-party-we-can-do-what-we-want-to/) for the downstairs arrangement. The rig is a slow travelling wave drawn in the game, controlled from the main floor.
* **Shades** on High Street. [The venue description](https://shadesgentlemansclub.co.uk/the-club/) mentions the quieter seating around a stage. [A 2025 student report](https://theboar.org/2025/02/i-would-never-recommend-that-any-girls-go-into-this-industry-in-conversation-with-a-warwick-student-stripper/) describes red lighting and mirrors. That evidence is later than the game. The mirror panels are tinted geometry and the room is staged during preparations before opening. No performances or private rooms are depicted.

## Reconstruction limits

All layouts, stairs, furniture positions, lighting cues and occupants are authored. Both club staircases lead to another space farther back in the room, with 13 visible treads and a smooth walking grade. This avoids stacking two collision floors at the same map position. All five venues stay available around the clock. The dancers at Smack and Neon have individual collision footprints while they are on the floor. Their numbers change through the night, with the centre aisle and stairs kept clear. You can still clip arms and a few decorative people in other interiors. The same dancers appear in [Kasbah](KASBAH-INSIDE.md), along with the opt-in coloured lights. The pool and lighting choices are session effects. Vialli’s saves a partly completed order in `jobs.vialli`, along with the numbers collected and shared. Finds persist through the room journal. No outside imagery, recordings or media were incorporated.

## No. 24 Victoria Terrace

Rae F and Della revisited the shop in af746e8. The map pin and doorway retain their previous game coordinates. The room now occupies the corner under the upper storeys. Its side windows overlook the crossing. The façade supplies the frames and the room supplies the glass line’s collision. Clear sections of the shop windows are openings in the render mesh. Heavy rain can look odd when crossing the threshold.

- [Vialli’s own site](https://www.viallisfastfood.co.uk/) gives the address. [Historic England, list entry 1381540](https://historicengland.org.uk/listing/the-list/list-entry/1381540) informed the curved plan, continuous balcony with figure-of-eight ironwork, column capitals, first-floor French windows and second-floor sashes. The game approximates the length of the return and simplifies the curved lights. It keeps the earlier reconstruction’s red frontage.
- A [July 2018 student account](https://thetab.com/2018/07/09/these-are-all-the-things-youll-undeniably-miss-about-warwick-during-summer-warwick-29907) puts the late rush, order numbers and eating nuggets by the bin together. A [2019 round-up](https://thetab.com/2019/11/10/tried-every-uni-takeaway-uk-root-136492) mentions tickets. The number, electric display and short waiting time are game devices.
- A [2008 customer](https://www.yell.com/biz/viallis-fast-food-restaurant-leamington-spa-4323258/) remembers chocolate shortbread to the right of the desk and hot drinks across the road. We borrowed that arrangement with no guarantee the cabinet was still there a decade later. [All Saints’ NightLight](https://allsaintschurchleamingtonbackup.weebly.com/nightlight.html) supplied the Friday evening invitation. In the game each evening repeats that shift.
- A [later register transcription](https://onlicence.uk/premises/vialli-s-fast-foods-cv31-3d7ff07425) of a licence first issued in 2014 mentions closing seating by 23:00. We used a red rope after eleven as an interpretation. The source cannot establish the precise conditions in autumn 2018.
- Direct photo links were inaccessible during this pass. The menu graphics and prices, placement of the kitchen, bin and stools, apron colours, signs, door, staff and messages are our own. [The archived student comparison](https://archive.thetab.com/uk/student/2017/11/20/coventry-vs-warwick-which-student-night-out-is-better-8131) and [a 2016 night-out guide](https://thetab.com/2016/10/04/where-would-we-be-without-viallis-warwick-15508) describe the walk from Neon and the takeaway’s role in the bus journey.

### Reproduction

`node tools/check-vialli.js` walks through the street door, tests the counter collision, orders, closes Chrome with the ticket held and resumes the order in a fresh process. It also tries premature collection, follows one answer at the bin, walks the marked crossing to NightLight and saves the cup of tea alongside the shared chips. The tool uses the installed Mac Chrome executable, its own offline profile and the game’s separate test save. Reproduce the camera views with the following commands.

```sh
tools/shoot corner 'view=6.5,97,-.98,.125,22,.27,1,2&clean'
tools/shoot ticket 'room=Vialli&at=0,1.85,3.142,-.04&hour=22&clean'
tools/shoot rope 'room=Vialli&at=-2.08564,1.35,3.142,-.06&hour=2.5&clean'
tools/shoot crossing 'room=Vialli&at=.85,2.94,1.00,-.24&hour=23&clean'
```

## Afternoon shift at Neon and Smack

The clubs are open to explore at all hours. These October days repeat the student nights. The shifts below are dramatic timing, with no claim about historical opening hours.

- 03:00–06:00. The work lights come up and the crew clear the floor.
- 06:00–16:00. Lost property. Turn towards the entrance at Neon for the rail and try the ticket.
- 16:00–19:00. Soundcheck. Approach the decks on the main floor, press F and listen. You can test the light rigs for sixteen seconds throughout the day.
- 19:00–03:00. The night card window. Dev and Immy meet at Smack. The floor fills from 20:15, reaching thirty dancers at about 22:09 and thinning out again after about 01:50. People appear directly on their marks. In a crowded room someone waits offstage if Jo has their place.

At Smack, look back towards the entrance and find the height wall. Press F and choose **Stand for a photo**. Make a solo print by day or a group print from seven. **Keep a print** uses a slot on the existing twelve-print roll, independent of the six photographs for Rae. Press X to see it. This album stays in local storage in the current app or browser, separate from the journey file.

[The Boar’s student guide, 2017](https://theboar.org/2017/09/student-guide-warwick-nightlife/) describes the bright chandeliers at Neon and the ritual group photos at Smack. [A March 2017 account in The Tab](https://thetab.com/2017/03/22/coventry-students-go-leam-warwick-21872) places the wall at the entrance. [A 2015 nomination](https://thetab.com/2015/05/21/club-year-nomination-smack-every-tuesday-warwick-8643) describes the photographer. The shape of the height lines, ticket, work lights, flight case and all three friends are artistic interpretations. The curtain, LED and height-wall treatments use different eras of references.

`node tools/check-clubshift.js` checks both floors over all 1,440 game minutes, their four sets of sound cues, arrival clearances and the central aisle. Add `--browser` for the two-launch offline input and album check with the project's isolated Chrome profile. Add `--preview` as well to stop at the group preview, or `--roll` to try the booth with eleven photographs already on file and verify the full-roll guard. The browser tool writes captures under `.work/club-shift/`. For matched views use the following cameras.

```sh
tools/shoot crew 'room=Neon&at=0,1.91,3.12,-.01&hour=15&clean'
tools/shoot friday 'room=Neon&at=0,1.91,3.12,-.01&hour=23&clean'
tools/shoot wall 'room=Smack&at=4.21,4.33,-.02,-.06&hour=22&clean'
```
