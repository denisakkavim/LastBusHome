# One stop past University House

Take the U1 to **Westwood**, follow the path up from Kirby Corner Road and turn left at the fork. The teaching room is behind the wide glass bay. Keep going, turn right and look for a white gable over a blue porch, a little red tree and the word **Arden** in raised letters. Either door opens with **E**. **M** and a search for **Arden** or **EMB** also gets you to the front step with **F**.

[Compare entrances and wings](../CAMPUS-PLAN.html#arden) · [Inside the conference centre](ARDEN-ROOMS.md) · [Northern approaches](NORTH.md)

## One more bus

In the Engineering Management Building, use **F** by any red switch on the near edge of the table. Each peg stands for ten students. Some people have already boarded at the station. The U1 will call at three more stops in order. The spare has time for one. Choose a stop, watch who boards and look for the people still waiting when the red bus has gone.

Three different mornings share the table. The first successful run on each advances the saved challenge. The last adds a brass model. A replay does not add to your score. Your journey file carries the number of mornings solved under `jobs.relief`. After loading it, you can continue the puzzle. The tiny buses start again from the left.

## What I could place

I used the north-up [June 2024 master plan](https://warwick.ac.uk/about/campus-journey/interactive-map/mastercampusmap_brandcolours_jun24_webv1.pdf#page=1) with older evidence. No map artwork or reference images are included in the game.

- **Arden.** The [University history](https://warwick.ac.uk/services/gov/calendar/historicalnote/) dates Arden House to 1982. The [2017 map](https://www.sta.co.uk/wp-content/uploads/2017/07/University-of-Warwick-Main-Campus-Map.pdf#page=1) marks the training centre east of the tennis courts. The same zigzag appears in purple on the later map. Its front, flanking bays, covered porch, signage, red tree and accessible bay follow a [delegate photograph and directions](https://warwick.ac.uk/fac/sci/maths/research/events/2014-15/nonsymposium/25bcc/arden.pdf#page=1). The paths, roofs, paving, tree species and positions of individual windows are interpretations.
- **Engineering Management Building.** The [2016 course map and directory](https://warwick.ac.uk/fac/sci/statistics/research/crism/workshops/sparse-regression/sparse-regression-booklet.pdf#page=17) identify EMB and Westwood House. The later geometry guided the angled return and the parallel ranges. [WMG’s directions](https://warwick.ac.uk/fac/sci/wmg/study/masters-degrees/information-for-offer-holders/location/) describe teaching at EMB. The exterior treatment, height, rooms and open project session are invented. Access arrangements in the game differ from the real campus.
- **Extent.** Nine connected Arden footprints and four around EMB and Westwood House replace two approximate blocks. Two doors lead to separate interior scenes. Westwood House, guest rooms and private offices are closed. Room boundaries are compressed. The guide compares estimated points against the game at one scale. A point over a building does not mean its footprint, facade or use has been verified for October 2018.

## Reproduce the checks

`game/remaining.js` runs after the campus fit and before venues. The separate rooms load after `game/academic.js`. The local axes for both interiors start at the door. Positive x runs to the player's left on entering.

```sh
node tools/check-atlas.js
node tools/check-atlas-world.js
node tools/check-north.js
node tools/check-rooms.js
node tools/check-arden.js --browser
node tools/check-westwood.js --browser --ride
node tools/campus-plan.js --browser
```

The plain Westwood check samples twelve walking routes, eight fixtures and two doorways, and builds all local detail levels. With **--browser** it starts at the interchange, requests a U1, skips the ride with E, then steers the player between buildings with a held W key. Adding **--ride** waits for the simulated service. The test enters both doors, checks fast travel separately and plays all three mornings through the dialogue buttons, including wrong choices, a replay and a save export round trip. Only the steering is scripted during walks. Counts are fixed simulation steps, independent of display speed. Browser checks use the locally installed Chrome. The game itself works without it.

```sh
sh tools/shoot arden 'view=-1232.57,-5024.97,-.065,.143,14.36,.24,1,2&clean' 1360,900
sh tools/shoot westwood-emb 'view=-1162.56,-5018.22,-.098,.159,16.8,.12,1,2&clean' 1360,900
sh tools/shoot relief 'room=Engineering%20Management&at=0,1.5,3.14159,-.077&clean' 1360,900
```

Giles, comparative cartography · Priya W, Arden interiors and shift
