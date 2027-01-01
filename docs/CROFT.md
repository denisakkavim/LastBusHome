# Croft Road, Coventry · October 2018

Lou E, Mar E and Denby R · 31 December 2026

## What survives in the records

The old Coventry IKEA is a useful marker for this exact period. The [February 2021 cabinet report, §1.11](https://edemocracy.coventry.gov.uk/documents/g12248/Public%20reports%20pack%2023rd-Feb-2021%2010.00%20Cabinet.pdf?T=10#page=105) dates it to 2007 and records three ventilated parking floors under four internal levels. The double-height storey and office mezzanine help explain why it's hard to count all seven from outside. The [2020 Commons debate](https://hansard.parliament.uk/commons/2020-02-13/debates/FDFE15E5-1EEF-424F-88B2-1B8F9B1E5A59/CoventryIKEAStoreClosure) mentions students buying things here for their rooms.

- **Height.** The [2005 proposal](https://edemocracy.coventry.gov.uk/Data/Planning%20Committee/200511031400/Agenda/10%20-%2052641%20-%20Land%20Bounded%20by%20Croft%20Road%2C%20Queen%20Victoria%20Road%2C%20Corporation%20Street%20and%20Spon%20Street%20Fleet%20Street.pdf#page=12) put the parapet at 41.9 m. The [April 2006 revision, p. 3](https://edemocracy.coventry.gov.uk/Data/Planning%20Committee/200604201400/Agenda/09%20-%20Application%2052641%20-%20Land%20Bounded%20by%20Croft%20Road%2C%20Queen%20Victoria%20Road%2C%20Spon%20Street%20and%20Corporation%20Street.pdf#page=3) gives 35 m at Croft Road and 11 m at Spon Street. A [March 2007 council report, §3.8](https://edemocracy.coventry.gov.uk/Data/Scrutiny%20Board%20%283%29%20%28Urban%20Regeneration%20and%20Regional%20Planning%20and%20City%20Services%29/200703071500/Agenda/10%20-%20IKEA%20Enhancement%20to%20City%20Centre%20Design%2C%20Deliver%20and%20Funding.pdf#page=3) uses 37 m. We interpret those later numbers as a 35 m parapet, rooftop plant up to 37 m and a low rear deck.
- **Street faces.** The April revision describes the projecting blue corner at the southeast pedestrian entrance, yellow backing to the entrance glass, a three-storey canopy, shop displays along Croft Road, horizontal strips of glass on the east and silver surfaces facing the Ring Road and Spon Street. [The screening contractor](https://www.buildingdesignindex.co.uk/entry/110192/LangFulton/Architectural-screening-for-car-park-IKEA-Coventry/) confirms galvanised grating. In the game the bars are grouped at a coarser spacing for distance.
- **Letters and flags.** [March 2010 advertisement report, AD/7213](https://edemocracy.coventry.gov.uk/Data/Planning%20Committee/201003251300/Agenda/26%20-%20Application%20AD7213%20-%20Land%20Bounded%20by%20Croft%20Rd%2C%20Queen%20Victoria%20Rd%2C%20Spon%20Street%2C%20Fleet%20St%20%26%20Corporation%20St.pdf#page=1). We used both 28 × 5 m sets of grey letters on the west and north walls, seven yellow sets of 8.6 × 1.5 m and one 17 × 2 m east sign. The three groups of eight, eight and two flagpoles mark the car park, north pedestrian link and southeast entrance respectively. The parking terms are corroborated by a [2018 visitor review](https://wanderlog.com/place/details/13598833/ikea-car-park) and [ParkMe](https://www.parkme.com/en-gb/lot/203174/ikea-coventry-uk).
- **Mulberry.** The [Skydome to Spon plan, p. 15](https://edemocracy.coventry.gov.uk/Data/Planning%20Committee/200604201400/Agenda/09%20-%20Application%2052641%20-%20Land%20Bounded%20by%20Croft%20Road%2C%20Queen%20Victoria%20Road%2C%20Spon%20Street%20and%20Corporation%20Street.pdf#page=15) identifies a retained tree and wall. I based the raised brick bed, spreading limbs and low leader on the [later photograph’s description](https://www.geograph.org.uk/photo/7523905). The [council's tree history](https://edemocracy.coventry.gov.uk/documents/s42116/06%20-%20Appendix%201%20-%20Supporting%20Appendices%20to%20the%20SPD.pdf#page=15) traces it back to a watchmaker’s garden.

## Fitting the playable streets

[The model](../game/croft.js) occupies a compressed 68 × 95 game-metre plot centred on (1042, −5869.5), between the Ring Road and the Lower Precinct. It faces the pub across the road and stands north of the Croft Road approach. The map still calls the eastern return Croft Road. In Coventry that side is Queen Victoria Road and Corporation Street. There is less space for the plaza here. The paved link past the tree is a hint of the real route. The Skydome and Odeon are absent. The [Spon Street pass](SPON.md) extends the walk behind the car park to Court 7 and St John’s.

We worked from documents and indexed descriptions. We could not inspect the full photographic record. The corner angles, exact positions, materials, colour values, flag designs, door grouping, lighting, trolley park, posters, shutters and condition of the signs are interpretations. The store and its car park are exteriors. There is no interior or spending mechanic. The traffic graph, existing trees, vehicles and bus routes were left intact.

## Rehearsal

Load after game/butts.js, which shares the [Albany plot helper](../game/albany.js). The pub uses the low-detail copy of the same plot. [The Croft Road test](../tools/check-croft.js) checks registration, deterministic geometry, lettering, clearances, handling and collision. From the project root run the following.

```sh
node tools/check-croft.js
node tools/check-croft.js --browser
node tools/check-atlas-world.js
node tools/check-albany.js
node tools/check-butts.js --browser --croft
node tools/check-buildings.js
```

The private rehearsal recorded 548 / 255 / 97 static instances across three detail levels and 16 distinct text labels. It sampled 12,517 positions, then drove a Pixo 710 m on six dry or wet lane runs using 4,152 simulation steps including a separate barrier contact and reverse. Those runs used parked vehicles without moving actors. The optional Chrome rehearsal starts next to the parked Pixo on Croft Road, retries the failed engine start, drives 41.3 m with rain and live actors, changes camera and brakes. The driver gets out, walks round the bonnet and reaches the east wall at x = 1076.70. Simulation steps are unrelated to displayed frame rate.

Denby’s [Pixo measurements](../chronicles/experiments/denby-croft.json) use the [Butts protocol](BUTTS.md) with `node tools/check-butts.js --browser --timing --croft`. Each of 15 viewpoints gets six warm-up pairs and 23 measured pairs in alternating order. One render omits only the Croft model callbacks. Both include synchronous pixel readback. Across 115 pairs per group, median differences were +0.30 ms for daytime chase, 0.00 ms for the rainy cabin and +0.10 ms for economy chase. Most cabin views missed the lot. The peak increase was 485 submitted parts. These are local renderer comparisons on a busy development Mac. No whole-game frame rate is implied.

## Repeatable cameras

```sh
tools/shoot skyline 'view=959,-5782,.958,.14,14.9,.03,1,2&clean'
tools/shoot entrance 'view=1098,-5780,-.763,.278,14.82,.03,1,2&clean'
tools/shoot barrier 'view=1017,-5803,.163,.178,14.7,.05,1,2&clean'
tools/shoot mulberry 'view=990,-5923,2.072,.072,14.53,.11,1,2&clean'
tools/shoot pub 'room=Aardvark&at=-6.618,9.272,-2.618,.41&clean'
```
