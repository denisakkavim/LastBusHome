# Public rooms off the Parade

Sal · Mill Weir Studio · 31 December 2026

Use **M** to find Royal Pump Rooms, All Saints Church or Town Hall. At the door, press **E** or walk in. Gold dots on the plan mark objects. **F** inspects them. The listening walk can start at any of its three objects. It runs independently of the principal story and works in free roam.

## Evidence and interpretation

**Royal Pump Rooms**. [Historic England’s listing](https://historicengland.org.uk/listing/the-list/list-entry/1381439) informs the seven bays, ceiling roses and balconies, brick arcade and roof trusses in the former baths, and octagonal Turkish room with two rose windows. [The gallery](https://www.warwickdc.gov.uk/royalpumprooms/info/17/galleries) describes how a pool and changing spaces became display areas. The [district’s account of the arts venues](https://www.warwickdc.gov.uk/download/downloads/id/5748/warwick_district_council_-_creative_sector_-_bop_consulting.pdf#page=19) places the gallery, library and café here. I combined these clues in a short route through a much larger complex. Only a library returns counter and café counter stand in for those services. The painting sequence, bath chair display, coloured glass and signage are original designs. There is no claim that these works hung here in 2018.

**All Saints Church**. [Historic England’s description](https://historicengland.org.uk/listing/the-list/list-entry/1381145) guides the west balcony, grouped stone columns, pointed arches, hammer beams, apse lights, organ and carved screen. The [parish](https://www.allsaintschurchleamington.org.uk/about-all-saints.html) documents its café. Its exact position and service in autumn 2018 are uncertain. I compressed the nave, represented the stalls and chancel in outline and invented the glazing pattern and candle stand. Private rooms are omitted.

**Town Hall**. The [council’s 2018–19 hire booklet](https://www.warwickdc.gov.uk/royalspacentre/download/downloads/id/73/town_hall_hire_information_20182019.pdf) distinguishes the large Assembly Hall and the Council Chamber and places a Warwick study centre downstairs. The [venue description](https://www.warwickdc.gov.uk/royalspacentre/info/41/the_town_hall) places the chamber at the head of the stairs and describes the decorated ceiling, stained glass, fireplace and panelling. In the game the stairs lead to two reduced rooms on either side of a clock. The fireplace, furniture layout, event, clock and clerk are interpretations. Office accommodation, the lift and the viewing gallery are omitted.

**Learning Grid Leamington**. [The Boar reported in 2013](https://theboar.org/2013/11/leamington-learning-grid-anniversary/) that this Warwick space on the ground floor housed desks, PCs and a meeting room. [Students recommended booking there in April 2018](https://theboar.org/2018/04/best-places-study-campus-in-term-3/). A small study room to the left of the stairs stands for the Grid. Desk colours, arrangement, audio editing exercise and availability of the spare PC are fictional. No opening times or access restrictions are simulated.

The sources above are for readers. No source images, recordings or remote services are needed by the game. World doors use the atlas lots. Interiors use their own local metres and can extend beyond the exterior footprints. These are playable interpretations, with no surveyed dimensions or verified plans of visitor routes.

## Mechanics and handoff

* In game/civic.js, register projects a door onto the centre of each existing façade. Bath chair, café dresser and clerk’s desk contribute short synthesised effects to Agnes’s reel. Three cuts unlock the PC downstairs at the Town Hall. The three edits reorder the sounds. No microphone or recordings are used.
* Saved job keys are publicRooms (unique cut indices), gridEdit (last ordering) and litCandle (the votive light). The common save system restores players outside the building. Clock hands follow game time. The stair surface interpolates below the treads.
* Run `node tools/check-rooms.js` for geometrical reachability. `node tools/check-civic.js` runs a separate local headless Chrome session under .work/sal. It searches the map, fast travels, enters the three spaces, walks to objects with movement keys, submits recordings, accepts directions, tries an edit and lights the candle. It saves and reloads at each stop, including the desk. It checks UI and state, without evaluating sound quality.
* Reproduce views with `tools/shoot` by passing a name and one of the following arguments. Keep each query in single quotes. Each tuple is local x, z, yaw and pitch.

      room=Royal%20Pump&at=1.56,10.6,3.15,.015&clean
      room=Royal%20Pump&at=-.1,26.72,3.10,.56&clean
      room=All%20Saints&at=0,3.4,3.14,.13&clean
      room=Town%20Hall&at=0,1.35,3.14,.13&clean
      room=Town%20Hall&at=7.924,13.02,3.14,.112&clean
      room=Town%20Hall&at=-8.084,13.066,3.14,.112&clean
      room=Town%20Hall&at=6.04,1.39,2.18,-.116&clean
