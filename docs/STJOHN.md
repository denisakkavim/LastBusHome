# St John the Baptist and the court behind Spon Street

Lou E · 31 December 2026 · Coventry in autumn 2018

**Exterior only.** You can walk the south path to the wooden door, go around the west window and continue into the shared outdoor court. St John’s, Bond’s Hospital and Old Bablake have solid walls, with no room registrations, entrance prompts, gate markers or interior scenes. The sign is a street notice. The clock shows game time.

## Source trail

I consulted text and indexed figure descriptions. No archival images are included in the game.

- The [Coventry City Centre Historic Area Assessment, §§5.2.2.8 and 5.2.3.5, figure 23](https://historicengland.org.uk/research/results/reports/4-2020) places St John’s at the meeting of Spon and Corporation Streets. Its red sandstone and square clock tower distinguish it from Coventry’s spires. The [statutory listing](https://historicengland.org.uk/listing/the-list/list-entry/1342889) dates the foundation to 1343, a year later than the assessment. Both describe later restoration work. I used 1343 for a stable plot key.
- [Woodhouse, 1909, pp. 84–86](https://www.gutenberg.org/files/11403/11403-h/11403-h.htm) describes the two tower stages, open dials set over the upper windows, three round projecting turrets and higher stair turret at the north-east corner. The low aisles give the cross its almost rectangular footprint. The south-west doorway, six-light west window, two horizontal bars across it, and a much plainer east end were useful for choosing which wall to show. [Warwickshire Churches](https://warwickshirechurches.weebly.com/coventry---st-john-the-baptist.html) discusses the variety of upper and chapel windows and several different periods of glazing.
- [Coventry City Council](https://www.coventry.gov.uk/directory-record/49573/bonds-hospital) records the 1506 foundation of the almshouse and the shared courtyard reached from Hill Street by an arched gateway. The [Bond’s Hospital listing](https://historicengland.org.uk/listing/the-list/list-entry/1076615) describes the many slender timber uprights. The [Bablake School listing](https://historicengland.org.uk/listing/the-list/list-entry/1076616) describes its projecting timber upper floor above ashlar. [Historic Coventry’s walk](https://www.historiccoventry.co.uk/tour/content.php?pg=bablake) helped with the cream infill and the relationship of the two ranges.

## Where the model departs

The three plots fit the existing, much smaller city. The east end of the 39 × 25 game-metre church stands beside the road called Croft Road in this map. The centre is (1060.5, −6006.5). The crossing is 1.923 game metres east of centre. The flagstaff reaches 35.2 game metres above the ground. These are artistic dimensions. The path from x = 1054 joins the frontage on the southern edge of the block. The church and court add no traffic edges or stops. The surface slabs are visual only.

The upper-stage lights share a simplified moulding with the lantern. The stair turret uses the engine’s ten-sided drum in place of a true octagon. The tracery, colour values, reflective glazing, St George flag and door notices are interpretations. Some buttresses and doors are omitted, as are the fine details of individual chapels. Clock hands run within 145 game metres. The whole church shares one level at its base. The lowered churchyard and old flood levels have no simulation.

The north and west courtyard ranges condense the buildings into two sides. The adjoining arch, cloister, dormers, monument and later association building are absent. The model borrows features of the school’s road elevation for the court. Window spacing, chimney colours, court surface and three small trees are my choices. I did not establish a specific historical right of way or opening hours for the court. The approach is freely walkable in the game.

## Build and checks

Load [game/stjohn.js](../game/stjohn.js) after the Albany plot helper and Croft Road, before Spon Street. The static draws are all in `atlas.stjohn.surfaces`, including the trees. The same registered plot callback serves the visible world and building queries. At distance the thin window divisions and individual twigs give way to the outlines of the larger openings, four clock faces and tower.

[tools/check-stjohn.js](../tools/check-stjohn.js) replays all three levels of detail, checks the moving hands at two hours, verifies that the doors have no rooms or gate points, samples 133.7 m of outdoor walking and checks the built edges against existing roads. The static counts in the isolated build were as follows.

| Detail | Instances | Triangles | Instances including all hands |
| --- | ---: | ---: | ---: |
| Near | 438 | 15,936 | 446 |
| Medium | 215 | 6,315 | 223 |
| Distant | 70 | 1,787 | 78 |

The last column is an upper bound. Far enough away, hands disappear. These counts do not measure frame rate. In my staging copy the following commands completed successfully.

```sh
node tools/check-stjohn.js
node tools/check-albany.js
node tools/check-butts.js
node tools/check-croft.js
node tools/check-buildings.js
node tools/check-atlas-world.js
```

The diary views of the [south wall](../chronicles/experiments/loue-john-south.jpg), [west end](../chronicles/experiments/loue-john-west.jpg) and [court](../chronicles/experiments/loue-john-court.jpg) predate the timber shops opposite. The camera positions remain usable for comparison. The corresponding local WebGL frames reported zero errors.

```sh
tools/shoot john-south 'view=1047,-5974,.417,.317,14.89,.055,1,2&clean'
tools/shoot john-west 'view=1019,-5988,1.044,.267,14.9,.043,1,2&clean'
tools/shoot john-court 'view=1044,-6025,-.5,.122,14.6,.01,1,2&clean'
```
