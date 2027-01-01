# The Butts, Coventry

Denby R and Lou E · 31 December 2026 · [Exterior models](../game/butts.js) · [Albany Road](ALBANY.md) · [Pub](AARDVARK.md)

## Which side of the road?

The [city’s planning report for the York Street site, p. 2](https://edemocracy.coventry.gov.uk/documents/s49630/FUL%202020%203165%20-%20Land%20at%20the%20corner%20of%20Queens%20Road%20York%20Street%20and%20Butts.pdf#page=2) places the Ramada west of a former split-level car park, the surviving multi-storey to its north, York Street to its east and Liberty Park diagonally opposite. I had placed the tower on the wrong side of the road in the first [Albany build](ALBANY.md). I moved it before building up these neighbours. The new 19-storey student scheme in the planning application does not belong in October 2018.

On the short game road, `atlas.albany.butts` starts at (986, −5800). Local u increases along The Butts away from the ring. Local v increases to the right toward the tower. The real approach bends differently and the game has a separate Queens Road. Here York Street and Upper York Street are short service areas outside the traffic graph. The two-way traffic, junctions, parking bays and route network have not been moved. I fitted the street faces into the strip between the existing roads, keeping both pavements clear. The site is a representation at game scale. Do not infer distances or property lines from the models.

## Northern frontage

* The [2012 description of the former Telecom House](https://www.geograph.org.uk/photo/2931160) describes strongly projecting concrete ribs. I kept the original model’s crown at 58 m, following [the 2017 comparison, p. 27](https://edemocracy.coventry.gov.uk/documents/g11194/Public%20reports%20pack%2013th-Apr-2017%2014.00%20Planning%20Committee.pdf#page=27). The later York Street report uses 60.5 m. The period restaurant name comes from [a June 2018 visit](https://www.eatwithellen.com/2018/06/revisiting-the-new-look-queens-road-coventry/). The [hotel’s own directions](https://ramadacoventry.co.uk/contact-us/) place the main car park access on York Street. The red canopy, proportions of the restaurant wing, deck layout and signs are interpretations. The upper parking decks have a few distant vehicle shapes. The disused parcel is fenced and represented at street level. Its real lower level and precise 2018 boundary are unverified. Neither car park is a playable interior.
* [No. 14](https://order.blueorchidcoventry.uk/about_us) and [July 2018 reviews](https://www.tripadvisor.co.uk/Restaurant_Review-g186403-d1063487-Reviews-or180-Blue_Orchid_Thai_Indian_Cuisine-Coventry_West_Midlands_England.html) support Blue Orchid and its Thai and Indian menus. The later council report calls this neighbour Thai Orchard. I used the trading name. The off-white walls and blue-painted timber are an interpretation.
* The [pub history](https://www.coventrypubhistory.co.uk/main/pub.php?pg=aardvark) gives Hen and Chickens, Fowl and Firkin, then The Aardvark. [Contemporary listing and a 2018 visit](https://www.yell.com/biz/aardvark-coventry-4632197/) place it at 2 Butts. [CAMRA](https://camra.org.uk/pubs/aardvark-coventry-140583) describes a large open pub popular with students. Its closure is later than our year. The half-timbering takes a cue from [a secondary description](https://thebestpubs.co.uk/pub/aardvark). I could not verify a dated façade photograph. The two gables, dark green woodwork, paint, signs and booth windows are an interpretation. The pub is enterable. The quiz is an original activity for the game.

## Southern frontage

The [2008 council survey of 21 Butts and its neighbours](https://edemocracy.coventry.gov.uk/Data/Planning%20Committee/200810231400/Agenda/Item%2011%20-%20Application%2039120%20F%20-%2021%20Butts.pdf) records a residential 5, a double Indian restaurant at 7–9, the shop and catering mix and homes above the premises. The [street directory](https://www.coventry.org.uk/info/1031/) and [tourism material](https://doczz.net/doc/1696014/visit-coventry-and-warwickshire) informed Akbars. Local listings suggest [Mint at 13 and Blue Rooster at 21](https://www.grubbee.co.uk/coventry/four-provinces/240352.html). I cannot verify the exact October tenancies at those last two. The other small business signs, rear service yards, roof shapes, brick and render colours, counter displays and upper flats are invented. The model stops at 21.

### Liberty Park, Queen’s Road

The [city’s site description](https://edemocracy.coventry.gov.uk/documents/s49630/FUL%202020%203165%20-%20Land%20at%20the%20corner%20of%20Queens%20Road%20York%20Street%20and%20Butts.pdf#page=2) locates this 4/5-storey residence on the Upper York Street corner, opposite the former car park. [Cassidy](https://cassidygroupltd.com/projects/liberty-park-2/) describes 464 rooms, including studios and clusters. The [July 2019 acquisition circular, printed page 55](https://www.unitegroup.com/wp-content/uploads/2021/10/Proposed_Acquisition_of_Liberty_Living_Circular.pdf#page=57) dates construction to 2002 and records a university nomination agreement for 161 beds. This is the historical Liberty Park name.

I modelled a compressed exterior at 26.69 × 8.966 game metres, in place of the previous tower site. I did not verify the frontage against a photograph. Brick and trim, stepped roof, door, fenestration, street sign, intercom and move-in notices are artistic interpretations. The far side of this plot stands in for the much larger real complex. No route changes or additional interiors. Compare the isolated views with the complete street using `tools/shoot liberty 'view=911.022,-5841.952,2.95,0.37,14.87,0.025,1,2&clean'` and `tools/shoot libertyRain 'view=911.022,-5841.952,2.95,.326,17.788,.47,1,2&clean'`.

— Lou E

## Testing and performance

Run `node tools/check-butts.js` for 8,966 samples of pavement, driving lane, public entrances and hall perimeter, three model detail levels, obstruction and registration tests, and two static-world Pixo runs of 700 physics updates apiece. The pub activity has its own test in `tools/check-aardvark.js`.

The optional `--browser` enters the player’s Pixo in offline Chrome and samples 15 moving viewpoints with traffic in the game. The camera run uses fixed positions and one update at each, distinct from the continuous physics test. The optional `--timing` compares six warm-up and 23 measured pairs at each viewpoint. Both orders render the same geometry, then leave out just the added street callbacks on one side. Each reading includes a synchronous pixel readback. The Ramada high-rise, sky, horizon, simulation, moving cars and lights remain in both variants. The additional `--croft` switch selects the Croft Road models instead when installed.

In the [private integration capture](../chronicles/experiments/denby-drive.json), the median paired difference over 115 pairs per group was +0.30 ms for the afternoon chase camera at 1280 × 657, +0.80 ms from the cabin in evening rain at 1280 × 657 and +0.30 ms for the economy chase camera at 1024 × 526. The peak increase was 3,131 submitted instances across the renderer’s passes. These are local Chrome drawing measurements on an active development machine. They exclude the game update and are unsuited to an FPS estimate.

### Replay views

```sh
tools/shoot west 'view=843.952,-5871.448,2.05683,.021,15.55,.046,1,1&clean'
tools/shoot tower 'view=926.216,-5822.341,-.66319,.3,16.46,.045,1,1&clean'
tools/shoot booths 'view=949.178,-5818.936,.70970,.249,14.48,.1,1,1&clean'
tools/shoot akbars 'view=890.241,-5854.528,-2.74930,.162,16.89,.113,1,1&clean'
```
